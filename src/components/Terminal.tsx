'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { EXPERIENCE, PROJECTS } from '@/constants';
import { ELEMENTS, FAMILIES } from '@/data/elements';
import { SITE } from '@/lib/site';
import { remember } from './CookieConsent';

const COMMANDS = ['help', 'about', 'projects', 'skills', 'experience', 'contact'];
const THEMES = ['mint', 'moderno', 'rose', 'lime', 'lavender', 'orange', 'sage', 'butter'];

/** A small shell over the portfolio's own data. */
export default function Terminal() {
  const router = useRouter();
  const [lines, setLines] = useState<string[]>(['Welcome. Type "help", or press a button below.']);
  const [value, setValue] = useState('');
  const screen = useRef<HTMLDivElement>(null);

  const answer = (command: string, arg: string): string[] => {
    switch (command) {
      case 'help': return [`Commands: ${COMMANDS.join(', ')}`, `open <number>  visit a project`, `theme <name>   ${THEMES.join(', ')}`, 'clear'];
      case 'about': return ['Krina Khunt. Full stack developer in Ahmedabad.', 'React, Next.js and Node.js, with machine learning where it helps.'];
      case 'projects': return PROJECTS.map((p, i) => `${String(i + 1).padStart(2, ' ')}. ${p.title}`);
      case 'skills': return Object.entries(FAMILIES).map(([id, f]) => `${f.name}: ${ELEMENTS.filter(e => e.family === id).map(e => e.name).join(', ')}`);
      case 'experience': return EXPERIENCE.map(e => `${e.period}  ${e.role}, ${e.company}`);
      case 'contact': return [`Email:    ${SITE.email}`, `GitHub:   ${SITE.github}`, `LinkedIn: ${SITE.linkedin}`];
      case 'open': {
        const project = PROJECTS[Number(arg) - 1];
        if (!project) return [`Pick a number from 1 to ${PROJECTS.length}.`];
        window.open(project.liveUrl, '_blank', 'noopener');
        return [`Opening ${project.title}…`];
      }
      case 'theme':
        if (!THEMES.includes(arg)) return [`Themes: ${THEMES.join(', ')}`];
        document.documentElement.dataset.palette = arg;
        remember('palette', arg);
        return [`Theme set to ${arg}.`];
      case 'hire': router.push('/contact'); return ['Great choice. Taking you to the form…'];
      default: return [`"${command}" isn't a command. Try "help".`];
    }
  };

  const run = (input: string) => {
    const [command, arg = ''] = input.trim().toLowerCase().split(/\s+/);
    if (!command) return;
    setValue('');
    if (command === 'clear') return setLines([]);
    const output = answer(command, arg);
    setLines(old => [...old, `$ ${input.trim()}`, ...output]);
    requestAnimationFrame(() => screen.current?.scrollTo({ top: screen.current.scrollHeight }));
  };

  return (
    <div className="terminal">
      <div className="terminal-bar" aria-hidden="true"><i /><i /><i /><span>krina@portfolio</span></div>
      <div ref={screen} className="terminal-screen" role="log" aria-live="polite">
        {lines.map((line, i) => <p key={i} data-command={line.startsWith('$')}>{line}</p>)}
      </div>
      <form className="terminal-input" onSubmit={e => { e.preventDefault(); run(value); }}>
        <span aria-hidden="true">$</span>
        <input value={value} onChange={e => setValue(e.target.value)} aria-label="Terminal command" placeholder="try: projects" autoComplete="off" spellCheck={false} />
      </form>
      <div className="flex flex-wrap gap-2 border-t border-line p-3">
        {COMMANDS.map(c => <button key={c} type="button" className="chip" onClick={() => run(c)}>{c}</button>)}
      </div>
    </div>
  );
}
