// Lessons/components/ui/LessonsFilterBar.jsx
import React from "react";
import { Search, X, Layers } from "lucide-react";
import { LESSON_TYPE_TABS } from "../../utils/lessonsUtils";

export default function LessonsFilterBar({
  typeFilter,
  onTypeFilterChange,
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
        {LESSON_TYPE_TABS.map((tab) => {
          const TabIcon = tab.icon || Layers;
          const active = typeFilter === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTypeFilterChange(tab.id)}
              className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 text-xs font-medium leading-none transition active:scale-[0.98] ${
                active
                  ? "border-amber-500/40 bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  : isLight
                    ? "border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
                    : "border-stone-700/70 bg-stone-800 text-stone-300 hover:border-stone-600 hover:bg-stone-700 hover:text-white"
              }`}
            >
              <TabIcon className="h-3.5 w-3.5 shrink-0" />
              <span>{t(tab.labelKey)}</span>
            </button>
          );
        })}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearchSubmit();
        }}
        className="flex w-full items-center gap-2 sm:w-auto"
      >
        <div className="relative flex h-10 flex-1 items-center sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-stone-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t("ស្វែងរកមេរៀន...")}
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