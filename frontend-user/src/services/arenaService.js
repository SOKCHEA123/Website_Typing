import { apiRequest } from './apiClient';

export const arenaService = {
  getCategories({ isChallenge = null } = {}) {
    const params = new URLSearchParams();
    if (isChallenge !== null && isChallenge !== undefined) {
      params.set('is_challenge', String(isChallenge));
    }
    const query = params.toString() ? `?${params.toString()}` : '';
    return apiRequest(`/categories${query}`);
  },

  getLessonsByCategory(categoryId, { isChallenge = false } = {}) {
    const params = new URLSearchParams({
      category_id: String(categoryId),
      is_challenge: String(isChallenge),
    });
    return apiRequest(`/lessons?${params.toString()}`);
  },

  getPracticeTexts() {
    return apiRequest('/practice/texts');
  },

  getChallenges() {
    return apiRequest('/challenges');
  },

  savePracticeResult(resultPayload) {
    return apiRequest('/practice/results', {
      method: 'POST',
      body: resultPayload, // { textId, wpm, accuracy, duration, errors }
    });
  },

  submitChallenge(challengeId, resultPayload) {
    return apiRequest(`/challenges/${encodeURIComponent(challengeId)}/submit`, {
      method: 'POST',
      body: resultPayload,
    });
  },

  getLeaderboard(period = 'all-time') {
    return apiRequest(`/leaderboard?period=${encodeURIComponent(period)}`);
  },
};