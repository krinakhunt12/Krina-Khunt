'use client';

import { useRef } from 'react';
import { useAnimationLoop } from '../useAnimationLoop';

const GAP = 30;
const REACH = 150;

/** Dot field that lights up and leans away around the pointer. */
export default function DotGrid() {
  const ref = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: -999, y: -999 });

  useAnimationLoop(ref, () => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { width, height, left, top } = canvas.getBoundingClientRect();
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, width, height);
    const style = getComputedStyle(canvas);
    const base = style.getPropertyValue('--line');
    const lit = style.getPropertyValue('--accent');
    for (let x = GAP / 2; x < width; x += GAP) {
      for (let y = GAP / 2; y < height; y += GAP) {
        const dx = x - (pointer.current.x - left);
        const dy = y - (pointer.current.y - top);
        const distance = Math.hypot(dx, dy);
        const near = Math.max(0, 1 - distance / REACH);
        const push = (near * near * 12) / (distance || 1);
        ctx.fillStyle = near > 0 ? lit : base;
        ctx.globalAlpha = near > 0 ? 0.25 + near * 0.75 : 0.9;
        ctx.beginPath();
        ctx.arc(x + dx * push, y + dy * push, 1.2 + near * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });

  return (
    <canvas ref={ref} aria-hidden="true" className="dot-grid"
      onPointerMove={e => { pointer.current = { x: e.clientX, y: e.clientY }; }}
      onPointerLeave={() => { pointer.current = { x: -999, y: -999 }; }} />
  );
}
