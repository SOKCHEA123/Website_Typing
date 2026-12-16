import { apiRequest, setAuthToken } from "./client";

export async function loginAdmin(usernameOrEmail, password) {
  const res = await apiRequest("/api/auth/login", {
    method: "POST",
    body: { username_or_email: usernameOrEmail, password },
  });
  if (res?.access_token) {
    setAuthToken(res.access_token);
  }
  return res;
}

export async function registerAdmin(username, email, password) {
  const res = await apiRequest("/api/auth/register", {
    method: "POST",
    body: { username, email, password },
  });
  if (res?.access_token) {
    setAuthToken(res.access_token);
  }
  return res;
}

export function getCurrentUser() {
  return apiRequest("/api/auth/me");
}

export function logoutAdmin() {
  setAuthToken("");
}