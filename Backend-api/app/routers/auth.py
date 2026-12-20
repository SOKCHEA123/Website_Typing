from datetime import datetime, timedelta, timezone
import json
import secrets
from uuid import uuid4
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request as UrllibRequest, urlopen

import bcrypt
from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
import jwt
from pydantic import AliasChoices, BaseModel, EmailStr, Field
from sqlalchemy import text
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.config import settings
from app.core.email import send_admin_registration_notification
from app.db.session import get_db
from app.models.revoked_token import RevokedToken
from app.models.user import User
from app.services.auth_telegram import send_auth_telegram_alert

router = APIRouter(prefix="/api/auth", tags=["Auth"])
bearer_scheme = HTTPBearer(auto_error=False)

SECRET_KEY = getattr(settings, "SECRET_KEY", "change-this-secret-key-in-env-2026")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_HOURS = 24


class RegisterRequest(BaseModel):
    username: str = Field(..., min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=128)


class LoginRequest(BaseModel):
    email: str = Field(validation_alias=AliasChoices("email", "username_or_email"))
    password: str = Field(..., min_length=1, max_length=128)


class ChangePasswordRequest(BaseModel):
    current_password: str = Field(..., min_length=1, max_length=128)
    new_password: str = Field(..., min_length=8, max_length=128)


class GoogleLoginRequest(BaseModel):
    accessToken: str | None = Field(default=None, min_length=1)
    credential: str | None = Field(default=None, min_length=1)


class UserResponse(BaseModel):
    id: int
    username: str
    email: str
    role: str
    avatar: str | None = None
    lang: str = "KH"
    created_at: datetime

    model_config = {"from_attributes": True}


class TokenResponse(BaseModel):
    token: str
    access_token: str
    token_type: str = "bearer"
    user: UserResponse


def hash_password(password: str) -> str:
    pw_bytes = password.encode("utf-8")[:72]
    return bcrypt.hashpw(pw_bytes, bcrypt.gensalt()).decode("utf-8")


def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        pw_bytes = plain_password.encode("utf-8")[:72]
        return bcrypt.checkpw(pw_bytes, hashed_password.encode("utf-8"))
    except (ValueError, TypeError):
        return False


def create_access_token(user_id: int, role: str) -> str:
    expire = datetime.now(timezone.utc) + timedelta(hours=ACCESS_TOKEN_EXPIRE_HOURS)
    payload = {"sub": str(user_id), "role": role, "exp": expire, "jti": uuid4().hex}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def build_token_response(user: User) -> TokenResponse:
    role = user.role or "អ្នកប្រើប្រាស់"
    token = create_access_token(user.id, user.role or "user")
    return TokenResponse(token=token, access_token=token, user=user)


def _extract_client_meta(request: Request) -> tuple[str, str]:
    forwarded = request.headers.get("x-forwarded-for", "")
    ip_address = (
        forwarded.split(",")[0].strip()
        if forwarded
        else (request.client.host if request.client else "មិនស្គាល់")
    )
    user_agent = request.headers.get("user-agent", "មិនស្គាល់")
    return ip_address or "មិនស្គាល់", user_agent or "មិនស្គាល់"


def _queue_auth_alert(
    background_tasks: BackgroundTasks,
    request: Request,
    *,
    event: str,
    user: User | None = None,
    username: str = "មិនស្គាល់",
    email: str = "មិនស្គាល់",
    provider: str = "ពាក្យសម្ងាត់",
    status_label: str = "ជោគជ័យ",
) -> None:
    ip_address, user_agent = _extract_client_meta(request)
    full_name = (
        getattr(user, "full_name", None)
        or getattr(user, "name", None)
        or (user.username if user else None)
        or "មិនស្គាល់"
    )
    role_label = (user.role if user else None) or "មិនស្គាល់"
    background_tasks.add_task(
        send_auth_telegram_alert,
        event,
        user.username if user else username,
        user.email if user else email,
        user_id=user.id if user else None,
        full_name=full_name,
        role=role_label,
        provider=provider,
        ip_address=ip_address,
        user_agent=user_agent,
        status=status_label,
    )


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> User:
    if not credentials or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="សូមចូលគណនីជាមុនសិន។",
        )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = int(payload["sub"])
        token_id = payload.get("jti")
    except (jwt.PyJWTError, KeyError, TypeError, ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token មិនត្រឹមត្រូវ ឬផុតកំណត់។",
        )

    if token_id and db.query(RevokedToken.id).filter(RevokedToken.jti == token_id).first():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token នេះត្រូវបានចាកចេញរួចហើយ។",
        )

    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="រកមិនឃើញគណនីអ្នកប្រើប្រាស់ទេ។",
        )
    return user


