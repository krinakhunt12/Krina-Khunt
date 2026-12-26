// The two endpoints the pages call: counting a view or click, and the Turnstile check for the contact form.
import { stats } from './stats.js';

const BOTS = /bot|crawl|spider|slurp|preview|headless|lighthouse|pagespeed|facebookexternalhit|curl|wget|python|httpclient/i;

const json = (body, status = 200) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

const clean = (value, max) => (typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '');

/** Accepts only small JSON posts sent by this site's own pages. */
async function read(request, env, name) {
  const url = new URL(request.url);
  if (request.method !== 'POST' || request.headers.get('Origin') !== url.origin) return null;
  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  if (env.LIMITER && !(await env.LIMITER.limit({ key: `${name}:${ip}` })).success) return null;
  const text = await request.text();
  if (text.length > 4096) return null;
  try { return { body: JSON.parse(text) ?? {}, ip, url }; } catch { return null; }
}

export async function track(request, env, ctx) {
  const input = await read(request, env, 'track');
  if (!input) return new Response(null, { status: 204 });

  const { body, ip, url } = input;
  const agent = request.headers.get('User-Agent') ?? '';
  const bot = BOTS.test(agent) || body.auto === true;
  const path = clean(body.path, 100);
  if (!path.startsWith('/')) return new Response(null, { status: 204 });

  let entry;
  if (bot) {
    if (body.kind !== 'view') return new Response(null, { status: 204 });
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
    if (!name) return new Response(null, { status: 204 });
    entry = { kind: body.kind, name };
  } else {
    return new Response(null, { status: 204 });
  }

  ctx.waitUntil(stats(env).record(entry));
  return new Response(null, { status: 204 });
}

/** Verifies a Turnstile token. Tokens work once, so each message needs a fresh one. */
export async function contactCheck(request, env, ctx) {
  const input = await read(request, env, 'contact');
  if (!input) return json({ ok: false }, 403);
  // Either name. It is read here on the server only; never use it in code under src/, which would publish it.
  const secret = env.TURNSTILE_SECRET_KEY || env.NEXT_PUBLIC_TURNSTILE_SECRET_KEY;
  if (!secret) return json({ ok: false }, 503);

  const token = clean(input.body.token, 2048);
  const result = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret, response: token, remoteip: input.ip }),
  }).then(r => r.json()).catch(() => ({ success: false }));

  if (!result.success) {
    ctx.waitUntil(stats(env).record({ kind: 'event', name: 'Blocked by Turnstile' }));
    return json({ ok: false }, 403);
  }
  // With WEB3FORMS_KEY set as a secret, the key is only handed out after the check.
  return json({ ok: true, key: env.WEB3FORMS_KEY || undefined });
}
