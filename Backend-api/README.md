# Backend API

The API is served under `/api`. Set `DATABASE_URL` in the backend environment. Google sign-in with an ID token also requires `GOOGLE_CLIENT_ID`; OAuth access tokens are verified against Google's userinfo endpoint.

`ADMIN_EMAIL` identifies the primary administrator: if that account already exists, the backend promotes it to the `admin` role at startup. Register the account before restarting the backend. `ADMIN_EMAIL` and the JSON list in `ADMIN_EMAILS` are also recipients for new-account notifications; `ADMIN_EMAILS` does not grant admin access.

To reset the primary administrator's website password, run `python -m scripts.reset_admin_password` from the `Backend-api` directory. By default, the script prompts for the new password without echoing it. For a non-interactive reset, set a separate `ADMIN_LOGIN_PASSWORD` in `.env` (never reuse `ADMIN_MAIL_PASSWORD`), run the script, then remove `ADMIN_LOGIN_PASSWORD`. The script updates the existing `ADMIN_EMAIL` account's password and role.

Configure `ADMIN_MAIL_USERNAME`, `ADMIN_MAIL_PASSWORD` (a Gmail App Password), and optionally a valid `ADMIN_MAIL_FROM_ADDRESS` and `ADMIN_MAIL_FROM_NAME`. Gmail delivery uses `smtp.gmail.com` with STARTTLS on port 587; `ADMIN_MAIL_HOST` and `ADMIN_MAIL_PORT` can override these defaults. Mail delivery runs after registration and SMTP failures are logged without exposing credentials or preventing account creation.

To receive Telegram alerts for successful password/Google sign-ins and sign-outs, configure `TELEGRAM_BOT_TOKEN` and `TELEGRAM_ADMIN_CHAT_ID` in the backend `.env`. The bot token is secret; use the destination chat ID (not the bot's own ID). Alerts are sent in the background and delivery failures are logged without affecting authentication.

For an existing PostgreSQL database, apply `migrations/001_auth_practice_profiles.sql`, `migrations/002_admin_settings.sql`, `migrations/003_lesson_categories.sql`, and `migrations/004_challenge_descriptions.sql` before deploying this version. The backend also applies migrations 001, 003, and 004 at startup. New databases get the updated schema from the SQLAlchemy models.

## Routes

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | No | Register with `username`, `email`, and `password`; returns `token` and `user`. |
| POST | `/api/auth/login` | No | Login with `email` and `password`; returns `token` and `user`. |
| POST | `/api/auth/google` | No | Verify `accessToken` or Google ID-token `credential`; returns `token` and `user`. |
| GET | `/api/auth/me` | Bearer token | Return the current user. |
| POST | `/api/auth/change-password` | Bearer token | Change password after verifying the current password; new passwords must be at least 8 characters. |
| POST | `/api/auth/logout` | Bearer token | Revoke the current access token. |
| GET | `/api/practice/texts` | No | List non-challenge texts; accepts `level` and `category` (`words`, `paragraph`, or `poem`). |
| POST | `/api/practice/results` | Bearer token | Save `textId`, `wpm`, `accuracy`, `duration`, and optional `errors`. |
| GET | `/api/challenges` | No | List lessons marked as challenges. |
| POST | `/api/challenges/{id}/submit` | Bearer token | Save `wpm`, `accuracy`, `completionTime`, and optional `errors`; returns score and rank. |
| POST | `/api/challenges` | Admin or Moderator bearer token | Create a challenge. |
| PUT/DELETE | `/api/challenges/{id}` | Admin or Moderator bearer token | Update or delete a challenge. |
| GET | `/api/leaderboard` | No | List results; accepts `period=daily\|weekly\|all-time` and `mode=all\|practice\|challenge`. |
| GET | `/api/categories` | No | List categories with associated lesson counts; optional `is_challenge` filters the count. |
| POST | `/api/categories` | Admin or Moderator bearer token | Create a category with `name`, optional `slug`, and optional `description`. |
| PUT | `/api/categories/{id}` | Admin or Moderator bearer token | Update a category. |
| DELETE | `/api/categories/{id}` | Admin or Moderator bearer token | Delete a category and leave its lessons uncategorized. |
| GET | `/api/lessons` and `/api/lessons/{id}` | No | List or view lessons; supports filtering by `category_id`. |
| POST | `/api/lessons` | Admin or Moderator bearer token | Create a lesson; optionally set `category_id`. |
| PUT/DELETE | `/api/lessons/{id}` | Admin or Moderator bearer token | Update or delete a lesson. |
| GET | `/api/users` | Admin bearer token | List user accounts. |
| POST | `/api/users` | Admin bearer token | Create a user with `username`, `email`, `password`, and `role`. |
| PATCH | `/api/users/{id}` | Admin bearer token | Update a user's `username`, `email`, or `role`. |
| DELETE | `/api/users/{id}` | Admin bearer token | Delete a user; the active or last Admin cannot be deleted. |
| GET | `/api/users/me/stats` | Bearer token | Return average/highest WPM, average accuracy, and games played. |
| GET | `/api/users/me/history` | Bearer token | Return the signed-in user's recent typing results; accepts `limit` (1–100). |
| PATCH | `/api/users/me` | Bearer token | Update `username`, `avatar`, and/or `lang` (`KH` or `EN`). |
| GET | `/api/reports?period=daily\|weekly\|monthly` | Admin or Moderator bearer token | Build a report from typing results for the selected period. |
| GET | `/api/admin/settings` | Admin bearer token | Read the admin console settings and role descriptions. |
| PUT | `/api/admin/settings` | Admin bearer token | Save the admin console settings and role descriptions. |

The lesson `category` field continues to describe content format (`words`, `paragraph`, or `poem`). Use `category_id` for the new lesson-category relationship. Deleting a category clears that association without deleting lessons. Creating, updating, or deleting lessons and viewing reports allow `admin` and `moderator`; user management, results management, and system settings remain Admin-only. Assign `users.role = 'moderator'` to grant lesson and report access. The role descriptions and permission labels saved in admin settings are configuration metadata and do not dynamically change these access rules.
