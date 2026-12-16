// Lessons/components/ui/LessonsHeader.jsx
import React from "react";
import { BookOpen, Plus } from "lucide-react";

export default function LessonsHeader({
  title,
  subtitle,
  buttonText,
  onCreate,
  t = (text) => text,
  isLight = false,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 items-start gap-3.5">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
            isLight
              ? "border-amber-200 bg-amber-50 text-amber-700"
              : "border-amber-400/25 bg-amber-500/15 text-amber-300"
          }`}
        >
          <BookOpen className="h-5 w-5" />
        </div>

        <div className="min-w-0">
          <h2
            className={`text-xl font-bold tracking-tight ${
              isLight ? "text-stone-900" : "text-white"
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`mt-0.5 text-sm ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onCreate}
        className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-rose-700 to-amber-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:from-rose-600 hover:to-amber-500 active:scale-[0.98] ${
          isLight
            ? "shadow-md shadow-amber-900/10"
            : "shadow-lg shadow-rose-950/50"
        }`}
      >
        <Plus className="h-4 w-4 shrink-0" />
        <span>{buttonText || t("lessons.add_new")}</span>
      </button>
    </div>
  );
}