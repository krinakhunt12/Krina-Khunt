import { githubActivity, IMAGE_WEIGHTS, projectKinds, techUsage, themeContrast } from '@/data/insights';
import BarChart from './BarChart';

export default async function PostChart({ name }: { name: string }) {
  if (name === 'tech') return <BarChart title="Projects using each technology" rows={techUsage()} />;
  if (name === 'kind') return <BarChart title="Projects by type" rows={projectKinds()} />;
  if (name === 'contrast') return <BarChart title="Weakest contrast ratio on cards (4.5 or more passes)" rows={themeContrast()} unit=":1" />;
  if (name === 'weight') {
    const total = (key: 'before' | 'value') => IMAGE_WEIGHTS.reduce((sum, r) => sum + (r[key] ?? 0), 0);
    return (
      <>
        <dl className="stat-row">
          <div><dt>PNG total</dt><dd>{(total('before') / 1024).toFixed(1)} MB</dd></div>
          <div><dt>WebP total</dt><dd>{total('value')} KB</dd></div>
          <div><dt>Saved</dt><dd>{Math.round((1 - total('value') / total('before')) * 100)}%</dd></div>
        </dl>
        <BarChart title="File size per screenshot" rows={IMAGE_WEIGHTS} unit=" KB" before="PNG" after="WebP" />
      </>
    );
  }

  const data = await githubActivity();
  if (!data) return <p className="panel p-5">GitHub couldn&apos;t be reached just now. The figures will return at the next refresh.</p>;
  const when = (date: string | Date) => new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  return (
    <>
      <dl className="stat-row">
        <div><dt>Public repositories</dt><dd>{data.total}</dd></div>
        <div><dt>Last push</dt><dd>{data.recent[0] ? when(data.recent[0].pushed_at) : '—'}</dd></div>
        <div><dt>Checked</dt><dd>{when(data.checked)}</dd></div>
      </dl>
      <BarChart title="Repositories by main language" rows={data.languages} />
      <ul className="chart panel">
        {data.recent.map(r => (
          <li key={r.name} className="flex justify-between gap-4 border-b border-line py-2 last:border-0">
            <a href={r.html_url} target="_blank" rel="noopener noreferrer" className="truncate underline">{r.name}</a>
            <span className="shrink-0 text-muted">{when(r.pushed_at)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
