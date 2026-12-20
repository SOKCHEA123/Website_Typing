# app/core/config.py
from pydantic import EmailStr, Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "Khmer Typing Arena API"
    DATABASE_URL: str = "postgresql://postgres:postgres@localhost:5432/khmer_typing_db"
    GOOGLE_CLIENT_ID: str | None = None
    ADMIN_EMAIL: EmailStr | None = None
    ADMIN_EMAILS: list[EmailStr] = Field(default_factory=list)
    ADMIN_LOGIN_PASSWORD: SecretStr | None = None
    ADMIN_MAIL_USERNAME: str | None = None
    ADMIN_MAIL_PASSWORD: SecretStr | None = None
    ADMIN_MAIL_FROM_ADDRESS: str | None = None
    ADMIN_MAIL_FROM_NAME: str = "Typing Cambodia Admin"
    ADMIN_MAIL_HOST: str = "smtp.gmail.com"
    ADMIN_MAIL_PORT: int = 587
    TELEGRAM_BOT_TOKEN: SecretStr | None = None
    TELEGRAM_ADMIN_CHAT_ID: str | None = None
    CORS_ORIGINS: list[str] = [
        "http://localhost:5173",
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3001",
    ]

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()