const ACCESS_TOKEN_KEY = 'khmerTypingArena.accessToken';

function getStorage() {
  if (typeof window === 'undefined' || !window.localStorage) {
    throw new Error('ការផ្ទុកទិន្នន័យក្នុងកម្មវិធីរុករកមិនអាចប្រើបានទេ។');
  }

  return window.localStorage;
}

export function getAccessToken() {
  return getStorage().getItem(ACCESS_TOKEN_KEY);
}

export function setAccessToken(token) {
  if (typeof token !== 'string' || !token.trim()) {
    throw new TypeError('Access token ត្រូវតែជាអក្សរដែលមិនទទេ។');
  }

  getStorage().setItem(ACCESS_TOKEN_KEY, token);
}

export function clearAccessToken() {
  getStorage().removeItem(ACCESS_TOKEN_KEY);
}
