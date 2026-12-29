
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import App from './App';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals()
});

test('shows the login screen first', () => {
  render(<App />);
  expect(screen.getByRole('button', { name: 'Login' })).toBeTruthy();
  expect(screen.queryByText('Feed')).toBeNull();
});

test('shows the users after login', async () => {
  const fakeUsers = [
    { id: 1, name: 'Jeethu', email: 'jeethu@example.com', address: { city: 'Hanchi' } },
  ];
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => fakeUsers }));

  render(<App />);
  fireEvent.change(screen.getByLabelText('Username:'), { target: { value: 'x' } });
  fireEvent.change(screen.getByLabelText('Password:'), { target: { value: 'x' } });
  fireEvent.click(screen.getByRole('button', { name: 'Login' }));

  expect(await screen.findByText('Jeethu')).toBeTruthy();
});

test('shows an error when users fail to load', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));

  render(<App />);
  fireEvent.change(screen.getByLabelText('Username:'), { target: { value: 'x' } });
  fireEvent.change(screen.getByLabelText('Password:'), { target: { value: 'x' } });
  fireEvent.click(screen.getByRole('button', { name: 'Login' }));
  const alert = await screen.findByRole('alert');
  expect(alert.textContent).toContain('Could not load users. Please try again later.');
});

test('shows a user name as text, never as HTML', async () => {
  const attack = '<img src=x onerror=alert(1)>';
  const fakeUsers = [
    { id: 1, name: attack, email: 'a@example.com', address: { city: 'Ranchi' } },
  ];
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => fakeUsers }));

  render(<App />);
  fireEvent.change(screen.getByLabelText('Username:'), { target: { value: 'x' } });
  fireEvent.change(screen.getByLabelText('Password:'), { target: { value: 'x' } });
  fireEvent.click(screen.getByRole('button', { name: 'Login' }));

  expect(await screen.findByText(attack)).toBeTruthy();
  expect(document.querySelector('img')).toBeNull();
});