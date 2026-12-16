// Dashboard/pages/DashboardPage.jsx
import React, { useMemo, useState } from "react";
import { useLanguage } from "../../../translate";

import DashboardHeader from "../components/ui/DashboardHeader";
import StatCardsGrid from "../components/ui/StatCardsGrid";
import RecentResultsTable from "../components/tables/RecentResultsTable";
import WpmTrendChart from "../components/charts/WpmTrendChart";
import TimeFilterSelect from "../components/controls/TimeFilterSelect";
import RefreshButton from "../components/controls/RefreshButton";
import { ErrorAlert } from "../shared";
import {
  buildStatCards,
  computeDashboardStats,
  filterDashboardResults,
} from "../utils/dashboardUtils";
import { useDashboardData } from "../hooks/useDashboardData";

export default function DashboardPage({ onNavigate, theme = "dark" }) {
  const { language, t } = useLanguage();
  const isLight = theme === "light";
  const [timeRange, setTimeRange] = useState("all");
  const { lessons, results, loading, error, refresh, clearError } =
    useDashboardData(t);

  const filteredResults = useMemo(
    () => filterDashboardResults(results, timeRange),
    [results, timeRange]
  );
  const stats = computeDashboardStats(filteredResults);
  const cards = buildStatCards({ lessons, results: filteredResults, stats, t });

  return (
    <div className="space-y-6">
      <DashboardHeader
        title={t("dashboard.overview")}
        subtitle={t("dashboard.subtitle")}
        t={t}
        isLight={isLight}
        actions={
          <>
            <TimeFilterSelect
              value={timeRange}
              onChange={setTimeRange}
              t={t}
              isLight={isLight}
            />
            <RefreshButton
              loading={loading}
              onRefresh={refresh}
              t={t}
              isLight={isLight}
            />
          </>
        }
      />

      <ErrorAlert
        message={error}
        onRetry={refresh}
        onClose={clearError}
        t={t}
        isLight={isLight}
      />

      <StatCardsGrid cards={cards} isLight={isLight} t={t} />

      <WpmTrendChart
        results={filteredResults}
        loading={loading}
        language={language}
        t={t}
        isLight={isLight}
      />

      <RecentResultsTable
        results={filteredResults}
        loading={loading}
        language={language}
        onViewAll={() => onNavigate("results")}
        t={t}
        isLight={isLight}
      />
    </div>
  );
}