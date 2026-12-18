import React from "react";
import { Search, X, Layers, Swords, Dumbbell } from "lucide-react";
import { RESULT_MODES } from "../../utils/resultsUtils";

const MODE_ICONS = {
  all: Layers,
  challenge: Swords,
  practice: Dumbbell,
};

export default function ResultsFilterBar({
  mode,
  onModeChange,
  playerName = "",
  onPlayerNameChange,
  onSearch,
  t = (text) => text,
  isLight = false,
}) {
  const handleClear = () => {
    onPlayerNameChange("");
    onSearch?.("");
  };

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-3.5 rounded-2xl border p-3.5 shadow-sm sm:p-4 ${
        isLight
          ? "border-stone-200 bg-white"
          : "border-stone-700 bg-stone-900"
      }`}
    >
      <div
        className={`flex flex-wrap items-center gap-1 rounded-xl border p-1 ${
          isLight
            ? "border-stone-200 bg-stone-100"
            : "border-stone-700 bg-stone-800"
        }`}
      >
        {RESULT_MODES.map((m) => {
          const isActive = mode === m.id;
          const ModeIcon = MODE_ICONS[m.id] || Layers;

          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onModeChange(m.id)}
              aria-pressed={isActive}
              className={`inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 text-[13px] font-semibold leading-none transition-all duration-150 active:scale-[0.98] ${
                isActive
                  ? isLight
                    ? "border-amber-200 bg-amber-50 text-amber-800 shadow-xs"
                    : "border-amber-500/40 bg-amber-500/20 text-amber-300 shadow-xs"
                  : isLight
                    ? "border-transparent bg-transparent text-stone-600 hover:bg-white hover:text-stone-900"
                    : "border-transparent bg-transparent text-stone-300 hover:bg-stone-700 hover:text-white"
              }`}
            >
              <ModeIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{t(m.labelKey)}</span>
            </button>
          );
        })}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch?.(playerName);
        }}
        className="flex w-full items-center gap-2 sm:w-auto"
      >
        <div className="relative flex h-10 flex-1 items-center sm:w-64">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 h-4 w-4 shrink-0 text-stone-400"
          />
          <input
            type="text"
            value={playerName}
            onChange={(e) => onPlayerNameChange(e.target.value)}
            placeholder={t("results.search_player")}
            aria-label={t("results.search_player")}
            className={`h-10 w-full rounded-xl border pl-9 pr-8 text-xs font-medium leading-10 outline-none transition-colors focus:border-amber-500 ${
              isLight
                ? "border-stone-200 bg-stone-50 text-stone-800 placeholder:text-stone-400"
                : "border-stone-700 bg-stone-950 text-white placeholder:text-stone-500"
            }`}
          />
          {playerName && (
            <button
              type="button"
              onClick={handleClear}
              aria-label={t("common.clear_search")}
              title={t("common.clear_search")}
              className={`absolute right-2.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-md transition-colors ${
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
          className={`inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border shadow-xs transition-all duration-150 active:scale-95 ${
            isLight
              ? "border-amber-700 bg-amber-600 text-white hover:bg-amber-500"
              : "border-amber-600 bg-amber-600 text-white hover:bg-amber-500"
          }`}
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
        </button>
      </form>
    </div>
  );
}