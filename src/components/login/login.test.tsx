import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Login from '.';

test('login fields have labels', () => {
  render(<Login onLogin={() => {}} />);
  expect(screen.getByLabelText('Username:')).toBeTruthy();
  expect(screen.getByLabelText('Password:')).toBeTruthy();
});