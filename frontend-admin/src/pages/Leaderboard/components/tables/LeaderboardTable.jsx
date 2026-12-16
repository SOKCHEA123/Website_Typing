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

function RankBadge({ rank, isLight }) {
  if (rank === 1) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tabular-nums ${
          isLight
            ? "border-amber-300 bg-amber-100/90 text-amber-800 shadow-xs"
            : "border-amber-400/40 bg-amber-400/15 text-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.14)]"
        }`}
      >
        <Trophy className="h-4 w-4 shrink-0" />
        <span>#{rank}</span>
      </span>
    );
  }

  if (rank === 2) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tabular-nums ${
          isLight
            ? "border-slate-300 bg-slate-100 text-slate-700"
            : "border-stone-400/30 bg-stone-300/15 text-stone-200"
        }`}
      >
        <Medal className="h-4 w-4 shrink-0" />
        <span>#{rank}</span>
      </span>
    );
  }

  if (rank === 3) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold tabular-nums ${
          isLight
            ? "border-orange-300 bg-orange-100/90 text-orange-800"
            : "border-orange-500/30 bg-orange-500/15 text-orange-300"
        }`}
      >
        <Medal className="h-4 w-4 shrink-0" />
        <span>#{rank}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tabular-nums ${
        isLight
          ? "border-stone-200 bg-stone-100 text-stone-600"
          : "border-stone-700/70 bg-stone-800/90 text-stone-400"
      }`}
    >
      #{rank}
    </span>
  );
}

export default function LeaderboardTable({
  rows = [],
  loading = false,
  language,
  t,
  isLight = false,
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
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isLight
          ? "border-stone-200/80 bg-white text-stone-900"
          : "border-stone-800 bg-stone-900 text-stone-100"
      }`}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr
              className={`border-b text-[13px] font-bold tracking-normal ${
                isLight
                  ? "border-stone-200/80 bg-stone-50/90 text-stone-600"
                  : "border-stone-800 bg-stone-950/80 text-stone-300"
              }`}
            >
              {columns.map((col) => {
                const Icon = col.icon;
                return (
                  <th key={col.key} className="px-4 py-3.5 whitespace-nowrap">
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4 shrink-0 opacity-80" />
                      <span>{col.label}</span>
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody
            className={`divide-y ${
              isLight ? "divide-stone-100" : "divide-stone-800/80"
            }`}
          >
            {loading &&
              rows.length === 0 &&
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={`skeleton-${idx}`} className="animate-pulse">
                  {Array.from({ length: 6 }).map((__, cIdx) => (
                    <td key={cIdx} className="px-4 py-4">
                      <div
                        className={`h-4 rounded-lg ${
                          isLight ? "bg-stone-100" : "bg-stone-800"
                        } ${cIdx === 1 ? "w-32" : "w-16"}`}
                      />
                    </td>
                  ))}
                </tr>
              ))}

            {!loading &&
              rows.map((row) => {
                const isTopOne = row.rank === 1;

                return (
                  <tr
                    key={row.id}
                    className={`transition-colors ${
                      isTopOne
                        ? isLight
                          ? "bg-amber-50/50 hover:bg-amber-50/90"
                          : "bg-amber-500/[0.04] hover:bg-amber-500/[0.08]"
                        : isLight
                          ? "hover:bg-stone-50"
                          : "hover:bg-stone-800/45"
                    }`}
                  >
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <RankBadge rank={row.rank} isLight={isLight} />
                    </td>

                    <td
                      className={`px-4 py-3.5 text-[15px] font-semibold whitespace-nowrap ${
                        isLight ? "text-stone-900" : "text-white"
                      }`}
                    >
                      {row.name}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap">
                      {row.title ? (
                        <span
                          className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium ${
                            isLight
                              ? "border-stone-200/80 bg-stone-100/80 text-stone-700"
                              : "border-stone-700/60 bg-stone-800/60 text-stone-300"
                          }`}
                        >
                          {row.title}
                        </span>
                      ) : (
                        <span className="text-xs text-stone-500">—</span>
                      )}
                    </td>

                    <td
                      className={`px-4 py-3.5 text-[15px] font-bold whitespace-nowrap tabular-nums ${
                        isLight ? "text-amber-700" : "text-amber-300"
                      }`}
                    >
                      {row.wpm}
                    </td>

                    <td className="px-4 py-3.5 whitespace-nowrap tabular-nums">
                      <span
                        className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-semibold ${
                          isLight
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-emerald-500/10 text-emerald-300"
                        }`}
                      >
                        {row.accuracy}%
                      </span>
                    </td>

                    <td
                      className={`px-4 py-3.5 text-xs whitespace-nowrap ${
                        isLight ? "text-stone-600" : "text-stone-400"
                      }`}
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
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${
                        isLight
                          ? "border-stone-200 bg-stone-50 text-stone-400"
                          : "border-stone-800 bg-stone-950 text-stone-500"
                      }`}
                    >
                      <Trophy className="h-5 w-5" />
                    </div>
                    <p
                      className={`text-sm font-medium ${
                        isLight ? "text-stone-500" : "text-stone-400"
                      }`}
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