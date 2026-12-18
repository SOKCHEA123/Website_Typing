import { apiRequest } from "./client";

export function updateMyProfile(payload) {
  return apiRequest("/api/users/me", {
    method: "PATCH",
    body: payload,
  });
}

export function changeMyPassword(currentPassword, newPassword) {
  return apiRequest("/api/auth/change-password", {
    method: "POST",
    body: {
      current_password: currentPassword,
      new_password: newPassword,
    },
  });
}
