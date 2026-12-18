from datetime import datetime, timezone
from typing import Literal
import unicodedata

from fastapi import APIRouter, Depends, HTTPException
from pydantic import AliasChoices, BaseModel, Field
from sqlalchemy import and_, func, or_
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.lesson_category import LessonCategory
from app.models.typing_model import Lesson, TypingResult
from app.models.user import User
from app.routers.auth import get_admin_or_moderator, get_current_user
from app.schemas.typing import LessonResponse

router = APIRouter(prefix="/api/challenges", tags=["Challenges"])


class ChallengeCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=160)
    description: str = ""
    level: Literal["easy", "medium", "hard"] = "medium"
    category_id: int | None = Field(default=None, ge=1)
    target_wpm: int = Field(default=40, ge=1, le=300)
    duration_sec: int = Field(default=60, ge=5, le=3600)
    passage: str = Field(..., min_length=1)


class ChallengeUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=160)
    description: str | None = None
    level: Literal["easy", "medium", "hard"] | None = None
    category_id: int | None = Field(default=None, ge=1)
    target_wpm: int | None = Field(default=None, ge=1, le=300)
    duration_sec: int | None = Field(default=None, ge=5, le=3600)
    passage: str | None = Field(default=None, min_length=1)


class ChallengeResultCreate(BaseModel):
    wpm: float = Field(..., ge=0, le=350)
    accuracy: float = Field(..., ge=0, le=100)
    completionTime: float = Field(
        validation_alias=AliasChoices("completionTime", "completion_time"),
        gt=0,
        le=7200,
    )
    errors: int = Field(default=0, ge=0)


def _validate_category(db: Session, category_id: int | None) -> None:
    if category_id is not None and not db.query(LessonCategory.id).filter(
        LessonCategory.id == category_id
    ).first():
        raise HTTPException(status_code=404, detail="រកមិនឃើញប្រភេទមេរៀនទេ។")


@router.get("", response_model=list[LessonResponse])
def list_open_challenges(db: Session = Depends(get_db)):
    return (
        db.query(Lesson)
        .filter(Lesson.is_challenge.is_(True))
        .order_by(Lesson.id.asc())
        .all()
    )


@router.post("", response_model=LessonResponse, status_code=201)
def create_challenge(
    payload: ChallengeCreate,
    _manager: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    title = unicodedata.normalize("NFC", payload.title.strip())
    passage = unicodedata.normalize("NFC", payload.passage.strip())
    if not title or not passage:
        raise HTTPException(status_code=422, detail="សូមបំពេញចំណងជើង និងអត្ថបទ Challenge។")
    _validate_category(db, payload.category_id)

    challenge = Lesson(
        title=title,
        description=payload.description.strip(),
        level=payload.level,
        category="paragraph",
        category_id=payload.category_id,
        target_wpm=payload.target_wpm,
        duration_seconds=payload.duration_sec,
        content_text=passage,
        is_challenge=True,
    )
    db.add(challenge)
    db.commit()
    db.refresh(challenge)
    return challenge


@router.put("/{challenge_id}", response_model=LessonResponse)
def update_challenge(
    challenge_id: int,
    payload: ChallengeUpdate,
    _manager: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    challenge = db.query(Lesson).filter(
        Lesson.id == challenge_id,
        Lesson.is_challenge.is_(True),
    ).first()
    if challenge is None:
        raise HTTPException(status_code=404, detail="រកមិនឃើញការប្រកួតទេ។")

    if payload.title is not None:
        title = unicodedata.normalize("NFC", payload.title.strip())
        if not title:
            raise HTTPException(status_code=422, detail="សូមបំពេញចំណងជើង Challenge។")
        challenge.title = title
    if payload.description is not None:
        challenge.description = payload.description.strip()
    if payload.level is not None:
        challenge.level = payload.level
    if "category_id" in payload.model_fields_set:
        _validate_category(db, payload.category_id)
        challenge.category_id = payload.category_id
    if payload.target_wpm is not None:
        challenge.target_wpm = payload.target_wpm
    if payload.duration_sec is not None:
        challenge.duration_seconds = payload.duration_sec
    if payload.passage is not None:
        passage = unicodedata.normalize("NFC", payload.passage.strip())
        if not passage:
            raise HTTPException(status_code=422, detail="សូមបំពេញអត្ថបទ Challenge។")
        challenge.content_text = passage

    db.commit()
    db.refresh(challenge)
    return challenge


@router.delete("/{challenge_id}", status_code=204)
def delete_challenge(
    challenge_id: int,
    _manager: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    challenge = db.query(Lesson).filter(
        Lesson.id == challenge_id,
        Lesson.is_challenge.is_(True),
    ).first()
    if challenge is None:
        raise HTTPException(status_code=404, detail="រកមិនឃើញការប្រកួតទេ។")

    db.delete(challenge)
    db.commit()
    return None


@router.post("/{challenge_id}/submit", status_code=201)
def submit_challenge(
    challenge_id: int,
    payload: ChallengeResultCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    challenge = db.query(Lesson).filter(
        Lesson.id == challenge_id,
        Lesson.is_challenge.is_(True),
    ).first()
    if challenge is None:
        raise HTTPException(status_code=404, detail="រកមិនឃើញការប្រកួតទេ។")

    record = TypingResult(
        player_name=current_user.username,
        player_title="អ្នកប្រកួត",
        mode="challenge",
        user_id=current_user.id,
        lesson_id=challenge.id,
        lesson_title=challenge.title,
        wpm=payload.wpm,
        accuracy=payload.accuracy,
        duration_seconds=payload.completionTime,
        errors=payload.errors,
        created_at=datetime.now(timezone.utc),
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    score = record.wpm * record.accuracy / 100
    higher_ranked = (
        db.query(func.count(TypingResult.id))
        .filter(
            TypingResult.mode == "challenge",
            TypingResult.lesson_id == challenge.id,
            or_(
                TypingResult.wpm * TypingResult.accuracy / 100 > score,
                and_(
                    TypingResult.wpm * TypingResult.accuracy / 100 == score,
                    TypingResult.duration_seconds < record.duration_seconds,
                ),
                and_(
                    TypingResult.wpm * TypingResult.accuracy / 100 == score,
                    TypingResult.duration_seconds == record.duration_seconds,
                    TypingResult.id < record.id,
                ),
            ),
        )
        .scalar()
    )
    position = int(higher_ranked or 0) + 1
    return {
        "resultId": record.id,
        "score": round(score, 2),
        "rank": position,
        "wpm": record.wpm,
        "accuracy": record.accuracy,
        "completionTime": record.duration_seconds,
    }
