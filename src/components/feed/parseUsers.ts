export type User = {
  id: number;
  name: string;
  email: string;
  address: { city: string };
};

function isUser(value: unknown): value is User {
  const user = value as Partial<User> | null;
  return (
    typeof user?.id === 'number' &&
    typeof user.name === 'string' &&
    typeof user.email === 'string' &&
    typeof user.address?.city === 'string'
  );
}

export function parseUsers(data: unknown): User[] {
  if (!Array.isArray(data)) throw new Error('Expected a list of users');
  return data.filter(isUser);
}