describe('apiRequest API URL normalization', () => {
  const originalApiUrl = process.env.REACT_APP_API_URL;
  const originalFetch = global.fetch;

  afterEach(() => {
    if (originalApiUrl === undefined) {
      delete process.env.REACT_APP_API_URL;
    } else {
      process.env.REACT_APP_API_URL = originalApiUrl;
    }
    global.fetch = originalFetch;
    jest.resetModules();
  });

  test.each([
    ['http://localhost:8000', 'http://localhost:8000/api/auth/login'],
    ['http://localhost:8000/api/', 'http://localhost:8000/api/auth/login'],
    ['http://localhost:8000/api/v1', 'http://localhost:8000/api/auth/login'],
    ['http://localhost:8000/api/v1/api', 'http://localhost:8000/api/auth/login'],
  ])('normalizes %s to the backend API route', async (apiUrl, expectedUrl) => {
    process.env.REACT_APP_API_URL = apiUrl;
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ status: 'ok' }),
    });

    const { apiRequest } = require('./apiClient');
    await apiRequest('/auth/login');

    expect(global.fetch).toHaveBeenCalledWith(
      expectedUrl,
      expect.objectContaining({ method: 'GET' }),
    );
  });
});
