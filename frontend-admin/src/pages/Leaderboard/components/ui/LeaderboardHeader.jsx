// Leaderboard/components/ui/LeaderboardHeader.jsx
import React from "react";
import { Trophy } from "lucide-react";

export default function LeaderboardHeader({
  title,
  subtitle,
  isLight = true,
  action = null,
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3.5">
        <div
          style={{
            backgroundColor: isLight ? "#fef3c7" : "rgba(245, 158, 11, 0.16)",
            color: isLight ? "#b45309" : "#fcd34d",
            borderColor: isLight ? "#fcd34d" : "rgba(251, 191, 36, 0.3)",
          }}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border"
        >
          <Trophy className="h-6 w-6" />
        </div>

        <div className="min-w-0">
          <h2
            style={{ color: isLight ? "#111827" : "#ffffff" }}
            className="text-xl font-extrabold tracking-tight sm:text-2xl"
          >
            {title}
          </h2>
          {subtitle && (
            <p
              style={{ color: isLight ? "#374151" : "#a8a29e" }}
              className="mt-0.5 text-[15px] leading-relaxed"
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