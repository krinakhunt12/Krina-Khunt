import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { PROJECTS } from '@/constants';
import { elementForTech } from '@/data/elements';
import { KINDS, isRepo, projectPath, slugOf } from '@/lib/projects';
import { SITE, absolute, breadcrumbs, pageMeta } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(p => ({ slug: slugOf(p) }));

const find = async (params: Props['params']) => {
  const { slug } = await params;
  return PROJECTS.find(p => slugOf(p) === slug) ?? notFound();
};

/** Cut at a word, to the length a search result shows. */
const summary = (text: string) => (text.length <= 158 ? text : `${text.slice(0, text.lastIndexOf(' ', 155))}…`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await find(params);
  const meta = pageMeta(`${project.title}: ${KINDS[project.category].toLowerCase()} project`, summary(project.description), projectPath(project));
  const images = [project.image];
  return { ...meta, keywords: project.tech, openGraph: { ...meta.openGraph, images }, twitter: { ...meta.twitter, images } };
}

export default async function ProjectPage({ params }: Props) {
  const project = await find(params);
  const live = !isRepo(project.liveUrl);
  const code = isRepo(project.githubUrl);
  // Projects sharing the most technology come first.
  const related = PROJECTS.filter(p => p.id !== project.id)
    .map(p => ({ p, shared: p.tech.filter(t => project.tech.includes(t)) }))
    .sort((a, b) => b.shared.length - a.shared.length)
    .slice(0, 3);

  return (
    <main className="wrap pt-28">
      <JsonLd data={breadcrumbs(['Projects', '/projects'], [project.title, projectPath(project)])} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': code ? 'SoftwareSourceCode' : 'CreativeWork',
        name: project.title, description: project.description, url: absolute(projectPath(project)), image: absolute(project.image),
        keywords: project.tech.join(', '), author: { '@id': `${SITE.url}/#person` },
        ...(code && { codeRepository: project.githubUrl }),
        ...(live && { sameAs: project.liveUrl }),
      }} />

      <article className="mx-auto max-w-4xl">
        <Link href="/projects" className="font-semibold underline decoration-accent decoration-2 underline-offset-4">← All projects</Link>
        <p className="kicker mt-6 text-accent">{KINDS[project.category]} project</p>
        <h1 className="mt-2 text-4xl md:text-6xl">{project.title}</h1>
        <p className="mt-5 text-lg text-muted">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {live && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Live site ↗</a>}
          {code && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-plain">Source code ↗</a>}
          <Link href="/contact" className="btn btn-plain">Ask about this project</Link>
        </div>

        <div className="panel relative my-10 aspect-[16/10] overflow-hidden">
          <Image src={project.image} alt={`Screenshot of ${project.title}`} fill preload quality={90} sizes="(max-width: 960px) 100vw, 896px" className="object-contain" />
        </div>

        <h2 className="text-2xl">What {project.title} is built with</h2>
        <dl className="mt-4 divide-y divide-line border-y border-line">
          {project.tech.map(tech => {
            const element = elementForTech(tech);
            const also = PROJECTS.filter(p => p.id !== project.id && p.tech.includes(tech));
            return (
              <div key={tech} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr]">
                <dt className="font-bold">{element ? <Link href={`/skills?el=${element.symbol}`} className="hover:text-accent">{tech}</Link> : tech}</dt>
                <dd className="text-muted">
                  {element?.note}
                  {also.length > 0 && (
                    <span className="block text-sm">
                      Also used in {also.map((p, i) => <span key={p.id}>{i > 0 && ', '}<Link href={projectPath(p)} className="underline underline-offset-4">{p.title}</Link></span>)}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </article>

      <nav className="mx-auto mt-16 max-w-4xl" aria-label="Related projects">
        <h2 className="mb-4 text-2xl">Related projects</h2>
        <ul className="grid gap-6 sm:grid-cols-3">
          {related.map(({ p }) => (
            <li key={p.id} className="panel overflow-hidden">
              <Link href={projectPath(p)} className="group block">
                <span className="relative block aspect-[16/10]"><Image src={p.image} alt="" fill sizes="(max-width: 640px) 100vw, 290px" className="object-cover" /></span>
                <span className="block p-4 font-bold group-hover:text-accent">{p.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
