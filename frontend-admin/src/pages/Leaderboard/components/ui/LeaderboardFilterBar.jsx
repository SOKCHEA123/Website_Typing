// Leaderboard/components/ui/LeaderboardFilterBar.jsx
import React from "react";
import { Search, X, Layers, ArrowUpDown, ChevronDown } from "lucide-react";
import { LEADERBOARD_MODES, SORT_OPTIONS } from "../../utils/leaderboardUtils";

export default function LeaderboardFilterBar({
  mode,
  onModeChange,
  sortBy,
  onSortChange,
  search,
  onSearchChange,
  onSearchSubmit,
  isLight = false,
  t = (text) => text,
}) {
  return (
    <div
      style={{
        backgroundColor: isLight ? "#ffffff" : "#1c1917",
        borderColor: isLight ? "#e7e5e4" : "#292524",
        color: isLight ? "#1c1917" : "#fafaf9",
      }}
      className="flex flex-wrap items-center justify-between gap-3.5 rounded-2xl border p-3.5 shadow-sm sm:p-4"
    >
      {/* Mode Buttons + Sort Select */}
      <div className="flex flex-wrap items-center gap-2">
        <div
          style={{
            backgroundColor: isLight ? "#f5f5f4" : "#292524",
            borderColor: isLight ? "#e7e5e4" : "#44403c",
          }}
          className="flex flex-wrap items-center gap-1 rounded-xl border p-1"
        >
          {LEADERBOARD_MODES.map((m) => {
            const ModeIcon = m.icon || Layers;
            const active = mode === m.id;

            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onModeChange?.(m.id)}
                style={
                  active
                    ? {
                        backgroundColor: "#fef3c7",
                        color: "#92400e",
                        borderColor: "#fde68a",
                      }
                    : {
                        backgroundColor: "transparent",
                        color: isLight ? "#57534e" : "#d6d3d1",
                        borderColor: "transparent",
                      }
                }
                className={`inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg border px-3.5 text-[13px] font-semibold leading-none transition-all duration-150 active:scale-[0.98] ${
                  active
                    ? "shadow-xs"
                    : isLight
                      ? "hover:bg-white hover:text-stone-900"
                      : "hover:bg-stone-700 hover:text-white"
                }`}
              >
                <ModeIcon
                  style={{ color: active ? "#d97706" : isLight ? "#78716c" : "#a8a29e" }}
                  className="h-3.5 w-3.5 shrink-0"
                />
                <span>{t(m.labelKey)}</span>
              </button>
            );
          })}
        </div>

        {/* Sort Dropdown */}
        <div className="relative inline-flex h-10 items-center">
          <ArrowUpDown
            style={{ color: "#b45309" }}
            className="pointer-events-none absolute left-3 h-3.5 w-3.5"
          />
          <select
            value={sortBy}
            onChange={(e) => onSortChange?.(e.target.value)}
            aria-label={t("តម្រៀបតាម")}
            style={{
              backgroundColor: isLight ? "#fafaf9" : "#292524",
              borderColor: isLight ? "#d6d3d1" : "#57534e",
              color: isLight ? "#1c1917" : "#fafaf9",
            }}
            className="h-10 cursor-pointer appearance-none rounded-xl border pr-8 pl-8 text-[13px] font-medium leading-none transition-all duration-150 hover:border-primary-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option
                key={opt.value}
                value={opt.value}
                style={{
                  backgroundColor: isLight ? "#ffffff" : "#292524",
                  color: isLight ? "#1c1917" : "#fafaf9",
                }}
              >
                {t(opt.labelKey)}
              </option>
            ))}
          </select>
          <ChevronDown
            style={{ color: "#78716c" }}
            className="pointer-events-none absolute right-2.5 h-3.5 w-3.5"
          />
        </div>
      </div>

      {/* Search Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearchSubmit?.();
        }}
        className="flex w-full items-center gap-2 sm:w-auto"
      >
        <div className="group relative flex h-10 flex-1 items-center sm:w-64 lg:w-72">
          <Search
            style={{ color: isLight ? "#78716c" : "#a8a29e" }}
            className="pointer-events-none absolute left-3.5 h-4 w-4 transition-colors group-focus-within:text-primary-600"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={t("ស្វែងរកឈ្មោះ ឬងារ...")}
            style={{
              backgroundColor: isLight ? "#fafaf9" : "#292524",
              borderColor: isLight ? "#d6d3d1" : "#57534e",
              color: isLight ? "#1c1917" : "#fafaf9",
            }}
            className="h-full w-full rounded-xl border py-0 pr-9 pl-10 text-sm leading-none transition-all duration-150 placeholder:text-stone-400 focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => {
                onSearchChange?.("");
                onSearchSubmit?.("");
              }}
              aria-label={t("សម្អាត")}
              title={t("សម្អាត")}
              style={{ color: "#78716c" }}
              className="absolute right-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-stone-200/80 hover:text-stone-900"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <button
          type="submit"
          aria-label={t("ស្វែងរក")}
          title={t("ស្វែងរក")}
          style={{
            backgroundColor: "#d97706",
            borderColor: "#b45309",
            color: "#ffffff",
          }}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border shadow-xs transition-all duration-150 hover:bg-primary-500 focus:ring-2 focus:ring-primary-500/30 active:scale-95"
        >
          <Search className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}