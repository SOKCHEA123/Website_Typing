// Reports/pages/ReportsPage.jsx
import React, { useCallback, useEffect, useState } from "react";
import { useLanguage } from "../../../translate";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../shared/EmptyState";
import ReportsTable from "../components/tables/ReportsTable";
import ReportDetailModal from "../modals/ReportDetailModal";
import { REPORT_FILTERS } from "../utils/reportsUtils";
import { fetchReports } from "../../../service/reportsApi";

export default function ReportsPage() {
  const { t } = useLanguage();
  const [reports, setReports] = useState([]);
  const [period, setPeriod] = useState("weekly");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);

  const loadReports = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchReports(period);
      if (!Array.isArray(data)) {
        throw new Error(t("reports.invalid_response"));
      }
      setReports(data);
    } catch (requestError) {
      setError(requestError.message || t("មិនអាចទាញរបាយការណ៍បានទេ។"));
    } finally {
      setLoading(false);
    }
  }, [period, t]);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  return (
    <section className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
      <PageHeader
        title={t("របាយការណ៍")}
        onRefresh={loadReports}
        loading={loading}
        t={t}
      />
      <div className="my-5 flex flex-wrap items-center justify-between gap-3">
        <label className="text-sm text-stone-300">
          {t("រយៈពេល")}
          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="ml-3 rounded-lg border border-stone-700 bg-stone-950 px-3 py-2 text-sm text-stone-100"
          >
            {REPORT_FILTERS.map((filter) => (
              <option key={filter.id} value={filter.id}>{t(filter.labelKey)}</option>
            ))}
          </select>
        </label>
      </div>
      {error ? (
        <EmptyState
          error={error}
          onRetry={loadReports}
          t={t}
        />
      ) : (
        <ReportsTable
          reports={reports}
          loading={loading}
          onView={setSelectedReport}
          t={t}
        />
      )}

      <ReportDetailModal
        report={selectedReport}
        onClose={() => setSelectedReport(null)}
        t={t}
      />
    </section>
  );
}