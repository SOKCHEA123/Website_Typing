import React from "react";
import { Search } from "lucide-react";
import { RESULT_MODES } from "../../utils/resultsUtils";

export default function ResultsFilterBar({
  mode, onModeChange, playerName, onPlayerNameChange, onSearch, t
}) {
  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        {RESULT_MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => onModeChange(m.id)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium ${
              mode === m.id
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                : "bg-stone-800 text-stone-300 hover:bg-stone-700"
            }`}
          >
            {t(m.labelKey)}
          </button>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch();
        }}
        className="flex items-center gap-2 w-full sm:w-auto"
      >
        <div className="relative flex-1 sm:w-60">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={playerName}
            onChange={(e) => onPlayerNameChange(e.target.value)}
            placeholder={t("ស្វែងរកឈ្មោះអ្នកលេង...")}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-stone-950 border border-stone-700 text-sm text-white focus:outline-none focus:border-amber-500"
          />
        </div>
        <button
          type="submit"
          className="px-3.5 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-xs font-medium text-stone-200 border border-stone-700"
        >
          {t("ស្វែងរក")}
        </button>
      </form>
    </div>
  );
}