import React from "react";
import { Edit3, Trash2, FolderOpen, Loader2 } from "lucide-react";

export default function CategoryTable({
  categories = [],
  loading = false,
  isLight = false,
  t,
  onEdit,
  onDelete,
  searchQuery = "",
}) {
  if (loading) {
    return (
      <div
        className={`flex items-center justify-center gap-2 rounded-2xl border p-8 text-[15px] ${
          isLight
            ? "border-primary-200/80 bg-white text-stone-600"
            : "border-primary-500/20 bg-stone-900 text-stone-300"
        }`}
      >
        <Loader2
          style={{ color: isLight ? "#d97706" : "#fbbf24" }}
          className="h-4 w-4 animate-spin text-primary-600 dark:text-primary-400"
        />
        <span>{t("common.loading")}</span>
      </div>
    );
  }

  if (!categories.length) {
    return (
      <div
        className={`rounded-2xl border p-10 text-center ${
          isLight
            ? "border-primary-200/70 bg-white text-stone-500"
            : "border-primary-500/20 bg-stone-900 text-stone-400"
        }`}
      >
        <FolderOpen
          style={{ color: isLight ? "#d97706" : "#fbbf24" }}
          className="mx-auto mb-2.5 h-8 w-8 text-primary-500/75 dark:text-primary-400/70"
        />
        <p className="text-[15px] font-medium">
          {searchQuery
            ? t("categories.no_match")
            : t("categories.subtitle")}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isLight
          ? "border-primary-200/80 bg-white"
          : "border-primary-500/20 bg-stone-900"
      }`}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[15px] leading-relaxed">
          <thead>
            <tr
              className={`border-b text-[13px] font-semibold uppercase tracking-wide ${
                isLight
                  ? "border-primary-200/70 bg-primary-50/90 text-primary-900"
                  : "border-primary-500/20 bg-primary-500/15 text-primary-200"
              }`}
            >
              <th className="px-5 py-4">#</th>
              <th className="px-5 py-4">{t("categories.col_name")}</th>
              <th className="px-4 py-3.5">{t("categories.col_description")}</th>
              <th className="px-4 py-3.5">{t("dashboard.total_lessons")}</th>
              <th className="px-4 py-3.5 text-right">{t("common.actions")}</th>
            </tr>
          </thead>

          <tbody
            className={`divide-y ${
              isLight ? "divide-stone-200/80" : "divide-stone-800"
            }`}
          >
            {categories.map((cat, idx) => (
              <tr
                key={cat.id || idx}
                className={`transition-colors ${
                  isLight
                    ? "hover:bg-primary-50/50"
                    : "hover:bg-primary-500/[0.06]"
                }`}
              >
                <td
                  style={{ color: isLight ? "#b45309" : "#fbbf24" }}
                  className="px-4 py-4 font-mono text-[13px] font-semibold text-primary-700/80 dark:text-primary-400/80"
                >
                  {idx + 1}
                </td>
                <td className="px-4 py-4">
                  <div
                    className={`text-[15px] font-semibold transition-colors ${
                      isLight ? "text-stone-900" : "text-white"
                    }`}
                  >
                    {cat.name}
                  </div>
                  {cat.slug && (
                    <div
                      style={{ color: isLight ? "#b45309" : "#fcd34d" }}
                      className="mt-0.5 text-[13px] text-primary-700/75 dark:text-primary-300/75"
                    >
                      /{cat.slug}
                    </div>
                  )}
                </td>
                <td
                  className={`max-w-md px-4 py-4 text-sm ${
                    isLight ? "text-stone-600" : "text-stone-300"
                  }`}
                >
                  {cat.description || "—"}
                </td>
                <td className="px-4 py-4">
                  <span
                    style={{
                      backgroundColor: isLight
                        ? "#fef3c7"
                        : "rgba(245, 158, 11, 0.2)",
                      color: isLight ? "#78350f" : "#fde68a",
                      borderColor: isLight
                        ? "#fcd34d"
                        : "rgba(251, 191, 36, 0.35)",
                    }}
                    className="inline-flex rounded-lg border border-primary-300 bg-primary-100/80 px-3 py-1 text-[13px] font-semibold text-primary-900 dark:border-primary-400/35 dark:bg-primary-500/20 dark:text-primary-200"
                  >
                    {cat.lessonCount ?? 0}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit?.(cat)}
                      style={{
                        backgroundColor: isLight
                          ? "#fffbeb"
                          : "rgba(245, 158, 11, 0.12)",
                        color: isLight ? "#b45309" : "#fcd34d",
                        borderColor: isLight
                          ? "#fde68a"
                          : "rgba(245, 158, 11, 0.28)",
                      }}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-primary-200/80 bg-primary-50/70 text-primary-700 transition-colors hover:bg-primary-100 dark:border-primary-500/25 dark:bg-primary-500/10 dark:text-primary-300 dark:hover:bg-primary-500/20"
                      title={t("common.edit")}
                      aria-label={t("common.edit")}
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete?.(cat)}
                      style={{
                        backgroundColor: isLight
                          ? "#fff1f2"
                          : "rgba(244, 63, 94, 0.12)",
                        color: isLight ? "#e11d48" : "#fda4af",
                        borderColor: isLight
                          ? "#fecdd3"
                          : "rgba(244, 63, 94, 0.28)",
                      }}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-rose-200/80 bg-rose-50/70 text-rose-600 transition-colors hover:bg-rose-100 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300 dark:hover:bg-rose-500/20"
                      title={t("common.delete")}
                      aria-label={t("common.delete")}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}