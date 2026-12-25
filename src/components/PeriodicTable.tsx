'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import { ELEMENTS, FAMILIES, projectsFor, type Element } from '@/data/elements';
import EvidenceMap from './EvidenceMap';
import SkillSphere from './SkillSphere';

const VIEWS = [
  ['map', 'Evidence map'],
  ['table', 'Periodic table'],
  ['sphere', '3D sphere'],
] as const;

const hue = (family: string) => ({ '--hue': `var(--${family})` }) as React.CSSProperties;

function Table({ selected, onSelect }: { selected: Element; onSelect: (symbol: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  // Arm the fly-in only for tables that start below the fold, so content is never hidden without JS.
  useEffect(() => {
    const node = ref.current;
    if (!node || node.getBoundingClientRect().top < window.innerHeight * 0.85) return;
    node.dataset.state = 'waiting';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.dataset.state = 'ready';
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(node);
    return () => { observer.disconnect(); delete node.dataset.state; };
  }, []);

  return (
    <div ref={ref} className="ptable assemble">
      {FAMILIES.map(f => (
        <div key={f.id} className="pfamily" style={{ ...hue(f.id), '--cols': f.cols } as React.CSSProperties}>
          <h3 className="mb-2 border-b-2 pb-1 text-sm font-bold" style={{ borderColor: 'var(--hue)' }}>{f.name}</h3>
          <div className="pfamily-grid">
            {ELEMENTS.filter(e => e.family === f.id).map(e => {
              const count = projectsFor(e).length;
              return (
                <div key={e.symbol} className="pcell" style={{ '--i': ELEMENTS.indexOf(e) } as React.CSSProperties}>
                  <button type="button" className="tile" aria-pressed={e === selected} aria-label={`${e.name}, ${count} projects`} title={e.name} onClick={() => onSelect(e.symbol)}>
                    <span className="text-[10px] font-semibold leading-none">{count || '·'}</span>
                    <span className="self-center text-2xl font-extrabold leading-none">{e.symbol}</span>
                    <span className="truncate text-center text-[9px] leading-tight">{e.name}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function Explorer({ symbol }: { symbol: string | null }) {
  const [view, setView] = useState<(typeof VIEWS)[number][0]>('map');
  const selected = ELEMENTS.find(e => e.symbol === symbol) ?? ELEMENTS[0];
  const used = projectsFor(selected);
  // Next.js keeps useSearchParams in step with the History API, without a navigation.
  const select = (next: string) => window.history.replaceState(null, '', `?el=${next}`);

  return (
    <div>
      <div className="mb-6 inline-flex rounded-full border border-line bg-card p-1" role="group" aria-label="View">
        {VIEWS.map(([v, label]) => (
          <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${view === v ? 'bg-accent text-accent-ink' : ''}`}>
            {label}
          </button>
        ))}
      </div>

      {view === 'map' && <EvidenceMap selected={selected} onSelect={select} />}
      {view === 'table' && <Table selected={selected} onSelect={select} />}
      {view === 'sphere' && <SkillSphere selected={selected} onSelect={select} />}

      <div className="panel mt-10 grid gap-6 p-6 md:grid-cols-[auto_1fr] md:p-8" style={hue(selected.family)} aria-live="polite">
        <div className="flex h-32 w-32 items-center justify-center rounded text-6xl font-extrabold text-card" style={{ background: 'var(--hue)' }}>{selected.symbol}</div>
        <div>
          <h3 className="text-3xl font-bold">{selected.name}</h3>
          <p className="mt-1 text-muted">{selected.note}</p>
          {selected.atWork && <p className="mt-3 text-sm font-semibold">Used in day-to-day work at Codesmiths.</p>}
          {used.length > 0 ? (
            <>
              <p className="mt-4 mb-2 text-sm font-semibold">Found in {used.length} {used.length === 1 ? 'project' : 'projects'}</p>
              <ul className="flex flex-wrap gap-2">
                {used.map(p => (
                  <li key={p.id}><a className="chip hover:border-ink" href={p.liveUrl} target="_blank" rel="noopener noreferrer">{p.title} ↗</a></li>
                ))}
              </ul>
            </>
          ) : (
            !selected.atWork && <p className="mt-4 text-sm text-muted">No public project lists this one yet.</p>
          )}
        </div>
      </div>
      <p className="mt-4 text-sm text-muted">Select an element to see the projects that use it.</p>
    </div>
  );
}

function FromUrl() {
  return <Explorer symbol={useSearchParams().get('el')} />;
}

/** The fallback is what gets prerendered, so the table is in the static HTML. */
export default function PeriodicTable() {
  return (
    <Suspense fallback={<Explorer symbol={null} />}>
      <FromUrl />
    </Suspense>
  );
}
