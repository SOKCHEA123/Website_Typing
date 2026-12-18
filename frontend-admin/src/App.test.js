import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;

function mockFetchForRole(role) {
  global.fetch = jest.fn((url) =>
    Promise.resolve({
      status: 200,
      ok: true,
      json: () =>
        Promise.resolve(
          String(url).endsWith("/api/auth/me")
            ? {
                id: 1,
                username: "test-user",
                email: "test@example.com",
                role,
                created_at: "2026-01-01T00:00:00Z",
              }
            : []
        ),
    })
  );
}

beforeEach(() => {
  localStorage.setItem('kta_admin_token', 'test-token');
  localStorage.removeItem('kta_admin_language');
  mockFetchForRole("admin");
});

afterEach(() => {
  global.fetch = originalFetch;
  localStorage.removeItem('kta_admin_token');
  localStorage.removeItem('kta_admin_language');
});

test('renders the admin dashboard', async () => {
  render(<App />);
  expect(await screen.findByText('ទិដ្ឋភាពទូទៅនៃប្រព័ន្ធ')).toBeInTheDocument();
});

test('switches the admin interface between English and Khmer', async () => {
  render(<App />);
  expect(await screen.findByText('ទិដ្ឋភាពទូទៅនៃប្រព័ន្ធ')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'English' }));
  expect(await screen.findByText('System overview')).toBeInTheDocument();
  expect(screen.getByText('Total lessons')).toBeInTheDocument();
  expect(await screen.findByText('No results yet.')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'ភាសាខ្មែរ' }));
  expect(await screen.findByText('ទិដ្ឋភាពទូទៅនៃប្រព័ន្ធ')).toBeInTheDocument();
});

test('allows moderators into lesson, category, and report sections only', async () => {
  mockFetchForRole("moderator");
  render(<App />);

  fireEvent.click(await screen.findByRole('button', { name: 'English' }));

  expect(await screen.findByText('Manage lessons and challenges')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Lessons' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Categories' }));
  expect(await screen.findByText('Organize lessons by topic, level, or category')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Analytics and reports' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Users' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'System settings' })).not.toBeInTheDocument();
  expect(screen.queryByText('System overview')).not.toBeInTheDocument();
});
