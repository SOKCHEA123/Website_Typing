import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const originalFetch = global.fetch;

beforeEach(() => {
  localStorage.setItem('kta_admin_token', 'test-token');
  localStorage.removeItem('kta_admin_language');
  global.fetch = jest.fn().mockResolvedValue({
    status: 200,
    ok: true,
    json: () => Promise.resolve([]),
  });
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
