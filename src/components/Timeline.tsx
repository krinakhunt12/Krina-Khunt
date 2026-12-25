'use client';

import { useRef } from 'react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE } from '@/constants';
import { useAnimationLoop } from './useAnimationLoop';

/** A line that draws itself down the page as you read. */
export default function Timeline() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useAnimationLoop(root, (_, still) => {
    const rect = root.current!.getBoundingClientRect();
    const progress = still ? 1 : Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rect.top) / rect.height));
    line.current!.style.transform = `scaleY(${progress})`;
  });

  const entries = [
    ...EXPERIENCE.map(e => ({ when: e.period, title: e.role, where: e.company, kind: 'Work' })),
    ...EDUCATION.map(e => ({ when: e.period, title: e.title, where: `${e.place} · ${e.score}`, kind: 'Study' })),
  ];

  return (
    <div ref={root} className="timeline">
      <span ref={line} className="timeline-line" aria-hidden="true" />
      <ol>
        {entries.map(e => (
          <li key={e.title + e.when}>
            <div className="panel p-5">
              <p className="kicker text-accent">{e.kind} · {e.when}</p>
              <h3 className="mt-1 text-xl">{e.title}</h3>
              <p className="text-muted">{e.where}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-muted">Plus {CERTIFICATIONS.length} certifications, listed below.</p>
    </div>
  );
}
