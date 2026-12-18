import React, { useEffect, useState } from "react";
import {
  FileText,
  FolderOpen,
  Hash,
  Loader2,
  Pencil,
  PlusCircle,
  Save,
  X,
} from "lucide-react";
import { generateSlug } from "../utils/categoryHelpers";

export default function CategoryModal({
  isOpen,
  initialData = null,
  isLight = false,
  t,
  onClose,
  onSave,
  saving = false,
}) {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setName(initialData?.name || "");
    setSlug(initialData?.slug || "");
    setDescription(initialData?.description || "");
    setError("");
  }, [isOpen, initialData]);

  if (!isOpen) return null;
  const isEditing = Boolean(initialData);
  const HeaderIcon = isEditing ? Pencil : PlusCircle;

  function handleNameChange(value) {
    setName(value);
    if (!initialData?.slug) {
      setSlug(generateSlug(value));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError(t("categories.col_name"));
      return;
    }

    setError("");
    await onSave?.({
      id: initialData?.id,
      name: name.trim(),
      slug: (slug || generateSlug(name)).trim(),
      description: description.trim(),
    });
  }

  const fieldClass = `w-full rounded-xl border px-3.5 py-2.5 text-[15px] leading-relaxed outline-none transition-colors focus:border-primary-500 ${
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
        className={`w-full max-w-lg rounded-2xl border p-6 shadow-2xl ${
          isLight
            ? "border-primary-200/80 bg-white text-stone-900"
            : "border-primary-500/20 bg-stone-900 text-white"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              style={{
                backgroundColor: isLight
                  ? "#fffbeb"
                  : "rgba(245, 158, 11, 0.16)",
                color: isLight ? "#b45309" : "#fcd34d",
                borderColor: isLight
                  ? "#fde68a"
                  : "rgba(251, 191, 36, 0.3)",
              }}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary-300/70 bg-primary-50 text-primary-700 dark:border-primary-400/25 dark:bg-primary-500/15 dark:text-primary-300"
            >
              <HeaderIcon className="h-4 w-4" />
            </div>
            <h2 className="truncate text-lg font-bold">
              {isEditing ? t("categories.edit_title") : t("categories.add_new")}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors ${
              isLight
                ? "text-stone-500 hover:bg-stone-100 hover:text-stone-800"
                : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
            }`}
            aria-label={t("common.close")}
            title={t("common.close")}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label
              className={`mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold ${
                isLight ? "text-stone-700" : "text-stone-300"
              }`}
            >
              <FolderOpen
                style={{ color: isLight ? "#d97706" : "#fbbf24" }}
                className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400"
              />
              <span>{t("categories.col_name")} *</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="ឧទាហរណ៍៖ ព្យញ្ជនៈ និងស្រៈ"
              className={fieldClass}
            />
          </div>

          <div>
            <label
              className={`mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold ${
                isLight ? "text-stone-700" : "text-stone-300"
              }`}
            >
              <Hash
                style={{ color: isLight ? "#d97706" : "#fbbf24" }}
                className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400"
              />
              <span>Slug</span>
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="consonants-vowels"
              className={`${fieldClass} font-mono text-sm`}
            />
          </div>

          <div>
            <label
              className={`mb-1.5 flex items-center gap-1.5 text-[13px] font-semibold ${
                isLight ? "text-stone-700" : "text-stone-300"
              }`}
            >
              <FileText
                style={{ color: isLight ? "#d97706" : "#fbbf24" }}
                className="h-3.5 w-3.5 text-primary-600 dark:text-primary-400"
              />
              <span>{t("categories.col_description")}</span>
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={fieldClass}
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-[13px] font-medium text-rose-400"
            >
              {error}
            </p>
          )}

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
              {t("common.cancel")}
            </button>
            <button
              type="submit"
              disabled={saving}
              style={{
                backgroundColor: isLight ? "#d97706" : "#f59e0b",
                color: "#0c0a09",
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-primary-600 px-4 py-2 text-sm font-semibold text-stone-950 transition-colors hover:bg-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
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