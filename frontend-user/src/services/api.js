import { getAccessToken } from './authStorage';

const API_BASE_URL = process.env.REACT_APP_API_URL;

export async function apiRequest(path, options = {}) {
  if (!API_BASE_URL) {
    throw new Error('សូមកំណត់ REACT_APP_API_URL មុនពេលហៅ API។');
  }
  if (typeof path !== 'string' || !path.trim()) {
    throw new TypeError('API path មិនត្រឹមត្រូវទេ។');
  }

  const { body, headers: requestHeaders, ...requestOptions } = options;
  const headers = new Headers(requestHeaders || {});
  const token = getAccessToken();
  let requestBody = body;

  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  if (
    body !== undefined
    && !(typeof FormData !== 'undefined' && body instanceof FormData)
    && typeof body !== 'string'
  ) {
    headers.set('Content-Type', 'application/json');
    requestBody = JSON.stringify(body);
  }

  const baseUrl = API_BASE_URL.replace(/\/+$/, '');
  const endpoint = `${baseUrl}/${path.replace(/^\/+/, '')}`;
  const response = await fetch(endpoint, {
    ...requestOptions,
    headers,
    body: requestBody,
  });

  let responseData = null;
  if (response.status !== 204) {
    const contentType = response.headers.get('content-type') || '';
    responseData = contentType.includes('application/json')
      ? await response.json()
      : await response.text();
  }

  if (!response.ok) {
    const message = responseData && typeof responseData === 'object' && responseData.message
      ? responseData.message
      : `API request failed with status ${response.status}.`;
    throw new Error(message);
  }

  return responseData;
}