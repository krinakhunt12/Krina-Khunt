'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

const NAME = 'cookie-consent';
const OPEN = 'cookie-settings';

const read = () => document.cookie.split('; ').find(c => c.startsWith(`${NAME}=`))?.split('=')[1] ?? '';

const subscribe = (change: () => void) => {
  window.addEventListener(NAME, change);
  return () => window.removeEventListener(NAME, change);
};

function save(choice: 'all' | 'essential') {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${NAME}=${choice}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
  try {
    if (choice === 'essential') {
      localStorage.removeItem('theme');
      localStorage.removeItem('palette');
    } else {
      // Keep what is on screen now, including anything picked before answering.
      const { theme, palette } = document.documentElement.dataset;
      if (theme) localStorage.setItem('theme', theme);
      if (palette) localStorage.setItem('palette', palette);
    }
  } catch { /* storage blocked */ }
  window.dispatchEvent(new Event(NAME));
}

/** Theme and colour are only remembered when the visitor has not said "essential only". */
export function remember(key: 'theme' | 'palette', value: string) {
  if (read() === 'essential') return;
  try { localStorage.setItem(key, value); } catch { /* storage blocked */ }
}

export function CookieSettingsButton() {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN))}>Cookie settings</button>;
}

export default function CookieConsent() {
  // 'unknown' on the server, so the banner never flashes for people who already answered.
  const choice = useSyncExternalStore(subscribe, read, () => 'unknown');
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const open = () => setReopened(true);
    window.addEventListener(OPEN, open);
    return () => window.removeEventListener(OPEN, open);
  }, []);

  if (choice === 'unknown' || (choice && !reopened)) return null;

  const answer = (value: 'all' | 'essential') => { save(value); setReopened(false); };

  return (
    <div className="cookie" role="dialog" aria-label="Cookie choices">
      <p className="font-display text-lg font-semibold">Your cookie choices</p>
      <p className="mt-1 text-sm text-muted">
        No ads and no tracking. One cookie stores this answer. If you accept, your browser also remembers your theme and colour.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary" onClick={() => answer('all')}>Accept</button>
        <button type="button" className="btn btn-plain" onClick={() => answer('essential')}>Essential only</button>
      </div>
    </div>
  );
}
