'use client';

import { useRef } from 'react';
import { useAnimationLoop } from '../useAnimationLoop';

/** Counts up to the value; the real number is in the HTML before any script runs. */
export default function CountUp({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const time = useRef(0);

  useAnimationLoop(ref, (dt, still) => {
    time.current += dt;
    const progress = still ? 1 : Math.min(time.current / 1.4, 1);
    ref.current!.textContent = (value * (1 - (1 - progress) ** 3)).toFixed(decimals);
  });

  return <span ref={ref} className="tabular-nums">{value.toFixed(decimals)}</span>;
}
