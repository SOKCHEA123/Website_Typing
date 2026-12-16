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
      className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
        isLight
          ? "border-stone-200 bg-white"
          : "border-stone-800 bg-stone-900"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {RESULT_MODES.map((m) => {
          const isActive = mode === m.id;
          const ModeIcon = MODE_ICONS[m.id] || Layers;

          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onModeChange(m.id)}
              aria-pressed={isActive}
              className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-xs font-medium leading-none transition-colors ${
                isActive
                  ? isLight
                    ? "border border-amber-300 bg-amber-50 text-amber-800"
                    : "border border-amber-500/40 bg-amber-500/20 text-amber-300"
                  : isLight
                    ? "border border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100"
                    : "border border-stone-800 bg-stone-800 text-stone-300 hover:bg-stone-700"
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
          className={`inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border px-4 text-xs font-medium leading-none transition-colors ${
            isLight
              ? "border-stone-200 bg-stone-100 text-stone-700 hover:bg-stone-200/80"
              : "border-stone-700 bg-stone-800 text-stone-200 hover:bg-stone-700"
          }`}
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span>{t("common.search")}</span>
        </button>
      </form>
    </div>
  );
}