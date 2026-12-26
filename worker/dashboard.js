// The private /admin panel: sign-in, site colour and statistics. Plain HTML with no scripts.
import { account, checkLogin, endSession, signedIn, startSession, visitorKey } from './auth.js';
import { log } from './log.js';
import { stats, today } from './stats.js';
import { PALETTES, currentTheme, forgetTheme, paletteById } from './theme.js';

const RANGES = [1, 7, 30, 90];

// Page paths and click labels arrive from visitors' browsers, so everything is escaped.
const escape = value => String(value).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const HEADERS = {
  'Content-Type': 'text/html; charset=utf-8',
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
  // Not "no-referrer", which would also blank the Origin header that the forms are checked by.
  'Referrer-Policy': 'same-origin',
  'Strict-Transport-Security': 'max-age=63072000',
};

const redirect = cookie => new Response(null, { status: 303, headers: { Location: '/admin', 'Cache-Control': 'no-store', ...(cookie && { 'Set-Cookie': cookie }) } });

const layout = (theme, title, body) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><style>
:root{color-scheme:dark}
*{box-sizing:border-box}
body{background:${theme.bg};color:${theme.text};font:15px/1.5 system-ui,sans-serif;margin:0}
a{color:inherit}h1{font-size:1.4rem;margin:0}h2{font-size:1rem;margin:0 0 .75rem}
main{max-width:66rem;margin:0 auto;padding:1.5rem}
header{display:flex;flex-wrap:wrap;gap:1rem;align-items:center;justify-content:space-between;padding:.75rem 1.5rem;border-bottom:1px solid ${theme.line};background:${theme.card}}
header .who{display:flex;flex-wrap:wrap;gap:1rem;align-items:center;color:${theme.muted}}
.brand{display:flex;gap:.75rem;align-items:center}
button,input{font:inherit;border-radius:8px}
button{cursor:pointer;border:1px solid ${theme.line};background:transparent;color:inherit;padding:.45rem .9rem}
.login{min-height:100vh;display:grid;place-items:center;padding:1rem}
.login form{width:100%;max-width:22rem;display:grid;gap:1rem;padding:2rem;background:${theme.card};border:1px solid ${theme.line};border-top:4px solid ${theme.accent};border-radius:12px}
label{display:grid;gap:.3rem;color:${theme.muted}}
input{width:100%;padding:.65rem .8rem;background:${theme.bg};color:${theme.text};border:1px solid ${theme.line}}
.primary{background:${theme.accent};border-color:${theme.accent};color:${theme.bg};font-weight:600;padding:.7rem}
.error{margin:0;color:#ff8f8f}
nav{display:flex;gap:1rem;margin:1.5rem 0 0}nav a[aria-current]{color:${theme.accent};font-weight:700}
.cards,.grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(11rem,1fr))}
.grid{grid-template-columns:repeat(auto-fit,minmax(19rem,1fr))}
.cards div,section{border:1px solid ${theme.line};background:${theme.card};border-radius:10px;padding:1rem;margin-top:1rem}
.cards strong{display:block;font-size:2rem;color:${theme.accent}}
.themes{display:grid;gap:.75rem;grid-template-columns:repeat(auto-fill,minmax(8.5rem,1fr))}
.themes button{display:grid;justify-items:center;gap:.4rem;padding:1rem;border-width:2px}
.themes i{width:100%;height:6px;border-radius:3px}
.chart{display:flex;align-items:flex-end;gap:2px;height:9rem}.chart i{flex:1;background:${theme.accent};min-height:1px}
table{width:100%;border-collapse:collapse;table-layout:fixed}td{padding:.2rem .4rem;vertical-align:middle}
td:last-child{width:4rem;text-align:right}td:first-child{position:relative;overflow-wrap:anywhere}
td span{position:absolute;inset:2px auto 2px 0;background:${theme.accent};opacity:.18}td b{position:relative;font-weight:400}
</style></head><body>${body}</body></html>`;

const loginPage = (theme, error = '') => layout(theme, 'Sign in', `<div class="login"><form method="post" action="/admin/login">
<div class="brand"><img src="/favicon.svg" alt="" width="40" height="40"><h1>Admin sign in</h1></div>
${error ? `<p class="error" role="alert">${error}</p>` : ''}
<label>Email<input type="email" name="email" autocomplete="username" maxlength="200" required autofocus></label>
<label>Password<input type="password" name="password" autocomplete="current-password" maxlength="200" required></label>
<button type="submit" class="primary">Sign in</button></form></div>`);

const table = (title, rows, empty = 'Nothing yet.') => {
  const max = Math.max(1, ...rows.map(r => r.n));
  return `<section><h2>${title}</h2>${rows.length
    ? `<table>${rows.map(r => `<tr><td><span style="width:${(r.n / max) * 100}%"></span><b>${escape(r.name)}</b></td><td>${r.n}</td></tr>`).join('')}</table>`
    : `<p>${empty}</p>`}</section>`;
};

const themes = active => `<section><h2>Site colour</h2><p>Every visitor sees the one you choose, with matching tab and home-screen icons. It can take half a minute.</p>
<form method="post" action="/admin/theme" class="themes">${PALETTES.map(p => `<button name="palette" value="${p.id}"${p.id === active.id ? ' aria-pressed="true"' : ''} style="background:${p.bg};color:${p.text};border-color:${p.id === active.id ? p.accent : p.line}">
<img src="/icons/${p.id}/favicon.svg" alt="" width="44" height="44"><span>${p.name}</span><i style="background:${p.accent}"></i><small>${p.id === active.id ? 'In use' : 'Use this'}</small></button>`).join('')}</form></section>`;

function panel(theme, email, days, report) {
  const sum = (kind, day) => report.daily.filter(r => r.kind === kind && (!day || r.day === day)).reduce((total, r) => total + r.n, 0);
  const dates = Array.from({ length: days }, (_, i) => today(days - 1 - i));
  const peak = Math.max(1, ...dates.map(d => sum('view', d)));
  const cards = [['Visitors', sum('visitor')], ['Page views', sum('view')], ['Clicks', sum('click')], ['Automated visits', sum('bot')]];

  return layout(theme, 'Admin', `<header>
