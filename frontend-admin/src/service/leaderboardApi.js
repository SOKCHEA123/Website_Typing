import { apiRequest } from "./client";
import { toNFC } from "../utils/khmerText";

export function fetchLeaderboard({
  mode = "all",
  sortBy = "wpm",
  search = "",
  limit = 50,
} = {}) {
  const params = new URLSearchParams();
  params.set("mode", mode);
  params.set("sort_by", sortBy);
  params.set("limit", String(limit));
  if (search.trim()) {
    params.set("search", toNFC(search.trim()));
  }
  return apiRequest(`/api/leaderboard?${params.toString()}`);
}