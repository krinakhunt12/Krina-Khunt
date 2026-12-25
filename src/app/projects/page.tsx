import JsonLd from '@/components/JsonLd';
import ProjectList from '@/components/Projects';
import SectionHead from '@/components/SectionHead';
import { PROCESS_STEPS, PROJECTS } from '@/constants';
import { SITE, absolute, breadcrumbs, pageMeta } from '@/lib/site';

export const metadata = pageMeta('Projects: web apps and machine learning', 'E-commerce platforms, FastAPI file tools, a clinic website and machine learning projects including LeafGuard plant disease detection, built by Krina Khunt.', '/projects');

const list = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: PROJECTS.map((p, i) => ({
    '@type': 'ListItem', position: i + 1,
    item: { '@type': 'CreativeWork', name: p.title, description: p.description, url: p.liveUrl, image: absolute(p.image), creator: { '@id': `${SITE.url}/#person` } },
  })),
};

export default function Projects() {
  return (
    <main className="wrap pt-32">
      <JsonLd data={breadcrumbs(['Projects', '/projects'])} />
      <JsonLd data={list} />
      <SectionHead page title="Projects" intro="Select an element on any card to see what else uses it." />
      <ProjectList />
      <section className="pt-24">
        <SectionHead title="From idea to launch" />
        <ol className="grid gap-6 md:grid-cols-4">
          {PROCESS_STEPS.map(p => (
            <li key={p.step} className="reveal border-t-2 border-line pt-3">
              <span className="text-sm font-semibold text-muted">{p.step}</span>
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-1 text-muted">{p.desc}</p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
