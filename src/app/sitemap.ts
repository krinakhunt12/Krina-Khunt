import type { MetadataRoute } from 'next';
import { BLOG_POSTS } from '@/constants';
import { isoDate } from '@/lib/date';
import { SITE } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['', '/about', '/skills', '/projects', '/blogs', '/contact'].map(path => ({ url: `${SITE.url}${path}`, priority: path ? 0.8 : 1 })),
    ...BLOG_POSTS.map(p => ({ url: `${SITE.url}/blogs/${p.id}`, lastModified: isoDate(p.date), priority: 0.6 })),
  ];
}
