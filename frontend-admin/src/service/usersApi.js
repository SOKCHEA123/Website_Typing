import { apiRequest } from "./client";

export function fetchUsers() {
  return apiRequest("/api/users");
}

export function createUser(payload) {
  return apiRequest("/api/users", {
    method: "POST",
    body: payload,
  });
}

export function updateUser(id, payload) {
  return apiRequest(`/api/users/${id}`, {
    method: "PATCH",
    body: payload,
  });
}

export function deleteUser(id) {
  return apiRequest(`/api/users/${id}`, {
    method: "DELETE",
  });
}
