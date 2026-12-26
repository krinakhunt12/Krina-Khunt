// The Worker's entry point: the OpenNext app, plus statistics, the form check, redirects and image caching.
import app from './.open-next/worker.js';
import { contactCheck, track } from './worker/api.js';
import { admin } from './worker/dashboard.js';
import { isThemed, themedAsset, themedPage } from './worker/theme.js';

export { SiteStats } from './worker/stats.js';

// A day in the browser, then refreshed quietly. Image names are not hashed, so never "immutable".
const IMAGE_CACHE = 'public, max-age=86400, stale-while-revalidate=604800';

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // One address for search engines: https, without www.
    if (url.hostname === 'www.krinakhunt.in' || (url.protocol === 'http:' && url.hostname === 'krinakhunt.in')) {
      url.hostname = 'krinakhunt.in';
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }

    if (url.pathname === '/api/track') return track(request, env, ctx);
    if (url.pathname === '/api/contact-check') return contactCheck(request, env, ctx);
    if (url.pathname === '/stats') return Response.redirect(`${url.origin}/admin${url.search}`, 302);
    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) return admin(request, env, ctx);
    if (isThemed(url.pathname)) return themedAsset(request, env);

    const isImage = url.pathname === '/_next/image' && request.method === 'GET';
    if (!isImage && url.pathname !== '/opengraph-image') return themedPage(await app.fetch(request, env, ctx), env);

    // Resizing costs time, so keep each result at the edge: one copy per format the browser accepts.
    let key;
    if (isImage) {
      const accept = request.headers.get('Accept') ?? '';
      const key_ = new URL(url);
      key_.searchParams.set('format', accept.includes('image/avif') ? 'avif' : accept.includes('image/webp') ? 'webp' : 'original');
      key = new Request(key_);
      const hit = await caches.default.match(key);
      if (hit) return hit;
    }

    const response = await app.fetch(request, env, ctx);
    if (response.status !== 200) return response;

    const cached = new Response(response.body, response);
    cached.headers.set('Cache-Control', IMAGE_CACHE);
    if (key) ctx.waitUntil(caches.default.put(key, cached.clone()));
    return cached;
  },
};

export default worker;
