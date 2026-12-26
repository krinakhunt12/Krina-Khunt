// The HTML of the /admin panel, laid out like the periodic table on the site. No scripts: the policy forbids them.
import { today } from './stats.js';
import { PALETTES } from './theme.js';

export const RANGES = [1, 7, 30, 90];
export const rangeName = days => (days === 1 ? 'Today' : `${days} days`);

// Page paths and click labels arrive from visitors' browsers, so everything is escaped.
const escape = value => String(value).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const number = n => n.toLocaleString('en-IN');

const regions = new Intl.DisplayNames(['en'], { type: 'region' });
const country = code => { try { return /^[A-Z]{2}$/.test(code) ? regions.of(code) : code; } catch { return code; } };

const styles = t => `
:root{color-scheme:dark;--bg:${t.bg};--card:${t.card};--ink:${t.text};--muted:${t.muted};--line:${t.line};--accent:${t.accent}}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--ink);font:15px/1.5 system-ui,sans-serif;margin:0}
a{color:inherit}h1,h2,h3{margin:0;font-weight:600}
h2{font:italic 400 1.6rem Georgia,serif;margin:0 0 .25rem}h3{font-size:.95rem}
p{margin:0}.muted{color:var(--muted)}
button,input{font:inherit;border-radius:8px}
button{cursor:pointer;border:1px solid var(--line);background:transparent;color:inherit;padding:.45rem .9rem}
button:hover,.button:hover{border-color:var(--accent)}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.button{display:inline-block;border:1px solid var(--line);border-radius:8px;padding:.45rem .9rem;text-decoration:none}

.login{min-height:100vh;display:grid;place-items:center;padding:1rem}
.login form{width:100%;max-width:23rem;display:grid;gap:1rem;padding:2rem;background:var(--card);border:1px solid var(--line);border-top:4px solid var(--accent);border-radius:14px}
label{display:grid;gap:.3rem;color:var(--muted)}
input{width:100%;padding:.65rem .8rem;background:var(--bg);color:var(--ink);border:1px solid var(--line)}
.primary{background:var(--accent);border-color:var(--accent);color:var(--bg);font-weight:600;padding:.7rem}
.error{color:#ff8f8f}
.brand{display:flex;gap:.75rem;align-items:center;font-size:1.05rem}
.setup{width:100%;max-width:30rem;display:grid;gap:1.25rem;padding:2rem;background:var(--card);border:1px solid var(--line);border-top:4px solid var(--accent);border-radius:14px}
.setup ul{list-style:none;margin:0;padding:0;display:grid;gap:.75rem}
.setup ul li{display:flex;gap:1rem;align-items:center;padding:.75rem;border:1px dashed var(--line);border-radius:10px;overflow-wrap:anywhere}
.setup ul li.on{border-style:solid;border-color:var(--accent)}
.setup ul b{flex:none;display:grid;place-items:center;width:3.25rem;height:3.25rem;border:1px solid currentColor;border-radius:8px;font-size:1.4rem}
.setup li.on b,.setup li.on small{color:var(--accent)}.setup li.off b,.setup li.off small{color:#f5c26b}
.setup small{display:block}.setup ol{margin:0;padding-left:1.2rem}.setup .button{text-align:center}

.shell{display:grid;grid-template-columns:15rem minmax(0,1fr);min-height:100vh}
aside{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;gap:1.5rem;padding:1.25rem;background:var(--card);border-right:1px solid var(--line)}
aside nav{display:grid;gap:.25rem}
aside nav a{display:flex;gap:.75rem;align-items:center;padding:.45rem .6rem;border-radius:8px;text-decoration:none}
aside nav a:hover{background:var(--bg)}
aside nav b{display:grid;place-items:center;width:2rem;height:2rem;border:1px solid var(--accent);border-radius:6px;color:var(--accent);font-size:.8rem}
.account{margin-top:auto;display:grid;gap:.5rem;font-size:.85rem;overflow-wrap:anywhere}
main{padding:1.75rem;max-width:72rem;width:100%}
.top{display:flex;flex-wrap:wrap;gap:1rem;justify-content:space-between;align-items:end}
.ranges{display:flex;gap:.25rem;padding:.25rem;border:1px solid var(--line);border-radius:999px}
.ranges a{padding:.3rem .9rem;border-radius:999px;text-decoration:none}
.ranges a[aria-current]{background:var(--accent);color:var(--bg);font-weight:600}
.part{margin-top:2.5rem;scroll-margin-top:1rem}

.tiles{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr));margin-top:1.25rem}
.tile{border:1px solid var(--line);border-top:3px solid var(--accent);border-radius:10px;background:var(--card);padding:.9rem 1rem}
.tile .symbol{display:flex;justify-content:space-between;color:var(--muted);font-size:.8rem}
.tile .symbol b{color:var(--accent);font-size:1.9rem;line-height:1.1}
.tile strong{display:block;font-size:2.2rem;line-height:1.2;margin-top:.5rem}
.tile small{display:block;color:var(--muted)}

.panel{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:1.1rem;margin-top:1rem;min-width:0}
.grid{display:grid;gap:1rem;grid-template-columns:repeat(auto-fit,minmax(min(20rem,100%),1fr))}
.grid .panel{margin-top:0}.grid{margin-top:1rem}
.chart{display:block;width:100%;height:11rem;margin-top:.75rem}
.chart rect.bar{fill:var(--accent)}.chart rect.hit{fill:transparent}.chart g:hover rect.hit{fill:var(--line);opacity:.45}
.axis{display:flex;justify-content:space-between;color:var(--muted);font-size:.8rem;border-top:1px solid var(--line);padding-top:.35rem}
details{margin-top:.75rem}summary{cursor:pointer;color:var(--muted)}
table{width:100%;border-collapse:collapse;table-layout:fixed;font-variant-numeric:tabular-nums}
td,th{padding:.3rem .4rem;text-align:left;font-weight:400}th{color:var(--muted);font-size:.8rem}
.list{margin-top:.6rem}.list td:first-child{position:relative;overflow-wrap:anywhere}
.list td:nth-child(2){width:4rem;text-align:right}.list td:nth-child(3){width:3.5rem;text-align:right;color:var(--muted);font-size:.85rem}
.list i{position:absolute;inset:3px auto 3px 0;background:var(--accent);opacity:.18;border-radius:0 4px 4px 0}.list span{position:relative}

.themes{display:grid;gap:.75rem;grid-template-columns:repeat(auto-fill,minmax(9rem,1fr));margin-top:1rem}
.themes button{display:grid;justify-items:center;gap:.4rem;padding:1rem;border-width:2px}
.themes i{width:100%;height:6px;border-radius:3px}
.checks{list-style:none;margin:.75rem 0 0;padding:.1rem 1.1rem}
.checks li+li{border-top:1px solid var(--line)}.checks li{display:flex;flex-wrap:wrap;gap:.25rem 1rem;justify-content:space-between;padding:.7rem 0}
.checks .on{color:var(--accent)}.checks .off{color:#f5c26b}

@media(max-width:52rem){.shell{grid-template-columns:minmax(0,1fr)}aside{position:static;height:auto;gap:.75rem}aside nav{grid-auto-flow:column;overflow-x:auto}aside nav span{display:none}.account{margin-top:0}main{padding:1rem}}
`;

