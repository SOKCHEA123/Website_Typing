// Settings/shared/EmptyState.jsx
import React from "react";

export default function EmptyState({ message }) {
  return (
    <div className="mt-4 rounded-xl border border-dashed border-stone-800 bg-stone-950/40 p-6 text-center">
      <p className="text-sm text-stone-400">{message}</p>
    </div>
  );
}