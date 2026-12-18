import unittest
from types import SimpleNamespace

from fastapi import HTTPException

from app.routers.auth import get_admin_or_moderator, get_admin_user


class AdminRoleAccessTests(unittest.TestCase):
    def test_moderator_can_use_lesson_and_report_access(self):
        moderator = SimpleNamespace(role="moderator")

        self.assertIs(get_admin_or_moderator(moderator), moderator)

    def test_regular_user_cannot_use_lesson_and_report_access(self):
        user = SimpleNamespace(role="user")

        with self.assertRaises(HTTPException) as raised:
            get_admin_or_moderator(user)

        self.assertEqual(raised.exception.status_code, 403)

    def test_moderator_remains_blocked_from_admin_only_access(self):
        moderator = SimpleNamespace(role="moderator")

        with self.assertRaises(HTTPException) as raised:
            get_admin_user(moderator)

        self.assertEqual(raised.exception.status_code, 403)


if __name__ == "__main__":
    unittest.main()
