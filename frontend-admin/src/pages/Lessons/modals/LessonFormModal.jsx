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
  categories = [],
  saving = false,
  onClose,
  onSubmit,
  isLight = false,
}) {
  const { t } = useLanguage();
  if (!open) return null;

  const isEditing = Boolean(editingLesson);
  const HeaderIcon = isEditing ? Pencil : PlusCircle;

  const selectClass = `w-full rounded-xl border px-3 py-2.5 text-sm outline-none transition-colors focus:border-amber-500 ${
    isLight
      ? "border-stone-200 bg-stone-50 text-stone-900"
      : "border-stone-700 bg-stone-800 text-white"
  }`;

  const inputClass = `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-amber-500 ${
    isLight
      ? "border-stone-200 bg-stone-50 text-stone-900 placeholder:text-stone-400"
      : "border-stone-700 bg-stone-800 text-white placeholder:text-stone-500"
  }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border p-6 shadow-2xl ${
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
              className={inputClass}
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
              className={inputClass}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {/* Row 1, Col 1: កម្រិត */}
            <label className="space-y-1.5 text-xs font-medium">
              <span>{t("កម្រិត")}</span>
              <select
                value={form.level || "Beginner"}
                onChange={(e) => setForm({ ...form, level: e.target.value })}
                className={selectClass}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </label>

            {/* Row 1, Col 2: ប្រភេទអត្ថបទ */}
            <label className="space-y-1.5 text-xs font-medium">
              <span>{t("ប្រភេទអត្ថបទ")}</span>
              <select
                value={form.category || "paragraph"}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className={selectClass}
              >
                <option value="words">{t("ពាក្យ")}</option>
                <option value="paragraph">{t("កថាខណ្ឌ")}</option>
                <option value="poem">{t("កំណាព្យ")}</option>
              </select>
            </label>

            {/* Row 2, Col 1: ប្រភេទមេរៀន (Category relationship) */}
            <label className="space-y-1.5 text-xs font-medium">
              <span>{t("lessons.topic_category")}</span>
              <select
                value={form.category_id ?? ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    category_id: e.target.value ? Number(e.target.value) : null,
                  })
                }
                className={selectClass}
              >
                <option value="">{t("lessons.uncategorized")}</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </label>

            {/* Row 2, Col 2: ល្បឿនគោលដៅ (WPM) */}
            <label className="space-y-1.5 text-xs font-medium">
              <span>{t("ល្បឿនគោលដៅ (WPM)")}</span>
              <input
                type="number"
                min={1}
                max={300}
                required
                value={form.target_wpm ?? 30}
                onChange={(e) => setForm({ ...form, target_wpm: e.target.value })}
                className={selectClass}
              />
            </label>

            {/* Row 3, Col 1: រយៈពេល (វិនាទី) */}
            <label className="space-y-1.5 text-xs font-medium">
              <span>{t("រយៈពេល (វិនាទី)")}</span>
              <input
                type="number"
                min={5}
                max={3600}
                required
                value={form.duration_seconds ?? 60}
                onChange={(e) =>
                  setForm({ ...form, duration_seconds: e.target.value })
                }
                className={selectClass}
              />
            </label>

            {/* Row 3, Col 2: កំណត់ជាវិញ្ញាសាប្រកួត */}
            <div className="flex items-end pb-1">
              <label
                className={`flex cursor-pointer items-center gap-2 text-sm ${
                  isLight ? "text-stone-700" : "text-stone-300"
                }`}
              >
                <input
                  type="checkbox"
                  checked={Boolean(form.is_challenge)}
                  onChange={(e) =>
                    setForm({ ...form, is_challenge: e.target.checked })
                  }
                  className="h-4 w-4 accent-amber-500"
                />
                <span>{t("កំណត់ជាវិញ្ញាសាប្រកួត")}</span>
              </label>
            </div>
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