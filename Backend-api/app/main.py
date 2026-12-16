from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import settings
from app.db.session import Base, engine
import app.models  # noqa: F401 - ensures User, Lesson & TypingResult are registered on Base.metadata
from app.routers import auth, challenges, leaderboard, lessons, practice, results, users

try:
    Base.metadata.create_all(bind=engine)
except SQLAlchemyError as exc:
    print(f"[DB Warning] Could not create tables on startup: {exc}")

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
app.include_router(lessons.router)
app.include_router(results.router)
app.include_router(leaderboard.router)
app.include_router(practice.router)
app.include_router(challenges.router)
app.include_router(users.router)