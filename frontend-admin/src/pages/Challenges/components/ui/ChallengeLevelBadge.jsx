import React from "react";
import { Feather, Flame, Gauge } from "lucide-react";

const LEVEL_STYLES = {
  easy: {
    labelKm: "ងាយ",
    labelEn: "Easy",
    Icon: Feather,
    light: "border-emerald-200 bg-emerald-50 text-emerald-700",
    dark: "border-emerald-500/30 bg-emerald-500/15 text-emerald-300",
  },
  medium: {
    labelKm: "មធ្យម",
    labelEn: "Medium",
    Icon: Gauge,
    light: "border-amber-200 bg-amber-50 text-amber-800",
    dark: "border-amber-500/30 bg-amber-500/15 text-amber-300",
  },
  hard: {
    labelKm: "ពិបាក",
    labelEn: "Hard",
    Icon: Flame,
    light: "border-rose-200 bg-rose-50 text-rose-700",
    dark: "border-rose-500/30 bg-rose-500/15 text-rose-300",
  },
};

export default function ChallengeLevelBadge({
  level = "medium",
  isLight = false,
  language = "km",
}) {
  const key = String(level || "medium").toLowerCase();
  const cfg = LEVEL_STYLES[key] || LEVEL_STYLES.medium;
  const Icon = cfg.Icon;
  const label = language === "en" ? cfg.labelEn : cfg.labelKm;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-0.5 text-xs font-semibold ${
        isLight ? cfg.light : cfg.dark
      }`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}