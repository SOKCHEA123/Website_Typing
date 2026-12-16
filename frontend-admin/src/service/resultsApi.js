import { apiRequest } from "./client";
import { toNFC } from "../utils/khmerText";

export function fetchResults({ mode = "", playerName = "", limit = 100 } = {}) {
  const params = new URLSearchParams();
  if (mode && mode !== "all") {
    params.set("mode", mode);
  }
  if (playerName.trim()) {
    params.set("player_name", toNFC(playerName.trim()));
  }
  params.set("limit", String(limit));
  return apiRequest(`/api/results?${params.toString()}`);
}

export function deleteResult(id) {
  return apiRequest(`/api/results/${id}`, {
    method: "DELETE",
  });
}