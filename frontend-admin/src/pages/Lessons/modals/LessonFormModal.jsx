// Lessons/modals/LessonFormModal.jsx
import React from "react";
import {
  BookOpen,
  FileText,
  Pencil,
  PlusCircle,
  Save,
  Loader2,
  X,
} from "lucide-react";
import { useLanguage } from "../../../translate";

export default function LessonFormModal({
  open,
  editingLesson,
  form,
  setForm,
  saving = false,
  onClose,
  onSubmit,
  isLight = false,
}) {
  const { t } = useLanguage();
  if (!open) return null;

  const isEditing = Boolean(editingLesson);
  const HeaderIcon = isEditing ? Pencil : PlusCircle;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${
          isLight
            ? "border-stone-200 bg-white text-stone-900"
            : "border-stone-800 bg-stone-900 text-white"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                isLight
                  ? "border-amber-200 bg-amber-50 text-amber-700"
                  : "border-amber-400/25 bg-amber-500/15 text-amber-300"
              }`}
            >
              <HeaderIcon className="h-4 w-4" />
            </div>
            <h3 className="truncate text-base font-semibold">
              {isEditing ? t("lessons.edit_title") : t("lessons.add_new")}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            title={t("common.close")}
            className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors ${
              isLight
                ? "text-stone-500 hover:bg-stone-100 hover:text-stone-800"
                : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <div>
            <label
              className={`mb-1.5 flex items-center gap-1.5 text-xs font-medium ${
                isLight ? "text-stone-700" : "text-stone-300"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-500" />
              <span>{t("lessons.col_title")}</span>
            </label>
            <input
              type="text"
              value={form.title ?? ""}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder={t("lessons.example_title")}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-amber-500 ${
                isLight
                  ? "border-stone-200 bg-stone-50 text-stone-900 placeholder:text-stone-400"
                  : "border-stone-700 bg-stone-800 text-white placeholder:text-stone-500"
              }`}
            />
          </div>

          <div>
            <label
              className={`mb-1.5 flex items-center gap-1.5 text-xs font-medium ${
                isLight ? "text-stone-700" : "text-stone-300"
              }`}
            >
              <FileText className="h-3.5 w-3.5 text-amber-500" />
              <span>{t("lessons.passage_label")}</span>
            </label>
            <textarea
              rows={4}
              value={form.content_text ?? ""}
              onChange={(e) =>
                setForm({ ...form, content_text: e.target.value })
              }
              placeholder={t("lessons.passage_placeholder")}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-amber-500 ${
                isLight
                  ? "border-stone-200 bg-stone-50 text-stone-900 placeholder:text-stone-400"
                  : "border-stone-700 bg-stone-800 text-white placeholder:text-stone-500"
              }`}
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
                isLight
                  ? "text-stone-600 hover:bg-stone-100"
                  : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
              }`}
            >
              <X className="h-4 w-4" />
              <span>{t("common.cancel")}</span>
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>{saving ? t("common.saving") : t("common.save")}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}