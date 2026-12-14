import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('navigates between home, practice, challenge, and leaderboard', async () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: /បង្កើនល្បឿនម្រាមដៃ/ })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'ហ្វឹកហាត់' }));
  expect(screen.getByRole('heading', { name: 'ហ្វឹកហាត់វាយអក្សរខ្មែរតាមលំដាប់' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'ប្រកួតប្រជែង' }));
  expect(screen.getByRole('heading', { name: 'ប្រកួតប្រជែងល្បឿនវាយអក្សរខ្មែរ' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'តារាងពិន្ទុ' }));
  expect(screen.getByRole('table')).toBeInTheDocument();
});
