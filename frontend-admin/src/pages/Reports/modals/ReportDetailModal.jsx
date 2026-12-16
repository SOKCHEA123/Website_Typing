import React from "react";
import { FileText, X } from "lucide-react";

export default function ReportDetailModal({
  report,
  onClose,
  t = (text) => text,
  isLight = false,
}) {
  if (!report) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`w-full max-w-xl rounded-2xl border p-6 shadow-2xl ${
          isLight
            ? "border-stone-200 bg-white text-stone-900"
            : "border-stone-800 bg-stone-900 text-white"
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b pb-4 border-stone-200/20">
          <div className="flex min-w-0 items-center gap-2.5">
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                isLight
                  ? "border-amber-200 bg-amber-50 text-amber-700"
                  : "border-amber-400/25 bg-amber-500/15 text-amber-300"
              }`}
            >
              <FileText className="h-4 w-4" />
            </div>
            <h3 className="truncate text-base font-semibold">
              {report.title || t("reports.detail_title")}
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

        <div className="mt-4 space-y-3 text-sm">
          <p className={isLight ? "text-stone-700" : "text-stone-300"}>
            {report.summary || report.content || t("reports.no_detail")}
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className={`inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border px-4 text-xs font-semibold transition ${
              isLight
                ? "border-stone-200 bg-stone-100 text-stone-700 hover:bg-stone-200"
                : "border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700"
            }`}
          >
            {t("common.close")}
          </button>
        </div>
      </div>
    </div>
  );
}