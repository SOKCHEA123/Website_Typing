import { apiRequest } from './apiClient';

export const arenaService = {
  getPracticeTexts(level = 'easy') {
    return apiRequest(`/practice/texts?level=${encodeURIComponent(level)}`);
  },

  savePracticeResult(resultPayload) {
    return apiRequest('/practice/results', {
      method: 'POST',
      body: resultPayload, // { textId, wpm, accuracy, duration, errors }
    });
  },

  getLeaderboard(period = 'all-time') {
    return apiRequest(`/leaderboard?period=${encodeURIComponent(period)}`);
  },
};