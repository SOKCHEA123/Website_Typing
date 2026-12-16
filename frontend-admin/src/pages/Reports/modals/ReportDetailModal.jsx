// Reports/modals/ReportDetailModal.jsx
import React, { useEffect } from "react";
import { X, FileText, Code2, Check } from "lucide-react";

export default function ReportDetailModal({
  isOpen,
  onClose,
  data,
  isLight = false,
}) {
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose?.();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const entries =
    data && typeof data === "object" && !Array.isArray(data)
      ? Object.entries(data)
      : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-detail-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[85vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl border shadow-2xl ${
          isLight
            ? "border-stone-200 bg-white text-stone-900"
            : "border-stone-800 bg-stone-900 text-stone-100"
        }`}
      >
        {/* Header */}
        <div
          className={`flex items-center justify-between gap-3 border-b px-6 py-4 ${
            isLight
              ? "border-stone-200/80 bg-stone-50/70"
              : "border-stone-800 bg-stone-950/50"
          }`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                isLight
                  ? "border-amber-300/80 bg-amber-100/80 text-amber-700"
                  : "border-amber-400/25 bg-amber-500/15 text-amber-300"
              }`}
            >
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <h2
                id="report-detail-title"
                className={`text-base font-bold tracking-tight ${
                  isLight ? "text-stone-900" : "text-white"
                }`}
              >
                ព័ត៌មានលម្អិតរបាយការណ៍
              </h2>
              {data?.title && (
                <p
                  className={`line-clamp-1 text-xs ${
                    isLight ? "text-stone-500" : "text-stone-400"
                  }`}
                >
                  {data.title}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="បិទ"
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border transition active:scale-95 ${
              isLight
                ? "border-stone-200 bg-white text-stone-500 hover:bg-stone-100 hover:text-stone-800"
                : "border-stone-800 bg-stone-900 text-stone-400 hover:border-stone-700 hover:bg-stone-800 hover:text-stone-200"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 overflow-y-auto px-6 py-5">
          {entries.length > 0 && (
            <div
              className={`divide-y rounded-xl border text-sm ${
                isLight
                  ? "divide-stone-100 border-stone-200/80 bg-stone-50/60"
                  : "divide-stone-800/80 border-stone-800 bg-stone-950/40"
              }`}
            >
              {entries.map(([key, val]) => {
                const displayVal =
                  val === null || val === undefined
                    ? "—"
                    : typeof val === "object"
                      ? JSON.stringify(val)
                      : String(val);

                return (
                  <div
                    key={key}
                    className="flex items-start justify-between gap-4 px-3.5 py-2.5"
                  >
                    <span
                      className={`shrink-0 text-xs font-semibold ${
                        isLight ? "text-stone-500" : "text-stone-400"
                      }`}
                    >
                      {key}
                    </span>
                    <span
                      className={`break-all text-right text-xs font-medium ${
                        isLight ? "text-stone-800" : "text-stone-200"
                      }`}
                    >
                      {displayVal}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <div>
            <div
              className={`mb-2 flex items-center gap-1.5 text-xs font-semibold ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>ទិន្នន័យ JSON</span>
            </div>
            <pre
              className={`overflow-x-auto rounded-xl border p-3.5 text-xs leading-relaxed ${
                isLight
                  ? "border-stone-200 bg-stone-50 text-stone-800"
                  : "border-stone-800 bg-stone-950 text-stone-300"
              }`}
            >
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`flex items-center justify-end gap-2 border-t px-6 py-3.5 ${
            isLight
              ? "border-stone-200/80 bg-stone-50/50"
              : "border-stone-800 bg-stone-950/30"
          }`}
        >
          <button
            type="button"
            onClick={onClose}
            className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-4 text-xs font-semibold transition active:scale-95 ${
              isLight
                ? "border-amber-300 bg-amber-100 text-amber-800 hover:bg-amber-200/80"
                : "border-amber-500/30 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
            }`}
          >
            <Check className="h-3.5 w-3.5" />
            <span>យល់ព្រម / បិទ</span>
          </button>
        </div>
      </div>
    </div>
  );
}