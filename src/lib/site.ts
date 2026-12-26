import type { Metadata } from 'next';

export const SITE = {
  url: 'https://krinakhunt.in',
  name: 'Krina Khunt',
  title: 'Krina Khunt | Full Stack Developer in Ahmedabad',
  description: 'Krina Khunt is a full stack developer in Ahmedabad building React, Next.js and Node.js applications with machine learning, including LeafGuard plant disease detection.',
  email: 'krinakhunt12@gmail.com',
  github: 'https://github.com/krinakhunt12',
  linkedin: 'https://www.linkedin.com/in/krinakhunt',
};

export const absolute = (path: string) => (path.startsWith('http') ? path : `${SITE.url}${path}`);

/** Per-page metadata with matching canonical, Open Graph and Twitter values. */
export function pageMeta(title: string, description: string, path: string, preview = description): Metadata {
  // `preview` is the line under a shared link (WhatsApp, LinkedIn); `description` is for search results.
  const shared = path === '/' ? SITE.title : `${title} | ${SITE.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: SITE.name, locale: 'en_IN', url: path, title: shared, description: preview, images: ['/opengraph-image?v=2'] },
    twitter: { card: 'summary_large_image', title: shared, description: preview, images: ['/opengraph-image?v=2'] },
  };
}

export const breadcrumbs = (...trail: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'] as [string, string], ...trail].map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: absolute(path),
  })),
});
