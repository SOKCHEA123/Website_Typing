// Leaderboard/components/ui/LeaderboardFilterBar.jsx
import React from "react";
import { Search, X, Layers, ArrowUpDown } from "lucide-react";
import { LEADERBOARD_MODES, SORT_OPTIONS } from "../../utils/leaderboardUtils";

export default function LeaderboardFilterBar({
  mode,
  onModeChange,
  sortBy,
  onSortChange,
  search,
  onSearchChange,
  onSearchSubmit,
  t,
  isLight = false,
}) {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
        isLight
          ? "border-stone-200/80 bg-white text-stone-900"
          : "border-stone-800 bg-stone-900 text-stone-100"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {LEADERBOARD_MODES.map((m) => {
          const ModeIcon = m.icon || Layers;
          const active = mode === m.id;

          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onModeChange(m.id)}
              className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 text-xs font-medium leading-none transition active:scale-[0.98] ${
                active
                  ? "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  : isLight
                    ? "border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                    : "border-stone-700/70 bg-stone-800 text-stone-300 hover:border-stone-600 hover:bg-stone-700 hover:text-white"
              }`}
            >
              <ModeIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{t(m.labelKey)}</span>
            </button>
          );
        })}

        <div className="relative inline-flex h-10 items-center">
          <ArrowUpDown
            className={`pointer-events-none absolute left-3 h-3.5 w-3.5 ${
              isLight ? "text-stone-500" : "text-stone-400"
            }`}
          />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            aria-label={t("តម្រៀបតាម")}
            className={`h-10 cursor-pointer rounded-xl border pr-8 pl-8 text-xs font-medium leading-none transition focus:border-amber-500 focus:outline-none ${
              isLight
                ? "border-stone-200 bg-stone-50 text-stone-800 hover:bg-stone-100"
                : "border-stone-700 bg-stone-950 text-stone-200 hover:border-stone-600"
            }`}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {t(opt.labelKey)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearchSubmit();
        }}
        className="flex w-full items-center gap-2 sm:w-auto"
      >
        <div className="relative flex h-10 flex-1 items-center sm:w-64">
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t("ស្វែងរកឈ្មោះ ឬងារ...")}
            className={`h-full w-full rounded-xl border py-0 pr-9 pl-10 text-sm leading-none transition focus:border-amber-500 focus:outline-none ${
              isLight
                ? "border-stone-200 bg-stone-50/80 text-stone-900 placeholder:text-stone-400 placeholder:leading-none"
                : "border-stone-700 bg-stone-950 text-white placeholder:text-stone-500 placeholder:leading-none"
            }`}
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                onSearchChange("");
                onSearchSubmit?.();
              }}
              aria-label={t("សម្អាត")}
              className={`absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-lg transition ${
                isLight
                  ? "text-stone-400 hover:bg-stone-200/70 hover:text-stone-700"
                  : "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
              }`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <button
          type="submit"
          aria-label={t("ស្វែងរក")}
          title={t("ស្វែងរក")}
          className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition active:scale-95 ${
            isLight
              ? "border-amber-300/70 bg-amber-100/80 text-amber-700 hover:bg-amber-200/80"
              : "border-amber-500/30 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
          }`}
        >
          <Search className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}