<div class="brand"><img src="/favicon.svg" alt="" width="32" height="32"><h1>Admin</h1></div>
<div class="who"><span>${escape(email)}</span><a href="/" target="_blank">View site</a><form method="post" action="/admin/logout"><button type="submit">Sign out</button></form></div>
</header><main>
<nav aria-label="Period">${RANGES.map(r => `<a href="/admin?days=${r}"${r === days ? ' aria-current="page"' : ''}>${r === 1 ? 'Today' : `${r} days`}</a>`).join('')}</nav>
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
</div>
${themes(theme)}
</main>`);
}

/** A form posted by one of this panel's own pages, and nothing else. */
async function form(request, url) {
  const length = Number(request.headers.get('Content-Length'));
  if (request.method !== 'POST' || request.headers.get('Origin') !== url.origin || !(length >= 0 && length <= 2048)) return null;
  return request.formData().catch(() => new FormData());
}

async function login(request, env, ctx, data) {
  const theme = await currentTheme(env);
  const refuse = (message, status) => new Response(loginPage(theme, message), { status, headers: HEADERS });
  const who = await visitorKey(request);
  const limited = env.LOGIN_LIMITER && !(await env.LOGIN_LIMITER.limit({ key: `login:${who}` })).success;
  if (limited || (await stats(env).lockedOut(who))) {
    log(request, env, ctx, 'Admin login rate limited', 429);
    return refuse('Too many attempts. Try again in 15 minutes.', 429);
  }
  if (!(await checkLogin(env, String(data.get('email') ?? ''), String(data.get('password') ?? '')))) {
    await stats(env).failedLogin(who);
    log(request, env, ctx, 'Admin login failed', 401);
    return refuse('Wrong email or password.', 401);
  }
  await stats(env).clearLogins(who);
  log(request, env, ctx, 'Admin signed in', 303, 'info');
  return redirect(await startSession(env));
}

export async function admin(request, env, ctx) {
  if (!account(env)) return new Response('Set the ADMIN_EMAIL and ADMIN_PASSWORD secrets to turn this page on.', { status: 503, headers: { ...HEADERS, 'Content-Type': 'text/plain' } });

  const url = new URL(request.url);
  if (url.pathname !== '/admin') {
    const data = await form(request, url);
    if (!data) {
      log(request, env, ctx, 'Admin request refused', 403);
      return new Response('Refused.', { status: 403 });
    }
    if (url.pathname === '/admin/login') return login(request, env, ctx, data);
    if (!(await signedIn(request, env))) return redirect();
    if (url.pathname === '/admin/logout') return redirect(await endSession(env));
    if (url.pathname === '/admin/theme') {
      const palette = paletteById(data.get('palette'));
      if (!palette) return new Response('No such theme.', { status: 400 });
      await stats(env).setPalette(palette.id);
      forgetTheme();
      return redirect();
    }
    return new Response('Not found.', { status: 404 });
  }

  const theme = await currentTheme(env);
  if (!(await signedIn(request, env))) return new Response(loginPage(theme), { headers: HEADERS });

  const asked = Number(url.searchParams.get('days'));
  const days = RANGES.includes(asked) ? asked : 7;
  return new Response(panel(theme, account(env).email, days, await stats(env).report(days)), { headers: HEADERS });
}
