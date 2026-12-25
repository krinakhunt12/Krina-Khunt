'use client';

import Link from 'next/link';
import { useState } from 'react';

/** Bottom to top, the way the application is built. */
const LAYERS = [
  { id: 'data', name: 'Data', line: 'Where it is kept', symbols: ['Mg', 'My'] },
  { id: 'intelligence', name: 'Intelligence', line: 'What it can predict', symbols: ['Tf', 'Cv', 'Sk', 'Pt'] },
  { id: 'server', name: 'Server', line: 'How it behaves', symbols: ['Nd', 'Ex', 'Fa', 'Ra'] },
  { id: 'interface', name: 'Interface', line: 'What people touch', symbols: ['Re', 'Nx', 'Ts', 'Tw'] },
] as const;

export default function StackHero() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div onPointerLeave={() => setActive(null)}>
      <div className="stack-scene" aria-hidden="true">
        <div className="stack" data-open={active !== null}>
          {LAYERS.map((layer, level) => (
            <div key={layer.id} className="stack-layer" data-active={active === layer.id}
              style={{ '--level': level, '--hue': `var(--${layer.id})` } as React.CSSProperties}
              onPointerEnter={() => setActive(layer.id)}>
              {layer.symbols.map(s => <span key={s}>{s}</span>)}
            </div>
          ))}
        </div>
      </div>

      <ul className="grid grid-cols-2 gap-2">
        {[...LAYERS].reverse().map(layer => (
          <li key={layer.id}>
            <Link href={`/skills?el=${layer.symbols[0]}`} className="block rounded-xl border border-line bg-card px-3 py-2 transition-colors"
              style={active === layer.id ? { borderColor: `var(--${layer.id})` } : undefined}
              onPointerEnter={() => setActive(layer.id)} onFocus={() => setActive(layer.id)} onBlur={() => setActive(null)}>
              <span className="flex items-center gap-2 text-sm font-bold"><i className="h-2.5 w-2.5 rounded-sm" style={{ background: `var(--${layer.id})` }} />{layer.name}</span>
              <span className="text-xs text-muted">{layer.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
