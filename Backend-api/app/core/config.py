# app/core/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "Khmer Typing Arena API"
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/khmer_typing_db"
    GOOGLE_CLIENT_ID: str | None = None
    CORS_ORIGINS: list[str] = [
        "http://localhost:5173",
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ]

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()