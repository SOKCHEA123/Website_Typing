// Lessons/components/tables/LessonTable.jsx
import React from "react";
import {
  BookOpen,
  FolderOpen,
  Signal,
  Gauge,
  Tag,
  SlidersHorizontal,
  Pencil,
  Trash2,
  Swords,
  Dumbbell,
  Loader2,
  Inbox,
} from "lucide-react";
import { useLanguage } from "../../../../translate";

export default function LessonTable({
  lessons = [],
  categories = [],
  loading = false,
  onEdit,
  onDelete,
  isLight = false,
}) {
  const { t } = useLanguage();

  if (loading) {
    return (
      <div
        className={`flex items-center justify-center gap-2 rounded-2xl border p-8 text-sm ${
          isLight
            ? "border-stone-200 bg-white text-stone-500"
            : "border-stone-800 bg-stone-900 text-stone-400"
        }`}
      >
        <Loader2 className="h-4 w-4 animate-spin text-amber-500" />
        <span>{t("common.loading")}</span>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-2xl border ${
        isLight
          ? "border-stone-200 bg-white"
          : "border-stone-800 bg-stone-900"
      }`}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead
            className={`text-xs uppercase ${
              isLight
                ? "bg-stone-50 text-stone-500"
                : "bg-stone-950/80 text-stone-400"
            }`}
          >
            <tr>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("lessons.col_title")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <FolderOpen className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("lessons.topic_category")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <Signal className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("lessons.col_level")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <Gauge className="h-3.5 w-3.5 text-amber-400" />
                  <span>WPM</span>
                </span>
              </th>
              <th className="px-4 py-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("dashboard.mode")}</span>
                </span>
              </th>
              <th className="px-4 py-3.5 text-right">
                <span className="inline-flex items-center justify-end gap-1.5">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-stone-400" />
                  <span>{t("common.actions")}</span>
                </span>
              </th>
            </tr>
          </thead>

          <tbody
            className={`divide-y ${
              isLight ? "divide-stone-200/80" : "divide-stone-800"
            }`}
          >
            {lessons.map((lesson) => {
              const isChallenge = Boolean(lesson.is_challenge);
              const TypeIcon = isChallenge ? Swords : Dumbbell;

              return (
                <tr
                  key={lesson.id}
                  className={`transition-colors ${
                    isLight ? "hover:bg-stone-50" : "hover:bg-stone-800/40"
                  }`}
                >
                  <td
                    className={`px-4 py-3.5 font-medium ${
                      isLight ? "text-stone-900" : "text-white"
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <BookOpen className="h-4 w-4 shrink-0 text-amber-500/80" />
                      <span>{lesson.title}</span>
                    </span>
                  </td>

                  <td
                    className={`px-4 py-3.5 ${
                      isLight ? "text-stone-600" : "text-stone-300"
                    }`}
                  >
                    {lesson.topic_category_name ||
                      categories.find(
                        (category) => category.id === lesson.category_id
                      )?.name ||
                      t("lessons.uncategorized")}
                  </td>

                  <td
                    className={`px-4 py-3.5 ${
                      isLight ? "text-stone-600" : "text-stone-300"
                    }`}
                  >
                    {lesson.level}
                  </td>

                  <td
                    className={`px-4 py-3.5 font-bold ${
                      isLight ? "text-amber-600" : "text-amber-300"
                    }`}
                  >
                    {lesson.target_wpm}
                  </td>

                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                        isChallenge
                          ? isLight
                            ? "border-amber-200 bg-amber-50 text-amber-800"
                            : "border-amber-500/30 bg-amber-500/15 text-amber-300"
                          : isLight
                            ? "border-stone-200 bg-stone-100 text-stone-700"
                            : "border-stone-700 bg-stone-800 text-stone-300"
                      }`}
                    >
                      <TypeIcon className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {t(
                          isChallenge
                            ? "lessons.challenge_arena"
                            : "dashboard.mode_practice"
                        )}
                      </span>
                    </span>
                  </td>

                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEdit?.(lesson)}
                        title={t("common.edit")}
                        aria-label={t("common.edit")}
                        className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                          isLight
                            ? "text-amber-600 hover:bg-amber-50"
                            : "text-amber-400 hover:bg-amber-500/15"
                        }`}
                      >
                        <Pencil className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onDelete?.(lesson)}
                        title={t("common.delete")}
                        aria-label={t("common.delete")}
                        className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors ${
                          isLight
                            ? "text-rose-600 hover:bg-rose-50"
                            : "text-rose-400 hover:bg-rose-500/15"
                        }`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {lessons.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className={`px-4 py-10 text-center ${
                    isLight ? "text-stone-500" : "text-stone-400"
                  }`}
                >
                  <div className="inline-flex flex-col items-center gap-2">
                    <Inbox className="h-6 w-6 text-stone-500" />
                    <span>{t("lessons.no_match")}</span>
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