'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { track } from '@/lib/track';

/** What a click was on: its label, plus where it leads if it is a link. */
function describe(target: HTMLElement) {
  const label = (target.dataset.track || target.getAttribute('aria-label') || target.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (!(target instanceof HTMLAnchorElement)) return label;
  const url = new URL(target.href);
  const to = url.protocol === 'mailto:' ? 'email' : url.origin === location.origin ? url.pathname : `${url.hostname}${url.pathname}`;
  return `${label || 'Image'} → ${to}`;
}

/** Counts page views and clicks on links and buttons for the private /stats page. */
export default function Analytics() {
  const path = usePathname();

  useEffect(() => { track('view'); }, [path]);

  useEffect(() => {
    const click = (event: MouseEvent) => {
      const target = (event.target as Element).closest<HTMLElement>('a[href], button, summary');
      const name = target && describe(target);
      if (name) track('click', name);
    };
    // Capture, so a handler that stops the event cannot hide the click.
    document.addEventListener('click', click, true);
    return () => document.removeEventListener('click', click, true);
  }, []);

  return null;
}
