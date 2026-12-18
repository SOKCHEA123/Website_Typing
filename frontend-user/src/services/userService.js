import { apiRequest } from './apiClient';

export const userService = {
  getStats() {
    return apiRequest('/users/me/stats');
  },

  getHistory(limit = 20) {
    return apiRequest(`/users/me/history?limit=${encodeURIComponent(limit)}`);
  },

  updateProfile(profile) {
    return apiRequest('/users/me', {
      method: 'PATCH',
      body: profile,
    });
  },

  changePassword(currentPassword, newPassword) {
    return apiRequest('/auth/change-password', {
      method: 'POST',
      body: {
        current_password: currentPassword,
        new_password: newPassword,
      },
    });
  },
};
