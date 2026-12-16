// Dashboard/components/ui/DashboardHeader.jsx
import React from "react";
import { LayoutDashboard } from "lucide-react";
import RefreshButton from "../controls/RefreshButton";

export default function DashboardHeader({
  title,
  subtitle,
  loading = false,
  onRefresh,
  refreshLabel,
  actions,
  t,
  isLight = false,
}) {
  // Fallback បើមិនបានបញ្ជូន t មក ឬ t មិនមែនជា function
  const translate = typeof t === "function" ? t : (text) => text;

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
            isLight
              ? "border-amber-300/80 bg-amber-100/80 text-amber-700 shadow-xs"
              : "border-amber-400/25 bg-gradient-to-br from-amber-500/20 via-amber-500/10 to-transparent text-amber-300 shadow-[0_8px_20px_rgba(245,158,11,0.12)]"
          }`}
        >
          <LayoutDashboard className="h-6 w-6" />
        </div>

        <div className="min-w-0 space-y-0.5">
          {title && (
            <h2
              className={`text-xl font-extrabold tracking-tight sm:text-2xl ${
                isLight ? "text-stone-900" : "text-white"
              }`}
            >
              {title}
            </h2>
          )}
          {subtitle && (
            <p
              className={`text-sm ${
                isLight ? "text-stone-500" : "text-stone-400"
              }`}
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {(actions || onRefresh) && (
        <div className="flex flex-wrap items-center gap-2">
          {actions}
          {!actions && onRefresh && (
            <RefreshButton
              loading={loading}
              onRefresh={onRefresh}
              t={translate}
              label={refreshLabel}
              isLight={isLight}
            />
          )}
        </div>
      )}
    </header>
  );
}