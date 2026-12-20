import os
import time
import requests
from dotenv import load_dotenv

load_dotenv()

TOKEN = (os.getenv("TELEGRAM_BOT_TOKEN") or "").strip()
if not TOKEN:
    raise RuntimeError("Missing TELEGRAM_BOT_TOKEN in .env")

BASE_URL = f"https://api.telegram.org/bot{TOKEN}"
OFFSET = None


def api_call(method: str, payload: dict | None = None, params: dict | None = None, timeout: int = 20) -> dict:
    url = f"{BASE_URL}/{method}"
    if payload is not None:
        resp = requests.post(url, json=payload, timeout=timeout)
    else:
        resp = requests.get(url, params=params, timeout=timeout)
    resp.raise_for_status()
    return resp.json()


def send_message(chat_id: int | str, text: str) -> None:
    res = api_call("sendMessage", payload={"chat_id": chat_id, "text": text})
    if not res.get("ok"):
        print("sendMessage failed:", res)


def main() -> None:
    global OFFSET

    me = api_call("getMe")
    print("Connected bot:", me)
    if not me.get("ok"):
        raise RuntimeError("Invalid TELEGRAM_BOT_TOKEN")

    api_call("deleteWebhook")
    print("Bot is polling...")

    while True:
        try:
            data = api_call("getUpdates", params={"timeout": 30, "offset": OFFSET}, timeout=40)
            if not data.get("ok"):
                print("Telegram API error:", data)
                time.sleep(2)
                continue

            for upd in data.get("result", []):
                OFFSET = upd["update_id"] + 1
                msg = upd.get("message") or {}
                chat_id = (msg.get("chat") or {}).get("id")
                text = (msg.get("text") or "").strip()
                user = msg.get("from") or {}

                if not chat_id:
                    continue

                print(f"Received from {chat_id} ({user.get('username')}): {text}")

                if text == "/start":
                    send_message(
                        chat_id,
                        "សួស្តី! Bot Login/Logout បានភ្ជាប់រួចរាល់។\n"
                        "Commands:\n"
                        "/id - មើល Chat ID របស់អ្នក\n"
                        "/status - ស្ថានភាព Bot",
                    )
                elif text == "/id":
                    send_message(chat_id, f"Chat ID: {chat_id}")
                elif text == "/status":
                    send_message(chat_id, "Status: Online ✅")
                else:
                    send_message(chat_id, "ប្រើ /start ឬ /id ដើម្បីមើលព័ត៌មាន។")
        except Exception as exc:
            print("Polling error:", exc)
            time.sleep(2)

        time.sleep(0.5)


if __name__ == "__main__":
    main()