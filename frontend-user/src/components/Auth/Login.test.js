import { render, screen } from '@testing-library/react';
import { useGoogleLogin } from '@react-oauth/google';
import Login from './Login';

jest.mock('@react-oauth/google', () => ({
  useGoogleLogin: jest.fn(),
}));

test('does not initialize Google sign-in without a client ID', () => {
  render(<Login googleClientId="" />);

  expect(useGoogleLogin).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'ចូលជាមួយ Google' })).toBeDisabled();
  expect(screen.getByRole('status')).toHaveTextContent('REACT_APP_GOOGLE_CLIENT_ID');
});
