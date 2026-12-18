import { apiRequest } from "./client";

function categoryPayload(payload) {
  return {
    name: String(payload.name || "").trim(),
    slug: String(payload.slug || "").trim() || null,
    description: String(payload.description || "").trim(),
  };
}

export function fetchCategories() {
  return apiRequest("/api/categories");
}

export function createCategory(payload) {
  return apiRequest("/api/categories", {
    method: "POST",
    body: categoryPayload(payload),
  });
}

export function updateCategory(id, payload) {
  return apiRequest(`/api/categories/${id}`, {
    method: "PUT",
    body: categoryPayload(payload),
  });
}

export function deleteCategory(id) {
  return apiRequest(`/api/categories/${id}`, {
    method: "DELETE",
  });
}
