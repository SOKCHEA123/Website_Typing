from typing import Literal

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import func
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.typing_model import TypingResult
from app.models.user import User
from app.routers.auth import UserResponse, get_current_user

router = APIRouter(prefix="/api/users", tags=["Users"])


class UserProfileUpdate(BaseModel):
    username: str | None = Field(default=None, min_length=2, max_length=80)
    avatar: str | None = Field(default=None, max_length=500)
    lang: Literal["KH", "EN"] | None = None


@router.get("/me/stats")
def get_my_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    stats = db.query(
        func.avg(TypingResult.wpm),
        func.max(TypingResult.wpm),
        func.avg(TypingResult.accuracy),
        func.count(TypingResult.id),
    ).filter(TypingResult.user_id == current_user.id).one()
    return {
        "average_wpm": round(float(stats[0] or 0), 1),
        "highest_wpm": round(float(stats[1] or 0), 1),
        "average_accuracy": round(float(stats[2] or 0), 1),
        "games_played": int(stats[3] or 0),
    }


@router.patch("/me", response_model=UserResponse)
def update_my_profile(
    payload: UserProfileUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    changes = payload.model_dump(exclude_unset=True)
    if "username" in changes:
        username = changes["username"].strip()
        if not username:
            raise HTTPException(status_code=422, detail="ឈ្មោះអ្នកប្រើប្រាស់មិនអាចទទេបានទេ។")
        current_user.username = username
    if "avatar" in changes:
        current_user.avatar = changes["avatar"]
    if "lang" in changes:
        current_user.lang = changes["lang"]

    try:
        db.commit()
        db.refresh(current_user)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="ឈ្មោះអ្នកប្រើប្រាស់នេះមានរួចហើយ។")
    return current_user
