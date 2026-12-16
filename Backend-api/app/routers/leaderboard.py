import unicodedata
from datetime import datetime, time, timedelta, timezone
from typing import Literal
from fastapi import APIRouter, Depends, Query
from sqlalchemy import desc
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.typing_model import TypingResult
from app.schemas.typing import LeaderboardEntry

router = APIRouter(prefix="/api/leaderboard", tags=["Leaderboard"])


@router.get("", response_model=list[LeaderboardEntry])
def get_leaderboard(
    mode: Literal["all", "practice", "challenge"] = Query(default="all"),
    period: Literal["daily", "weekly", "all-time"] = Query(default="all-time"),
    sort_by: Literal["wpm", "accuracy"] = Query(default="wpm"),
    search: str = Query(default="", max_length=100),
    limit: int = Query(default=50, ge=1, le=200),
    db: Session = Depends(get_db),
):
    query = db.query(TypingResult)

    if mode != "all":
        query = query.filter(TypingResult.mode == mode)

    now = datetime.now(timezone.utc)
    if period == "daily":
        since = datetime.combine(now.date(), time.min, tzinfo=timezone.utc)
        query = query.filter(TypingResult.created_at >= since)
    elif period == "weekly":
        week_start = now.date() - timedelta(days=now.weekday())
        since = datetime.combine(week_start, time.min, tzinfo=timezone.utc)
        query = query.filter(TypingResult.created_at >= since)

    if sort_by == "accuracy":
        query = query.order_by(
            desc(TypingResult.accuracy),
            desc(TypingResult.wpm),
            TypingResult.id.asc(),
        )
    else:
        query = query.order_by(
            desc(TypingResult.wpm),
            desc(TypingResult.accuracy),
            TypingResult.id.asc(),
        )

    term = unicodedata.normalize("NFC", search.strip()).lower()
    if term:
        all_rows = query.all()
        filtered_rows = [
            row
            for row in all_rows
            if term in unicodedata.normalize("NFC", row.player_name).lower()
            or term in unicodedata.normalize("NFC", row.player_title).lower()
        ][:limit]
    else:
        filtered_rows = query.limit(limit).all()

    return [
        LeaderboardEntry(
            id=row.id,
            rank=idx,
            name=row.player_name,
            title=row.player_title,
            wpm=row.wpm,
            accuracy=row.accuracy,
            mode=row.mode,
            created_at=row.created_at,
        )
        for idx, row in enumerate(filtered_rows, start=1)
    ]