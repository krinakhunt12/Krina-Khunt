'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { PROJECTS } from '@/constants';
import { elementForTech } from '@/data/elements';
import { isRepo, projectPath } from '@/lib/projects';
import type { Project } from '@/types';

const FILTERS: { id: 'all' | Project['category']; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Full stack' },
  { id: 'ml', label: 'Machine learning' },
];

/** One project: the whole screenshot on one side, its details on the other. */
const Tour = ({ project, index, total }: { project: Project; index: number; total: number }) => {
  const elements = project.tech.map(t => ({ t, e: elementForTech(t) }));

  return (
    <article className="tour panel" data-flip={index % 2 === 1}>
      {/* 16:10, the shape of the screenshots, so nothing is cut off */}
      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="tour-photo" tabIndex={-1} aria-hidden="true">
        <Image src={project.image} alt="" fill quality={90} sizes="(max-width: 1024px) 100vw, 640px" className="object-contain" />
      </a>

      <div className="tour-info">
        <p className="flex items-baseline gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          <span className="font-display text-3xl text-accent">{String(index + 1).padStart(2, '0')}</span>
          <span>/ {String(total).padStart(2, '0')} · {FILTERS.find(f => f.id === project.category)?.label}</span>
        </p>
        <h3 className="text-3xl md:text-4xl"><Link href={projectPath(project)} className="hover:text-accent">{project.title}</Link></h3>
        <span className="h-px w-12 bg-accent" />
        <p className="text-muted">{project.description}</p>
        {/* The stack, written like a chemical formula */}
        <ul className="flex flex-wrap items-center gap-y-1" aria-label="Built with">
          {elements.map(({ t, e }, i) => (
            <li key={t} className="flex items-center">
              {i > 0 && <span className="px-1.5 text-muted" aria-hidden="true">·</span>}
              {e ? (
                <Link href={`/skills?el=${e.symbol}`} className="text-xl font-extrabold" style={{ color: `var(--${e.family})` }} aria-label={e.name} title={e.name}>{e.symbol}</Link>
              ) : <span className="text-sm">{t}</span>}
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">{project.tech.join(', ')}</p>
        <div className="flex flex-wrap gap-3">
          <Link href={projectPath(project)} className="btn btn-plain" aria-label={`Details of ${project.title}`}>Details</Link>
          {!isRepo(project.liveUrl) && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Live site ↗</a>}
          {isRepo(project.githubUrl) && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-plain">Source code ↗</a>}
        </div>
      </div>
    </article>
  );
};

const Projects = ({ limit }: { limit?: number }) => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['id']>('all');
  const list = PROJECTS.filter(p => filter === 'all' || p.category === filter);

  const visible = limit ? list.slice(0, limit) : list;

  return (
    <>
      {!limit && (
        <div className="wrap mb-8 flex flex-wrap gap-2">
          {FILTERS.map(f => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
              className={`rounded-full border border-line px-4 py-1.5 text-sm font-semibold ${filter === f.id ? 'bg-accent text-accent-ink' : 'bg-card'}`}>
              {f.label}
            </button>
          ))}
        </div>
      )}
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5">
        {visible.map((p, i) => <Tour key={p.id} project={p} index={i} total={visible.length} />)}
      </div>
    </>
  );
};

export default Projects;
