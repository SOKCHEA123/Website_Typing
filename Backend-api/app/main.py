from pathlib import Path
import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func, text
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import settings
from app.db.session import Base, SessionLocal, engine
from app.models.user import User
import app.models  # noqa: F401 - ensures User, Lesson & TypingResult are registered on Base.metadata
from app.routers import (
    admin,
    auth,
    categories,
    challenges,
    leaderboard,
    lessons,
    practice,
    reports,
    results,
    users,
)

logger = logging.getLogger(__name__)

try:
    Base.metadata.create_all(bind=engine)
except SQLAlchemyError as exc:
    print(f"[DB Warning] Could not create tables on startup: {exc}")


def apply_startup_migrations() -> None:
    migrations_dir = Path(__file__).resolve().parent.parent / "migrations"
    for migration_name in (
        "001_auth_practice_profiles.sql",
        "003_lesson_categories.sql",
        "004_challenge_descriptions.sql",
    ):
        migration_path = migrations_dir / migration_name
        if not migration_path.exists():
            print(f"[DB Warning] Startup migration file was not found: {migration_name}")
            continue

        statements = [
            statement.strip()
            for statement in migration_path.read_text(encoding="utf-8").split(";")
            if statement.strip()
        ]
        try:
            with engine.begin() as connection:
                for statement in statements:
                    connection.execute(text(statement))
        except SQLAlchemyError as exc:
            print(f"[DB Warning] Could not apply {migration_name}: {exc}")


apply_startup_migrations()


def promote_configured_admin() -> None:
    if not settings.ADMIN_EMAIL:
        return

    admin_email = str(settings.ADMIN_EMAIL).strip().lower()
    db = SessionLocal()
    try:
        user = db.query(User).filter(func.lower(User.email) == admin_email).first()
        if user is None:
            logger.warning(
                "ADMIN_EMAIL does not match an existing account; register it before restarting."
            )
            return

        if (user.role or "").strip().lower() != "admin":
            user.role = "admin"
            db.commit()
            logger.info("Promoted the configured ADMIN_EMAIL account to admin.")
    except SQLAlchemyError:
        db.rollback()
        logger.exception("Could not promote the configured ADMIN_EMAIL account.")
    finally:
        db.close()


promote_configured_admin()

app = FastAPI(
    title=getattr(settings, "APP_NAME", "FastAPI App"),
    version="1.0.0",
)

cors_origins = getattr(settings, "CORS_ORIGINS", ["*"])
local_dev_origin_regex = r"^https?://(localhost|127\.0\.0\.1)(:\d+)?$"

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_origin_regex=local_dev_origin_regex,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": getattr(settings, "APP_NAME", "FastAPI App"),
    }


app.include_router(auth.router)
app.include_router(admin.router)
app.include_router(categories.router)
app.include_router(lessons.router)
app.include_router(reports.router)
app.include_router(results.router)
app.include_router(leaderboard.router)
app.include_router(practice.router)
app.include_router(challenges.router)
app.include_router(users.router)