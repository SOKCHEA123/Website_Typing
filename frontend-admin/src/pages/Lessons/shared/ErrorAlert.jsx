// Lessons/shared/ErrorAlert.jsx
import React from "react";

export default function ErrorAlert({ message }) {
  if (!message) return null;

  return (
    <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-700/50 text-rose-200 text-sm">
      {message}
    </div>
  );
}