const configuredApiUrl = process.env.REACT_APP_API_URL || 'http://localhost:8000';
const API_ROOT = configuredApiUrl.replace(/\/+$/, '').replace(/(?:\/api(?:\/v1)?)+$/i, '');
const API_URL = `${API_ROOT}/api`;

export function getToken() {
  return localStorage.getItem('token');
}

export function setAuthSession(token, user) {
  if (token) {
    localStorage.setItem('token', token);
  }
  if (user) {
    localStorage.setItem('user', JSON.stringify(user));
  }
}

export function clearAuthSession() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export async function apiRequest(endpoint, { method = 'GET', body, token } = {}) {
  const authToken = token ?? getToken();
  const headers = {
    'Content-Type': 'application/json',
  };

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const response = await fetch(`${API_URL}${normalizedEndpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || data.detail || 'មានបញ្ហាក្នុងការទំនាក់ទំនងជាមួយម៉ាស៊ីនមេ។');
  }

  return data;
}