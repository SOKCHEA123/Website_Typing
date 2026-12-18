import { apiRequest } from "./client";

export function fetchReports(period = "weekly") {
  const params = new URLSearchParams({ period });
  return apiRequest(`/api/reports?${params.toString()}`);
}
