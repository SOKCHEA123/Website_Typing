from datetime import datetime, time, timedelta, timezone
from typing import Literal

from fastapi import APIRouter, Depends, Query
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.typing_model import TypingResult
from app.models.user import User
from app.routers.auth import get_admin_or_moderator

router = APIRouter(prefix="/api/reports", tags=["Reports"])

PERIOD_LABELS = {
    "daily": "ប្រចាំថ្ងៃ",
    "weekly": "ប្រចាំសប្តាហ៍",
    "monthly": "ប្រចាំខែ",
}


@router.get("")
def get_reports(
    period: Literal["daily", "weekly", "monthly"] = Query(default="weekly"),
    current_admin: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    now = datetime.now(timezone.utc)
    if period == "daily":
        since = datetime.combine(now.date(), time.min, tzinfo=timezone.utc)
    elif period == "weekly":
        week_start = now.date() - timedelta(days=now.weekday())
        since = datetime.combine(week_start, time.min, tzinfo=timezone.utc)
    else:
        since = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)

    query = db.query(
        func.count(TypingResult.id),
        func.avg(TypingResult.wpm),
        func.max(TypingResult.wpm),
        func.avg(TypingResult.accuracy),
    ).filter(TypingResult.created_at >= since, TypingResult.created_at <= now)
    count, average_wpm, highest_wpm, average_accuracy = query.one()
    if not count:
        return []

    top_result = (
        db.query(TypingResult)
        .filter(TypingResult.created_at >= since, TypingResult.created_at <= now)
        .order_by(TypingResult.wpm.desc(), TypingResult.accuracy.desc())
        .first()
    )
    title = f"របាយការណ៍{PERIOD_LABELS[period]}"
    summary = (
        f"លទ្ធផលសរុប {int(count)} ដង; WPM មធ្យម {float(average_wpm or 0):.1f}; "
        f"WPM ខ្ពស់បំផុត {float(highest_wpm or 0):.1f}; "
        f"ភាពត្រឹមត្រូវមធ្យម {float(average_accuracy or 0):.1f}%."
    )
    if top_result is not None:
        summary += f" អ្នកមាន WPM ខ្ពស់ជាងគេ៖ {top_result.player_name}."

    return [
        {
            "id": f"{period}-{since.date().isoformat()}",
            "title": title,
            "author": current_admin.username,
            "created_at": now.isoformat(),
            "summary": summary,
            "content": summary,
            "period": period,
            "result_count": int(count),
            "average_wpm": round(float(average_wpm or 0), 1),
            "highest_wpm": round(float(highest_wpm or 0), 1),
            "average_accuracy": round(float(average_accuracy or 0), 1),
        }
    ]
