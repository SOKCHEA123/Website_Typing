# app/models/typing_model.py
from datetime import datetime, timezone
from sqlalchemy import Boolean, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.db.session import Base


class Lesson(Base):
    __tablename__ = "lessons"
    __table_args__ = {"extend_existing": True}

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    title: Mapped[str] = mapped_column(String(160), nullable=False)
    description: Mapped[str] = mapped_column(Text, nullable=False, default="")
    level: Mapped[str] = mapped_column(String(80), nullable=False, default="Beginner")
    category: Mapped[str] = mapped_column(String(30), nullable=False, default="paragraph")
    category_id: Mapped[int | None] = mapped_column(
        Integer, ForeignKey("lesson_categories.id", ondelete="SET NULL"), nullable=True, index=True
    )
    target_wpm: Mapped[int] = mapped_column(Integer, nullable=False, default=30)
    duration_seconds: Mapped[int] = mapped_column(Integer, nullable=False, default=60)
    content_text: Mapped[str] = mapped_column(Text, nullable=False)
    is_challenge: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )

    results: Mapped[list["TypingResult"]] = relationship(
        back_populates="lesson", cascade="all, delete-orphan"
    )
    topic_category: Mapped["LessonCategory | None"] = relationship(
        back_populates="lessons"
    )

    @property
    def topic_category_name(self) -> str | None:
        return self.topic_category.name if self.topic_category else None


class TypingResult(Base):
    __tablename__ = "typing_results"
    __table_args__ = {"extend_existing": True}

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    player_name: Mapped[str] = mapped_column(String(100), nullable=False, index=True)
    player_title: Mapped[str] = mapped_column(String(100), nullable=False, default="អ្នកហ្វឹកហាត់")
    mode: Mapped[str] = mapped_column(String(30), nullable=False, default="practice")
    user_id: Mapped[int | None] = mapped_column(
        Integer, ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True
    )
    lesson_id: Mapped[int | None] = mapped_column(
        Integer, ForeignKey("lessons.id", ondelete="SET NULL"), nullable=True
    )
    lesson_title: Mapped[str | None] = mapped_column(String(160), nullable=True)
    wpm: Mapped[float] = mapped_column(Float, nullable=False, index=True)
    accuracy: Mapped[float] = mapped_column(Float, nullable=False)
    duration_seconds: Mapped[float] = mapped_column(Float, nullable=False, default=60.0)
    errors: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=lambda: datetime.now(timezone.utc)
    )

    lesson: Mapped[Lesson | None] = relationship(back_populates="results")