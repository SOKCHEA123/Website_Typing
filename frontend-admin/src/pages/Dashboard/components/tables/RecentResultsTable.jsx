// Dashboard/components/tables/RecentResultsTable.jsx
import React from "react";
import {
  History,
  User,
  Layers,
  Gauge,
  Target,
  Calendar,
  ArrowRight,
} from "lucide-react";
import RecentResultsEmpty from "./RecentResultsEmpty";
import RecentResultsTableRow from "./RecentResultsTableRow";
import TableSkeleton from "../ui/TableSkeleton";

export default function RecentResultsTable({
  results = [],
  loading = false,
  language,
  onViewAll,
  t,
  isLight = false,
}) {
  const columns = [
    { key: "player", label: t("dashboard.player"), icon: User },
    { key: "mode", label: t("dashboard.mode"), icon: Layers },
    { key: "wpm", label: "WPM", icon: Gauge },
    { key: "accuracy", label: t("dashboard.accuracy"), icon: Target },
    { key: "date", label: t("dashboard.date"), icon: Calendar },
  ];

  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isLight
          ? "border-stone-200/80 bg-white text-stone-900"
          : "border-stone-800 bg-stone-900 text-stone-100"
      }`}
    >
      <div
        className={`flex items-center justify-between gap-3 border-b px-5 py-4 ${
          isLight ? "border-stone-200/80 bg-stone-50/40" : "border-stone-800"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-xl border ${
              isLight
                ? "border-amber-300/70 bg-amber-100/80 text-amber-700"
                : "border-amber-400/25 bg-amber-500/15 text-amber-300"
            }`}
          >
            <History className="h-4 w-4" />
          </span>
          <h3
            className={`text-[15px] font-bold tracking-tight ${
              isLight ? "text-stone-900" : "text-amber-200"
            }`}
          >
            {t("dashboard.recent_results")}
          </h3>
        </div>

        {onViewAll && (
          <button
            type="button"
            onClick={onViewAll}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition active:scale-95 ${
              isLight
                ? "text-amber-700 hover:bg-amber-100/70"
                : "text-amber-400 hover:bg-amber-500/10 hover:text-amber-300"
            }`}
          >
            <span>{t("dashboard.view_all")}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr
              className={`border-b text-[13px] font-bold tracking-normal ${
                isLight
                  ? "border-stone-200/80 bg-stone-50/90 text-stone-600"
                  : "border-stone-800 bg-stone-950/70 text-stone-300"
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
            {loading && results.length === 0 && (
              <TableSkeleton columnCount={columns.length} isLight={isLight} />
            )}

            {!loading &&
              results.slice(0, 8).map((result) => (
                <RecentResultsTableRow
                  key={result.id}
                  result={result}
                  language={language}
                  t={t}
                  isLight={isLight}
                />
              ))}

            {!loading && results.length === 0 && (
              <RecentResultsEmpty t={t} isLight={isLight} />
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}