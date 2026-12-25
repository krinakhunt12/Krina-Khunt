import Lanyard from '@/components/bits/Lanyard';
import PageFacts from '@/components/PageFacts';
import Timeline from '@/components/Timeline';
import Experience from '@/components/Experience';
import JsonLd from '@/components/JsonLd';
import SectionHead from '@/components/SectionHead';
import { ABOUT_STORY, VALUES, EDUCATION, CERTIFICATIONS } from '@/constants';
import { breadcrumbs, pageMeta } from '@/lib/site';

export const metadata = pageMeta('About: experience and education', 'Krina Khunt is a full stack developer at Codesmiths Technologies with a B.Tech in Information Technology from Silver Oak University and an interest in computer vision for farming.', '/about');

export default function About() {
  return (
    <main className="wrap pt-28">
      <JsonLd data={breadcrumbs(['About', '/about'])} />
      <SectionHead page title="About me" intro="A developer who likes the interface and the model behind it equally." />

      <PageFacts word="About" facts={[['Based in', 'Ahmedabad'], ['Working since', '2025'], ['Certifications', CERTIFICATIONS.length]]} />

      <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-8">
          {ABOUT_STORY.map(s => (
            <div key={s.title} className="reveal">
              <h2 className="text-2xl">{s.title}</h2>
              <p className="mt-2 text-lg text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
        <Lanyard />
      </div>

      <section className="pt-24">
        <SectionHead title="The path so far" intro="The line draws itself as you scroll." />
        <Timeline />
      </section>

      <section className="pt-24">
        <SectionHead title="Experience" />
        <Experience />
      </section>

      <section className="grid gap-12 pt-24 md:grid-cols-2">
        <div>
          <SectionHead title="Education" />
          <ul className="space-y-6">
            {EDUCATION.map(e => (
              <li key={e.title} className="panel reveal p-5">
                <p className="text-sm font-semibold text-muted">{e.period}</p>
                <h3 className="text-xl font-bold">{e.title}</h3>
                <p className="text-muted">{e.place} · {e.score}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHead title="Certifications" />
          <ul className="divide-y divide-line">
            {CERTIFICATIONS.map(c => <li key={c} className="py-3">{c}</li>)}
          </ul>
        </div>
      </section>

      <section className="pt-24">
        <SectionHead title="What I care about" />
        <div className="grid gap-8 md:grid-cols-3">
          {VALUES.map(v => (
            <div key={v.title} className="reveal border-t-2 border-brass pt-3">
              <h3 className="text-xl font-bold">{v.title}</h3>
              <p className="mt-1 text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
