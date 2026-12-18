from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import func
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.typing_model import TypingResult
from app.models.user import User
from app.routers.auth import (
    UserResponse,
    get_admin_user,
    get_current_user,
    hash_password,
)
from app.schemas.typing import ResultResponse

router = APIRouter(prefix="/api/users", tags=["Users"])


class UserProfileUpdate(BaseModel):
    username: str | None = Field(default=None, min_length=2, max_length=80)
    avatar: str | None = Field(default=None, max_length=500)
    lang: Literal["KH", "EN"] | None = None


class AdminUserCreate(BaseModel):
    username: str = Field(..., min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)
    role: Literal["admin", "staff", "moderator", "viewer", "user"] = "user"


class AdminUserUpdate(BaseModel):
    username: str | None = Field(default=None, min_length=2, max_length=80)
    email: EmailStr | None = None
    role: Literal["admin", "staff", "moderator", "viewer", "user"] | None = None


@router.get("/me/stats")
def get_my_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    stats = db.query(
        func.avg(TypingResult.wpm),
        func.max(TypingResult.wpm),
        func.avg(TypingResult.accuracy),
        func.count(TypingResult.id),
    ).filter(TypingResult.user_id == current_user.id).one()

    return {
        "average_wpm": round(float(stats[0] or 0), 1),
        "highest_wpm": round(float(stats[1] or 0), 1),
        "average_accuracy": round(float(stats[2] or 0), 1),
        "games_played": int(stats[3] or 0),
    }


@router.get("/me/history", response_model=list[ResultResponse])
def get_my_history(
    limit: int = Query(default=20, ge=1, le=100),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(TypingResult)
        .filter(TypingResult.user_id == current_user.id)
        .order_by(TypingResult.created_at.desc(), TypingResult.id.desc())
        .limit(limit)
        .all()
    )


@router.patch("/me", response_model=UserResponse)
def update_my_profile(
    payload: UserProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    changes = payload.model_dump(exclude_unset=True)

    if "username" in changes:
        username = (changes["username"] or "").strip()
        if not username:
            raise HTTPException(
                status_code=422,
                detail="ឈ្មោះអ្នកប្រើប្រាស់មិនអាចទទេបានទេ។",
            )
        current_user.username = username

    if "avatar" in changes:
        current_user.avatar = changes["avatar"]

    if "lang" in changes:
        current_user.lang = changes["lang"]

    try:
        db.commit()
        db.refresh(current_user)
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="ឈ្មោះអ្នកប្រើប្រាស់នេះមានរួចហើយ។",
        )

    return current_user


@router.get("", response_model=list[UserResponse])
def list_users(
    _admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    return db.query(User).order_by(User.id.desc()).all()


@router.post("", response_model=UserResponse, status_code=201)
def create_user(
    payload: AdminUserCreate,
    _admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    user = User(
        username=payload.username.strip(),
        email=str(payload.email).strip().lower(),
        password_hash=hash_password(payload.password),
        role=payload.role,
    )
    db.add(user)
    try:
        db.commit()
        db.refresh(user)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="ឈ្មោះអ្នកប្រើប្រាស់ ឬអ៊ីមែលនេះមានរួចហើយ។")
    return user


@router.patch("/{user_id}", response_model=UserResponse)
def update_user(
    user_id: int,
    payload: AdminUserUpdate,
    current_admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=404, detail="រកមិនឃើញអ្នកប្រើប្រាស់ទេ។")

    changes = payload.model_dump(exclude_unset=True, exclude_none=True)
    if (
        user.id == current_admin.id
        and changes.get("role", user.role).lower() != "admin"
    ):
        raise HTTPException(status_code=409, detail="មិនអាចដកសិទ្ធិ Admin របស់គណនីដែលកំពុងប្រើបានទេ។")

    if user.role.lower() == "admin" and changes.get("role", "admin") != "admin":
        admin_count = db.query(func.count(User.id)).filter(func.lower(User.role) == "admin").scalar()
        if int(admin_count or 0) <= 1:
            raise HTTPException(status_code=409, detail="ប្រព័ន្ធត្រូវមាន Admin យ៉ាងតិចម្នាក់។")

    if "username" in changes:
        user.username = changes["username"].strip()
    if "email" in changes:
        user.email = str(changes["email"]).strip().lower()
    if "role" in changes:
        user.role = changes["role"]

    try:
        db.commit()
        db.refresh(user)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="ឈ្មោះអ្នកប្រើប្រាស់ ឬអ៊ីមែលនេះមានរួចហើយ។")
    return user


@router.delete("/{user_id}", status_code=204)
def delete_user(
    user_id: int,
    current_admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=404, detail="រកមិនឃើញអ្នកប្រើប្រាស់ទេ។")
    if user.id == current_admin.id:
        raise HTTPException(status_code=409, detail="មិនអាចលុបគណនី Admin ដែលកំពុងប្រើបានទេ។")

    if user.role.lower() == "admin":
        admin_count = db.query(func.count(User.id)).filter(func.lower(User.role) == "admin").scalar()
        if int(admin_count or 0) <= 1:
            raise HTTPException(status_code=409, detail="ប្រព័ន្ធត្រូវមាន Admin យ៉ាងតិចម្នាក់។")

    db.delete(user)
    db.commit()
    return None