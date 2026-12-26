/** Sends one count to the Worker. No cookies, and nothing for people whose browser asks not to be tracked. */
export function track(kind: 'view' | 'click' | 'event', name = '') {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (process.env.NODE_ENV === 'development' || nav.globalPrivacyControl || nav.doNotTrack === '1') return;
  nav.sendBeacon('/api/track', JSON.stringify({
    kind, name, path: location.pathname, auto: nav.webdriver,
    // Only the first view of a visit came from somewhere else.
    referrer: kind === 'view' && performance.getEntriesByType('navigation')[0]?.name === location.href ? document.referrer : '',
  }));
}
