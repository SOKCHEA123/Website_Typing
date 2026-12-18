import React, { useMemo, useState } from "react";
import { Activity } from "lucide-react";
import EmptyState from "../ui/EmptyState";
import LoadingSpinner from "../ui/LoadingSpinner";

const CHART_WIDTH = 800;
const CHART_HEIGHT = 285;
const PLOT = { left: 52, right: 24, top: 24, bottom: 44 };

function formatDate(value, language) {
  const date = new Date(value);
  return date.toLocaleDateString(language === "en" ? "en-US" : "km-KH", {
    month: "short",
    day: "numeric",
  });
}

function formatFullDateTime(value, language) {
  const date = new Date(value);
  return date.toLocaleString(language === "en" ? "en-US" : "km-KH", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function buildSmoothLinePath(coords) {
  if (coords.length === 0) return "";
  if (coords.length === 1) {
    return `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  }

  let path = `M ${coords[0].x.toFixed(1)} ${coords[0].y.toFixed(1)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i - 1] ?? coords[i];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[i + 2] ?? p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(
      1
    )} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return path;
}

export default function WpmTrendChart({
  results = [],
  loading = false,
  language = "km",
  t = (text) => text,
  isLight = false,
}) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const {
    points,
    coordinates,
    linePath,
    areaPath,
    maximumWpm,
    labelIndexes,
    stats,
  } = useMemo(() => {
    const validPoints = results
      .map((result) => ({
        ...result,
        chartDate: new Date(result.created_at),
      }))
      .filter(
        (result) =>
          Number.isFinite(result.chartDate.getTime()) &&
          Number.isFinite(Number(result.wpm)) &&
          Number(result.wpm) >= 0
      )
      .sort((a, b) => a.chartDate - b.chartDate);

    const plotWidth = CHART_WIDTH - PLOT.left - PLOT.right;
    const plotHeight = CHART_HEIGHT - PLOT.top - PLOT.bottom;
    const baselineY = PLOT.top + plotHeight;

    const maxVal = Math.max(
      10,
      Math.ceil(
        Math.max(...validPoints.map((point) => Number(point.wpm)), 0) / 10
      ) * 10
    );

    const coords = validPoints.map((point, index) => {
      const wpmNum = Number(point.wpm);
      const x =
        PLOT.left +
        (validPoints.length < 2
          ? plotWidth / 2
          : (index / (validPoints.length - 1)) * plotWidth);
      const y = baselineY - (wpmNum / maxVal) * plotHeight;
      return { x, y, wpm: wpmNum, result: point };
    });

    const line = buildSmoothLinePath(coords);
    const area =
      coords.length > 1
        ? `${line} L ${coords[coords.length - 1].x.toFixed(
            1
          )} ${baselineY.toFixed(1)} L ${coords[0].x.toFixed(
            1
          )} ${baselineY.toFixed(1)} Z`
        : "";

    const count = Math.min(validPoints.length, 5);
    const indexes = new Set(
      Array.from({ length: count }, (_, index) =>
        count < 2
          ? 0
          : Math.round((index / (count - 1)) * (validPoints.length - 1))
      )
    );

    const wpmValues = validPoints.map((p) => Number(p.wpm));
    const avg =
      wpmValues.length > 0
        ? Math.round(wpmValues.reduce((sum, v) => sum + v, 0) / wpmValues.length)
        : 0;
    const peak = wpmValues.length > 0 ? Math.max(...wpmValues) : 0;

    return {
      points: validPoints,
      coordinates: coords,
      linePath: line,
      areaPath: area,
      maximumWpm: maxVal,
      labelIndexes: indexes,
      stats: { avg, peak },
    };
  }, [results]);

  const gridColor = isLight ? "#e7e5e4" : "#292524";
  const axisColor = isLight ? "#d6d3d1" : "#44403c";
  const labelColor = isLight ? "#78716c" : "#a8a29e";
  const strokeColor = isLight ? "#d97706" : "#fbbf24";
  const gradientId = isLight ? "wpmAreaLightSmooth" : "wpmAreaDarkSmooth";

  const activePoint =
    hoveredIndex !== null && coordinates[hoveredIndex]
      ? coordinates[hoveredIndex]
      : null;

  const plotWidth = CHART_WIDTH - PLOT.left - PLOT.right;
  const plotHeight = CHART_HEIGHT - PLOT.top - PLOT.bottom;
  const baselineY = PLOT.top + plotHeight;

  const clampedLeftPercent = activePoint
    ? Math.min(Math.max((activePoint.x / CHART_WIDTH) * 100, 14), 86)
    : 50;

  return (
    <section
      className={`overflow-hidden rounded-2xl border shadow-sm transition-colors ${
        isLight
          ? "border-stone-200/80 bg-white text-stone-900"
          : "border-stone-800 bg-stone-900 text-stone-100"
      }`}
      aria-labelledby="dashboard-wpm-heading"
    >
      {/* Header */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4 ${
          isLight ? "border-stone-200/80 bg-stone-50/50" : "border-stone-800"
        }`}
      >
        <div className="flex items-center gap-2.5">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl border ${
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

        {!loading && points.length > 0 && (
          <div className="flex items-center gap-2 text-xs">
            <span
              className={`rounded-lg border px-2.5 py-1 font-medium ${
                isLight
                  ? "border-stone-200 bg-white text-stone-600"
                  : "border-stone-800 bg-stone-950/60 text-stone-300"
              }`}
            >
              AVG <strong className="ml-1">{stats.avg} WPM</strong>
            </span>
            <span
              className={`rounded-lg border px-2.5 py-1 font-medium ${
                isLight
                  ? "border-amber-200 bg-amber-50/70 text-amber-800"
                  : "border-amber-500/20 bg-amber-500/10 text-amber-300"
              }`}
            >
              PEAK <strong className="ml-1">{stats.peak} WPM</strong>
            </span>
          </div>
        )}
      </div>

      {/* Chart Body */}
      <div className="relative px-3 py-4 sm:px-5">
        {loading ? (
          <LoadingSpinner label={t("common.loading")} isLight={isLight} />
        ) : points.length === 0 ? (
          <EmptyState
            icon={Activity}
            message={t("dashboard.no_chart_data")}
            isLight={isLight}
          />
        ) : (
          <div
            className="relative w-full"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Floating Tooltip */}
            {activePoint && (
              <div
                className={`pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-xl border px-3 py-2 text-xs shadow-lg backdrop-blur-sm transition-all duration-150 ${
                  isLight
                    ? "border-stone-200 bg-white/95 text-stone-800"
                    : "border-stone-700 bg-stone-900/95 text-stone-100"
                }`}
                style={{
                  left: `${clampedLeftPercent}%`,
                  top: `${Math.max((activePoint.y / CHART_HEIGHT) * 100 - 4, 14)}%`,
                }}
              >
                <div className="flex items-center gap-1.5 font-bold">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: strokeColor }}
                  />
                  <span>{activePoint.wpm} WPM</span>
                </div>
                {activePoint.result.player_name && (
                  <div
                    className={`mt-0.5 max-w-[170px] truncate ${
                      isLight ? "text-stone-600" : "text-stone-300"
                    }`}
                  >
                    {activePoint.result.player_name}
                  </div>
                )}
                <div
                  className={`mt-0.5 text-[11px] ${
                    isLight ? "text-stone-400" : "text-stone-400"
                  }`}
                >
                  {formatFullDateTime(activePoint.result.created_at, language)}
                </div>
              </div>
            )}

            <svg
              className="h-auto w-full select-none overflow-visible"
              viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
              role="img"
              aria-label={t("dashboard.wpm_trend")}
            >
              <defs>
                <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor={strokeColor}
                    stopOpacity={isLight ? "0.26" : "0.3"}
                  />
                  <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines & Y-Axis Labels */}
              {[0, 1, 2, 3, 4].map((step) => {
                const y = PLOT.top + (plotHeight * step) / 4;
                const value = Math.round(maximumWpm * (1 - step / 4));
                const isBase = step === 4;
                return (
                  <g key={step}>
                    <line
                      x1={PLOT.left}
                      x2={CHART_WIDTH - PLOT.right}
                      y1={y}
                      y2={y}
                      stroke={isBase ? axisColor : gridColor}
                      strokeDasharray={isBase ? undefined : "4 5"}
                      strokeWidth={isBase ? "1.25" : "1"}
                    />
                    <text
                      x={PLOT.left - 10}
                      y={y + 4}
                      textAnchor="end"
                      fill={labelColor}
                      fontSize="11"
                      fontWeight="500"
                    >
                      {value}
                    </text>
                  </g>
                );
              })}

              {/* Vertical Hover Guide Line */}
              {activePoint && (
                <line
                  x1={activePoint.x}
                  x2={activePoint.x}
                  y1={PLOT.top}
                  y2={baselineY}
                  stroke={strokeColor}
                  strokeOpacity="0.45"
                  strokeDasharray="3 3"
                  strokeWidth="1.25"
                />
              )}

              {/* Area Under Smooth Curve */}
              {coordinates.length > 1 && (
                <path d={areaPath} fill={`url(#${gradientId})`} />
              )}

              {/* Smooth Trend Line */}
              {coordinates.length > 1 && (
                <path
                  d={linePath}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}

              {/* X-Axis Date Labels */}
              {Array.from(labelIndexes).map((index) => {
                const point = coordinates[index];
                const isHighlighted = hoveredIndex === index;
                return (
                  <text
                    key={point.result.id ?? index}
                    x={point.x}
                    y={CHART_HEIGHT - 12}
                    textAnchor="middle"
                    fill={isHighlighted ? strokeColor : labelColor}
                    fontSize="11"
                    fontWeight={isHighlighted ? "600" : "400"}
                  >
                    {formatDate(point.result.created_at, language)}
                  </text>
                );
              })}

              {/* Data Points & Hover Hit Targets */}
              {coordinates.map((coord, index) => {
                const isHovered = hoveredIndex === index;
                const showDot =
                  coordinates.length <= 25 ||
                  isHovered ||
                  index === coordinates.length - 1;
                const hitWidth =
                  coordinates.length > 1
                    ? plotWidth / coordinates.length
                    : plotWidth;

                return (
                  <g key={coord.result.id ?? index}>
                    {showDot && (
                      <>
                        {isHovered && (
                          <circle
                            cx={coord.x}
                            cy={coord.y}
                            r="8.5"
                            fill={strokeColor}
                            fillOpacity="0.22"
                          />
                        )}
                        <circle
                          cx={coord.x}
                          cy={coord.y}
                          r={isHovered ? "5.5" : "4"}
                          fill={strokeColor}
                          stroke={isLight ? "#ffffff" : "#1c1917"}
                          strokeWidth="2"
                        />
                      </>
                    )}

                    <rect
                      x={coord.x - hitWidth / 2}
                      y={PLOT.top}
                      width={Math.max(hitWidth, 16)}
                      height={plotHeight}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIndex(index)}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        )}
      </div>
    </section>
  );
}