'use client';

import { useRef } from 'react';
import { useAnimationLoop } from '../useAnimationLoop';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}=+*';

/** Letters settle into place from left to right when the heading appears. */
export default function DecryptedText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const time = useRef(0);
  const done = useRef(false);

  useAnimationLoop(ref, (dt, still) => {
    if (done.current) return;
    time.current += dt;
    const settled = still ? text.length : Math.floor(time.current * Math.max(18, text.length));
    done.current = settled >= text.length;
    ref.current!.textContent = done.current ? text : [...text]
      .map((c, i) => (i < settled || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
      .join('');
  });

  return <span ref={ref}>{text}</span>;
}
