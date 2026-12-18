// Leaderboard/components/tables/LeaderboardTable.jsx
import React from "react";
import {
  Trophy,
  Medal,
  Hash,
  User,
  Award,
  Gauge,
  Target,
  Calendar,
} from "lucide-react";
import { formatDateKh } from "../../../../utils/khmerText";

function RankBadge({ rank }) {
  if (rank === 1) {
    return (
      <span
        style={{
          backgroundColor: "#fef3c7",
          color: "#92400e",
          borderColor: "#f59e0b",
        }}
        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tabular-nums"
      >
        <Trophy className="h-3.5 w-3.5 shrink-0" />
        <span>#{rank}</span>
      </span>
    );
  }

  if (rank === 2) {
    return (
      <span
        style={{
          backgroundColor: "#f1f5f9",
          color: "#334155",
          borderColor: "#cbd5e1",
        }}
        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tabular-nums"
      >
        <Medal className="h-3.5 w-3.5 shrink-0" />
        <span>#{rank}</span>
      </span>
    );
  }

  if (rank === 3) {
    return (
      <span
        style={{
          backgroundColor: "#ffedd5",
          color: "#9a3412",
          borderColor: "#fdba74",
        }}
        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tabular-nums"
      >
        <Medal className="h-3.5 w-3.5 shrink-0" />
        <span>#{rank}</span>
      </span>
    );
  }

  return (
    <span
      style={{
        backgroundColor: "#f5f5f4",
        color: "#57534e",
        borderColor: "#e7e5e4",
      }}
      className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tabular-nums"
    >
      #{rank}
    </span>
  );
}

function getAccuracyStyle(acc) {
  const value = Number(acc) || 0;
  if (value >= 90) {
    return {
      backgroundColor: "#dcfce7",
      color: "#15803d",
      borderColor: "#86efac",
    };
  }
  if (value >= 60) {
    return {
      backgroundColor: "#fef3c7",
      color: "#b45309",
      borderColor: "#fcd34d",
    };
  }
  return {
    backgroundColor: "#ffe4e6",
    color: "#be123c",
    borderColor: "#fda4af",
  };
}

export default function LeaderboardTable({
  rows = [],
  loading = false,
  language,
  isLight = false,
  t = (text) => text,
}) {
  const columns = [
    { key: "rank", label: t("លំដាប់"), icon: Hash },
    { key: "name", label: t("ឈ្មោះអ្នកលេង"), icon: User },
    { key: "title", label: t("ងារ"), icon: Award },
    { key: "wpm", label: "WPM", icon: Gauge },
    { key: "accuracy", label: "Accuracy", icon: Target },
    { key: "date", label: t("កាលបរិច្ឆេទ"), icon: Calendar },
  ];

  return (
    <div
      style={{
        backgroundColor: isLight ? "#ffffff" : "#1c1917",
        borderColor: isLight ? "#fde68a" : "#44403c",
      }}
      className="overflow-hidden rounded-2xl border border-primary-200 bg-white shadow-sm"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[740px] border-collapse text-left text-[15px] leading-relaxed">
          <thead>
            <tr
              style={{
                backgroundColor: "#fef3c7",
                borderColor: "#fcd34d",
                color: "#78350f",
              }}
              className="border-b border-primary-300 bg-primary-100 text-[13px] font-bold tracking-wide text-primary-950"
            >
              {columns.map((col) => {
                const Icon = col.icon;
                return (
                  <th key={col.key} className="whitespace-nowrap px-5 py-3.5">
                    <span className="inline-flex items-center gap-2">
                      <Icon
                        style={{ color: "#b45309" }}
                        className="h-4 w-4 shrink-0 text-primary-700"
                      />
                      <span>{col.label}</span>
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody style={{ borderColor: "#f5f5f4" }} className="divide-y divide-stone-100">
            {loading &&
              rows.length === 0 &&
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={`skeleton-${idx}`} className="animate-pulse">
                  {Array.from({ length: 6 }).map((__, cIdx) => (
                    <td key={cIdx} className="px-5 py-4">
                      <div
                        className={`h-4 rounded-lg bg-stone-100 ${
                          cIdx === 1 ? "w-32" : "w-16"
                        }`}
                      />
                    </td>
                  ))}
                </tr>
              ))}

            {!loading &&
              rows.map((row, idx) => {
                const rankValue = row.rank ?? idx + 1;
                const isTopOne = rankValue === 1;
                const accStyle = getAccuracyStyle(row.accuracy);

                return (
                  <tr
                    key={row.id ?? row.user_id ?? idx}
                    style={{
                      backgroundColor: isTopOne
                        ? isLight
                          ? "rgba(254, 243, 199, 0.25)"
                          : "rgba(245, 158, 11, 0.10)"
                        : isLight
                          ? "#ffffff"
                          : "#1c1917",
                    }}
                    className={isLight ? "transition-colors hover:bg-stone-50" : "transition-colors hover:bg-stone-800"}
                  >
                    <td className="whitespace-nowrap px-5 py-3.5">
                      <RankBadge rank={rankValue} />
                    </td>

                    <td
                      style={{ color: isLight ? "#1c1917" : "#fafaf9" }}
                      className="whitespace-nowrap px-5 py-3.5 text-[15px] font-bold"
                    >
                      {row.name}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5">
                      {row.title ? (
                        <span
                          style={{
                            backgroundColor: isLight ? "#f5f5f4" : "#292524",
                            color: isLight ? "#44403c" : "#e7e5e4",
                            borderColor: isLight ? "#e7e5e4" : "#57534e",
                          }}
                          className="inline-flex items-center rounded-lg border px-2.5 py-1 text-[13px] font-medium"
                        >
                          {row.title}
                        </span>
                      ) : (
                        <span className="text-[13px] text-stone-400">—</span>
                      )}
                    </td>

                    <td
                      style={{ color: "#b45309" }}
                      className="whitespace-nowrap px-5 py-3.5 text-[15px] font-extrabold tabular-nums"
                    >
                      {row.wpm}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3.5 tabular-nums">
                      <span
                        style={accStyle}
                        className="inline-flex items-center rounded-lg border px-2.5 py-1 text-[13px] font-bold"
                      >
                        {row.accuracy}%
                      </span>
                    </td>

                    <td
                      style={{ color: isLight ? "#57534e" : "#d6d3d1" }}
                      className="whitespace-nowrap px-5 py-3.5 text-[13px] font-medium"
                    >
                      {formatDateKh(row.created_at, language)}
                    </td>
                  </tr>
                );
              })}

            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center">
                  <div className="mx-auto flex max-w-xs flex-col items-center gap-2">
                    <div
                      style={{
                        backgroundColor: "#fffbeb",
                        color: "#d97706",
                        borderColor: "#fde68a",
                      }}
                      className="flex h-10 w-10 items-center justify-center rounded-2xl border"
                    >
                      <Trophy className="h-5 w-5" />
                    </div>
                    <p
                      style={{ color: "#78716c" }}
                      className="text-[15px] font-medium"
                    >
                      {t("មិនទាន់មានទិន្នន័យលើ Leaderboard ទេ។")}
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
} 