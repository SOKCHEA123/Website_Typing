import { apiRequest } from './api';
import { clearAccessToken, setAccessToken } from './authStorage';
export { clearAccessToken, getAccessToken, setAccessToken } from './authStorage';

async function login(email, password) {
  const data = await apiRequest('/auth/login', {
    method: 'POST',
    body: { email, password },
  });
  const token = data && (data.accessToken || data.token);

  if (token) {
    setAccessToken(token);
  }

  return data;
}

async function register(username, email, password) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: { username, email, password },
  });
}

function logout() {
  clearAccessToken();
  window.localStorage.removeItem('user');
}

export const authService = {
  login,
  register,
  logout,
};