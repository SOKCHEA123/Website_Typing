// Reports/shared/EmptyState.jsx
import React from "react";

export default function EmptyState({ message }) {
  return (
    <p className="mt-3 text-sm text-stone-400">{message}</p>
  );
}