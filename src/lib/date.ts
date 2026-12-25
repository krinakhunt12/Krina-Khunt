/** "June 24, 2026" → "2026-06-24", independent of the build machine's time zone. */
export const isoDate = (date: string) => new Date(`${date} UTC`).toISOString().slice(0, 10);

export const byNewest = <T extends { date: string }>(posts: T[]) => [...posts].sort((a, b) => isoDate(b.date).localeCompare(isoDate(a.date)));
