import React from "react";
import { DASHBOARD_TIME_FILTERS } from "../../constants/dashboardConfig";

function CalendarIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function FilterIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  );
}

function ChevronDownIcon({ className = "w-3.5 h-3.5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

export default function TimeFilterSelect({
  value,
  onChange,
  options = DASHBOARD_TIME_FILTERS,
  extraFilter = null, // { label, value, options, onChange, ariaLabel }
  t = (text) => text,
  isLight = false,
}) {
  const selectClass = `h-10 appearance-none rounded-xl border pl-3 pr-8 text-xs font-semibold outline-none transition focus:ring-2 focus:ring-amber-500/50 ${
    isLight
      ? "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
      : "border-stone-700 bg-stone-800 text-stone-200 hover:border-stone-600"
  }`;

  const labelTextClass = `text-xs font-medium ${
    isLight ? "text-stone-500" : "text-stone-400"
  }`;

  const chevronClass = `pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 ${
    isLight ? "text-stone-400" : "text-stone-400"
  }`;

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Time Range Filter */}
      <label className="flex items-center gap-2">
        <span className={`flex items-center gap-1.5 ${labelTextClass}`}>
          <CalendarIcon className="h-3.5 w-3.5 text-amber-500" />
          <span>{t("dashboard.time_range")}</span>
        </span>
        <span className="relative inline-flex items-center">
          <select
            value={value}
            onChange={(event) => onChange(event.target.value)}
            aria-label={t("dashboard.time_range")}
            className={selectClass}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {t(option.label)}
              </option>
            ))}
          </select>
          <ChevronDownIcon className={chevronClass} />
        </span>
      </label>

      {/* Optional Extra Filter */}
      {extraFilter && (
        <label className="flex items-center gap-2">
          <span className={`flex items-center gap-1.5 ${labelTextClass}`}>
            <FilterIcon className="h-3.5 w-3.5 text-amber-500" />
            <span>{t(extraFilter.label)}</span>
          </span>
          <span className="relative inline-flex items-center">
            <select
              value={extraFilter.value}
              onChange={(event) => extraFilter.onChange(event.target.value)}
              aria-label={t(extraFilter.ariaLabel || extraFilter.label)}
              className={selectClass}
            >
              {extraFilter.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {t(option.label)}
                </option>
              ))}
            </select>
            <ChevronDownIcon className={chevronClass} />
          </span>
        </label>
      )}
    </div>
  );
}