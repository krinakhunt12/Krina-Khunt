import Link from 'next/link';
import { PROJECTS } from '@/constants';
import CountUp from './bits/CountUp';
import RipplePortrait from './bits/RipplePortrait';
import RotatingText from './bits/RotatingText';

/** Words come into focus one after another. */
const words = (text: string, start: number) => text.split(' ').map((word, i) => (
  <span key={word + i}><span className="blur-word" style={{ animationDelay: `${(start + i) * 0.12}s` }}>{word}</span>{' '}</span>
));

const ORBIT = [['Re', 'React'], ['Nx', 'Next.js'], ['Nd', 'Node.js'], ['Py', 'Python']];

export default function Hero() {
  return (
    <section className="hero">
      {/* Oversized outline of the name, sitting behind everything */}
      <p className="hero-ghost" aria-hidden="true">Developer</p>
      <div className="wrap relative grid items-center gap-12 pt-28 pb-16 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="kicker flex items-center gap-3">
            <span className="h-px w-10 bg-accent" />
            <RotatingText words={['AI enthusiast', 'Full stack developer', 'Computer vision learner']} />
          </p>
          <h1 className="display mt-5">
            <span className="block">{words('Crafted by', 0)}</span>
            <span className="hero-signature blur-word" style={{ animationDelay: '.3s' }}>Krina Khunt</span>
          </h1>
          <p className="mt-6 max-w-lg text-muted">
            Software engineer who crafts maintainable, high-performance solutions with clean architecture.
            Every line of code is written with purpose.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">Explore work</Link>
            <Link href="/contact" className="btn btn-plain">Let&apos;s talk</Link>
            <a href="/Krina-Khunt-CV.pdf" download className="btn btn-plain">Download CV</a>
          </div>
          <dl className="mt-10 flex flex-wrap gap-6 border-t border-line pt-5 sm:gap-10">
            {[
              { label: 'Projects', value: <><CountUp value={PROJECTS.length} />+</> },
              { label: 'Years of experience', value: '1+' },
              { label: 'Open to opportunities', value: 'Now' },
            ].map(stat => (
              <div key={stat.label} className="flex flex-col-reverse">
                <dt className="text-xs uppercase tracking-wider text-muted">{stat.label}</dt>
                <dd className="font-display text-3xl font-semibold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-stage">
          <div className="hero-arch"><RipplePortrait /></div>
          <svg className="hero-seal" viewBox="0 0 120 120" aria-hidden="true">
            <path id="seal" fill="none" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
            <text><textPath href="#seal" textLength="286">OPEN TO OPPORTUNITIES • AHMEDABAD • </textPath></text>
            <text x="60" y="68" textAnchor="middle" className="hero-seal-mark">Kk</text>
          </svg>
          {ORBIT.map(([symbol, name], i) => (
            <Link key={symbol} href={`/skills?el=${symbol}`} className="hero-orb" data-spot={i} style={{ animationDelay: `${i * -1.5}s` }} aria-label={name} title={name}>{symbol}</Link>
          ))}
        </div>
      </div>
    </section>
  );
}
