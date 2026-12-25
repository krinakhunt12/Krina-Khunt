'use client';

import { useRef } from 'react';
import { ELEMENTS, projectsFor, type Element } from '@/data/elements';
import { useAnimationLoop } from './useAnimationLoop';

/** Even spread of points over a unit sphere (Fibonacci lattice). */
const POINTS = ELEMENTS.map((_, i) => {
  const y = 1 - (2 * (i + 0.5)) / ELEMENTS.length;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(a) * r, y, Math.sin(a) * r];
});

export default function SkillSphere({ selected, onSelect }: { selected: Element; onSelect: (symbol: string) => void }) {
  const scene = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const state = useRef({ yaw: 0, pitch: -0.25, spin: 0.25, from: null as null | { x: number; y: number }, hover: false, moved: false });

  useAnimationLoop(scene, (dt, still) => {
    const s = state.current;
    if (!s.from && !s.hover && !still) s.yaw += s.spin * dt;
    const box = scene.current!;
    const radius = Math.min(box.clientWidth, box.clientHeight) * 0.42;
    const [cy, sy, cp, sp] = [Math.cos(s.yaw), Math.sin(s.yaw), Math.cos(s.pitch), Math.sin(s.pitch)];

    POINTS.forEach(([px, py, pz], i) => {
      const node = items.current[i];
      if (!node) return;
      const x = px * cy + pz * sy;
      const z0 = pz * cy - px * sy;
      const y = py * cp - z0 * sp;
      const z = py * sp + z0 * cp;
      node.style.transform = `translate3d(${x * radius}px, ${y * radius}px, 0) scale(${0.8 + z * 0.3})`;
      node.style.zIndex = String(Math.round((z + 1) * 50));
      node.style.opacity = String(0.35 + ((z + 1) / 2) * 0.65);
    });
  });

  return (
    <div
      ref={scene}
      className="sphere"
      role="group"
      aria-label="Skills on a rotating sphere. Drag to turn it."
      onPointerDown={e => { state.current.from = { x: e.clientX, y: e.clientY }; state.current.moved = false; }}
      onPointerMove={e => {
        const s = state.current;
        if (!s.from) return;
        const dx = e.clientX - s.from.x;
        const dy = e.clientY - s.from.y;
        if (!s.moved && Math.hypot(dx, dy) < 5) return;
        if (!s.moved) e.currentTarget.setPointerCapture(e.pointerId);
        s.moved = true;
        s.yaw += dx * 0.008;
        s.pitch = Math.max(-1.2, Math.min(1.2, s.pitch - dy * 0.008));
        if (dx) s.spin = Math.sign(dx) * 0.25;
        s.from = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={() => { state.current.from = null; }}
      onPointerCancel={() => { state.current.from = null; }}
      onPointerEnter={e => { if (e.pointerType === 'mouse') state.current.hover = true; }}
      onPointerLeave={() => { state.current.hover = false; state.current.from = null; }}
    >
      {ELEMENTS.map((element, i) => (
        <button
          key={element.symbol}
          ref={node => { items.current[i] = node; }}
          type="button"
          className="sphere-item"
          aria-label={`${element.name}, ${projectsFor(element).length} projects`}
          title={element.name}
          onClick={() => onSelect(element.symbol)}
        >
          <span className="tile h-full items-center justify-center!" aria-hidden="true" style={{ '--hue': `var(--${element.family})`, ...(element === selected && { background: 'var(--hue)', color: 'var(--card)' }) } as React.CSSProperties}>
            <span className="text-xl font-extrabold">{element.symbol}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
