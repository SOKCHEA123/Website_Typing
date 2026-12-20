import { apiRequest, setAuthSession, clearAuthSession, getToken } from './apiClient';

export const authService = {
  async login(email, password) {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: { email, password },
    });

    const token = data.token || data.access_token;
    if (token) {
      setAuthSession(token, data.user);
    }
    return data;
  },

  async register(username, email, password) {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: { username, email, password },
    });
  },

  async loginWithGoogle(accessToken, profile) {
    const data = await apiRequest('/auth/google', {
      method: 'POST',
      body: { accessToken, profile },
    });

    const token = data.token || data.access_token;
    if (token) {
      setAuthSession(token, data.user);
    }
    return data;
  },

  async loginWithTelegram(telegramPayload) {
    const data = await apiRequest('/auth/telegram', {
      method: 'POST',
      body: telegramPayload,
    });

    const token = data.token || data.access_token;
    if (token) {
      setAuthSession(token, data.user);
    }
    return data;
  },

  async getMe() {
    const token = getToken();
    if (!token) return null;

    const data = await apiRequest('/auth/me', {
      method: 'GET',
      token,
    });

    const currentUser = data.user || data;
    localStorage.setItem('user', JSON.stringify(currentUser));
    return currentUser;
  },

  async logout() {
    const token = getToken();
    try {
      if (token) {
        await apiRequest('/auth/logout', {
          method: 'POST',
          token,
        });
      }
    } finally {
      clearAuthSession();
    }
  },
};