import React from "react";

export default function LoadingSpinner({ label, isLight = false }) {
  return (
    <div
      className={`flex min-h-40 items-center justify-center gap-3 text-sm ${
        isLight ? "text-stone-500" : "text-stone-400"
      }`}
      role="status"
      aria-label={label}
    >
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-amber-500/30 border-t-amber-500" />
      <span>{label}</span>
    </div>
  );
}
