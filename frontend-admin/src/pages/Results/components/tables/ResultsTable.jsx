// Results/components/tables/ResultsTable.jsx
import React from "react";
import {
  User,
  BookOpen,
  Gauge,
  Target,
  Clock,
  Trash2,
  Inbox,
  Swords,
  Dumbbell,
} from "lucide-react";
import { formatDateKh } from "../../../../utils/khmerText";

export default function ResultsTable({
  results = [],
  loading = false,
  language,
  onDelete,
  isLight = false,
  t = (text) => text,
}) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isLight
          ? "border-amber-200 bg-white"
          : "border-stone-700 bg-stone-900"
      }`}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[740px] border-collapse text-left text-[15px] leading-relaxed">
          <thead
            className={`border-b text-[13px] font-bold tracking-wide ${
              isLight
                ? "border-amber-300 bg-amber-100 text-amber-950"
                : "border-stone-700 bg-stone-800 text-stone-200"
            }`}
          >
            <tr>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-amber-400" />
                  <span>{t("dashboard.player")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-amber-400" />
                  <span>{t("results.lesson_or_challenge")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <Gauge className="h-3.5 w-3.5 text-amber-300" />
                  <span>WPM</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <Target className="h-3.5 w-3.5 text-emerald-300" />
                  <span>{t("dashboard.accuracy")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-stone-400" />
                  <span>{t("results.datetime")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5 text-right">
                <span className="inline-flex items-center justify-end gap-1.5">
                  <Trash2 className="h-3.5 w-3.5 text-rose-400" />
                  <span>{t("common.delete")}</span>
                </span>
              </th>
            </tr>
          </thead>

          <tbody
            className={isLight ? "divide-y divide-stone-100" : "divide-y divide-stone-800"}
          >
            {results.map((r) => {
              const isChallenge = r.mode === "challenge";
              const ModeIcon = isChallenge ? Swords : Dumbbell;

              return (
                <tr
                  key={r.id}
                  className={
                    isLight
                      ? "transition-colors hover:bg-stone-50"
                      : "transition-colors hover:bg-stone-800/40"
                  }
                >
                  <td className="px-4 py-3.5">
                    <div className={isLight ? "font-bold text-stone-900" : "font-bold text-white"}>
                      {r.player_name}
                    </div>
                    {r.player_title && (
                      <div className={isLight ? "text-xs text-stone-500" : "text-xs text-stone-400"}>
                        {r.player_title}
                      </div>
                    )}
                  </td>

                  <td className={isLight ? "px-4 py-3.5 text-stone-700" : "px-4 py-3.5 text-stone-300"}>
                    {r.lesson_title ? (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[13px] font-medium ${
                          isLight
                            ? "border-stone-200 bg-stone-100 text-stone-700"
                            : "border-stone-700/80 bg-stone-800/80 text-stone-200"
                        }`}
                      >
                        <BookOpen className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                        <span>{r.lesson_title}</span>
                      </span>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[13px] font-medium ${
                          isLight
                            ? "border-stone-200 bg-stone-100 text-stone-700"
                            : "border-stone-700/80 bg-stone-800/80 text-stone-200"
                        }`}
                      >
                        <ModeIcon className="h-3.5 w-3.5 text-amber-400" />
                        <span>
                          {t(
                            isChallenge
                              ? "dashboard.mode_challenge"
                              : "dashboard.mode_practice"
                          )}
                        </span>
                      </span>
                    )}
                  </td>

                  <td className={isLight ? "px-4 py-3.5 font-extrabold text-amber-700" : "px-4 py-3.5 font-extrabold text-amber-300"}>
                    {r.wpm}
                  </td>

                  <td className="px-4 py-3.5 tabular-nums">
                    <span
                      className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-[13px] font-bold ${
                        Number(r.accuracy) >= 90
                          ? isLight
                            ? "border-emerald-300 bg-emerald-100 text-emerald-700"
                            : "border-emerald-500/30 bg-emerald-500/15 text-emerald-300"
                          : Number(r.accuracy) >= 60
                            ? isLight
                              ? "border-amber-300 bg-amber-100 text-amber-700"
                              : "border-amber-500/30 bg-amber-500/15 text-amber-300"
                            : isLight
                              ? "border-rose-300 bg-rose-100 text-rose-700"
                              : "border-rose-500/30 bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      {r.accuracy}%
                    </span>
                  </td>

                  <td className={isLight ? "px-4 py-3.5 text-[13px] font-medium text-stone-600" : "px-4 py-3.5 text-[13px] font-medium text-stone-400"}>
                    {formatDateKh(r.created_at, language)}
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onDelete(r)}
                      className="inline-flex cursor-pointer items-center justify-center rounded-lg p-2 text-rose-400 transition-colors hover:bg-rose-500/15"
                      title={t("results.delete_title")}
                      aria-label={t("results.delete_title")}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              );
            })}

            {!loading && results.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-stone-400">
                  <div className="inline-flex flex-col items-center gap-2">
                    <Inbox className="h-6 w-6 text-stone-500" />
                    <span>{t("results.no_match")}</span>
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