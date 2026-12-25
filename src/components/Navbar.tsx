'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';

const LINKS = [
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/blogs', label: 'Writing' },
  { to: '/contact', label: 'Contact' },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  root.style.colorScheme = next;
  try { localStorage.setItem('theme', next); } catch { /* storage blocked */ }
}

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const links = LINKS.map(l => (
    <Link key={l.to} href={l.to} onClick={() => setOpen(false)} aria-current={pathname.startsWith(l.to) ? 'page' : undefined}
      className={`rounded px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] ${pathname.startsWith(l.to) ? 'bg-accent text-accent-ink' : 'hover:bg-line/50'}`}>
      {l.label}
    </Link>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="wrap flex h-16 items-center justify-between">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2 font-display font-extrabold" aria-label="Krina Khunt, home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-accent text-accent-ink">Kk</span>
          <span className="hidden sm:inline">Krina Khunt</span>
        </Link>
        <div className="flex items-center gap-1">
          <nav className="mr-2 hidden items-center gap-1 md:flex">{links}</nav>
          <button type="button" onClick={toggleTheme} className="rounded-lg border border-line p-2" aria-label="Switch colour theme">
            <FiMoon className="hidden in-data-[theme=light]:block" />
            <FiSun className="in-data-[theme=light]:hidden" />
          </button>
          <button type="button" onClick={() => setOpen(!open)} className="rounded-lg border border-line p-2 md:hidden" aria-label="Menu" aria-expanded={open}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
      {open && <nav className="wrap flex flex-col gap-1 pb-4 md:hidden">{links}</nav>}
    </header>
  );
};

export default Navbar;