def get_admin_user(current_user: User = Depends(get_current_user)) -> User:
    if (current_user.role or "").strip().lower() != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="គណនីនេះមិនមានសិទ្ធិគ្រប់គ្រងប្រព័ន្ធទេ។",
        )
    return current_user


def get_admin_or_moderator(current_user: User = Depends(get_current_user)) -> User:
    if (current_user.role or "").strip().lower() not in {"admin", "moderator"}:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="តួនាទីនេះមិនមានសិទ្ធិគ្រប់គ្រងមេរៀន ឬមើលរបាយការណ៍ទេ។",
        )
    return current_user


def _google_request(url: str, access_token: str | None = None) -> dict:
    headers = {"Accept": "application/json"}
    if access_token:
        headers["Authorization"] = f"Bearer {access_token}"

    try:
        with urlopen(UrllibRequest(url, headers=headers), timeout=8) as response:
            data = json.loads(response.read().decode("utf-8"))
    except HTTPError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Google credential មិនត្រឹមត្រូវ ឬផុតកំណត់។",
        )
    except (URLError, TimeoutError, json.JSONDecodeError):
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="មិនអាចផ្ទៀងផ្ទាត់គណនីជាមួយ Google បានទេ។",
        )

    if not isinstance(data, dict):
        raise HTTPException(status_code=502, detail="Google បានផ្ញើទិន្នន័យមិនត្រឹមត្រូវ។")
    return data


def get_google_profile(payload: GoogleLoginRequest) -> dict:
    if payload.accessToken:
        profile = _google_request(
            "https://www.googleapis.com/oauth2/v3/userinfo",
            access_token=payload.accessToken,
        )
        if profile.get("email_verified") is not True:
            raise HTTPException(status_code=401, detail="អ៊ីមែល Google មិនទាន់បានផ្ទៀងផ្ទាត់ទេ។")
        return profile

    if payload.credential:
        client_id = getattr(settings, "GOOGLE_CLIENT_ID", None)
        if not client_id:
            raise HTTPException(
                status_code=503,
                detail="សូមកំណត់ GOOGLE_CLIENT_ID នៅក្នុង backend មុនប្រើ Google login។",
            )
        token_info = _google_request(
            f"https://oauth2.googleapis.com/tokeninfo?{urlencode({'id_token': payload.credential})}"
        )
        if (
            token_info.get("aud") != client_id
            or token_info.get("iss") not in ("accounts.google.com", "https://accounts.google.com")
            or token_info.get("email_verified") not in (True, "true")
        ):
            raise HTTPException(status_code=401, detail="Google ID token មិនត្រឹមត្រូវទេ។")
        return token_info

    raise HTTPException(
        status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
        detail="ត្រូវផ្ញើ accessToken ឬ credential ពី Google។",
    )


def _unique_google_username(db: Session, requested_name: str, email: str) -> str:
    base = (requested_name.strip() or email.partition("@")[0]).strip()[:80] or "google-user"
    candidate = base
    suffix = 1
    while db.query(User.id).filter(User.username == candidate).first():
        suffix_text = f"-{suffix}"
        candidate = f"{base[:80 - len(suffix_text)]}{suffix_text}"
        suffix += 1
    return candidate


