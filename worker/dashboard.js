// The private /stats page. Plain HTML with no scripts, behind a password.
import { log } from './log.js';
import { stats, today } from './stats.js';

const RANGES = [1, 7, 30, 90];

// Page paths and click labels arrive from visitors' browsers, so everything is escaped.
const escape = value => String(value).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Strict-Transport-Security': 'max-age=63072000',
};

const digest = text => crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));

async function allowed(request, password) {
  const [scheme, encoded] = (request.headers.get('Authorization') ?? '').split(' ');
  if (scheme !== 'Basic' || !encoded) return false;
  let given;
  try { given = atob(encoded); } catch { return false; }
  // Any user name; only the password counts.
  const [a, b] = await Promise.all([digest(given.slice(given.indexOf(':') + 1)), digest(password)]);
  return crypto.subtle.timingSafeEqual(a, b);
}

const table = (title, rows, empty = 'Nothing yet.') => {
  const max = Math.max(1, ...rows.map(r => r.n));
  return `<section><h2>${title}</h2>${rows.length
    ? `<table>${rows.map(r => `<tr><td><span style="width:${(r.n / max) * 100}%"></span><b>${escape(r.name)}</b></td><td>${r.n}</td></tr>`).join('')}</table>`
    : `<p>${empty}</p>`}</section>`;
};

function page(days, report) {
  const sum = (kind, day) => report.daily.filter(r => r.kind === kind && (!day || r.day === day)).reduce((total, r) => total + r.n, 0);
  const dates = Array.from({ length: days }, (_, i) => today(days - 1 - i));
  const peak = Math.max(1, ...dates.map(d => sum('view', d)));
  const cards = [['Visitors', sum('visitor')], ['Page views', sum('view')], ['Clicks', sum('click')], ['Automated visits', sum('bot')]];

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Site statistics</title><style>
:root{color-scheme:dark light;--line:#8884;--accent:#2f9e88}
body{font:15px/1.5 system-ui,sans-serif;max-width:64rem;margin:0 auto;padding:1.5rem}
nav a{margin-right:1rem;color:inherit}nav a[aria-current]{color:var(--accent);font-weight:700}
.cards,.grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(11rem,1fr))}
.grid{grid-template-columns:repeat(auto-fit,minmax(19rem,1fr))}
.cards div,section{border:1px solid var(--line);border-radius:8px;padding:1rem;margin-top:1rem}
.cards strong{display:block;font-size:2rem}h2{font-size:1rem;margin:0 0 .5rem}
.chart{display:flex;align-items:flex-end;gap:2px;height:9rem}.chart i{flex:1;background:var(--accent);min-height:1px}
table{width:100%;border-collapse:collapse;table-layout:fixed}td{padding:.2rem .4rem;vertical-align:middle}
td:last-child{width:4rem;text-align:right}td:first-child{position:relative;overflow-wrap:anywhere}
td span{position:absolute;inset:2px auto 2px 0;background:var(--accent);opacity:.18}td b{position:relative;font-weight:400}
</style></head><body>
<h1>Site statistics</h1>
<nav>${RANGES.map(r => `<a href="/stats?days=${r}"${r === days ? ' aria-current="page"' : ''}>${r === 1 ? 'Today' : `${r} days`}</a>`).join('')}</nav>
<div class="cards">${cards.map(([label, n]) => `<div>${label}<strong>${n}</strong></div>`).join('')}</div>
${days > 1 ? `<section><h2>Page views per day</h2><div class="chart">${dates.map(d => `<i style="height:${(sum('view', d) / peak) * 100}%" title="${d}: ${sum('view', d)} views, ${sum('visitor', d)} visitors"></i>`).join('')}</div><p>${dates[0]} to ${dates.at(-1)} (India time). Visitors are counted once per day.</p></section>` : ''}
<div class="grid">
${table('Top pages', report.pages)}
${table('Most clicked', report.clicks)}
${table('Contact form', report.events)}
${table('Came from', report.referrers, 'No visits from other sites yet.')}
${table('Countries', report.countries)}
${table('Devices', report.devices)}
${table('Automated visitors', report.bots)}
</div></body></html>`;
}

export async function dashboard(request, env, ctx) {
  if (!env.STATS_PASSWORD) return new Response('Set the STATS_PASSWORD secret to turn this page on.', { status: 503, headers: { ...HEADERS, 'Content-Type': 'text/plain' } });

  const ip = request.headers.get('CF-Connecting-IP') ?? '';
  if (env.LOGIN_LIMITER && !(await env.LOGIN_LIMITER.limit({ key: ip })).success) {
    log(request, env, ctx, 'Statistics login rate limited', 429);
    return new Response('Too many attempts. Wait a minute.', { status: 429 });
  }

  if (!(await allowed(request, env.STATS_PASSWORD))) {
    // A browser's first visit carries no password; only a wrong one is worth recording.
    if (request.headers.has('Authorization')) log(request, env, ctx, 'Statistics login failed', 401);
    return new Response('Password needed.', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Site statistics", charset="UTF-8"', 'Cache-Control': 'no-store' } });
  }

  const asked = Number(new URL(request.url).searchParams.get('days'));
  const days = RANGES.includes(asked) ? asked : 7;
  return new Response(page(days, await stats(env).report(days)), { headers: HEADERS });
}
