// Dashboard/components/ui/StatCardsGrid.jsx
import React from "react";
import StatCard from "./StatCard";

export default function StatCardsGrid({ cards = [], isLight = false, t }) {
  if (!Array.isArray(cards) || cards.length === 0) {
    return null;
  }

  const gridColsClass =
    cards.length === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4";

  return (
    <section
      aria-label={typeof t === "function" ? t("dashboard.stats_overview") : "Statistics overview"}
      className={`grid ${gridColsClass} gap-5`}
    >
      {cards.map((card, index) => {
        const key = card.id ?? card.label ?? index;
        return (
          <StatCard
            key={key}
            isLight={isLight}
            {...card}
          />
        );
      })}
    </section>
  );
}