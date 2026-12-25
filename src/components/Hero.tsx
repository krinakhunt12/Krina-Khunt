import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/constants';
import StackHero from './StackHero';

export default function Hero() {
  return (
    <section className="wrap grid items-center gap-10 pt-28 pb-16 md:grid-cols-[1.15fr_1fr] md:pt-32">
      <div>
        <div className="mb-7 flex items-center gap-4">
          <Image src="/girl.png" alt="Illustrated portrait of Krina Khunt" width={72} height={72} preload className="h-[72px] w-[72px] rounded-full border border-brass bg-white object-cover object-top" />
          <p className="text-sm">
            <b className="block text-base">Krina Khunt</b>
            <span className="text-muted">Full stack developer · Ahmedabad</span>
          </p>
        </div>
        <h1 className="text-5xl leading-[1.02] sm:text-6xl lg:text-7xl">
          <span className="sr-only">Krina Khunt, full stack developer: </span>
          <span className="hero-word">From the first pixel</span>{' '}
          <span className="hero-word text-accent" style={{ animationDelay: '.15s' }}>to the trained model.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          I build web applications with React, Next.js and Node.js, and add machine learning where it helps,
          like spotting plant disease from a photo of a leaf.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className="btn btn-primary">See my projects</Link>
          <a href="/Krina-Khunt-CV.pdf" download className="btn btn-plain">Download CV</a>
        </div>
        <dl className="mt-10 flex gap-10 border-t border-line pt-5">
          {[[String(PROJECTS.length), 'projects'], ['2025', 'at Codesmiths since'], ['9.65', 'B.Tech CPI']].map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="text-3xl font-extrabold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <StackHero />
    </section>
  );
}
