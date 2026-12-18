import React, { useEffect, useState } from "react";
import {
  AlignLeft,
  Clock,
  FileText,
  Folder,
  Gauge,
  Save,
  Swords,
  Type,
  X,
} from "lucide-react";
import { validateChallengePayload } from "../utils/challengeHelpers";

export default function ChallengeModal({
  isOpen = false,
  initialData = null,
  categories = [],
  isLight = false,
  language = "km",
  saving = false,
  t = (text) => text,
  onClose,
  onSave,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [level, setLevel] = useState("medium");
  const [categoryId, setCategoryId] = useState("");
  const [targetWpm, setTargetWpm] = useState(40);
  const [durationSec, setDurationSec] = useState(60);
  const [passage, setPassage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    setTitle(initialData?.title ?? "");
    setDescription(initialData?.description ?? "");
    setLevel(initialData?.level ?? "medium");
    setCategoryId(
      initialData?.categoryId !== undefined && initialData?.categoryId !== null
        ? String(initialData.categoryId)
        : ""
    );
    setTargetWpm(initialData?.targetWpm ?? 40);
    setDurationSec(initialData?.durationSec ?? 60);
    setPassage(initialData?.passage ?? "");
    setError("");
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const selectedCategory = categories.find(
    (cat) => String(cat.id) === String(categoryId)
  );

  function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      ...(initialData?.id ? { id: initialData.id } : {}),
      title: title.trim(),
      description: description.trim(),
      level,
      category_id: categoryId || null,
      category_name: selectedCategory?.name ?? initialData?.categoryName ?? "",
      target_wpm: Number(targetWpm),
      duration_sec: Number(durationSec),
      passage,
    };

    const check = validateChallengePayload(payload);
    if (!check.valid) {
      setError(check.message);
      return;
    }

    onSave?.(payload);
  }

  const inputClass = `w-full rounded-xl border px-3.5 py-2 text-sm outline-none transition focus:border-amber-500 ${
    isLight
      ? "border-stone-200 bg-stone-50/70 text-stone-900"
      : "border-stone-700 bg-stone-950 text-white"
  }`;

  const charCount = passage.trim().length;
  const wordCount = passage.trim() ? passage.trim().split(/\s+/).length : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (!saving && e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className={`w-full max-w-xl rounded-2xl border p-6 shadow-2xl ${
          isLight
            ? "border-stone-200 bg-white text-stone-900"
            : "border-stone-800 bg-stone-900 text-stone-100"
        }`}
      >
        <div
          className={`flex items-center justify-between border-b pb-3.5 ${
            isLight ? "border-stone-200/80" : "border-stone-800"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
                isLight
                  ? "border-amber-200 bg-amber-50 text-amber-700"
                  : "border-amber-400/25 bg-amber-500/15 text-amber-300"
              }`}
            >
              <Swords className="h-4 w-4" />
            </span>
            <h3 className="text-base font-bold">
              {initialData ? t("lessons.edit_title") : t("nav.challenges")}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="cursor-pointer rounded-lg p-1.5 text-stone-400 transition hover:bg-stone-500/15 disabled:opacity-50"
            aria-label={t("common.close")}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div
            className={`grid grid-cols-1 gap-3 ${
              categories.length > 0 ? "sm:grid-cols-2" : ""
            }`}
          >
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
                <Type className="h-3.5 w-3.5 text-amber-500" />
                <span>{t("lessons.col_title")} *</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError("");
                }}
                placeholder={t("lessons.example_title")}
                className={inputClass}
              />
            </div>

            {categories.length > 0 && (
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
                  <Folder className="h-3.5 w-3.5 text-amber-500" />
                  <span>{t("lessons.topic_category")}</span>
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className={inputClass}
                >
                  <option value="">{t("lessons.uncategorized")}</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
                <Swords className="h-3.5 w-3.5 text-amber-500" />
                <span>{t("lessons.col_level")}</span>
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className={inputClass}
              >
                <option value="easy">
                  {language === "en" ? "Easy" : "ងាយ"}
                </option>
                <option value="medium">
                  {language === "en" ? "Medium" : "មធ្យម"}
                </option>
                <option value="hard">
                  {language === "en" ? "Hard" : "ពិបាក"}
                </option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
                <Gauge className="h-3.5 w-3.5 text-amber-500" />
                <span>{t("lessons.target_wpm")}</span>
              </label>
              <input
                type="number"
                min={1}
                value={targetWpm}
                onChange={(e) => setTargetWpm(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
                <Clock className="h-3.5 w-3.5 text-amber-500" />
                <span>{t("lessons.duration_sec")}</span>
              </label>
              <input
                type="number"
                min={5}
                value={durationSec}
                onChange={(e) => setDurationSec(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
              <AlignLeft className="h-3.5 w-3.5 text-amber-500" />
              <span>{t("categories.col_description")}</span>
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <label className="flex items-center gap-1.5 text-xs font-semibold">
                <FileText className="h-3.5 w-3.5 text-amber-500" />
                <span>{t("lessons.passage_label")}</span>
              </label>
              <span
                className={`text-[11px] ${
                  isLight ? "text-stone-400" : "text-stone-500"
                }`}
              >
                {charCount} chars · {wordCount} words
              </span>
            </div>
            <textarea
              rows={4}
              value={passage}
              onChange={(e) => {
                setPassage(e.target.value);
                setError("");
              }}
              placeholder={t("lessons.passage_placeholder")}
              className={inputClass}
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-400">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-medium transition disabled:opacity-50 ${
                isLight
                  ? "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                  : "border-stone-700 bg-stone-950 text-stone-300 hover:bg-stone-800"
              }`}
            >
              <X className="h-4 w-4" />
              <span>{t("common.cancel")}</span>
            </button>
            <button
              type="submit"
              disabled={saving}
              style={{
                backgroundColor: isLight ? "#b45309" : "#d97706",
                color: "#ffffff",
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-700 to-amber-600 px-4 py-2 text-sm font-semibold text-white transition hover:from-rose-600 hover:to-amber-500 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? t("common.saving") : t("common.save")}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}