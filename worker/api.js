// The two endpoints the pages call: counting a view or click, and the Turnstile check for the contact form.
import { log } from './log.js';
import { stats } from './stats.js';

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|pagespeed|facebookexternalhit|curl|wget|python|httpclient/i;

const SAFE = { 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'Strict-Transport-Security': 'max-age=63072000' };

const json = (body, status = 200) => Response.json(body, { status, headers: SAFE });
const nothing = () => new Response(null, { status: 204, headers: SAFE });

const clean = (value, max) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '');

/** Accepts only small JSON posts sent by this site's own pages. Returns why anything else was refused. */
async function read(request, limiter, name) {
  const url = new URL(request.url);
  if (request.method !== 'POST') return { refused: 'Wrong method', status: 405 };
  if (request.headers.get('Origin') !== url.origin) return { refused: 'Foreign origin', status: 403 };
  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  if (limiter && !(await limiter.limit({ key: `${name}:${ip}` })).success) return { refused: 'Rate limited', status: 429 };
  // Checked before reading, so a huge body is never loaded.
  const length = Number(request.headers.get('Content-Length'));
  if (!(length > 0 && length <= 4096)) return { refused: 'Body missing or too large', status: 413 };
  try { return { body: JSON.parse(await request.text()) ?? {}, ip, url }; } catch { return { refused: 'Not JSON', status: 400 }; }
}

export async function track(request, env, ctx) {
  const input = await read(request, env.LIMITER, 'track');
  if (input.refused) {
    log(request, env, ctx, `Tracking refused: ${input.refused}`, input.status);
    // Same answer as success, so the endpoint tells a prober nothing.
    return nothing();
  }

  const { body, ip, url } = input;
  const agent = request.headers.get('User-Agent') ?? '';
  const bot = BOTS.test(agent) || body.auto === true;
  const path = clean(body.path, 100);
  if (!path.startsWith('/')) return nothing();

  let entry;
  if (bot) {
    if (body.kind !== 'view') return nothing();
    entry = { kind: 'bot', name: clean(agent.match(BOTS)?.[0] ?? 'automated browser', 40).toLowerCase() };
  } else if (body.kind === 'view') {
    let referrer = '';
    try {
      const host = new URL(body.referrer).hostname;
      if (host !== url.hostname) referrer = host.slice(0, 100);
    } catch { /* no referrer */ }
    const device = /ipad|tablet/i.test(agent) ? 'Tablet' : /mobi|android/i.test(agent) ? 'Phone' : 'Computer';
    entry = { kind: 'view', name: path, visitor: { key: `${ip}|${agent}`, referrer, country: request.cf?.country ?? 'Unknown', device } };
  } else if (body.kind === 'click' || body.kind === 'event') {
    const name = clean(body.name, 140);
    if (!name) return nothing();
    entry = { kind: body.kind, name };
  } else {
    return nothing();
  }

  ctx.waitUntil(stats(env).record(entry).catch(() => log(request, env, ctx, 'Statistics write failed', 500, 'error')));
  return nothing();
}

/** Verifies a Turnstile token. Tokens work once, so each message needs a fresh one. */
export async function contactCheck(request, env, ctx) {
  // The stricter limit: nobody sends twenty messages a minute.
  const input = await read(request, env.LOGIN_LIMITER, 'contact');
  if (input.refused) {
    log(request, env, ctx, `Contact check refused: ${input.refused}`, input.status);
    return json({ ok: false }, input.status);
  }
  // Either name. It is read here on the server only; never use it in code under src/, which would publish it.
  const secret = env.TURNSTILE_SECRET_KEY || env.NEXT_PUBLIC_TURNSTILE_SECRET_KEY;
  if (!secret) {
    log(request, env, ctx, 'Turnstile secret is not set', 503, 'error');
    return json({ ok: false }, 503);
  }

  const token = clean(input.body.token, 2048);
  const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token, remoteip: input.ip }),
  }).then(r => r.json()).catch(() => ({ success: false }));

  // A token made for another form on the same widget is not accepted.
  if (!result.success || (result.action && result.action !== 'contact')) {
    log(request, env, ctx, `Turnstile failed: ${(result['error-codes'] ?? ['unreachable']).join(', ')}`, 403);
    ctx.waitUntil(stats(env).record({ kind: 'event', name: 'Blocked by Turnstile' }));
    return json({ ok: false }, 403);
  }
  // With WEB3FORMS_KEY set as a secret, the key is only handed out after the check.
  return json({ ok: true, key: env.WEB3FORMS_KEY || undefined });
}
