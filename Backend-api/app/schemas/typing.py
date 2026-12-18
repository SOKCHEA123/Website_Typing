# app/schemas/typing.py
from datetime import datetime
from typing import Literal
from pydantic import BaseModel, Field


# ── Lessons ──
class LessonBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=160)
    description: str = ""
    level: str = Field(default="Beginner", max_length=80)
    category: Literal["words", "paragraph", "poem"] = "paragraph"
    category_id: int | None = Field(default=None, ge=1)
    target_wpm: int = Field(default=30, ge=1, le=300)
    duration_seconds: int = Field(default=60, ge=5, le=3600)
    content_text: str = Field(..., min_length=1)
    is_challenge: bool = False


class LessonCreate(LessonBase):
    pass


class LessonResponse(LessonBase):
    id: int
    topic_category_name: str | None = None
    created_at: datetime

    model_config = {"from_attributes": True}


# ── Typing Results ──
class ResultCreate(BaseModel):
    player_name: str = Field(default="អ្នកលេង", min_length=1, max_length=100)
    player_title: str = Field(default="អ្នកហ្វឹកហាត់", min_length=1, max_length=100)
    mode: Literal["practice", "challenge"] = "practice"
    lesson_id: int | None = None
    lesson_title: str | None = None

    # អាចផ្ញើ wpm/accuracy ដោយផ្ទាល់ ឬផ្ញើ target_text + typed_text + elapsed_seconds ដើម្បីគណនាលើ server
    wpm: float | None = Field(default=None, ge=0, le=350)
    accuracy: float | None = Field(default=None, ge=0, le=100)
    duration_seconds: float = Field(default=60.0, gt=0, le=7200)
    target_text: str | None = None
    typed_text: str | None = None


class ResultResponse(BaseModel):
    id: int
    player_name: str
    player_title: str
    mode: str
    lesson_id: int | None
    lesson_title: str | None
    wpm: float
    accuracy: float
    duration_seconds: float
    created_at: datetime

    model_config = {"from_attributes": True}


# ── Leaderboard ──
class LeaderboardEntry(BaseModel):
    id: int
    rank: int
    name: str
    title: str
    wpm: float
    accuracy: float
    mode: str
    created_at: datetime