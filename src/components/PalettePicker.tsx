'use client';

import { useEffect, useRef, useState } from 'react';
import { remember } from './CookieConsent';

/** Matches the blocks in app/themes.css. */
const PALETTES = [
  { id: 'mint', name: 'Ice Mint', colour: '#99e2d0' },
  { id: 'moderno', name: 'Moderno Tan', colour: '#c99b63' },
  { id: 'rose', name: 'Dusty Rose', colour: '#d8a0ad' },
  { id: 'lime', name: 'Acid Lime', colour: '#d4f478' },
  { id: 'lavender', name: 'Muted Lavender', colour: '#b8a1e3' },
  { id: 'orange', name: 'Burnt Orange', colour: '#e89560' },
  { id: 'sage', name: 'Sage Green', colour: '#a3c9a8' },
  { id: 'butter', name: 'Butter Yellow', colour: '#f5df8e' },
];

function applyPalette(id: string) {
  document.documentElement.dataset.palette = id;
  remember('palette', id);
}

export default function PalettePicker() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(PALETTES[0].id);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !box.current!.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', close);
    return () => { window.removeEventListener('pointerdown', close); window.removeEventListener('keydown', close); };
  }, [open]);

  const choose = (id: string) => {
    applyPalette(id);
    setCurrent(id);
  };

  return (
    <div ref={box} className="relative">
      <button type="button" className="p-2" aria-label="Choose colour palette" aria-expanded={open}
        onClick={() => { setCurrent(document.documentElement.dataset.palette ?? PALETTES[0].id); setOpen(!open); }}>
        <span className="swatch block bg-accent" />
      </button>
      {open && (
        <div className="palette-menu">
          {PALETTES.map(p => (
            <button key={p.id} type="button" className="palette-option" aria-pressed={current === p.id} onClick={() => choose(p.id)}>
              <span className="swatch" style={{ background: p.colour }} />{p.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
