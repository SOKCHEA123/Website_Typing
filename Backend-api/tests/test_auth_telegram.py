import json
import unittest
from types import SimpleNamespace
from unittest.mock import Mock, patch

from fastapi import BackgroundTasks, HTTPException
from pydantic import SecretStr
from starlette.background import BackgroundTask

from app.core.config import settings
from app.routers import auth
from app.services.auth_telegram import send_auth_telegram_alert


class TelegramAuthAlertTests(unittest.TestCase):
    def test_sends_login_alert_to_configured_admin_chat(self):
        response = Mock()
        response.__enter__.return_value = response
        response.read.return_value = b'{"ok": true}'

        with patch.multiple(
            settings,
            TELEGRAM_BOT_TOKEN=SecretStr("test-bot-token"),
            TELEGRAM_ADMIN_CHAT_ID="1302983925",
        ):
            with patch(
                "app.services.auth_telegram.urlopen",
                return_value=response,
            ) as urlopen:
                send_auth_telegram_alert("login", "player", "player@example.com")

        request = urlopen.call_args.args[0]
        self.assertEqual(request.method, "POST")
        self.assertEqual(request.headers["Content-type"], "application/json")
        body = json.loads(request.data)
        self.assertEqual(body["chat_id"], "1302983925")
        self.assertIn("[LOGIN]", body["text"])
        self.assertIn("player@example.com", body["text"])

    def test_skips_alert_when_telegram_settings_are_missing(self):
        with patch.multiple(
            settings,
            TELEGRAM_BOT_TOKEN=None,
            TELEGRAM_ADMIN_CHAT_ID=None,
        ):
            with patch("app.services.auth_telegram.urlopen") as urlopen:
                with self.assertLogs("app.services.auth_telegram", level="WARNING"):
                    send_auth_telegram_alert("logout", "player", "player@example.com")

        urlopen.assert_not_called()

    def test_successful_password_login_schedules_alert(self):
        user = SimpleNamespace(
            username="player",
            email="player@example.com",
            password_hash="hashed",
        )
        db = Mock()
        db.query.return_value.filter.return_value.first.return_value = user
        background_tasks = BackgroundTasks()

        with patch("app.routers.auth.verify_password", return_value=True):
            with patch("app.routers.auth.build_token_response", return_value="token"):
                result = auth.login(
                    auth.LoginRequest(email=user.email, password="password"),
                    background_tasks,
                    db,
                )

        self.assertEqual(result, "token")
        self.assertEqual(len(background_tasks.tasks), 1)
        task = background_tasks.tasks[0]
        self.assertIsInstance(task, BackgroundTask)
        self.assertEqual(task.func, send_auth_telegram_alert)
        self.assertEqual(task.args, ("login", "player", "player@example.com"))

    def test_failed_password_login_does_not_schedule_alert(self):
        db = Mock()
        db.query.return_value.filter.return_value.first.return_value = None
        background_tasks = BackgroundTasks()

        with self.assertRaises(HTTPException):
            auth.login(
                auth.LoginRequest(email="missing@example.com", password="wrong"),
                background_tasks,
                db,
            )

        self.assertEqual(background_tasks.tasks, [])

    def test_logout_schedules_alert(self):
        current_user = SimpleNamespace(username="player", email="player@example.com")
        background_tasks = BackgroundTasks()

        with patch("app.routers.auth.jwt.decode", return_value={}):
            result = auth.logout(
                background_tasks,
                auth.HTTPAuthorizationCredentials(
                    scheme="Bearer",
                    credentials="test-token",
                ),
                current_user,
                Mock(),
            )

        self.assertIn("message", result)
        self.assertEqual(len(background_tasks.tasks), 1)
        task = background_tasks.tasks[0]
        self.assertEqual(task.func, send_auth_telegram_alert)
        self.assertEqual(task.args, ("logout", "player", "player@example.com"))


if __name__ == "__main__":
    unittest.main()
