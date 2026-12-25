'use client';

import { useState } from 'react';
import { ELEMENTS, FAMILIES, projectsFor, type Element } from '@/data/elements';
import { PROJECTS } from '@/constants';

/** Skills down the side, projects across the top, a dot wherever one was used in the other. */
export default function EvidenceMap({ selected, onSelect }: { selected: Element; onSelect: (symbol: string) => void }) {
  const [column, setColumn] = useState<number | null>(null);
  const rows = ELEMENTS.filter(e => projectsFor(e).length > 0);

  return (
    <div className="panel relative overflow-x-auto p-4 md:p-6" onPointerLeave={() => setColumn(null)}>
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <caption className="sr-only">Which projects use which skill</caption>
        <thead>
          <tr>
            <td className="sticky left-0 w-48 bg-card" />
            {PROJECTS.map(p => (
              <th key={p.id} scope="col" className="h-52 min-w-9 px-1 align-bottom font-semibold" onPointerEnter={() => setColumn(p.id)}>
                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={`vertical ${column === p.id ? 'text-accent' : ''}`}>{p.title}</a>
              </th>
            ))}
          </tr>
        </thead>
        {FAMILIES.map(family => {
          const members = rows.filter(e => e.family === family.id);
          if (!members.length) return null;
          return (
            <tbody key={family.id} style={{ '--hue': `var(--${family.id})` } as React.CSSProperties}>
              {members.map(e => (
                <tr key={e.symbol} className={e === selected ? 'bg-[color-mix(in_srgb,var(--hue)_12%,transparent)]' : ''}>
                  <th scope="row" className="sticky left-0 bg-card py-0.5 pr-4 text-left font-semibold whitespace-nowrap">
                    <button type="button" aria-pressed={e === selected} onClick={() => onSelect(e.symbol)} className="flex items-center gap-2">
                      <span className="inline-block w-7 font-extrabold" style={{ color: 'var(--hue)' }}>{e.symbol}</span>{e.name}
                    </button>
                  </th>
                  {PROJECTS.map(p => {
                    const used = p.tech.some(t => e.aliases.includes(t));
                    return (
                      <td key={p.id} className={`border border-line text-center ${column === p.id ? 'bg-line/40' : ''}`} onPointerEnter={() => setColumn(p.id)}>
                        {used && <><span className="dot" /><span className="sr-only">used</span></>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          );
        })}
      </table>
    </div>
  );
}
