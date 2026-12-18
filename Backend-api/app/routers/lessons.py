import unicodedata
from typing import Literal
from fastapi import APIRouter, Depends, HTTPException, Query
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.lesson_category import LessonCategory
from app.models.typing_model import Lesson
from app.models.user import User
from app.routers.auth import get_admin_or_moderator
from app.schemas.typing import LessonCreate, LessonResponse

router = APIRouter(prefix="/api/lessons", tags=["Lessons"])


class LessonUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=160)
    description: str | None = None
    level: str | None = Field(default=None, min_length=1, max_length=80)
    category: Literal["words", "paragraph", "poem"] | None = None
    category_id: int | None = Field(default=None, ge=1)
    target_wpm: int | None = Field(default=None, ge=1, le=300)
    duration_seconds: int | None = Field(default=None, ge=5, le=3600)
    content_text: str | None = Field(default=None, min_length=1)
    is_challenge: bool | None = None


@router.get("", response_model=list[LessonResponse])
def list_lessons(
    is_challenge: bool | None = Query(default=None),
    level: str | None = Query(default=None),
    category: Literal["words", "paragraph", "poem"] | None = Query(default=None),
    category_id: int | None = Query(default=None, ge=1),
    search: str = Query(default="", max_length=120),
    db: Session = Depends(get_db),
):
    query = db.query(Lesson)

    if is_challenge is not None:
        query = query.filter(Lesson.is_challenge == is_challenge)

    if level and level.strip():
        query = query.filter(Lesson.level.ilike(level.strip()))
    if category:
        query = query.filter(Lesson.category == category)
    if category_id is not None:
        query = query.filter(Lesson.category_id == category_id)

    rows = query.order_by(Lesson.id.asc()).all()

    term = unicodedata.normalize("NFC", search.strip()).lower()
    if term:
        rows = [
            row
            for row in rows
            if term in unicodedata.normalize("NFC", row.title).lower()
            or term in unicodedata.normalize("NFC", row.content_text).lower()
            or term in row.level.lower()
            or term in (row.topic_category.name.lower() if row.topic_category else "")
        ]

    return rows


@router.get("/{lesson_id}", response_model=LessonResponse)
def get_lesson(lesson_id: int, db: Session = Depends(get_db)):
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="រកមិនឃើញមេរៀនទេ។")
    return lesson


@router.post("", response_model=LessonResponse, status_code=201)
def create_lesson(
    payload: LessonCreate,
    _manager: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    if payload.category_id is not None and not db.query(LessonCategory.id).filter(
        LessonCategory.id == payload.category_id
    ).first():
        raise HTTPException(status_code=404, detail="រកមិនឃើញប្រភេទមេរៀនទេ។")

    lesson = Lesson(
        title=unicodedata.normalize("NFC", payload.title.strip()),
        description=payload.description.strip(),
        level=payload.level.strip(),
        category=payload.category,
        category_id=payload.category_id,
        target_wpm=payload.target_wpm,
        duration_seconds=payload.duration_seconds,
        content_text=unicodedata.normalize("NFC", payload.content_text),
        is_challenge=payload.is_challenge,
    )
    db.add(lesson)
    db.commit()
    db.refresh(lesson)
    return lesson


@router.put("/{lesson_id}", response_model=LessonResponse)
def update_lesson(
    lesson_id: int,
    payload: LessonUpdate,
    _manager: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="រកមិនឃើញមេរៀនទេ។")

    if payload.title is not None:
        lesson.title = unicodedata.normalize("NFC", payload.title.strip())
    if payload.description is not None:
        lesson.description = payload.description.strip()
    if payload.level is not None:
        lesson.level = payload.level.strip()
    if payload.category is not None:
        lesson.category = payload.category
    if "category_id" in payload.model_fields_set:
        if payload.category_id is not None and not db.query(LessonCategory.id).filter(
            LessonCategory.id == payload.category_id
        ).first():
            raise HTTPException(status_code=404, detail="រកមិនឃើញប្រភេទមេរៀនទេ។")
        lesson.category_id = payload.category_id
    if payload.target_wpm is not None:
        lesson.target_wpm = payload.target_wpm
    if payload.duration_seconds is not None:
        lesson.duration_seconds = payload.duration_seconds
    if payload.content_text is not None:
        lesson.content_text = unicodedata.normalize("NFC", payload.content_text)
    if payload.is_challenge is not None:
        lesson.is_challenge = payload.is_challenge

    db.commit()
    db.refresh(lesson)
    return lesson


@router.delete("/{lesson_id}", status_code=204)
def delete_lesson(
    lesson_id: int,
    _manager: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(status_code=404, detail="រកមិនឃើញមេរៀនទេ។")

    db.delete(lesson)
    db.commit()
    return None