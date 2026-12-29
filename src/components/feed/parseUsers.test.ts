import { expect, test } from 'vitest';
import { parseUsers } from './parseUsers';

const goodUser = { id: 1, name: 'Jeethu', email: 'jeethu@example.com', address: { city: 'Ranchi' } };

test('drops a user with a null name and keeps the rest', () => {
  const badUser = { ...goodUser, id: 2, name: null };
  expect(parseUsers([goodUser, badUser])).toEqual([goodUser]);
});

test('rejects data that is not a list', () => {
  expect(() => parseUsers({ error: 'db down' })).toThrow();
});