export type SortDirection = 'asc' | 'desc';

export function sortByField<T extends Record<string, unknown>>(
  items: T[],
  field: keyof T,
  direction: SortDirection = 'asc'
): T[] {
  const factor = direction === 'asc' ? 1 : -1;
  return [...items].sort((a, b) => {
    const left = a[field];
    const right = b[field];
    if (left === right) return 0;
    return left > right ? factor : -factor;
  });
}
