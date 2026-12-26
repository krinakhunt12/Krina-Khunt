// The one colour palette the owner picked, applied to every page and icon as it is served.
import palettes from '../src/data/palettes.json';
import { stats } from './stats.js';

export const PALETTES = palettes;
export const paletteById = id => palettes.find(p => p.id === id);

/** Paths that have one version per palette under /icons/<id>/. Listed in wrangler.jsonc as well. */
const THEMED = new Set(['/favicon.ico', '/favicon.svg', '/favicon.png', '/favicon-16x16.png', '/favicon-32x32.png', '/apple-touch-icon.png', '/icon-192.png', '/icon-maskable.png', '/site.webmanifest']);
export const isThemed = path => THEMED.has(path);

// Remembered briefly, so a page view does not have to ask the database every time.
let cached = { palette: palettes[0], until: 0 };

export function forgetTheme() {
  cached.until = 0;
}

export async function currentTheme(env) {
  if (Date.now() < cached.until) return cached.palette;
  try {
    const palette = paletteById(await stats(env).getPalette()) ?? palettes[0];
    cached = { palette, until: Date.now() + 30_000 };
  } catch {
    // The site still loads in the last known colour if the database is unavailable.
  }
  return cached.palette;
}

export async function themedAsset(request, env) {
  const url = new URL(request.url);
  const palette = await currentTheme(env);
  url.pathname = `/icons/${palette.id}${url.pathname}`;
  const found = await env.ASSETS.fetch(new Request(url, { method: request.method }));
  if (!found.ok) return found;
  const response = new Response(found.body, found);
  // Short, so a new colour shows up soon.
  response.headers.set('Cache-Control', 'public, max-age=300');
  response.headers.delete('ETag');
  return response;
}

export async function themedPage(response, env) {
  if (!response.headers.get('Content-Type')?.startsWith('text/html')) return response;
  const palette = await currentTheme(env);
  const page = new Response(response.body, response);
  // The browser must ask again each time, or it would keep showing the old colour.
  page.headers.set('Cache-Control', 'public, max-age=0, must-revalidate');
  page.headers.delete('ETag');
  return new HTMLRewriter()
    .on('html', { element: el => { el.setAttribute('data-palette', palette.id); } })
    .on('meta[name="theme-color"]', { element: el => { el.setAttribute('content', palette.bg); } })
    .transform(page);
}
