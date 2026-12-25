'use client';

import { useRef } from 'react';
import { ELEMENTS } from '@/data/elements';
import { useAnimationLoop } from '../useAnimationLoop';

/** A band of skills that drifts, and speeds up while the page is scrolling. */
export default function VelocityBand() {
  const track = useRef<HTMLDivElement>(null);
  const motion = useRef({ x: 0, scroll: 0, boost: 0 });

  useAnimationLoop(track, (dt, still) => {
    if (still || !dt) return;
    const m = motion.current;
    const speed = Math.min(Math.abs(window.scrollY - m.scroll) / dt, 1500);
    m.scroll = window.scrollY;
    m.boost += (speed * 0.25 - m.boost) * Math.min(dt * 6, 1);
    const half = track.current!.scrollWidth / 2;
    m.x = (m.x + (40 + m.boost) * dt) % half;
    track.current!.style.transform = `translateX(${-m.x}px)`;
  });

  return (
    <div className="band" aria-hidden="true">
      <div ref={track} className="band-track">
        {[0, 1].map(copy => ELEMENTS.map(el => (
          <span key={`${copy}-${el.symbol}`} className="band-item" style={{ '--hue': `var(--${el.family})` } as React.CSSProperties}>
            {el.name}<i />
          </span>
        )))}
      </div>
    </div>
  );
}
