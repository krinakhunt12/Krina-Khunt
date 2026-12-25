import { BLOG_POSTS } from '@/constants';
import { byNewest, isoDate } from '@/lib/date';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = byNewest(BLOG_POSTS).map(p => {
    const url = `${SITE.url}/blogs/${p.id}`;
    return `<item><title>${escape(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(isoDate(p.date)).toUTCString()}</pubDate><description>${escape(p.description)}</description></item>`;
  }).join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${SITE.name}: writing</title><link>${SITE.url}/blogs</link><description>${escape(SITE.description)}</description>${items}</channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
}
