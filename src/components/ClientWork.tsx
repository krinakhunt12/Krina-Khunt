import { CLIENT_WORK } from '@/constants';

export default function ClientWork() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {CLIENT_WORK.map(w => (
        <article key={w.name} className="panel reveal p-6">
          <p className="text-sm font-semibold text-accent">{w.kind}</p>
          <h3 className="mt-1 text-2xl font-bold">{w.name}</h3>
          <p className="mt-2 text-muted">{w.desc}</p>
          <ul className="mt-4 flex flex-wrap gap-2">{w.stack.map(t => <li key={t} className="chip">{t}</li>)}</ul>
        </article>
      ))}
    </div>
  );
}
