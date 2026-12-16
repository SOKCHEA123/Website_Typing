// Reports/components/ui/PageHeader.jsx
import React from "react";

export default function PageHeader({
  icon: Icon,
  title,
  subtitle = "",
  action = null,
  isLight = false,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        {Icon && (
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
              isLight
                ? "border-amber-300/80 bg-amber-100/80 text-amber-700 shadow-xs"
                : "border-amber-400/25 bg-gradient-to-br from-amber-500/20 via-amber-500/10 to-transparent text-amber-300 shadow-[0_8px_20px_rgba(245,158,11,0.12)]"
            }`}
          >
            <Icon className="h-6 w-6" />
          </div>
        )}

        <div className="min-w-0">
          <h1
            className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
              isLight ? "text-stone-900" : "text-white"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-0.5 text-sm ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {action && <div className="flex items-center gap-2">{action}</div>}
    </div>
  );
}