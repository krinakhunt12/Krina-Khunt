import Link from 'next/link';
import { SITE } from '@/lib/site';
import BackToTop from './BackToTop';
import { CookieSettingsButton } from './CookieConsent';
import CopyEmail from './CopyEmail';
import LocalTime from './LocalTime';

const PAGES = [['/about', 'About'], ['/skills', 'Skills'], ['/projects', 'Projects'], ['/blogs', 'Writing'], ['/contact', 'Contact']];
const ELSEWHERE = [[SITE.github, 'GitHub'], [SITE.linkedin, 'LinkedIn'], ['/rss.xml', 'RSS feed'], ['/Krina-Khunt-CV.pdf', 'Download CV']];
const RIBBON = ['Open to opportunities', 'Full stack', 'Machine learning', 'Ahmedabad'];

const Footer = () => (
  <footer className="site-footer">
    <div className="ribbon" aria-hidden="true">
      <div>
        {Array.from({ length: 4 }, () => RIBBON).flat().map((word, i) => <span key={i}>{word}<i>✦</i></span>)}
      </div>
    </div>

    <div className="wrap grid gap-10 py-14 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
      <div>
        <p className="kicker text-accent">Have an idea?</p>
        <p className="mt-3 font-display text-3xl md:text-4xl">Let&rsquo;s build it together.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">Start a project</Link>
          <CopyEmail email={SITE.email} />
        </div>
      </div>
      <nav aria-label="Footer">
        <p className="footer-title">Pages</p>
        <ul>{PAGES.map(([href, label]) => <li key={href}><Link href={href} className="footer-link">{label}</Link></li>)}</ul>
      </nav>
      <div>
        <p className="footer-title">Elsewhere</p>
        <ul>{ELSEWHERE.map(([href, label]) => <li key={href}><a href={href} target="_blank" rel="noopener noreferrer" className="footer-link">{label}</a></li>)}</ul>
      </div>
      <div>
        <p className="footer-title">Right now</p>
        <p className="font-display text-2xl"><LocalTime /></p>
        <p className="text-sm text-muted">in Ahmedabad, India</p>
      </div>
    </div>

    {/* The name, edge to edge; letters rise under the pointer */}
    <p className="footer-name" role="img" aria-label="Krina Khunt">
      {[...'Krina Khunt'].map((letter, i) => <span key={i} aria-hidden="true">{letter === ' ' ? '\u00a0' : letter}</span>)}
    </p>

    <div className="wrap flex flex-col gap-3 border-t border-line py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p className="text-muted">© {new Date().getFullYear()} Krina Khunt</p>
      <div className="flex flex-wrap gap-5">
        <CookieSettingsButton />
        <BackToTop />
      </div>
    </div>
  </footer>
);

export default Footer;
