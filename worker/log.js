// Security and error events from the Worker: always to Cloudflare's logs, and to Datadog when DATADOG_API_KEY is set.
// No IP addresses, request bodies, tokens or passwords are ever included.

const SITE = /^([a-z0-9]+\.)?datadoghq\.(com|eu)$/;

export function log(request, env, ctx, event, status, level = 'warn') {
  const entry = {
    ddsource: 'cloudflare-worker',
    service: 'krinakhunt-api',
    status: level,
    message: event,
    http: { method: request.method, url_details: { path: new URL(request.url).pathname }, status_code: status, useragent: (request.headers.get('User-Agent') ?? '').slice(0, 200) },
    country: request.cf?.country,
    ray: request.headers.get('CF-Ray'),
  };
  console[level === 'error' ? 'error' : 'log'](JSON.stringify(entry));

  const site = env.DATADOG_SITE || 'datadoghq.com';
  if (!env.DATADOG_API_KEY || !SITE.test(site)) return;
  // Sent after the response; a Datadog outage must not affect the visitor.
  ctx.waitUntil(fetch(`https://http-intake.logs.${site}/api/v2/logs`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'DD-API-KEY': env.DATADOG_API_KEY },
    body: JSON.stringify([entry]),
  }).then(r => { if (!r.ok) console.error(`Datadog rejected a log: ${r.status}`); }).catch(() => console.error('Datadog unreachable')));
}
