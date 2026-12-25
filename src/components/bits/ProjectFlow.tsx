import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/constants';

/** Two rows of project photos drifting in opposite directions. */
export default function ProjectFlow() {
  const half = Math.ceil(PROJECTS.length / 2);
  return (
    <div className="flow">
      {[PROJECTS.slice(0, half), PROJECTS.slice(half)].map((row, r) => (
        <div key={r} className="flow-row" data-reverse={r === 1}>
          {[0, 1].map(copy => row.map(p => (
            <Link key={`${copy}-${p.id}`} href="/projects" className="flow-item" aria-hidden={copy === 1} tabIndex={copy ? -1 : undefined}>
              <Image src={p.image} alt={`${p.title} preview`} fill sizes="320px" className="object-cover object-top" />
              <span>{p.title}</span>
            </Link>
          )))}
        </div>
      ))}
    </div>
  );
}
