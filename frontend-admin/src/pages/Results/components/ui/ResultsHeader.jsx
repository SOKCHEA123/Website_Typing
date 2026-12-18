import React from "react";
import { History } from "lucide-react";

export default function ResultsHeader({ title, subtitle, isLight = false }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3.5">
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
          isLight
            ? "border-amber-200 bg-amber-50 text-amber-700"
            : "border-amber-400/25 bg-amber-500/15 text-amber-300"
        }`}
      >
        <History className="h-6 w-6" />
      </div>

      <div className="min-w-0">
        <h2
          className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
            isLight ? "text-stone-900" : "text-white"
          }`}
        >
          {title}
        </h2>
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
    </div>
  );
}