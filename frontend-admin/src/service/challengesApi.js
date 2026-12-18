import { apiRequest } from './client';

export const challengesApi = {
  // List Open Challenges
  getChallenges(params = {}) {
    const query = new URLSearchParams(
      Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '')
      )
    ).toString();
    const path = query ? `/api/challenges?${query}` : '/api/challenges';
    return apiRequest(path, { method: 'GET' });
  },

  createChallenge(payload) {
    return apiRequest('/api/challenges', {
      method: 'POST',
      body: payload,
    });
  },

  updateChallenge(challengeId, payload) {
    return apiRequest(`/api/challenges/${challengeId}`, {
      method: 'PUT',
      body: payload,
    });
  },

  deleteChallenge(challengeId) {
    return apiRequest(`/api/challenges/${challengeId}`, {
      method: 'DELETE',
    });
  },

  // Submit Challenge
  submitChallenge(challengeId, payload) {
    return apiRequest(`/api/challenges/${challengeId}/submit`, {
      method: 'POST',
      body: payload,
    });
  },
};

export default challengesApi;