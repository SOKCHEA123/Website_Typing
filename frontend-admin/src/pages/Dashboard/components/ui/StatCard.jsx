// Dashboard/components/ui/StatCard.jsx
import React from "react";

export default function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  accent = "",
  lightAccent = "",
  isLight = false,
}) {
  return (
    <div
      className={`group flex items-start justify-between gap-4 rounded-2xl border p-5 shadow-sm transition-all duration-150 ${
        isLight
          ? "border-stone-200/80 bg-white text-stone-900 hover:border-amber-300/80 hover:shadow-md"
          : "border-stone-800 bg-stone-900 text-stone-100 hover:border-stone-700/90 hover:bg-stone-900/95"
      }`}
    >
      <div className="min-w-0 flex-1">
        <p
          className={`text-[13px] font-medium ${
            isLight ? "text-stone-500" : "text-stone-400"
          }`}
        >
          {label}
        </p>

        <h3
          className={`mt-1.5 truncate text-2xl font-extrabold tracking-tight tabular-nums ${
            isLight ? "text-stone-900" : "text-white"
          }`}
        >
          {value}
        </h3>

        {sub && (
          <p
            className={`mt-1.5 text-xs ${
              isLight ? "text-stone-500" : "text-stone-400"
            }`}
          >
            {sub}
          </p>
        )}
      </div>

      {Icon && (
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-150 group-hover:scale-105 ${
            (isLight ? lightAccent : accent) ||
            (isLight
              ? "border-amber-300/70 bg-amber-100/80 text-amber-700"
              : "border-amber-400/25 bg-amber-500/15 text-amber-300")
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
      )}
    </div>
  );
}