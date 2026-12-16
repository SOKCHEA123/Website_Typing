from typing import Literal

from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import AliasChoices, BaseModel, Field
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.typing_model import Lesson, TypingResult
from app.models.user import User
from app.routers.auth import get_current_user
from app.schemas.typing import LessonResponse

router = APIRouter(prefix="/api/practice", tags=["Practice"])


class PracticeResultCreate(BaseModel):
    textId: int = Field(validation_alias=AliasChoices("textId", "text_id"), gt=0)
    wpm: float = Field(..., ge=0, le=350)
    accuracy: float = Field(..., ge=0, le=100)
    duration: float = Field(..., gt=0, le=7200)
    errors: int = Field(default=0, ge=0)


@router.get("/texts", response_model=list[LessonResponse])
def get_practice_texts(
    level: str | None = Query(default=None, max_length=80),
    category: Literal["words", "paragraph", "poem"] | None = Query(default=None),
    type: Literal["words", "paragraph", "poem"] | None = Query(default=None),
    db: Session = Depends(get_db),
):
    query = db.query(Lesson).filter(Lesson.is_challenge.is_(False))
    if level and level.strip():
        normalized_level = level.strip().lower()
        level_aliases = {
            "easy": ("easy", "beginner"),
            "medium": ("medium", "intermediate"),
            "hard": ("hard", "advanced"),
        }
        matching_levels = level_aliases.get(normalized_level, (normalized_level,))
        query = query.filter(func.lower(Lesson.level).in_(matching_levels))
    selected_category = category or type
    if selected_category:
        query = query.filter(Lesson.category == selected_category)
    return query.order_by(Lesson.id.asc()).all()


@router.post("/results", status_code=201)
def save_practice_result(
    payload: PracticeResultCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    lesson = db.query(Lesson).filter(
        Lesson.id == payload.textId,
        Lesson.is_challenge.is_(False),
    ).first()
    if lesson is None:
        raise HTTPException(status_code=404, detail="រកមិនឃើញអត្ថបទហាត់ដែលបានជ្រើសទេ។")

    record = TypingResult(
        player_name=current_user.username,
        player_title="អ្នកហ្វឹកហាត់",
        mode="practice",
        user_id=current_user.id,
        lesson_id=lesson.id,
        lesson_title=lesson.title,
        wpm=payload.wpm,
        accuracy=payload.accuracy,
        duration_seconds=payload.duration,
        errors=payload.errors,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return {
        "id": record.id,
        "textId": record.lesson_id,
        "wpm": record.wpm,
        "accuracy": record.accuracy,
        "duration": record.duration_seconds,
        "errors": record.errors,
        "createdAt": record.created_at,
    }
