'use client';

import { useState } from 'react';
import { PROJECTS, SERVICES } from '@/constants';
import { ELEMENTS, FAMILIES, elementForTech, projectsFor } from '@/data/elements';
import { SITE } from '@/lib/site';

/** Only skills with something behind them: a public project, or the day job. */
const SHELF = ELEMENTS.filter(e => e.atWork || projectsFor(e).length > 0);

/** Starting mixes, in the same order as SERVICES. */
const RECIPES = [['Re', 'Ts', 'Tw'], ['Nd', 'Mg'], ['Py', 'Tf', 'Cv']];

const sameMix = (a: string[], b: string[]) => a.length === b.length && a.every(s => b.includes(s));

/** Pick ingredients and see which real projects already combine them. */
export default function CompoundBuilder() {
  const [picked, setPicked] = useState<string[]>(RECIPES[0]);

  const toggle = (symbol: string) =>
    setPicked(old => (old.includes(symbol) ? old.filter(s => s !== symbol) : [...old, symbol]));

  const chosen = SHELF.filter(e => picked.includes(e.symbol));
  const matches = PROJECTS
    .map(project => {
      const symbols = project.tech.map(t => elementForTech(t)?.symbol);
      return { project, hits: chosen.filter(e => symbols.includes(e.symbol)) };
    })
    .filter(m => m.hits.length > 0)
    .sort((a, b) => b.hits.length - a.hits.length)
    .slice(0, 3);

  const names = chosen.map(e => e.name).join(', ');
  const mail = `mailto:${SITE.email}?subject=${encodeURIComponent(`A project using ${names}`)}&body=${encodeURIComponent(`Hi Krina,\n\nI am looking for help with something built on ${names}.\n\n`)}`;

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-3">
        {SERVICES.map((service, i) => (
          <button key={service.num} type="button" className="panel recipe p-6 text-left" aria-pressed={sameMix(picked, RECIPES[i])} onClick={() => setPicked(RECIPES[i])}>
            <span className="block text-xl font-bold">{service.title}</span>
            <span className="mt-2 block text-muted">{service.desc}</span>
          </button>
        ))}
      </div>

      <div className="panel mt-4 grid lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4 p-6">
          {FAMILIES.map(family => (
            <fieldset key={family.id} className="flex flex-wrap gap-2">
              <legend className="mb-2 text-xs uppercase tracking-[0.2em] text-muted">{family.name}</legend>
              {SHELF.filter(e => e.family === family.id).map(e => (
                <button key={e.symbol} type="button" className="ingredient" aria-pressed={picked.includes(e.symbol)} onClick={() => toggle(e.symbol)}>
                  <b style={{ color: `var(--${e.family})` }} aria-hidden="true">{e.symbol}</b> {e.name}
                </button>
              ))}
            </fieldset>
          ))}
        </div>

        <div className="border-t border-line p-6 lg:border-t-0 lg:border-l" aria-live="polite">
          {chosen.length === 0 ? (
            <p className="text-muted">Pick a few ingredients to see what they have made.</p>
          ) : (
            <>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Your formula</p>
              <p className="mt-1 font-display text-4xl font-semibold break-words text-accent">{chosen.map(e => e.symbol).join('·')}</p>
              {matches.length > 0 ? (
                <ul className="mt-6 divide-y divide-line">
                  {matches.map(({ project, hits }) => (
                    <li key={project.id} className="py-3">
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex justify-between gap-4 font-bold hover:text-accent">
                        <span>{project.title} ↗</span>
                        <span className="shrink-0 text-sm text-muted">{hits.length} of {chosen.length}</span>
                      </a>
                      <span className="text-sm text-muted">{hits.map(e => e.name).join(', ')}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-muted">No public project uses these yet. I use them at work.</p>
              )}
              <a href={mail} className="btn btn-primary mt-6">Email me this formula</a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
