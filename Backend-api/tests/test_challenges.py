import unittest
from types import SimpleNamespace

from fastapi import HTTPException
from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from app.db.session import Base
import app.models  # noqa: F401
from app.models.typing_model import Lesson
from app.routers.challenges import (
    ChallengeCreate,
    ChallengeUpdate,
    create_challenge,
    delete_challenge,
    list_open_challenges,
    update_challenge,
)


class ChallengeManagementTests(unittest.TestCase):
    def setUp(self):
        self.engine = create_engine("sqlite:///:memory:")
        Base.metadata.create_all(self.engine)
        self.manager = SimpleNamespace(role="admin")

    def tearDown(self):
        self.engine.dispose()

    def test_create_update_and_delete_challenge(self):
        with Session(self.engine) as db:
            challenge = create_challenge(
                ChallengeCreate(
                    title="Typing basics",
                    description="A short practice",
                    level="easy",
                    target_wpm=35,
                    duration_sec=90,
                    passage="សួស្តី",
                ),
                self.manager,
                db,
            )

            self.assertTrue(challenge.is_challenge)
            self.assertEqual(challenge.description, "A short practice")
            self.assertEqual(challenge.content_text, "សួស្តី")
            self.assertEqual(len(list_open_challenges(db)), 1)

            updated = update_challenge(
                challenge.id,
                ChallengeUpdate(
                    title="Typing practice",
                    level="medium",
                    passage="អរុណសួស្តី",
                ),
                self.manager,
                db,
            )

            self.assertEqual(updated.title, "Typing practice")
            self.assertEqual(updated.content_text, "អរុណសួស្តី")
            self.assertEqual(updated.description, "A short practice")

            delete_challenge(challenge.id, self.manager, db)
            self.assertEqual(list_open_challenges(db), [])

    def test_challenge_update_does_not_modify_regular_lesson(self):
        with Session(self.engine) as db:
            lesson = Lesson(
                title="Regular lesson",
                content_text="Text",
                is_challenge=False,
            )
            db.add(lesson)
            db.commit()

            with self.assertRaises(HTTPException) as raised:
                update_challenge(
                    lesson.id,
                    ChallengeUpdate(title="Not a challenge"),
                    self.manager,
                    db,
                )

            self.assertEqual(raised.exception.status_code, 404)


if __name__ == "__main__":
    unittest.main()
