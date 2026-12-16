import React from "react";
import { FileBarChart2, AlertCircle, RotateCcw } from "lucide-react";

export default function EmptyState({
  title,
  description,
  error = "",
  onRetry,
  t = (text) => text,
  isLight = false,
}) {
  const isError = Boolean(error);
  const Icon = isError ? AlertCircle : FileBarChart2;

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border px-6 py-12 text-center ${
        isLight
          ? "border-stone-200 bg-white text-stone-700"
          : "border-stone-800 bg-stone-900 text-stone-300"
      }`}
    >
      <div
        className={`mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border ${
          isError
            ? isLight
              ? "border-rose-200 bg-rose-50 text-rose-600"
              : "border-rose-500/30 bg-rose-500/15 text-rose-400"
            : isLight
              ? "border-amber-200 bg-amber-50 text-amber-700"
              : "border-amber-400/25 bg-amber-500/15 text-amber-300"
        }`}
      >
        <Icon className="h-6 w-6" />
      </div>

      <h3
        className={`text-sm font-semibold ${
          isLight ? "text-stone-900" : "text-white"
        }`}
      >
        {isError ? t("common.error_title") : title || t("reports.empty_title")}
      </h3>

      <p
        className={`mt-1 max-w-md text-xs ${
          isLight ? "text-stone-500" : "text-stone-400"
        }`}
      >
        {isError ? error : description || t("reports.empty_desc")}
      </p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className={`mt-4 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 text-xs font-medium transition ${
            isLight
              ? "border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
              : "border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700"
          }`}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t("common.retry")}</span>
        </button>
      )}
    </div>
  );
}