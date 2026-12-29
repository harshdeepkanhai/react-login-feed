import { expect, test } from 'vitest';
import { getInitials } from './getInitials';

test('uses the first letters of two words', () => {
  expect(getInitials('Leanne Graham')).toBe('L G');
});

test('does not crash on a single-word name', () => {
  expect(getInitials('Garsh')).toBe('G');
});