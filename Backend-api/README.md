# Backend API

The API is served under `/api`. Set `DATABASE_URL` in the backend environment. Google sign-in with an ID token also requires `GOOGLE_CLIENT_ID`; OAuth access tokens are verified against Google's userinfo endpoint.

For an existing PostgreSQL database, apply `migrations/001_auth_practice_profiles.sql` before deploying this version. New databases get the updated schema from the SQLAlchemy models.

## Routes

| Method | Route | Authentication | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | No | Register with `username`, `email`, and `password`; returns `token` and `user`. |
| POST | `/api/auth/login` | No | Login with `email` and `password`; returns `token` and `user`. |
| POST | `/api/auth/google` | No | Verify `accessToken` or Google ID-token `credential`; returns `token` and `user`. |
| GET | `/api/auth/me` | Bearer token | Return the current user. |
| POST | `/api/auth/logout` | Bearer token | Revoke the current access token. |
| GET | `/api/practice/texts` | No | List non-challenge texts; accepts `level` and `category` (`words`, `paragraph`, or `poem`). |
| POST | `/api/practice/results` | Bearer token | Save `textId`, `wpm`, `accuracy`, `duration`, and optional `errors`. |
| GET | `/api/challenges` | No | List lessons marked as challenges. |
| POST | `/api/challenges/{id}/submit` | Bearer token | Save `wpm`, `accuracy`, `completionTime`, and optional `errors`; returns score and rank. |
| GET | `/api/leaderboard` | No | List results; accepts `period=daily\|weekly\|all-time` and `mode=all\|practice\|challenge`. |
| GET | `/api/users/me/stats` | Bearer token | Return average/highest WPM, average accuracy, and games played. |
| PATCH | `/api/users/me` | Bearer token | Update `username`, `avatar`, and/or `lang` (`KH` or `EN`). |

Use the existing `/api/lessons` routes to create and manage text records. Set `is_challenge` for challenges and `category` to make practice text filters meaningful.
