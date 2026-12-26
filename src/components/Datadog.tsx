'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { consent, onConsent } from './CookieConsent';

const clientToken = process.env.NEXT_PUBLIC_DATADOG_CLIENT_TOKEN;
const applicationId = process.env.NEXT_PUBLIC_DATADOG_APPLICATION_ID;

/** Datadog's real user monitoring: errors and page speed. It sets a cookie, so only for visitors who accepted. */
export default function Datadog() {
  const accepted = useSyncExternalStore(onConsent, consent, () => '') === 'all';

  useEffect(() => {
    if (!clientToken || !applicationId) return;
    // Downloaded only when it is going to be used.
    import('@datadog/browser-rum-slim').then(({ datadogRum }) => {
      if (datadogRum.getInitConfiguration()) return datadogRum.setTrackingConsent(accepted ? 'granted' : 'not-granted');
      if (!accepted) return;
      datadogRum.init({
        clientToken, applicationId,
        site: (process.env.NEXT_PUBLIC_DATADOG_SITE || 'datadoghq.com') as 'datadoghq.com',
        service: 'krinakhunt.in',
        env: process.env.NODE_ENV,
        sessionSampleRate: 100,
        trackResources: true,
        trackLongTasks: true,
        trackUserInteractions: true,
        defaultPrivacyLevel: 'mask-user-input',
      });
    });
  }, [accepted]);

  return null;
}
