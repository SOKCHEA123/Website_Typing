import React from "react";
import { Inbox } from "lucide-react";

export default function EmptyState({
  message,
  icon: Icon = Inbox,
  isLight = false,
}) {
  return (
    <div className="mx-auto flex max-w-xs flex-col items-center gap-2 py-5 text-center">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${
          isLight
            ? "border-stone-200 bg-stone-50 text-stone-400"
            : "border-stone-800 bg-stone-950 text-stone-500"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <p
        className={`text-sm font-medium ${
          isLight ? "text-stone-500" : "text-stone-400"
        }`}
      >
        {message}
      </p>
    </div>
  );
}
