// Dashboard/shared/ErrorAlert.jsx
import React from "react";
import { AlertCircle, RotateCcw, X } from "lucide-react";

export default function ErrorAlert({
  message,
  onRetry,
  onClose,
  t = (s) => s,
  isLight = false,
}) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={`flex items-start justify-between gap-3 rounded-2xl border px-4 py-3.5 text-sm shadow-xs ${
        isLight
          ? "border-rose-200 bg-rose-50/90 text-rose-800"
          : "border-rose-500/30 bg-rose-950/60 text-rose-200"
      }`}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <AlertCircle
          className={`mt-0.5 h-4 w-4 shrink-0 ${
            isLight ? "text-rose-600" : "text-rose-400"
          }`}
        />
        <p className="font-medium leading-relaxed">{message}</p>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1 text-xs font-semibold transition active:scale-95 ${
              isLight
                ? "border-rose-300/80 bg-white text-rose-700 hover:bg-rose-100"
                : "border-rose-500/30 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25"
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t("common.retry")}</span>
          </button>
        )}

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className={`cursor-pointer rounded-xl p-1.5 transition ${
              isLight
                ? "text-rose-600/80 hover:bg-rose-100 hover:text-rose-900"
                : "text-rose-300/80 hover:bg-rose-500/20 hover:text-rose-100"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}