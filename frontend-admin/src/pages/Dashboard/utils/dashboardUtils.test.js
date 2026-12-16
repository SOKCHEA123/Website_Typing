import {
  computeDashboardStats,
  filterDashboardResults,
} from "./dashboardUtils";
import { MOCK_DASHBOARD_DATA } from "../data/mockDashboardData";

test("ignores invalid metrics when calculating dashboard averages", () => {
  expect(
    computeDashboardStats([
      { wpm: "50", accuracy: 100 },
      { wpm: 10, accuracy: 90 },
      { wpm: "invalid", accuracy: null },
    ])
  ).toEqual({
    topWpm: "50.0",
    avgWpm: "30.0",
    avgAccuracy: "95.0",
  });
});

test("filters results by local day, week, and month", () => {
  const now = new Date(2026, 11, 15, 12);
  const dateAtOffset = (days) => {
    const date = new Date(now);
    date.setDate(date.getDate() - days);
    return date.toISOString();
  };
  const results = [
    { id: 1, created_at: dateAtOffset(0) },
    { id: 2, created_at: dateAtOffset(5) },
    { id: 3, created_at: dateAtOffset(20) },
    { id: 4, created_at: dateAtOffset(40) },
    { id: 5, created_at: dateAtOffset(-1) },
  ];

  expect(
    filterDashboardResults(results, "today", now).map(({ id }) => id)
  ).toEqual([1]);
  expect(
    filterDashboardResults(results, "week", now).map(({ id }) => id)
  ).toEqual([1, 2]);
  expect(
    filterDashboardResults(results, "month", now).map(({ id }) => id)
  ).toEqual([1, 2, 3]);
});

test("calculates statistics from development sample data", () => {
  expect(computeDashboardStats(MOCK_DASHBOARD_DATA.results)).toEqual({
    topWpm: "61.8",
    avgWpm: "58.2",
    avgAccuracy: "97.3",
  });
});
