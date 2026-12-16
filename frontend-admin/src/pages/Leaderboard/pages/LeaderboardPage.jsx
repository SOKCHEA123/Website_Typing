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
  }, [mode, sortBy]);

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