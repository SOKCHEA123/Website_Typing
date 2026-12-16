import React from "react";
import { Activity } from "lucide-react";
import EmptyState from "../ui/EmptyState";
import LoadingSpinner from "../ui/LoadingSpinner";

const CHART_WIDTH = 800;
const CHART_HEIGHT = 270;
const PLOT = { left: 54, right: 24, top: 20, bottom: 42 };

function formatDate(value, language) {
  const date = new Date(value);
  return date.toLocaleDateString(language === "en" ? "en-US" : "km-KH", {
    month: "short",
    day: "numeric",
  });
}

export default function WpmTrendChart({
  results = [],
  loading = false,
  language = "km",
  t = (text) => text,
  isLight = false,
}) {
  const points = results
    .map((result) => ({ ...result, chartDate: new Date(result.created_at) }))
    .filter(
      (result) =>
        Number.isFinite(result.chartDate.getTime()) &&
        Number.isFinite(Number(result.wpm)) &&
        Number(result.wpm) >= 0
    )
    .sort((a, b) => a.chartDate - b.chartDate);

  const plotWidth = CHART_WIDTH - PLOT.left - PLOT.right;
  const plotHeight = CHART_HEIGHT - PLOT.top - PLOT.bottom;
  const maximumWpm = Math.max(
    10,
    Math.ceil(Math.max(...points.map((point) => Number(point.wpm)), 0) / 10) *
      10
  );
  const coordinates = points.map((point, index) => ({
    x:
      PLOT.left +
      (points.length < 2
        ? plotWidth / 2
        : (index / (points.length - 1)) * plotWidth),
    y: PLOT.top + plotHeight - (Number(point.wpm) / maximumWpm) * plotHeight,
    result: point,
  }));
  const line = coordinates.map(({ x, y }) => `${x},${y}`).join(" ");
  const labelCount = Math.min(points.length, 5);
  const labelIndexes = new Set(
    Array.from({ length: labelCount }, (_, index) =>
      labelCount < 2
        ? 0
        : Math.round((index / (labelCount - 1)) * (points.length - 1))
    )
  );
  const gridColor = isLight ? "#e7e5e4" : "#292524";
  const labelColor = isLight ? "#78716c" : "#a8a29e";

  return (
    <section
      className={`overflow-hidden rounded-2xl border shadow-sm ${
        isLight
          ? "border-stone-200/80 bg-white text-stone-900"
          : "border-stone-800 bg-stone-900 text-stone-100"
      }`}
      aria-labelledby="dashboard-wpm-heading"
    >
      <div
        className={`flex items-center gap-2.5 border-b px-5 py-4 ${
          isLight ? "border-stone-200/80 bg-stone-50/40" : "border-stone-800"
        }`}
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-xl border ${
            isLight
              ? "border-amber-300/70 bg-amber-100/80 text-amber-700"
              : "border-amber-400/25 bg-amber-500/15 text-amber-300"
          }`}
        >
          <Activity className="h-4 w-4" />
        </span>
        <div>
          <h3
            id="dashboard-wpm-heading"
            className={`text-[15px] font-bold tracking-tight ${
              isLight ? "text-stone-900" : "text-amber-200"
            }`}
          >
            {t("dashboard.wpm_trend")}
          </h3>
          <p
            className={`mt-0.5 text-xs ${
              isLight ? "text-stone-500" : "text-stone-400"
            }`}
          >
            {t("dashboard.wpm_trend_description")}
          </p>
        </div>
      </div>

      <div className="px-3 py-4 sm:px-5">
        {loading ? (
          <LoadingSpinner label={t("common.loading")} isLight={isLight} />
        ) : points.length === 0 ? (
          <EmptyState
            icon={Activity}
            message={t("dashboard.no_chart_data")}
            isLight={isLight}
          />
        ) : (
          <div className="w-full overflow-hidden">
            <svg
              className="h-auto w-full"
              viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
              role="img"
              aria-label={t("dashboard.wpm_trend")}
            >
              <title>{t("dashboard.wpm_trend")}</title>
              {[0, 1, 2, 3, 4].map((step) => {
                const y = PLOT.top + (plotHeight * step) / 4;
                const value = Math.round(maximumWpm * (1 - step / 4));
                return (
                  <g key={step}>
                    <line
                      x1={PLOT.left}
                      x2={CHART_WIDTH - PLOT.right}
                      y1={y}
                      y2={y}
                      stroke={gridColor}
                      strokeDasharray="4 5"
                    />
                    <text
                      x={PLOT.left - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill={labelColor}
                      fontSize="11"
                    >
                      {value}
                    </text>
                  </g>
                );
              })}

              {coordinates.length > 1 && (
                <polyline
                  points={line}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {coordinates.map(({ x, y, result }) => (
                <circle
                  key={result.id}
                  cx={x}
                  cy={y}
                  r="4.5"
                  fill="#f59e0b"
                  stroke={isLight ? "#ffffff" : "#1c1917"}
                  strokeWidth="2"
                >
                  <title>
                    {`${result.player_name}: ${result.wpm} WPM · ${formatDate(
                      result.created_at,
                      language
                    )}`}
                  </title>
                </circle>
              ))}

              {Array.from(labelIndexes).map((index) => {
                const point = coordinates[index];
                return (
                  <text
                    key={point.result.id}
                    x={point.x}
                    y={CHART_HEIGHT - 12}
                    textAnchor="middle"
                    fill={labelColor}
                    fontSize="11"
                  >
                    {formatDate(point.result.created_at, language)}
                  </text>
                );
              })}
            </svg>
          </div>
        )}
      </div>
    </section>
  );
}
