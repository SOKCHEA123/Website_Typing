import { useCallback, useEffect, useRef, useState } from "react";
import { fetchDashboardData } from "../../../service/dashboardApi";
import { DASHBOARD_RESULTS_LIMIT } from "../constants/dashboardConfig";

export function useDashboardData(t) {
  const [lessons, setLessons] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const requestId = useRef(0);

  const refresh = useCallback(async () => {
    const currentRequestId = ++requestId.current;
    setLoading(true);
    setError("");

    try {
      const { lessons: lessonData, results: resultData } =
        await fetchDashboardData({ resultLimit: DASHBOARD_RESULTS_LIMIT });

      if (!Array.isArray(lessonData) || !Array.isArray(resultData)) {
        throw new Error(t("dashboard.invalid_response"));
      }

      if (currentRequestId === requestId.current) {
        setLessons(lessonData);
        setResults(resultData);
      }
    } catch (err) {
      if (currentRequestId === requestId.current) {
        setError(err?.message || t("common.server_error"));
      }
    } finally {
      if (currentRequestId === requestId.current) {
        setLoading(false);
      }
    }
  }, [t]);

  useEffect(() => {
    refresh();
    return () => {
      requestId.current += 1;
    };
  }, [refresh]);

  return {
    lessons,
    results,
    loading,
    error,
    refresh,
    clearError: () => setError(""),
  };
}