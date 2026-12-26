import type { MetadataRoute } from 'next';
import { BLOG_POSTS, PROJECTS } from '@/constants';
import { isoDate } from '@/lib/date';
import { SITE, absolute } from '@/lib/site';
import { projectPath } from '@/lib/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['', '/about', '/skills', '/projects', '/blogs', '/contact'].map(path => ({ url: `${SITE.url}${path}`, priority: path ? 0.8 : 1 })),
    ...PROJECTS.map(p => ({ url: absolute(projectPath(p)), priority: 0.7, images: [absolute(p.image)] })),
    ...BLOG_POSTS.map(p => ({ url: `${SITE.url}/blogs/${p.id}`, lastModified: isoDate(p.date), priority: 0.6, images: [absolute(p.image)] })),
  ];
}
