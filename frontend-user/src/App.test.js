import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { authService } from './services/authService';
import { arenaService } from './services/arenaService';

// Mock Vercel Analytics - use virtual mock since package may not be in test environment
jest.mock(
  '@vercel/analytics/react',
  () => ({
    Analytics: () => null,
  }),
  { virtual: true }
);

test('requires login before opening practice, challenge, or leaderboard', async () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /បង្កើនល្បឿនម្រាមដៃ/ })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'ហ្វឹកហាត់' }));
  expect(screen.getByRole('heading', { name: 'ចូលគណនី' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'ប្រកួតប្រជែង' }));
  expect(screen.getByRole('heading', { name: 'ចូលគណនី' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'តារាងពិន្ទុ' }));
  expect(screen.getByRole('heading', { name: 'ចូលគណនី' })).toBeInTheDocument();
});

test('returns to the leaderboard after a successful login', async () => {
  const loginSpy = jest
    .spyOn(authService, 'login')
    .mockResolvedValue({ user: { email: 'player@example.com' } });
  const leaderboardSpy = jest.spyOn(arenaService, 'getLeaderboard').mockResolvedValue([]);

  render(<App />);

  await userEvent.click(screen.getByRole('button', { name: 'តារាងពិន្ទុ' }));
  await userEvent.type(screen.getByLabelText('អ៊ីម៉ែល'), 'player@example.com');
  await userEvent.type(screen.getByLabelText('ពាក្យសម្ងាត់'), 'password');
  const loginForm = screen.getByLabelText('អ៊ីម៉ែល').closest('form');
  await userEvent.click(within(loginForm).getByRole('button', { name: 'ចូលគណនី' }));

  expect(await screen.findByRole('heading', { name: 'តារាងពិន្ទុ' })).toBeInTheDocument();
  expect(loginSpy).toHaveBeenCalledWith('player@example.com', 'password');
  expect(leaderboardSpy).toHaveBeenCalled();

  loginSpy.mockRestore();
  leaderboardSpy.mockRestore();
});
