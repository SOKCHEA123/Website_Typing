import React from "react";
import { Clock, FileText, Folder, Gauge, Pencil, Trash2 } from "lucide-react";
import ChallengeLevelBadge from "../ui/ChallengeLevelBadge";

export default function ChallengeTable({
  challenges = [],
  loading = false,
  isLight = false,
  language = "km",
  t = (text) => text,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div
        className={`rounded-2xl border p-8 text-center text-sm ${
          isLight
            ? "border-stone-200/80 bg-white text-stone-500"
            : "border-stone-800 bg-stone-900 text-stone-400"
        }`}
      >
        {t("common.loading")}
      </div>
    );
  }

  if (challenges.length === 0) {
    return (
      <div
        className={`rounded-2xl border border-dashed p-10 text-center text-sm ${
          isLight
            ? "border-stone-200 bg-white text-stone-500"
            : "border-stone-800 bg-stone-900 text-stone-400"
        }`}
      >
        {t("lessons.no_match")}
      </div>
    );
  }

  return (
    <div
      className={`overflow-x-auto rounded-2xl border ${
        isLight
          ? "border-stone-200/80 bg-white text-stone-900"
          : "border-stone-800 bg-stone-900 text-stone-100"
      }`}
    >
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead>
          <tr
            className={`border-b text-xs font-semibold uppercase tracking-wider ${
              isLight
                ? "border-stone-200/80 bg-stone-50/80 text-stone-500"
                : "border-stone-800 bg-stone-950/60 text-stone-400"
            }`}
          >
            <th className="w-12 px-4 py-3.5">#</th>
            <th className="px-4 py-3.5">{t("lessons.col_title")}</th>
            <th className="px-4 py-3.5">{t("lessons.col_level")}</th>
            <th className="px-4 py-3.5">{t("lessons.col_target")}</th>
            <th className="px-4 py-3.5">{t("lessons.duration_sec")}</th>
            <th className="px-4 py-3.5 text-right">{t("common.actions")}</th>
          </tr>
        </thead>

        <tbody
          className={`divide-y ${
            isLight ? "divide-stone-200/70" : "divide-stone-800/80"
          }`}
        >
          {challenges.map((item, idx) => (
            <tr
              key={item.id ?? idx}
              className={`transition ${
                isLight ? "hover:bg-stone-50/80" : "hover:bg-stone-800/40"
              }`}
            >
              <td
                className={`px-4 py-3.5 text-xs ${
                  isLight ? "text-stone-400" : "text-stone-500"
                }`}
              >
                {idx + 1}
              </td>

              <td className="px-4 py-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{item.title}</span>
                  {item.categoryName && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${
                        isLight
                          ? "border-stone-200 bg-stone-100 text-stone-600"
                          : "border-stone-700 bg-stone-800/80 text-stone-300"
                      }`}
                    >
                      <Folder className="h-3 w-3 text-amber-500" />
                      {item.categoryName}
                    </span>
                  )}
                </div>

                {item.description && (
                  <div
                    className={`mt-0.5 line-clamp-1 text-xs ${
                      isLight ? "text-stone-500" : "text-stone-400"
                    }`}
                  >
                    {item.description}
                  </div>
                )}

                {item.passage && (
                  <div
                    className={`mt-1 flex items-center gap-1.5 text-[11px] ${
                      isLight ? "text-stone-400" : "text-stone-500"
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0" />
                    <span className="line-clamp-1">{item.passage}</span>
                  </div>
                )}
              </td>

              <td className="px-4 py-3.5">
                <ChallengeLevelBadge
                  level={item.level}
                  isLight={isLight}
                  language={language}
                />
              </td>

              <td className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Gauge className="h-4 w-4 text-amber-500" />
                  {item.targetWpm} WPM
                </span>
              </td>

              <td className="px-4 py-3.5">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                    isLight ? "text-stone-600" : "text-stone-300"
                  }`}
                >
                  <Clock className="h-3.5 w-3.5 text-stone-400" />
                  {item.durationSec}s
                </span>
              </td>

              <td className="px-4 py-3.5 text-right">
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onEdit?.(item)}
                    title={t("common.edit")}
                    aria-label={t("common.edit")}
                    className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition ${
                      isLight
                        ? "border-stone-200 bg-white text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                        : "border-stone-700 bg-stone-950 text-stone-300 hover:bg-stone-800 hover:text-white"
                    }`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete?.(item)}
                    title={t("common.delete")}
                    aria-label={t("common.delete")}
                    className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition ${
                      isLight
                        ? "border-rose-200 bg-rose-50/70 text-rose-600 hover:bg-rose-100"
                        : "border-rose-500/30 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
                    }`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}