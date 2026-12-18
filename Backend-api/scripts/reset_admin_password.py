from getpass import getpass

from sqlalchemy import func
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import settings
from app.db.session import SessionLocal
from app.models.user import User
from app.routers.auth import hash_password


def main() -> int:
    if not settings.ADMIN_EMAIL:
        print("ADMIN_EMAIL is not configured in the backend environment.")
        return 1

    configured_password = settings.ADMIN_LOGIN_PASSWORD
    if configured_password:
        password = configured_password.get_secret_value()
        print("Using ADMIN_LOGIN_PASSWORD from the backend environment.")
    else:
        print("Password input is hidden. Enter the same new password at both prompts.")
        password = getpass("New admin website password: ")
        confirmation = getpass("Confirm new admin website password: ")
        if password != confirmation:
            print("The passwords do not match.")
            return 1

    if len(password) < 8:
        print("The password must contain at least 8 characters.")
        return 1
    if len(password.encode("utf-8")) > 72:
        print("The password must not exceed bcrypt's 72-byte limit.")
        return 1

    db = SessionLocal()
    try:
        admin_email = str(settings.ADMIN_EMAIL).strip().lower()
        user = db.query(User).filter(func.lower(User.email) == admin_email).first()
        if user is None:
            print("No account matches ADMIN_EMAIL. Register that account first.")
            return 1

        user.password_hash = hash_password(password)
        user.role = "admin"
        db.commit()
    except SQLAlchemyError:
        db.rollback()
        print("Could not update the admin account. Check the backend database connection.")
        return 1
    finally:
        db.close()

    print("Admin website password updated. Sign in using ADMIN_EMAIL and the new password.")
    if configured_password:
        print("Remove ADMIN_LOGIN_PASSWORD from .env now that the reset is complete.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
