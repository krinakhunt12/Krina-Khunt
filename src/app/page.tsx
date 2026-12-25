import Image from 'next/image';
import Link from 'next/link';
import ClientWork from '@/components/ClientWork';
import Hero from '@/components/Hero';
import PeriodicTable from '@/components/PeriodicTable';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';
import SectionHead from '@/components/SectionHead';
import { BLOG_POSTS, PROCESS_STEPS, SERVICES } from '@/constants';
import { byNewest } from '@/lib/date';

export default function Home() {
  return (
    <main>
      <Hero />
      <section className="wrap py-12">
        <SectionHead title="What I can build for you" />
        <div className="grid gap-6 md:grid-cols-3">
          {SERVICES.map(s => (
            <div key={s.num} className="panel reveal p-6">
              <h3 className="text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="wrap py-12" id="skills">
        <SectionHead title="Skills, with the evidence" intro="No percentage bars. Each dot is a project where the skill is really used." />
        <PeriodicTable />
      </section>
      <section className="wrap py-16">
        <SectionHead title="Selected compounds" intro="What those elements make when you combine them.">
          <Link href="/projects" className="btn btn-plain self-start md:self-auto">All projects</Link>
        </SectionHead>
        <Projects limit={4} />
      </section>
      <section className="wrap py-16">
        <SectionHead title="Where I've worked" />
        <Experience />
      </section>
      <section className="wrap py-16">
        <SectionHead title="Client work" intro="Products I've worked on whose code isn't public." />
        <ClientWork />
      </section>
      <section className="wrap py-16">
        <SectionHead title="How a project runs" />
        <ol className="grid gap-6 md:grid-cols-4">
          {PROCESS_STEPS.map(p => (
            <li key={p.step} className="reveal border-t-2 border-accent pt-3">
              <span className="text-sm font-semibold text-muted">{p.step}</span>
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-1 text-muted">{p.desc}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="wrap py-16">
        <SectionHead title="Latest writing">
          <Link href="/blogs" className="btn btn-plain self-start md:self-auto">All articles</Link>
        </SectionHead>
        <div className="grid gap-6 md:grid-cols-3">
          {byNewest(BLOG_POSTS).slice(0, 3).map(p => (
            <Link key={p.id} href={`/blogs/${p.id}`} className="panel reveal group overflow-hidden">
              <span className="relative block aspect-[16/9]"><Image src={p.image} alt="" fill sizes="(max-width: 768px) 100vw, 380px" className="object-cover" /></span>
              <span className="block p-5">
                <span className="text-sm text-muted">{p.date} · {p.readTime}</span>
                <h3 className="mt-1 text-lg font-bold group-hover:text-accent">{p.title}</h3>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap py-16">
        <SectionHead title="Let's talk" />
        <Contact />
      </section>
    </main>
  );
}
