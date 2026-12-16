// Dashboard/utils/dashboardUtils.js
import { BookOpen, Gauge, Target, Award } from "lucide-react";

export function filterDashboardResults(results = [], timeRange = "all", now = new Date()) {
  const safeResults = Array.isArray(results) ? results : [];
  if (timeRange === "all") return safeResults;

  const cutoff = new Date(now);
  if (timeRange === "today") {
    cutoff.setHours(0, 0, 0, 0);
  } else if (timeRange === "week") {
    cutoff.setDate(cutoff.getDate() - 7);
  } else if (timeRange === "month") {
    cutoff.setDate(cutoff.getDate() - 30);
  } else {
    return safeResults;
  }

  return safeResults.filter((result) => {
    const createdAt = new Date(result?.created_at);
    return (
      Number.isFinite(createdAt.getTime()) &&
      createdAt >= cutoff &&
      createdAt <= now
    );
  });
}

export function computeDashboardStats(results = []) {
  const safeResults = Array.isArray(results) ? results : [];
  const getFiniteValues = (property) =>
    safeResults
      .map((result) => result?.[property])
      .filter(
        (value) =>
          (typeof value === "number" ||
            (typeof value === "string" && value.trim() !== "")) &&
          Number.isFinite(Number(value))
      )
      .map(Number);
  const wpmValues = getFiniteValues("wpm");
  const accuracyValues = getFiniteValues("accuracy");

  const topWpm = wpmValues.length
    ? Math.max(...wpmValues).toFixed(1)
    : "0.0";

  const avgWpm = wpmValues.length
    ? (
        wpmValues.reduce((total, value) => total + value, 0) /
        wpmValues.length
      ).toFixed(1)
    : "0.0";

  const avgAccuracy = accuracyValues.length
    ? (
        accuracyValues.reduce((total, value) => total + value, 0) /
        accuracyValues.length
      ).toFixed(1)
    : "0.0";

  return { topWpm, avgWpm, avgAccuracy };
}

export function buildStatCards({
  lessons = [],
  results = [],
  stats,
  t = (s) => s,
}) {
  const translate = typeof t === "function" ? t : (s) => s;
  const safeLessons = Array.isArray(lessons) ? lessons : [];
  const safeResults = Array.isArray(results) ? results : [];
  const { topWpm, avgWpm, avgAccuracy } = stats || computeDashboardStats(safeResults);
  const challengeCount = safeLessons.filter((l) => Boolean(l?.is_challenge)).length;

  return [
    {
      id: "total-lessons",
      label: translate("dashboard.total_lessons"),
      value: safeLessons.length,
      sub: `${challengeCount} ${translate("dashboard.challenges")}`,
      icon: BookOpen,
      accent: "text-amber-300 bg-amber-500/15 border-amber-500/30",
      lightAccent: "text-amber-700 bg-amber-100/80 border-amber-300/80",
    },
    {
      id: "top-wpm",
      label: translate("dashboard.highest_wpm"),
      value: `${topWpm} WPM`,
      sub: translate("dashboard.best_record"),
      icon: Award,
      accent: "text-rose-300 bg-rose-500/15 border-rose-500/30",
      lightAccent: "text-rose-700 bg-rose-100/80 border-rose-300/80",
    },
    {
      id: "avg-wpm",
      label: translate("dashboard.avg_wpm"),
      value: `${avgWpm} WPM`,
      sub: `${translate("common.from")} ${safeResults.length} ${translate("common.results_unit")}`,
      icon: Gauge,
      accent: "text-sky-300 bg-sky-500/15 border-sky-500/30",
      lightAccent: "text-sky-700 bg-sky-100/80 border-sky-300/80",
    },
    {
      id: "avg-accuracy",
      label: translate("dashboard.avg_accuracy"),
      value: `${avgAccuracy}%`,
      sub: translate("dashboard.accuracy_avg"),
      icon: Target,
      accent: "text-emerald-300 bg-emerald-500/15 border-emerald-500/30",
      lightAccent: "text-emerald-700 bg-emerald-100/80 border-emerald-300/80",
    },
  ];
}