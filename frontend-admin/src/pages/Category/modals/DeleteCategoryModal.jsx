import React from "react";
import { AlertTriangle, Loader2, Trash2, X } from "lucide-react";

export default function DeleteCategoryModal({
  isOpen = false,
  category = null,
  loading = false,
  isLight = false,
  t = (text) => text,
  onClose,
  onConfirm,
}) {
  if (!isOpen || !category) return null;

  const lessonCount = Number(
    category.lessons_count ?? category.lessonCount ?? category.lessonsCount ?? 0
  );
  const hasLessons = lessonCount > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-category-title"
      onClick={(e) => {
        if (!loading && e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${
          isLight
            ? "border-stone-200 bg-white text-stone-900"
            : "border-stone-800 bg-stone-900 text-stone-100"
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              style={{
                backgroundColor: isLight
                  ? "#fef2f2"
                  : "rgba(239, 68, 68, 0.16)",
                color: isLight ? "#dc2626" : "#fca5a5",
                borderColor: isLight
                  ? "#fecaca"
                  : "rgba(248, 113, 113, 0.3)",
              }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
            >
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h3
                id="delete-category-title"
                className="truncate text-base font-bold leading-snug"
              >
                {t("categories.delete_title") || "បញ្ជាក់ការលុបប្រភេទមេរៀន"}
              </h3>
              <p
                className={`mt-0.5 text-xs ${
                  isLight ? "text-stone-500" : "text-stone-400"
                }`}
              >
                {t("common.cannot_undo") || "សកម្មភាពនេះមិនអាចត្រឡប់ក្រោយបានទេ"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition disabled:opacity-50 ${
              isLight
                ? "text-stone-400 hover:bg-stone-100 hover:text-stone-700"
                : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
            }`}
            aria-label={t("common.close") || "បិទ"}
            title={t("common.close") || "បិទ"}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className={`mt-4 rounded-xl border p-3.5 text-sm leading-relaxed ${
            isLight
              ? "border-stone-200/80 bg-stone-50/80 text-stone-800"
              : "border-stone-800 bg-stone-950/60 text-stone-200"
          }`}
        >
          <div className="text-[15px] font-semibold">{category.name}</div>
          {category.slug && (
            <div
              className={`mt-0.5 font-mono text-xs ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              /{category.slug}
            </div>
          )}
          <div
            className={`mt-2 text-xs ${
              isLight ? "text-stone-600" : "text-stone-300"
            }`}
          >
            {t("categories.total_lessons") || "មេរៀនសរុប"}:{" "}
            <strong className={isLight ? "text-stone-900" : "text-white"}>
              {lessonCount} {t("dashboard.lessons") || "មេរៀន"}
            </strong>
          </div>
        </div>

        {hasLessons && (
          <div
            className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
              isLight
                ? "border-amber-200 bg-amber-50 text-amber-900"
                : "border-amber-500/30 bg-amber-500/10 text-amber-200"
            }`}
          >
            {t("categories.delete_warning", { count: lessonCount }) ||
              `ប្រភេទមេរៀននេះកំពុងមាន ${lessonCount} មេរៀនជាប់ពាក់ព័ន្ធ។ សូមពិនិត្យឲ្យច្បាស់មុនពេលលុប ដើម្បីកុំឲ្យប៉ះពាល់ដល់ការបង្ហាញមេរៀន។`}
          </div>
        )}

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className={`cursor-pointer rounded-xl border px-4 py-2 text-sm font-medium transition disabled:opacity-50 ${
              isLight
                ? "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                : "border-stone-700 bg-stone-950 text-stone-300 hover:bg-stone-800"
            }`}
          >
            {t("common.cancel") || "បោះបង់"}
          </button>

          <button
            type="button"
            onClick={() => onConfirm?.(category)}
            disabled={loading}
            style={{
              backgroundColor: "#dc2626",
              color: "#ffffff",
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
            <span>
              {loading
                ? t("common.deleting") || "កំពុងលុប..."
                : t("common.delete") || "លុបចេញ"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}