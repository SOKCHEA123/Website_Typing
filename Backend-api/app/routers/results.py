import unicodedata
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.typing_model import Lesson, TypingResult
from app.models.user import User
from app.routers.auth import get_admin_user
from app.schemas.typing import ResultCreate, ResultResponse
from app.services.typing_calc import compute_typing_metrics

router = APIRouter(prefix="/api/results", tags=["Results"])


@router.get("", response_model=list[ResultResponse])
def list_results(
    mode: str | None = Query(default=None),
    player_name: str = Query(default="", max_length=100),
    limit: int = Query(default=50, ge=1, le=200),
    db: Session = Depends(get_db),
):
    query = db.query(TypingResult)

    if mode in ("practice", "challenge"):
        query = query.filter(TypingResult.mode == mode)

    term = unicodedata.normalize("NFC", player_name.strip())
    if term:
        query = query.filter(TypingResult.player_name.ilike(f"%{term}%"))

    return query.order_by(TypingResult.id.desc()).limit(limit).all()


@router.get("/{result_id}", response_model=ResultResponse)
def get_result(result_id: int, db: Session = Depends(get_db)):
    record = db.query(TypingResult).filter(TypingResult.id == result_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="រកមិនឃើញលទ្ធផលទេ។")
    return record


@router.post("", response_model=ResultResponse, status_code=201)
def create_result(payload: ResultCreate, db: Session = Depends(get_db)):
    lesson_title = payload.lesson_title
    target_text = payload.target_text

    if payload.lesson_id is not None:
        lesson = db.query(Lesson).filter(Lesson.id == payload.lesson_id).first()
        if not lesson:
            raise HTTPException(status_code=404, detail="រកមិនឃើញមេរៀនដែលបានជ្រើសទេ។")
        if lesson_title is None:
            lesson_title = lesson.title
        if target_text is None:
            target_text = lesson.content_text

    wpm, accuracy = compute_typing_metrics(
        target_text=target_text,
        typed_text=payload.typed_text,
        duration_seconds=payload.duration_seconds,
        fallback_wpm=payload.wpm,
        fallback_accuracy=payload.accuracy,
    )

    clean_name = unicodedata.normalize("NFC", payload.player_name.strip()) or "អ្នកលេង"
    clean_title = unicodedata.normalize("NFC", payload.player_title.strip()) or "អ្នកហ្វឹកហាត់"
    clean_lesson_title = (
        unicodedata.normalize("NFC", lesson_title.strip())
        if isinstance(lesson_title, str) and lesson_title.strip()
        else None
    )

    record = TypingResult(
        player_name=clean_name,
        player_title=clean_title,
        mode=payload.mode,
        lesson_id=payload.lesson_id,
        lesson_title=clean_lesson_title,
        wpm=wpm,
        accuracy=accuracy,
        duration_seconds=payload.duration_seconds,
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


@router.delete("/{result_id}", status_code=204)
def delete_result(
    result_id: int,
    _admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db),
):
    record = db.query(TypingResult).filter(TypingResult.id == result_id).first()
    if not record:
        raise HTTPException(status_code=404, detail="រកមិនឃើញលទ្ធផលទេ។")

    db.delete(record)
    db.commit()
    return None