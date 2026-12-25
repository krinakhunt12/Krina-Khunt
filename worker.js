// The Worker's entry point: the OpenNext app, plus HTTPS and caching for resized images.
import app from './.open-next/worker.js';

// A day in the browser, then refreshed quietly. Image names are not hashed, so never "immutable".
const IMAGE_CACHE = 'public, max-age=86400, stale-while-revalidate=604800';

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.protocol === 'http:' && url.hostname === 'krinakhunt.in') {
      url.protocol = 'https:';
      return Response.redirect(url.href, 301);
    }

    const isImage = url.pathname === '/_next/image' && request.method === 'GET';
    if (!isImage && url.pathname !== '/opengraph-image') return app.fetch(request, env, ctx);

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