const layout = (theme, title, body) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><style>${styles(theme)}</style></head><body>${body}</body></html>`;

export const loginPage = (theme, error = '') => layout(theme, 'Sign in', `<div class="login"><form method="post" action="/admin/login">
<div class="brand"><img src="/favicon.svg" alt="" width="44" height="44"><div><h2>Krina's lab</h2><p class="muted">Admin sign in</p></div></div>
${error ? `<p class="error" role="alert">${error}</p>` : ''}
<label>Email<input type="email" name="email" autocomplete="username" maxlength="200" required autofocus></label>
<label>Password<input type="password" name="password" autocomplete="current-password" maxlength="200" required></label>
<button type="submit" class="primary">Sign in</button></form></div>`);

/** Shown until both sign-in values exist. It says which are missing, never what they hold. */
export const setupPage = (theme, values) => layout(theme, 'Admin setup', `<div class="login"><div class="setup">
<div class="brand"><img src="/favicon.svg" alt="" width="44" height="44"><div><h2>Krina's lab is locked</h2><p class="muted">Two ingredients are needed before anyone can sign in.</p></div></div>
<ul>${values.map(v => `<li class="${v.set ? 'on' : 'off'}"><b>${v.symbol}</b><span><code>${v.name}</code><small>${v.set ? '● Added' : '○ Missing'}</small></span></li>`).join('')}</ul>
<ol class="muted"><li>Cloudflare → Workers &amp; Pages → krinakhunt → Settings</li><li>Variables and Secrets → Add (not the Build section)</li><li>Type <strong>Secret</strong>, then press Deploy</li></ol>
<a class="button" href="/admin">Check again</a></div></div>`);

/** One headline figure, drawn as an element tile. */
function tile(symbol, name, now, before, days) {
  const change = before ? Math.round(((now - before) / before) * 100) : null;
  const versus = days === 1 ? 'yesterday' : `previous ${days} days`;
  const note = change === null ? (now ? `Nothing in the ${versus}` : 'No data yet') : change === 0 ? `Same as ${versus}` : `${change > 0 ? '▲' : '▼'} ${Math.abs(change)}% vs ${versus}`;
  return `<div class="tile"><div class="symbol"><b>${symbol}</b><span>${name}</span></div><strong>${number(now)}</strong><small>${note}</small></div>`;
}

/** One series as columns. Hovering a column shows its figure; the table below carries the same ones. */
function chart(title, note, labels, values, unit) {
  const peak = Math.max(1, ...values);
  const step = 1000 / labels.length;
  const width = Math.min(56, step * 0.75);
  const columns = labels.map((label, i) => {
    const height = values[i] ? Math.max(3, (values[i] / peak) * 170) : 0;
    const x = i * step + (step - width) / 2;
    const r = Math.min(4, width / 2, height);
    const bar = height ? `<path d="M${x} 176V${176 - height + r}q0 ${-r} ${r} ${-r}h${width - 2 * r}q${r} 0 ${r} ${r}V176Z" fill="var(--accent)"/>` : '';
    return `<g><title>${label}: ${values[i]} ${unit}</title><rect class="hit" x="${i * step}" y="0" width="${step}" height="176"/>${bar}</g>`;
  }).join('');
  return `<div class="panel"><h3>${title}</h3><p class="muted">${note}</p>
