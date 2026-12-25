'use client';

import { useRef } from 'react';
import { useAnimationLoop } from '../useAnimationLoop';

/** A statement whose words light up one by one as you scroll through it. */
export default function ScrollWords({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useAnimationLoop(ref, (_, still) => {
    const node = ref.current!;
    const { top, height } = node.getBoundingClientRect();
    const view = window.innerHeight;
    const progress = still ? 1 : Math.min(1, Math.max(0, (view * 0.9 - top) / (view * 0.45 + height)));
    const words = node.children as HTMLCollectionOf<HTMLElement>;
    for (let i = 0; i < words.length; i++) {
      words[i].style.opacity = String(0.15 + 0.85 * Math.min(1, Math.max(0, progress * words.length - i)));
    }
  });

  return (
    <p ref={ref} className="statement">
      {text.split(' ').map((word, i) => <span key={i}>{word} </span>)}
    </p>
  );
}
