import React from "react";
import { BarChart3, Download, RefreshCw } from "lucide-react";

export default function PageHeader({
  title,
  subtitle,
  onRefresh,
  onExport,
  loading = false,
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
          <BarChart3 className="h-5 w-5" />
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

      <div className="flex items-center gap-2">
        {onRefresh && (
          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className={`inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl border px-3.5 text-xs font-medium leading-none transition disabled:opacity-50 ${
              isLight
                ? "border-stone-200 bg-white text-stone-700 hover:bg-stone-50"
                : "border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700"
            }`}
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
            />
            <span>{t("common.refresh")}</span>
          </button>
        )}

        {onExport && (
          <button
            type="button"
            onClick={onExport}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-500 px-4 text-xs font-semibold text-stone-950 leading-none transition hover:bg-amber-400"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t("common.export")}</span>
          </button>
        )}
      </div>
    </div>
  );
}