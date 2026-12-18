import unittest
from unittest.mock import patch

from pydantic import SecretStr

from app.core.config import settings
from app.core.email import send_admin_registration_notification


class AdminRegistrationEmailTests(unittest.TestCase):
    def test_sends_notification_to_configured_admins_over_starttls(self):
        smtp_settings = {
            "ADMIN_EMAILS": ["admin@example.com", "second@example.com"],
            "ADMIN_EMAIL": "ADMIN@example.com",
            "ADMIN_MAIL_USERNAME": "sender@example.com",
            "ADMIN_MAIL_PASSWORD": SecretStr("test-app-password"),
            "ADMIN_MAIL_FROM_ADDRESS": "sender@example.com",
            "ADMIN_MAIL_FROM_NAME": "Typing Cambodia Admin",
            "ADMIN_MAIL_HOST": "smtp.gmail.com",
            "ADMIN_MAIL_PORT": 587,
        }

        with patch.multiple(settings, **smtp_settings):
            with patch("app.core.email.smtplib.SMTP") as smtp_factory:
                smtp = smtp_factory.return_value.__enter__.return_value

                send_admin_registration_notification("New player", "player@example.com")

        smtp_factory.assert_called_once_with("smtp.gmail.com", 587, timeout=10)
        smtp.starttls.assert_called_once()
        smtp.login.assert_called_once_with("sender@example.com", "test-app-password")
        message = smtp.send_message.call_args.args[0]
        self.assertEqual(message["To"], "admin@example.com, second@example.com")
        self.assertIn("player@example.com", message.get_content())
        self.assertNotIn("test-app-password", message.as_string())

    def test_skips_sending_when_mail_password_is_missing(self):
        with patch.multiple(
            settings,
            ADMIN_EMAILS=["admin@example.com"],
            ADMIN_EMAIL=None,
            ADMIN_MAIL_USERNAME="sender@example.com",
            ADMIN_MAIL_PASSWORD=SecretStr(""),
        ):
            with patch("app.core.email.smtplib.SMTP") as smtp_factory:
                send_admin_registration_notification("New player", "player@example.com")

        smtp_factory.assert_not_called()

    def test_skips_sending_when_from_address_is_invalid(self):
        with patch.multiple(
            settings,
            ADMIN_EMAILS=["admin@example.com"],
            ADMIN_EMAIL=None,
            ADMIN_MAIL_USERNAME="sender@example.com",
            ADMIN_MAIL_PASSWORD=SecretStr("test-app-password"),
            ADMIN_MAIL_FROM_ADDRESS="admin@example",
        ):
            with patch("app.core.email.smtplib.SMTP") as smtp_factory:
                send_admin_registration_notification("New player", "player@example.com")

        smtp_factory.assert_not_called()


if __name__ == "__main__":
    unittest.main()
