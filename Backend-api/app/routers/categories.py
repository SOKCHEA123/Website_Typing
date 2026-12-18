import re
import unicodedata

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import and_, func
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.lesson_category import LessonCategory
from app.models.typing_model import Lesson
from app.models.user import User
from app.routers.auth import get_admin_or_moderator
from app.schemas.lesson_category import (
    LessonCategoryCreate,
    LessonCategoryResponse,
    LessonCategoryUpdate,
)

router = APIRouter(prefix="/api/categories", tags=["Categories"])


def _slugify(value: str) -> str:
    normalized = unicodedata.normalize("NFKD", value)
    without_marks = "".join(char for char in normalized if not unicodedata.combining(char))
    ascii_value = without_marks.encode("ascii", "ignore").decode("ascii").lower()
    return re.sub(r"[^a-z0-9]+", "-", ascii_value).strip("-")[:120].rstrip("-")


def _unique_slug(db: Session, value: str, exclude_id: int | None = None) -> str:
    base = _slugify(value) or "category"
    candidate = base
    suffix = 2
    while True:
        query = db.query(LessonCategory.id).filter(LessonCategory.slug == candidate)
        if exclude_id is not None:
            query = query.filter(LessonCategory.id != exclude_id)
        if query.first() is None:
            return candidate

        suffix_text = f"-{suffix}"
        candidate = f"{base[:120 - len(suffix_text)].rstrip('-')}{suffix_text}"
        suffix += 1


def _category_response(db: Session, category: LessonCategory) -> dict:
    lesson_count = (
        db.query(func.count(Lesson.id))
        .filter(Lesson.category_id == category.id)
        .scalar()
    )
    return {
        "id": category.id,
        "name": category.name,
        "slug": category.slug,
        "description": category.description,
        "lesson_count": int(lesson_count or 0),
    }


@router.get("", response_model=list[LessonCategoryResponse])
def list_categories(
    is_challenge: bool | None = Query(default=None),
    db: Session = Depends(get_db),
):
    lesson_join = Lesson.category_id == LessonCategory.id
    if is_challenge is not None:
        lesson_join = and_(
            lesson_join,
            Lesson.is_challenge == is_challenge,
        )

    rows = (
        db.query(LessonCategory, func.count(Lesson.id))
        .outerjoin(Lesson, lesson_join)
        .group_by(
            LessonCategory.id,
            LessonCategory.name,
            LessonCategory.slug,
            LessonCategory.description,
        )
        .order_by(LessonCategory.name.asc(), LessonCategory.id.asc())
        .all()
    )
    return [
        {
            "id": category.id,
            "name": category.name,
            "slug": category.slug,
            "description": category.description,
            "lesson_count": int(lesson_count or 0),
        }
        for category, lesson_count in rows
    ]


@router.post(
    "",
    response_model=LessonCategoryResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_category(
    payload: LessonCategoryCreate,
    _manager: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    name = unicodedata.normalize("NFC", payload.name.strip())
    if not name:
        raise HTTPException(status_code=422, detail="ឈ្មោះប្រភេទមិនអាចទទេបានទេ។")

    category = LessonCategory(
        name=name,
        slug=_unique_slug(db, payload.slug or name),
        description=unicodedata.normalize("NFC", payload.description.strip()),
    )
    db.add(category)
    try:
        db.commit()
        db.refresh(category)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Slug ប្រភេទនេះមានរួចហើយ។")
    return _category_response(db, category)


@router.put("/{category_id}", response_model=LessonCategoryResponse)
def update_category(
    category_id: int,
    payload: LessonCategoryUpdate,
    _manager: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    category = db.query(LessonCategory).filter(LessonCategory.id == category_id).first()
    if category is None:
        raise HTTPException(status_code=404, detail="រកមិនឃើញប្រភេទមេរៀនទេ។")

    fields_set = payload.model_fields_set
    if "name" in fields_set:
        name = unicodedata.normalize("NFC", (payload.name or "").strip())
        if not name:
            raise HTTPException(status_code=422, detail="ឈ្មោះប្រភេទមិនអាចទទេបានទេ។")
        category.name = name
    if "slug" in fields_set:
        category.slug = _unique_slug(
            db,
            payload.slug or category.name,
            exclude_id=category.id,
        )
    if "description" in fields_set:
        category.description = unicodedata.normalize(
            "NFC", (payload.description or "").strip()
        )

    try:
        db.commit()
        db.refresh(category)
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Slug ប្រភេទនេះមានរួចហើយ។")
    return _category_response(db, category)


@router.delete("/{category_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_category(
    category_id: int,
    _manager: User = Depends(get_admin_or_moderator),
    db: Session = Depends(get_db),
):
    category = db.query(LessonCategory).filter(LessonCategory.id == category_id).first()
    if category is None:
        raise HTTPException(status_code=404, detail="រកមិនឃើញប្រភេទមេរៀនទេ។")

    db.query(Lesson).filter(Lesson.category_id == category.id).update(
        {Lesson.category_id: None},
        synchronize_session=False,
    )
    db.delete(category)
    db.commit()
    return None
