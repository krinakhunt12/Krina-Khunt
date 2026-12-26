import PageFacts from '@/components/PageFacts';
import { ELEMENTS, FAMILIES } from '@/data/elements';
import { PROJECTS } from '@/constants';
import JsonLd from '@/components/JsonLd';
import PeriodicTable from '@/components/PeriodicTable';
import SectionHead from '@/components/SectionHead';
import { METHODOLOGIES } from '@/constants';
import { breadcrumbs, pageMeta } from '@/lib/site';

export const metadata = pageMeta('Skills: React, Next.js, Node.js and Python', "Krina Khunt's skills as an interactive periodic table and 3D sphere: React, Next.js, TypeScript, Node.js, MongoDB, Python and machine learning, each linked to real projects.", '/skills', 'My skills as a periodic table, each one linked to a real project.');

export default function Skills() {
  return (
    <main className="wrap pt-28">
      <JsonLd data={breadcrumbs(['Skills', '/skills'])} />
      <SectionHead page title="Skills" intro="Select an element to see where I've used it." />
      <PageFacts word="Skills" facts={[['Skills listed', ELEMENTS.length], ['Areas', Object.keys(FAMILIES).length], ['Projects as evidence', PROJECTS.length]]} />
      <PeriodicTable />
      <section className="pt-24">
        <SectionHead title="How I work" />
        <dl className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {METHODOLOGIES.map(m => (
            <div key={m.title} className="reveal border-t-2 border-line pt-3">
              <dt className="text-xl font-bold">{m.title}</dt>
              <dd className="mt-1 text-muted">{m.desc}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
