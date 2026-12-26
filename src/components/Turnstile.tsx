'use client';

import Script from 'next/script';
import { useEffect, useRef, useState } from 'react';

type Api = { render: (el: HTMLElement, options: object) => string; remove: (id: string) => void };
declare global { interface Window { turnstile?: Api } }

/** Cloudflare's bot check. It adds a hidden `cf-turnstile-response` field to the form around it. */
export default function Turnstile({ siteKey }: { siteKey: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const api = window.turnstile;
    if (!ready || !api || !box.current) return;
    const id = api.render(box.current, { sitekey: siteKey, action: 'contact', size: 'flexible', theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark' });
    return () => api.remove(id);
  }, [ready, siteKey]);

  return (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onReady={() => setReady(true)} />
      <div ref={box} className="min-h-[65px]" />
    </>
  );
}
