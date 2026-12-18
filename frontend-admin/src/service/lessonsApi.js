import { apiRequest } from "./client";
import { toNFC } from "../utils/khmerText";

export function fetchLessons({
  isChallenge = null,
  level = "",
  search = "",
  categoryId = null,
} = {}) {
  const params = new URLSearchParams();
  if (isChallenge !== null && isChallenge !== undefined) {
    params.set("is_challenge", String(isChallenge));
  }
  if (level.trim()) {
    params.set("level", toNFC(level.trim()));
  }
  if (search.trim()) {
    params.set("search", toNFC(search.trim()));
  }
  if (categoryId !== null && categoryId !== undefined) {
    params.set("category_id", String(categoryId));
  }
  const query = params.toString() ? `?${params.toString()}` : "";
  return apiRequest(`/api/lessons${query}`);
}

export function createLesson(payload) {
  return apiRequest("/api/lessons", {
    method: "POST",
    body: {
      ...payload,
      title: toNFC(payload.title.trim()),
      level: toNFC(payload.level.trim()),
      content_text: toNFC(payload.content_text),
    },
  });
}

export function updateLesson(id, payload) {
  const cleanPayload = { ...payload };
  if (typeof cleanPayload.title === "string") {
    cleanPayload.title = toNFC(cleanPayload.title.trim());
  }
  if (typeof cleanPayload.level === "string") {
    cleanPayload.level = toNFC(cleanPayload.level.trim());
  }
  if (typeof cleanPayload.content_text === "string") {
    cleanPayload.content_text = toNFC(cleanPayload.content_text);
  }
  return apiRequest(`/api/lessons/${id}`, {
    method: "PUT",
    body: cleanPayload,
  });
}

export function deleteLesson(id) {
  return apiRequest(`/api/lessons/${id}`, {
    method: "DELETE",
  });
}