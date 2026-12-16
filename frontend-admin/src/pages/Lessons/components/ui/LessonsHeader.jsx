// Lessons/components/ui/LessonsHeader.jsx
import React from "react";
import { Plus } from "lucide-react";

export default function LessonsHeader({ title, subtitle, buttonText, onCreate, t }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold text-white">{title}</h2>
        <p className="text-sm text-stone-400">{subtitle}</p>
      </div>
      <button
        onClick={onCreate}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-700 to-amber-600 hover:from-rose-600 hover:to-amber-500 text-white text-sm font-semibold shadow-lg shadow-rose-950/50 transition"
      >
        <Plus className="w-4 h-4" />
        {buttonText || t("បន្ថែមមេរៀនថ្មី")}
      </button>
    </div>
  );
}