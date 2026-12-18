import { apiRequest, getAuthToken, setAuthToken } from "./client";

export function isAdminUser(user) {
  return String(user?.role || "").trim().toLowerCase() === "admin";
}

export function canAccessAdminPanel(user) {
  return ["admin", "moderator"].includes(
    String(user?.role || "").trim().toLowerCase()
  );
}

export async function loginAdmin(usernameOrEmail, password) {
  const res = await apiRequest("/api/auth/login", {
    method: "POST",
    body: { username_or_email: usernameOrEmail, password },
  });
  if (!canAccessAdminPanel(res?.user)) {
    setAuthToken("");
    throw new Error("គណនីនេះមិនមានសិទ្ធិចូលប្រព័ន្ធគ្រប់គ្រងទេ។");
  }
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

export async function logoutAdmin() {
  try {
    if (getAuthToken()) {
      await apiRequest("/api/auth/logout", { method: "POST" });
    }
  } finally {
    setAuthToken("");
  }
}