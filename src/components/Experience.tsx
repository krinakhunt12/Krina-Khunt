import { EXPERIENCE } from '@/constants';

const Experience = () => (
  <ol className="border-l border-line">
    {EXPERIENCE.map(job => (
      <li key={job.role} className="reveal relative pb-10 pl-8 last:pb-0">
        <span className="absolute top-1.5 -left-[6px] h-[11px] w-[11px] rounded-full bg-accent ring-4 ring-paper" />
        <p className="font-mono text-sm text-muted">{job.period}</p>
        <h3 className="mt-1 text-2xl font-bold">{job.role} <span className="text-muted">at {job.company}</span></h3>
        <p className="mt-2 max-w-2xl text-muted">{job.desc}</p>
      </li>
    ))}
  </ol>
);

export default Experience;