<svg class="chart" viewBox="0 0 1000 176" preserveAspectRatio="none" role="img" aria-label="${title}">${columns}</svg>
<div class="axis"><span>${labels[0]}</span><span>${labels.at(-1)}</span></div>
<details><summary>Show as a table</summary><table>${labels.map((label, i) => `<tr><td>${label}</td><td>${values[i]}</td></tr>`).join('')}</table></details></div>`;
}

function graphs(days, dates, sum, hours) {
  const hourLabels = Array.from({ length: 24 }, (_, i) => `${String(i).padStart(2, '0')}:00`);
  const byHour = hourLabels.map(label => hours.find(h => h.name === label.slice(0, 2))?.n ?? 0);
  const perDay = days === 1 ? '' : [['Page views per day', 'view', 'views'], ['Visitors per day', 'visitor', 'visitors'], ['Clicks per day', 'click', 'clicks']].map(([title, kind, unit]) => {
    const values = dates.map(date => sum(kind, date));
    return chart(title, `Busiest day: ${number(Math.max(...values))} ${unit}`, dates, values, unit);
  }).join('');
  const busiest = byHour.indexOf(Math.max(...byHour));
  return `<div class="grid">${perDay}${chart('Time of day', Math.max(...byHour) ? `Most visits around ${hourLabels[busiest]}, India time` : 'No visits counted yet', hourLabels, byHour, 'views')}</div>`;
}

function list(title, rows, empty = 'Nothing yet.', label = name => name) {
  const max = Math.max(1, ...rows.map(r => r.n));
  const total = rows.reduce((sum, r) => sum + r.n, 0);
  return `<div class="panel"><h3>${title}</h3>${rows.length
    ? `<table class="list">${rows.map(r => `<tr><td><i style="width:${(r.n / max) * 100}%"></i><span>${escape(label(r.name))}</span></td><td>${number(r.n)}</td><td>${Math.round((r.n / total) * 100)}%</td></tr>`).join('')}</table>`
    : `<p class="muted">${empty}</p>`}</div>`;
}

const themes = active => `<form method="post" action="/admin/theme" class="themes">${PALETTES.map(p => `<button name="palette" value="${p.id}"${p.id === active.id ? ' aria-pressed="true"' : ''} style="background:${p.bg};color:${p.text};border-color:${p.id === active.id ? p.accent : p.line}">
<img src="/icons/${p.id}/favicon.svg" alt="" width="44" height="44"><span>${p.name}</span><i style="background:${p.accent}"></i><small>${p.id === active.id ? 'In use' : 'Use this'}</small></button>`).join('')}</form>`;

const PARTS = [['Ov', 'overview', 'Overview'], ['Au', 'audience', 'Audience'], ['Ac', 'activity', 'Activity'], ['Co', 'colour', 'Site colour'], ['Se', 'setup', 'Setup']];

export function panel({ theme, email, days, report, checks }) {
  const sum = (kind, day) => report.daily.filter(r => r.kind === kind && (!day || r.day === day)).reduce((total, r) => total + r.n, 0);
  const before = kind => report.before.find(r => r.kind === kind)?.n ?? 0;
  const dates = Array.from({ length: days }, (_, i) => today(days - 1 - i));

  return layout(theme, 'Admin', `<div class="shell">
