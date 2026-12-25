import type { Row } from '@/data/insights';

/** Counts repeated names, most frequent first. */
export const tally = (names: string[]): Row[] => {
  const count = new Map<string, number>();
  names.forEach(n => count.set(n, (count.get(n) ?? 0) + 1));
  return [...count].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value || a.label.localeCompare(b.label));
};
