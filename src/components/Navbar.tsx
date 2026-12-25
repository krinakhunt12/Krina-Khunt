'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FiGithub, FiLinkedin, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { SITE } from '@/lib/site';
import { remember } from './CookieConsent';
import PalettePicker from './PalettePicker';

const LINKS = [
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/blogs', label: 'Writing' },
  { to: '/contact', label: 'Contact' },
];

const SOCIAL = [
  { href: SITE.github, label: 'GitHub', Icon: FiGithub },
  { href: SITE.linkedin, label: 'LinkedIn', Icon: FiLinkedin },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  root.style.colorScheme = next;
  remember('theme', next);
}

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = LINKS.map(l => (
    <Link key={l.to} href={l.to} onClick={() => setOpen(false)} aria-current={pathname.startsWith(l.to) ? 'page' : undefined}
      className="nav-link">
      {l.label}
    </Link>
  ));

  return (
    <header className="site-header">
      <div className="site-bar">
        <Link href="/" onClick={() => setOpen(false)} className="signature" aria-label="Krina Khunt, home">Krina Khunt</Link>
        <nav className="hidden items-center justify-center gap-2 lg:flex">{links}</nav>
        <div className="flex items-center justify-end gap-1">
          {SOCIAL.map(({ href, label, Icon }) => (
            <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="hidden p-2 text-muted hover:text-ink sm:block"><Icon size={17} /></a>
          ))}
          <PalettePicker />
          <button type="button" onClick={toggleTheme} className="p-2" aria-label="Switch colour theme">
            <FiMoon className="hidden in-data-[theme=light]:block" />
            <FiSun className="in-data-[theme=light]:hidden" />
          </button>
          <button type="button" onClick={() => setOpen(!open)} className="p-2 lg:hidden" aria-label="Menu" aria-expanded={open}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
      {open && <nav className="flex flex-col items-start gap-1 border-t border-line px-5 py-3 lg:hidden">{links}</nav>}
    </header>
  );
};

export default Navbar;
