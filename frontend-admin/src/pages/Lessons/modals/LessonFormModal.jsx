// Lessons/modals/LessonFormModal.jsx
import React from "react";
import { X } from "lucide-react";
import { useLanguage } from "../../../translate"; // កែ path តាមទីតាំងពិត

export default function LessonFormModal({
  open,
  editingLesson,
  form,
  setForm,
  saving,
  onClose,
  onSubmit,
}) {
  const { t } = useLanguage();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg rounded-2xl border border-stone-800 bg-stone-900 p-6">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-white">
            {editingLesson ? t("កែប្រែមេរៀន") : t("បន្ថែមមេរៀនថ្មី")}
          </h3>
          <button onClick={onClose} className="text-stone-400 hover:text-stone-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder={t("ចំណងជើងមេរៀន")}
            className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-sm text-white"
          />
          <textarea
            rows={4}
            value={form.content_text}
            onChange={(e) => setForm({ ...form, content_text: e.target.value })}
            placeholder={t("អត្ថបទមេរៀនខ្មែរ Unicode...")}
            className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-sm text-white"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg px-4 py-2 text-sm text-stone-400 hover:bg-stone-800"
            >
              {t("បោះបង់")}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-medium text-stone-950 disabled:opacity-50"
            >
              {saving ? t("កំពុងរក្សាទុក...") : t("រក្សាទុក")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}