'use client';

import { useEffect } from 'react';

/** Site-wide: a spotlight that follows the pointer across cards, and sparks on click. */
export default function PointerEffects() {
  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const move = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>('.panel');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };

    const spark = (e: PointerEvent) => {
      if (still || e.button !== 0 || e.pointerType === 'touch') return;
      for (let i = 0; i < 8; i++) {
        const line = document.createElement('span');
        line.className = 'spark';
        line.style.left = `${e.clientX}px`;
        line.style.top = `${e.clientY}px`;
        document.body.append(line);
        line.animate(
          [{ transform: `rotate(${i * 45}deg) translateX(6px) scaleX(1)` }, { transform: `rotate(${i * 45}deg) translateX(26px) scaleX(0)` }],
          { duration: 420, easing: 'ease-out' },
        ).onfinish = () => line.remove();
      }
    };

    const fine = window.matchMedia('(pointer: fine)').matches && !still;
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    if (fine) document.body.append(ring);
    let pulled: HTMLElement | null = null;
    const follow = (e: PointerEvent) => {
      if (!fine) return;
      const target = e.target as Element;
      ring.style.translate = `${e.clientX}px ${e.clientY}px`;
      ring.dataset.over = String(Boolean(target.closest('a, button, input, textarea')));
      const button = target.closest<HTMLElement>('.btn');
      if (pulled && pulled !== button) pulled.style.translate = '';
      pulled = button;
      if (button) {
        const r = button.getBoundingClientRect();
        button.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
      }
    };

    window.addEventListener('pointermove', follow, { passive: true });
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', spark, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointermove', follow);
      ring.remove();
      window.removeEventListener('pointerdown', spark);
    };
  }, []);

  return null;
}
