export function getInitials(name: string) {
  const words = name.trim().split(/\s+/);
  return words.slice(0, 2).map((word) => word[0]).join(' ');
}