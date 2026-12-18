import { apiRequest } from "./client";

export function fetchAdminSettings() {
  return apiRequest("/api/admin/settings");
}

export function saveAdminSettings(payload) {
  return apiRequest("/api/admin/settings", {
    method: "PUT",
    body: payload,
  });
}
