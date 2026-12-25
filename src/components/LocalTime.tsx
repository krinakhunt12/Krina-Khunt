'use client';

import { useSyncExternalStore } from 'react';

const subscribe = (change: () => void) => {
  const id = setInterval(change, 1000);
  return () => clearInterval(id);
};
const now = () => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true }).format(new Date());

export default function LocalTime() {
  // Blank on the server: the time there would be stale by the time it is read.
  const time = useSyncExternalStore(subscribe, now, () => '');
  return <span className="tabular-nums">{time || '--:--'}</span>;
}
