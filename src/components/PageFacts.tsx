import CountUp from './bits/CountUp';

/** A drifting outline of the page name, with a few facts about what is on it. */
export default function PageFacts({ word, facts }: { word: string; facts: [string, number | string][] }) {
  return (
    <div className="page-facts">
      <div className="ghost-band" aria-hidden="true">
        <div>{Array.from({ length: 8 }, (_, i) => <span key={i}>{word}</span>)}</div>
      </div>
      <dl>
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{typeof value === 'number' ? <CountUp value={value} /> : value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
