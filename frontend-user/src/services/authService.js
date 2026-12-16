import { apiRequest, setAuthSession, clearAuthSession, getToken } from './apiClient';

export const authService = {
  async login(email, password) {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: { email, password },
    });

    if (data.token) {
      setAuthSession(data.token, data.user);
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

    if (data.token) {
      setAuthSession(data.token, data.user);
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

  logout() {
    clearAuthSession();
  },
};