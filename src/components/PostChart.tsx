import { IMAGE_WEIGHTS, projectKinds, techUsage, themeContrast } from '@/data/insights';
import BarChart from './BarChart';
import GithubActivity from './GithubActivity';

export default function PostChart({ name }: { name: string }) {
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

  return <GithubActivity />;
}