<aside>
<div class="brand"><img src="/favicon.svg" alt="" width="40" height="40"><strong>Krina's lab</strong></div>
<nav aria-label="Sections">${PARTS.map(([symbol, id, name]) => `<a href="#${id}" title="${name}"><b>${symbol}</b><span>${name}</span></a>`).join('')}</nav>
<div class="account"><span class="muted">${escape(email)}</span><a class="button" href="/" target="_blank">View site ↗</a><form method="post" action="/admin/logout"><button type="submit">Sign out</button></form></div>
</aside>
<main>
<section id="overview">
<div class="top"><div><h2>Overview</h2><p class="muted">${days === 1 ? dates[0] : `${dates[0]} to ${dates.at(-1)}`}, India time</p></div>
<nav class="ranges" aria-label="Period">${RANGES.map(r => `<a href="/admin?days=${r}"${r === days ? ' aria-current="page"' : ''}>${rangeName(r)}</a>`).join('')}</nav></div>
<div class="tiles">${[['Vi', 'Visitors', 'visitor'], ['Pv', 'Page views', 'view'], ['Cl', 'Clicks', 'click'], ['Bt', 'Bots', 'bot']].map(([symbol, name, kind]) => tile(symbol, name, sum(kind), before(kind), days)).join('')}</div>
${graphs(days, dates, sum, report.hours)}
</section>
<section id="audience" class="part"><h2>Audience</h2><p class="muted">Who came, and from where.</p>
<div class="grid">${list('Came from', report.referrers, 'No visits from other sites yet.')}${list('Countries', report.countries, 'Nothing yet.', country)}${list('Devices', report.devices)}${list('Bots', report.bots)}</div></section>
<section id="activity" class="part"><div class="top"><div><h2>Activity</h2><p class="muted">What people opened and clicked.</p></div><a class="button" href="/admin/export?days=${days}">Download CSV</a></div>
<div class="grid">${list('Top pages', report.pages)}${list('Most clicked', report.clicks)}${list('Contact form', report.events)}</div></section>
<section id="colour" class="part"><h2>Site colour</h2><p class="muted">Every visitor sees the one you choose, with matching icons. It can take half a minute.</p>${themes(theme)}</section>
<section id="setup" class="part"><h2>Setup</h2><p class="muted">Secrets are added in Cloudflare. Their values are never shown here.</p>
<ul class="panel checks">${checks.map(c => `<li><span>${c.name}<br><small class="muted">${c.help}</small></span><span class="${c.ok ? 'on' : 'off'}">${c.ok ? '●' : '○'} ${c.status}</span></li>`).join('')}</ul></section>
</main></div>`);
}
