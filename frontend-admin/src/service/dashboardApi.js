import { fetchLessons } from "./lessonsApi";
import { fetchResults } from "./resultsApi";

export async function fetchDashboardData({ resultLimit = 50 } = {}) {
  const [lessons, results] = await Promise.all([
    fetchLessons(),
    fetchResults({ limit: resultLimit }),
  ]);

  return { lessons, results };
}
