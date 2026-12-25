import Image from 'next/image';
import Link from 'next/link';
import ProjectFlow from '@/components/bits/ProjectFlow';
import Render3D from '@/components/bits/Render3D';
import ScrollWords from '@/components/bits/ScrollWords';
import VelocityBand from '@/components/bits/VelocityBand';
import StackHero from '@/components/StackHero';
import RequestJourney from '@/components/RequestJourney';
import Terminal from '@/components/Terminal';
// import ClientWork from '@/components/ClientWork'; // hidden for now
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
      <VelocityBand />
      <ProjectFlow />
      <section className="relative overflow-hidden px-5 py-28 md:py-44">
        <div className="statement-3d"><Render3D /></div>
        <ScrollWords text="I design the screen, build the API behind it and train the model when the problem needs one. One developer, from the first sketch to the live link." />
      </section>
      <section className="wrap grid items-center gap-10 py-16 md:grid-cols-2">
        <div>
          <SectionHead title="One app, four layers" intro="I work through the whole stack, from the data to the screen. Hover a layer to pull it out, or pick one to see where I have used it." />
        </div>
        <StackHero />
      </section>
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
      <section className="wrap py-16">
        <SectionHead title="What happens when you click" intro="An illustration of one request travelling through a full stack app, using a plant disease check as the example." />
        <RequestJourney />
      </section>
      <section className="wrap py-16">
        <SectionHead title="Talk to my portfolio" intro="Prefer a keyboard? Ask it for projects, skills or contact details, or change the colours." />
        <Terminal />
      </section>
      <section className="wrap py-12" id="skills">
        <SectionHead title="Skills, with the evidence" intro="No percentage bars. Each dot is a project where the skill is really used." />
        <PeriodicTable />
      </section>
      <section className="py-16">
        <div className="wrap">
          <SectionHead title="Selected compounds" intro="What those elements make when you combine them.">
            <Link href="/projects" className="btn btn-plain self-start md:self-auto">All projects</Link>
          </SectionHead>
        </div>
        <Projects limit={4} />
      </section>
      <section className="wrap py-16">
        <SectionHead title="Where I've worked" />
        <Experience />
      </section>
      {/* Client work, hidden for now
      <section className="wrap py-16">
        <SectionHead title="Client work" intro="Products I've worked on whose code isn't public." />
        <ClientWork />
      </section>
      */}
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
