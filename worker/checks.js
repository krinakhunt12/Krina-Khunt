// The Setup list on /admin: asks each service whether its key really works. Values are never shown.
import turnstile from '../src/data/turnstile.json';

async function botCheck(env) {
  const name = 'Contact form bot check';
  const secret = env.TURNSTILE_SECRET_KEY || env.NEXT_PUBLIC_TURNSTILE_SECRET_KEY;
  if (!secret) return { name, ok: false, status: 'No secret', help: 'Add TURNSTILE_SECRET_KEY as a Secret.' };
  if (!turnstile.siteKey) return { name, ok: false, status: 'No site key', help: 'Put the site key in src/data/turnstile.json.' };
  // A made-up token is always refused; the reason says whether the secret itself was accepted.
  const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret, response: 'setup-test' }) })
    .then(r => r.json()).catch(() => null);
  if (!result) return { name, ok: false, status: 'Could not test', help: 'Cloudflare did not answer. Reload in a minute.' };
  if (result['error-codes']?.includes('invalid-input-secret')) return { name, ok: false, status: 'Wrong secret', help: 'Copy the secret key again from Cloudflare → Turnstile.' };
  return { name, ok: true, status: 'On', help: 'Secret accepted. Send a test message to confirm it matches the site key.' };
}

async function datadog(env) {
  const name = 'Security logs in Datadog';
  const site = env.DATADOG_SITE || 'datadoghq.com';
  if (!env.DATADOG_API_KEY) return { name, ok: false, status: 'Not added', help: 'Add DATADOG_API_KEY (and DATADOG_SITE) as Secrets. See MONITORING-SETUP.md.' };
  if (!/^([a-z0-9]+\.)?datadoghq\.(com|eu)$/.test(site)) return { name, ok: false, status: 'Wrong site', help: 'DATADOG_SITE should look like datadoghq.com or us5.datadoghq.com.' };
  const ok = await fetch(`https://api.${site}/api/v1/validate`, { headers: { 'DD-API-KEY': env.DATADOG_API_KEY } }).then(r => r.ok).catch(() => false);
  return ok
    ? { name, ok, status: 'On', help: `Connected to ${site}.` }
    : { name, ok, status: 'Key rejected', help: `${site} did not accept the key. Check the key and DATADOG_SITE.` };
}

export const checks = env => Promise.all([botCheck(env), datadog(env)]);
