import logging
import smtplib
import ssl
from datetime import datetime, timezone
from email.message import EmailMessage
from email.utils import formataddr

from pydantic import EmailStr, TypeAdapter, ValidationError

from app.core.config import settings

logger = logging.getLogger(__name__)
email_address_adapter = TypeAdapter(EmailStr)


def send_admin_registration_notification(username: str, email: str) -> None:
    configured_recipients = [*settings.ADMIN_EMAILS]
    if settings.ADMIN_EMAIL:
        configured_recipients.append(settings.ADMIN_EMAIL)

    recipients = []
    seen_recipients = set()
    for recipient in configured_recipients:
        normalized = str(recipient).strip()
        key = normalized.casefold()
        if normalized and key not in seen_recipients:
            recipients.append(normalized)
            seen_recipients.add(key)

    if not recipients:
        logger.warning("Admin registration notification skipped: no recipients are configured.")
        return

    mail_username = (settings.ADMIN_MAIL_USERNAME or "").strip()
    mail_password = (
        settings.ADMIN_MAIL_PASSWORD.get_secret_value()
        if settings.ADMIN_MAIL_PASSWORD
        else ""
    )
    if not mail_username or not mail_password:
        logger.error("Admin registration notification skipped: SMTP credentials are not configured.")
        return

    sender_value = (settings.ADMIN_MAIL_FROM_ADDRESS or mail_username).strip()
    try:
        sender = str(email_address_adapter.validate_python(sender_value))
    except ValidationError:
        logger.error("Admin registration notification skipped: ADMIN_MAIL_FROM_ADDRESS must be a valid email.")
        return

    message = EmailMessage()
    message["Subject"] = "New account registered - Khmer Typing Arena"
    message["From"] = formataddr((settings.ADMIN_MAIL_FROM_NAME, sender))
    message["To"] = ", ".join(recipients)
    message.set_content(
        "A new account was registered in Khmer Typing Arena.\n\n"
        f"Username: {username}\n"
        f"Email: {email}\n"
        f"Registered at: {datetime.now(timezone.utc).isoformat()}\n"
    )

    try:
        with smtplib.SMTP(
            settings.ADMIN_MAIL_HOST,
            settings.ADMIN_MAIL_PORT,
            timeout=10,
        ) as smtp:
            smtp.ehlo()
            smtp.starttls(context=ssl.create_default_context())
            smtp.ehlo()
            smtp.login(mail_username, mail_password)
            smtp.send_message(message)
    except (OSError, smtplib.SMTPException):
        logger.exception("Failed to send admin registration notification.")
