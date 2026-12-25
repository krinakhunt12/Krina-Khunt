import type { Row } from '@/data/insights';

/** Horizontal bars as a real table: every value is readable without colour or a pointer. */
export default function BarChart({ title, rows, unit = '', before, after }: { title: string; rows: Row[]; unit?: string; before?: string; after?: string }) {
  const max = Math.max(...rows.map(r => Math.max(r.value, r.before ?? 0)), 1);
  const bar = (value: number, muted: boolean) => (
    <span className="chart-line">
      <span className="chart-bar" data-muted={muted} style={{ width: `${(value / max) * 82}%` }} />
      <span className="tabular-nums">{value.toLocaleString('en-IN')}{unit}</span>
    </span>
  );
  return (
    <figure className="chart panel">
      <figcaption>{title}</figcaption>
      {before && (
        <p className="chart-legend" aria-hidden="true">
          <span><i data-muted="true" />{before}</span><span><i />{after}</span>
        </p>
      )}
      <table>
        <thead className="sr-only"><tr><th>Item</th>{before && <th>{before}</th>}<th>{after ?? 'Value'}</th></tr></thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              {before ? <td>{bar(r.before ?? 0, true)}{bar(r.value, false)}</td> : <td>{bar(r.value, false)}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
