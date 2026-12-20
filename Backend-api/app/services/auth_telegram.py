from datetime import datetime, timezone
from urllib.request import Request, urlopen
import json
import logging

from app.core.config import settings

logger = logging.getLogger("auth_telegram")


def _get_bot_token() -> str:
    token_setting = getattr(settings, "TELEGRAM_BOT_TOKEN", None)
    if token_setting is None:
        return ""
    if hasattr(token_setting, "get_secret_value"):
        return (token_setting.get_secret_value() or "").strip()
    return str(token_setting).strip()


def _get_admin_chat_id() -> str:
    return str(getattr(settings, "TELEGRAM_ADMIN_CHAT_ID", "") or "").strip()


def send_auth_telegram_alert(
    event: str,
    username: str,
    email: str,
    chat_id: str | int | None = None,
    *,
    user_id: int | str | None = None,
    full_name: str | None = None,
    role: str | None = None,
    provider: str | None = None,
    ip_address: str | None = None,
    user_agent: str | None = None,
    status: str = "success",
) -> bool:
    bot_token = _get_bot_token()
    target_chat_id = str(chat_id).strip() if chat_id is not None else _get_admin_chat_id()

    if not bot_token or not target_chat_id:
        logger.warning("[auth_telegram] Skipped: missing token or chat_id")
        return False

    event_key = (event or "").strip().lower()
    event_labels = {
        "login": "LOGIN ✅",
        "google_login": "GOOGLE LOGIN ✅",
        "register": "REGISTER 🆕",
        "logout": "LOGOUT 🔒",
        "failed_login": "FAILED LOGIN ⚠️",
    }
    label = event_labels.get(event_key, event.upper() or "AUTH")
    now_str = datetime.now(timezone.utc).astimezone().strftime("%Y-%m-%d %H:%M:%S %Z")

    lines = [
        f"[{label}] Khmer Typing Arena",
        f"Status: {status}",
        f"User ID: {user_id if user_id is not None else 'unknown'}",
        f"Username: {username or 'unknown'}",
        f"Name: {full_name or 'unknown'}",
        f"Email: {email or 'unknown'}",
        f"Role: {role or 'unknown'}",
        f"Provider: {provider or 'password'}",
        f"IP: {ip_address or 'unknown'}",
        f"Device: {(user_agent or 'unknown')[:120]}",
        f"Time: {now_str}",
    ]
    message = "\n".join(lines)

    request = Request(
        f"https://api.telegram.org/bot{bot_token}/sendMessage",
        data=json.dumps({"chat_id": target_chat_id, "text": message}).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urlopen(request, timeout=8) as response:
            result = json.loads(response.read().decode("utf-8"))
    except Exception:
        logger.exception("[auth_telegram] Failed to send alert")
        return False

    if not isinstance(result, dict) or result.get("ok") is not True:
        logger.error("[auth_telegram] Rejected: %s", result)
        return False

    return True