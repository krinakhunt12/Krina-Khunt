'use client';

import { useEffect, useState } from 'react';
import { tally } from '@/lib/tally';
import BarChart from './BarChart';

interface Repo { name: string; html_url: string; language: string | null; pushed_at: string; fork: boolean }

const when = (date: string) => new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

/** Public repositories, read from GitHub by the visitor's browser. */
export default function GithubActivity() {
  const [repos, setRepos] = useState<Repo[] | 'failed'>();

  useEffect(() => {
    const request = new AbortController();
    fetch('https://api.github.com/users/krinakhunt12/repos?per_page=100&sort=pushed', { signal: request.signal })
      .then(res => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((all: Repo[]) => setRepos(all.filter(r => !r.fork)))
      .catch(() => { if (!request.signal.aborted) setRepos('failed'); });
    return () => request.abort();
  }, []);

  if (!repos) return <p className="panel p-5" role="status">Asking GitHub for the latest figures…</p>;
  if (repos === 'failed') return <p className="panel p-5">GitHub couldn&apos;t be reached just now. Try again a little later.</p>;

  return (
    <>
      <dl className="stat-row">
        <div><dt>Public repositories</dt><dd>{repos.length}</dd></div>
        <div><dt>Last push</dt><dd>{repos[0] ? when(repos[0].pushed_at) : '—'}</dd></div>
        <div><dt>Languages</dt><dd>{new Set(repos.flatMap(r => r.language ?? [])).size}</dd></div>
      </dl>
      <BarChart title="Repositories by main language" rows={tally(repos.flatMap(r => r.language ?? [])).slice(0, 8)} />
      <ul className="chart panel">
        {repos.slice(0, 5).map(r => (
          <li key={r.name} className="flex justify-between gap-4 border-b border-line py-2 last:border-0">
            <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="truncate underline">{r.name}</a>
            <span className="shrink-0 text-muted">{when(r.pushed_at)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
