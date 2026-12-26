// The private /admin panel: who may see it and what each address does. The HTML is in views.js.
import { account, checkLogin, endSession, signedIn, startSession, visitorKey } from './auth.js';
import { log } from './log.js';
import { stats } from './stats.js';
import { currentTheme, forgetTheme, paletteById } from './theme.js';
import { RANGES, loginPage, panel } from './views.js';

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

/** A spreadsheet would run a cell starting with = + - or @, and these names come from visitors. */
const cell = value => `"${String(value).replace(/^[=+\-@\t\r]/, "'$&").replace(/"/g, '""')}"`;

function csv(report, days) {
  const rows = [['list', 'name', 'count']];
  for (const list of ['pages', 'clicks', 'events', 'referrers', 'countries', 'devices', 'bots']) {
    for (const row of report[list]) rows.push([list, row.name, row.n]);
  }
  for (const row of report.daily) rows.push([`daily ${row.kind}`, row.day, row.n]);
  return new Response(rows.map(r => r.map(cell).join(',')).join('\r\n'), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="stats-${days}-days.csv"`, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}

/** Whether each optional secret is present. Only that, never the value. */
const checks = env => [
  ['Contact form bot check', Boolean(env.TURNSTILE_SECRET_KEY || env.NEXT_PUBLIC_TURNSTILE_SECRET_KEY), 'TURNSTILE_SECRET_KEY, with NEXT_PUBLIC_TURNSTILE_SITE_KEY as a build variable'],
  ['Security logs in Datadog', Boolean(env.DATADOG_API_KEY), 'DATADOG_API_KEY and DATADOG_SITE'],
];

export async function admin(request, env, ctx) {
  if (!account(env)) return new Response('Set the ADMIN_EMAIL and ADMIN_PASSWORD secrets to turn this page on.', { status: 503, headers: { ...HEADERS, 'Content-Type': 'text/plain' } });

  const url = new URL(request.url);
  const asked = Number(url.searchParams.get('days'));
  const days = RANGES.includes(asked) ? asked : 7;

  if (url.pathname === '/admin/export') {
    if (!(await signedIn(request, env))) return redirect();
    return csv(await stats(env).report(days), days);
  }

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

  return new Response(panel({ theme, email: account(env).email, days, report: await stats(env).report(days), checks: checks(env) }), { headers: HEADERS });
}
