// Leaderboard/pages/LeaderboardPage.jsx
import React, { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { fetchLeaderboard } from "../../../service/leaderboardApi";
import { useLanguage } from "../../../translate";

import LeaderboardHeader from "../components/ui/LeaderboardHeader";
import LeaderboardFilterBar from "../components/ui/LeaderboardFilterBar";
import LeaderboardTable from "../components/tables/LeaderboardTable";
import ErrorAlert from "../shared/ErrorAlert";

export default function LeaderboardPage({ theme = "dark" }) {
  const { language, t } = useLanguage();
  const isLight = theme === "light";

  const [rows, setRows] = useState([]);
  const [mode, setMode] = useState("all");
  const [sortBy, setSortBy] = useState("wpm");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBoard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchLeaderboard({ mode, sortBy, search, limit: 50 });
      setRows(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || t("មិនអាចទាញតារាងចំណាត់ថ្នាក់បានទេ។"));
    } finally {
      setLoading(false);
    }
  }, [mode, sortBy, search, t]);

  useEffect(() => {
    loadBoard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, sortBy]);

  const top3 = rows.slice(0, 3);
  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="space-y-6">
      <LeaderboardHeader
        title={t("តារាងចំណាត់ថ្នាក់ (Leaderboard)")}
        subtitle={t("បញ្ជីអ្នកវាយអក្សរខ្មែរដែលលឿន និងត្រឹមត្រូវបំផុត")}
        isLight={isLight}
        action={
          <button
            type="button"
            onClick={loadBoard}
            disabled={loading}
            className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${
              isLight
                ? "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                : "border-stone-700 bg-stone-900 text-stone-200 hover:border-stone-600 hover:bg-stone-800"
            }`}
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin text-amber-400" : ""}`}
            />
            <span>{t("ផ្ទុកឡើងវិញ")}</span>
          </button>
        }
      />

      <LeaderboardFilterBar
        mode={mode}
        onModeChange={setMode}
        sortBy={sortBy}
        onSortChange={setSortBy}
        search={search}
        onSearchChange={setSearch}
        onSearchSubmit={loadBoard}
        t={t}
        isLight={isLight}
      />

      <ErrorAlert
        message={error}
        onRetry={loadBoard}
        onClose={() => setError("")}
        t={t}
        isLight={isLight}
      />

      {!loading && top3.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-3">
          {top3.map((row, idx) => (
            <div
              key={row.id ?? idx}
              className={`relative overflow-hidden rounded-2xl border p-5 transition hover:-translate-y-0.5 ${
                idx === 0
                  ? "border-amber-400/50 bg-gradient-to-br from-amber-500/15 via-stone-900 to-stone-950 shadow-lg shadow-amber-500/10"
                  : isLight
                    ? "border-stone-200 bg-white shadow-sm"
                    : "border-stone-800 bg-stone-900"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  #{idx + 1}
                </span>
                <span className="text-2xl">{medals[idx]}</span>
              </div>
              <div
                className="mt-2 truncate text-lg font-bold"
                style={{ color: isLight ? "#1c1917" : "#fafaf9" }}
              >
                {row.username || row.name || row.email || "Player"}
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-stone-800/60 pt-3">
                <span className="text-2xl font-black text-amber-400">
                  {Math.round(Number(row.wpm) || 0)} <span className="text-xs font-semibold">WPM</span>
                </span>
                <span className="text-xs font-semibold text-emerald-400">
                  {Math.round(Number(row.accuracy) || 0)}% Acc
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      <LeaderboardTable
        rows={rows}
        loading={loading}
        language={language}
        t={t}
        isLight={isLight}
      />
    </div>
  );
}