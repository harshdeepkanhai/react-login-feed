
import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('shows the login screen first', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Login' })).toBeTruthy();
  expect(screen.queryByText('Feed')).toBeNull();
});