from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from pydantic import AliasChoices, BaseModel, Field
from sqlalchemy import and_, func, or_
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.typing_model import Lesson, TypingResult
from app.models.user import User
from app.routers.auth import get_current_user
from app.schemas.typing import LessonResponse

router = APIRouter(prefix="/api/challenges", tags=["Challenges"])


class ChallengeResultCreate(BaseModel):
    wpm: float = Field(..., ge=0, le=350)
    accuracy: float = Field(..., ge=0, le=100)
    completionTime: float = Field(
        validation_alias=AliasChoices("completionTime", "completion_time"),
        gt=0,
        le=7200,
    )
    errors: int = Field(default=0, ge=0)


@router.get("", response_model=list[LessonResponse])
def list_open_challenges(db: Session = Depends(get_db)):
    return (
        db.query(Lesson)
        .filter(Lesson.is_challenge.is_(True))
        .order_by(Lesson.id.asc())
        .all()
    )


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