@router.get("/health-db")
def health_db(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {"status": "បានតភ្ជាប់"}


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(
    request: Request,
    payload: RegisterRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    clean_username = payload.username.strip()
    clean_email = payload.email.strip().lower()
    if not clean_username:
        raise HTTPException(status_code=400, detail="ឈ្មោះអ្នកប្រើប្រាស់មិនអាចទទេបានទេ។")

    if db.query(User.id).filter(
        (User.username == clean_username) | (User.email == clean_email)
    ).first():
        raise HTTPException(status_code=409, detail="ឈ្មោះអ្នកប្រើប្រាស់ ឬអ៊ីមែលនេះមានរួចហើយ។")

    user = User(
        username=clean_username,
        email=clean_email,
        password_hash=hash_password(payload.password),
        role="user",
        created_at=datetime.now(timezone.utc),
    )
    try:
        db.add(user)
        db.commit()
        db.refresh(user)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="ឈ្មោះអ្នកប្រើប្រាស់ ឬអ៊ីមែលនេះមានរួចហើយ។")

    background_tasks.add_task(
        send_admin_registration_notification,
        user.username,
        user.email,
    )
    _queue_auth_alert(
        background_tasks,
        request,
        event="ចុះឈ្មោះ",
        user=user,
        provider="ពាក្យសម្ងាត់",
        status_label="ជោគជ័យ",
    )
    return build_token_response(user)


@router.post("/login", response_model=TokenResponse)
def login(
    request: Request,
    payload: LoginRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    identifier = payload.email.strip()
    user = db.query(User).filter(
        (User.email == identifier.lower()) | (User.username == identifier)
    ).first()
    if not user or not verify_password(payload.password, user.password_hash):
        _queue_auth_alert(
            background_tasks,
            request,
            event="ចូលគណនីបរាជ័យ",
            user=user,
            username=identifier or "មិនស្គាល់",
            email=identifier.lower() if "@" in identifier else "មិនស្គាល់",
            provider="ពាក្យសម្ងាត់",
            status_label="បរាជ័យ",
        )
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="អ៊ីមែល ឬពាក្យសម្ងាត់មិនត្រឹមត្រូវទេ។",
        )

    _queue_auth_alert(
        background_tasks,
        request,
        event="ចូលគណនី",
        user=user,
        provider="ពាក្យសម្ងាត់",
        status_label="ជោគជ័យ",
    )
    return build_token_response(user)


@router.post("/google", response_model=TokenResponse)
def login_with_google(
    request: Request,
    payload: GoogleLoginRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
):
    profile = get_google_profile(payload)
    email = str(profile.get("email", "")).strip().lower()
    if not email:
        raise HTTPException(status_code=401, detail="គណនី Google មិនមានអ៊ីមែលទេ។")

    user = db.query(User).filter(User.email == email).first()
    created_user = False
    if user is None:
        user = User(
            username=_unique_google_username(db, str(profile.get("name", "")), email),
            email=email,
            password_hash=hash_password(secrets.token_urlsafe(32)),
            role="user",
            avatar=profile.get("picture"),
            created_at=datetime.now(timezone.utc),
        )
        try:
            db.add(user)
            db.commit()
            db.refresh(user)
            created_user = True
        except IntegrityError:
            db.rollback()
            user = db.query(User).filter(User.email == email).first()
            if user is None:
                raise
    elif profile.get("picture") and not user.avatar:
        user.avatar = str(profile["picture"])[:500]
        db.commit()
        db.refresh(user)

    if created_user:
        background_tasks.add_task(
            send_admin_registration_notification,
            user.username,
            user.email,
        )

    _queue_auth_alert(
        background_tasks,
        request,
        event="ចូលគណនី Google",
        user=user,
        provider="Google",
        status_label="ជោគជ័យ",
    )
    return build_token_response(user)


@router.get("/me", response_model=UserResponse)
def get_me(current_user: User = Depends(get_current_user)):
    return current_user


@router.post("/change-password")
def change_password(
    payload: ChangePasswordRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not verify_password(payload.current_password, current_user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="ពាក្យសម្ងាត់បច្ចុប្បន្នមិនត្រឹមត្រូវទេ។",
        )

    current_user.password_hash = hash_password(payload.new_password)
    db.commit()
    return {"message": "បានប្ដូរពាក្យសម្ងាត់រួចរាល់។"}


@router.post("/logout")
def logout(
    request: Request,
    background_tasks: BackgroundTasks,
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="សូមចូលគណនីជាមុនសិន។",
        )

    payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
    token_id = payload.get("jti")
    if token_id:
        db.query(RevokedToken).filter(
            RevokedToken.expires_at <= datetime.now(timezone.utc)
        ).delete(synchronize_session=False)
        db.add(
            RevokedToken(
                jti=token_id,
                expires_at=datetime.fromtimestamp(payload["exp"], tz=timezone.utc),
            )
        )
        db.commit()

    _queue_auth_alert(
        background_tasks,
        request,
        event="ចាកចេញ",
        user=current_user,
        provider="JWT",
        status_label="ជោគជ័យ",
    )
    return {"message": "បានចាកចេញពីគណនីដោយជោគជ័យ។"}