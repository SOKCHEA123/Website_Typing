import React from "react";
import { DASHBOARD_TIME_FILTERS } from "../../constants/dashboardConfig";

export default function TimeFilterSelect({
  value,
  onChange,
  t = (text) => text,
  isLight = false,
}) {
  return (
    <label className="flex items-center gap-2">
      <span
        className={`text-xs font-medium ${
          isLight ? "text-stone-500" : "text-stone-400"
        }`}
      >
        {t("dashboard.time_range")}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={t("dashboard.time_range")}
        className={`h-10 rounded-xl border px-3 text-xs font-semibold outline-none focus:ring-2 focus:ring-amber-500/50 ${
          isLight
            ? "border-stone-200 bg-white text-stone-700"
            : "border-stone-700 bg-stone-800 text-stone-200"
        }`}
      >
        {DASHBOARD_TIME_FILTERS.map((option) => (
          <option key={option.value} value={option.value}>
            {t(option.label)}
          </option>
        ))}
      </select>
    </label>
  );
}
