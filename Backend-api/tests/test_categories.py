import unittest
from types import SimpleNamespace

from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from app.db.session import Base
import app.models  # noqa: F401
from app.routers.categories import _slugify, create_category, delete_category, list_categories
from app.routers.lessons import create_lesson
from app.schemas.lesson_category import LessonCategoryCreate
from app.schemas.typing import LessonCreate


class CategorySlugTests(unittest.TestCase):
    def test_slugifies_ascii_text_and_ignores_non_ascii_characters(self):
        self.assertEqual(_slugify("មូលដ្ឋានគ្រឹះ (Basics)"), "basics")

    def test_slugify_normalizes_accents_and_punctuation(self):
        self.assertEqual(_slugify("Daily   Words!"), "daily-words")

    def test_categories_are_stored_and_linked_to_lessons(self):
        engine = create_engine("sqlite:///:memory:")
        Base.metadata.create_all(engine)
        admin = SimpleNamespace(role="admin")

        with Session(engine) as db:
            category = create_category(
                LessonCategoryCreate(name="Daily Words"),
                admin,
                db,
            )
            lesson = create_lesson(
                LessonCreate(
                    title="Common words",
                    category_id=category["id"],
                    content_text="សួស្តី",
                ),
                admin,
                db,
            )

            self.assertEqual(lesson.topic_category_name, "Daily Words")
            self.assertEqual(list_categories(db)[0]["lesson_count"], 1)

            delete_category(category["id"], admin, db)
            db.refresh(lesson)
            self.assertIsNone(lesson.category_id)


if __name__ == "__main__":
    unittest.main()
