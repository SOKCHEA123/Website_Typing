import React from "react";
import { History } from "lucide-react";

export default function ResultsHeader({ title, subtitle, isLight = false }) {
  return (
    <div className="flex items-start gap-3.5">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border ${
          isLight
            ? "border-amber-200 bg-amber-50 text-amber-700"
            : "border-amber-400/25 bg-amber-500/15 text-amber-300"
        }`}
      >
        <History className="h-5 w-5" />
      </div>

      <div className="min-w-0">
        <h2
          className={`text-xl font-bold tracking-tight ${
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
  );
}