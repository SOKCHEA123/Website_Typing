// Reports/pages/ReportsPage.jsx
import React, { useState } from "react";
import { BarChart3 } from "lucide-react";
import { useLanguage } from "../../../translate";
import PageHeader from "../components/ui/PageHeader";
import EmptyState from "../shared/EmptyState";
import ReportsTable from "../components/tables/ReportsTable";
import ReportDetailModal from "../modals/ReportDetailModal";
import { INITIAL_REPORTS } from "../utils/reportsUtils";

export default function ReportsPage() {
  const { t } = useLanguage();
  const [reports] = useState(INITIAL_REPORTS);
  const [selectedReport, setSelectedReport] = useState(null);

  // ដាក់ false ដើម្បីបង្ហាញសារ Placeholder ដូចកូដដើម
  // ដាក់ true ពេលចាប់ផ្តើមមានទិន្នន័យពិត
  const isFeatureReady = false;

  return (
    <section className="rounded-2xl border border-stone-800 bg-stone-900 p-6">
      <PageHeader icon={BarChart3} title={t("របាយការណ៍")} />

      {!isFeatureReady ? (
        <EmptyState message={t("មុខងារនេះនៅមិនទាន់បានបង្កើតទេ")} />
      ) : (
        <ReportsTable reports={reports} onSelect={setSelectedReport} />
      )}

      <ReportDetailModal
        isOpen={Boolean(selectedReport)}
        onClose={() => setSelectedReport(null)}
        data={selectedReport}
      />
    </section>
  );
}