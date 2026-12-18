// Results/pages/ResultsPage.jsx
import React, { useCallback, useEffect, useState } from "react";
import { deleteResult, fetchResults } from "../../../service/resultsApi";
import { useLanguage } from "../../../translate";

import ResultsHeader from "../components/ui/ResultsHeader";
import ResultsFilterBar from "../components/ui/ResultsFilterBar";
import ResultsTable from "../components/tables/ResultsTable";
import ErrorAlert from "../shared/ErrorAlert";
import DeleteResultModal from "../modals/DeleteResultModal";

export default function ResultsPage({ theme = "light" }) {
  const { language, t } = useLanguage();
  const isLight = theme === "light";
  const [results, setResults] = useState([]);
  const [mode, setMode] = useState("all");
  const [playerName, setPlayerName] = useState("");
  const [submittedPlayerName, setSubmittedPlayerName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadResults = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchResults({
        mode,
        playerName: submittedPlayerName,
        limit: 100,
      });
      setResults(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || t("មិនអាចទាញលទ្ធផលបានទេ។"));
    } finally {
      setLoading(false);
    }
  }, [mode, submittedPlayerName, t]);

  useEffect(() => {
    loadResults();
  }, [loadResults]);

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    try {
      await deleteResult(deleteTarget.id);
      setResults((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.message || t("បរាជ័យក្នុងការលុបលទ្ធផល។"));
    }
  }

  return (
    <div className="space-y-6">
      <ResultsHeader
        title={t("ប្រវត្តិលទ្ធផលវាយអក្សរ")}
        subtitle={t("ពិនិត្យ និងគ្រប់គ្រងកំណត់ត្រាពិន្ទុរបស់អ្នកលេង")}
        isLight={isLight}
      />

      <ResultsFilterBar
        mode={mode}
        onModeChange={setMode}
        playerName={playerName}
        onPlayerNameChange={setPlayerName}
        onSearch={setSubmittedPlayerName}
        t={t}
        isLight={isLight}
      />

      <ErrorAlert message={error} />

      <ResultsTable
        results={results}
        loading={loading}
        language={language}
        onDelete={(item) => setDeleteTarget(item)}
        t={t}
        isLight={isLight}
      />

      <DeleteResultModal
        item={deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        t={t}
      />
    </div>
  );
}