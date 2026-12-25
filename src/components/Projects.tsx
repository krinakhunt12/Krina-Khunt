'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { PROJECTS } from '@/constants';
import { elementForTech } from '@/data/elements';
import type { Project } from '@/types';

const FILTERS: { id: 'all' | Project['category']; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'fullstack', label: 'Full stack' },
  { id: 'ml', label: 'Machine learning' },
];

/** A bare profile URL is not a repository, and a repo URL is not a live demo. */
const isRepo = (url: string) => /github\.com\/[^/]+\/[^/]+/.test(url);

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const elements = project.tech.map(t => ({ t, e: elementForTech(t) }));
  return (
    <article className="case panel grid gap-6 p-5 md:grid-cols-2 md:gap-10 md:p-8" style={{ '--i': index } as React.CSSProperties}>
      <div className={`case-stage ${index % 2 ? 'md:order-2' : ''}`}>
        <div className="case-window">
          <div className="flex gap-1.5 border-b border-line px-3 py-2" aria-hidden="true">
            {[0, 1, 2].map(i => <i key={i} className="h-2 w-2 rounded-full bg-line" />)}
          </div>
          <div className="relative aspect-[16/10]">
            <Image src={project.image} alt={`${project.title} screenshot`} fill sizes="(max-width: 768px) 100vw, 520px" className="object-cover object-top" />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <p className="flex items-center justify-between text-sm font-semibold text-muted">
          <span>{FILTERS.find(f => f.id === project.category)?.label}</span>
          <span className="text-3xl font-extrabold text-line">{String(index + 1).padStart(2, '0')}</span>
        </p>
        <h3 className="text-3xl font-bold">{project.title}</h3>
        <p className="text-muted">{project.description}</p>
        {/* The stack, written like a chemical formula */}
        <ul className="flex flex-wrap items-center gap-y-2 border-y border-line py-3" aria-label="Built with">
          {elements.map(({ t, e }, i) => (
            <li key={t} className="flex items-center">
              {i > 0 && <span className="px-1.5 text-muted" aria-hidden="true">·</span>}
              {e ? (
                <Link href={`/skills?el=${e.symbol}`} className="group/el relative text-xl font-extrabold" style={{ color: `var(--${e.family})` }} aria-label={e.name}>
                  {e.symbol}
                  <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 rounded bg-ink px-2 py-0.5 text-xs font-semibold whitespace-nowrap text-paper opacity-0 group-hover/el:opacity-100 group-focus-visible/el:opacity-100">{e.name}</span>
                </Link>
              ) : <span className="text-sm">{t}</span>}
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted">{project.tech.join(', ')}</p>
        <div className="mt-auto flex flex-wrap gap-3">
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

  return (
    <>
      {!limit && (
        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map(f => (
            <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
              className={`rounded-full border border-line px-4 py-1.5 text-sm font-semibold ${filter === f.id ? 'bg-accent text-accent-ink' : 'bg-card'}`}>
              {f.label}
            </button>
          ))}
        </div>
      )}
      <div className={`flex flex-col gap-8 ${limit ? 'case-deck' : ''}`}>
        {(limit ? list.slice(0, limit) : list).map((p, i) => <ProjectCard key={p.id} project={p} index={i} />)}
      </div>
    </>
  );
};

export default Projects;
