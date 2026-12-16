import React from "react";
import { RefreshCw } from "lucide-react";

export default function RefreshButton({
  loading = false,
  onRefresh,
  label,
  t = (text) => text,
  isLight = false,
}) {
  return (
    <button
      type="button"
      onClick={onRefresh}
      disabled={loading}
      aria-busy={loading}
      className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-4 text-xs font-semibold leading-none transition duration-150 active:scale-95 focus:ring-2 focus:ring-amber-500/50 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
        isLight
          ? "border-stone-200 bg-white text-stone-700 shadow-xs hover:bg-stone-50 hover:text-stone-900"
          : "border-stone-700 bg-stone-800 text-stone-200 hover:border-stone-600 hover:bg-stone-700 hover:text-white"
      }`}
    >
      <RefreshCw
        className={`h-3.5 w-3.5 shrink-0 transition-transform ${
          loading ? "animate-spin text-amber-400" : ""
        }`}
      />
      <span>{label || t("common.refresh")}</span>
    </button>
  );
}
