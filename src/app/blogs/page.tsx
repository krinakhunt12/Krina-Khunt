import PageFacts from '@/components/PageFacts';
import BlogList from '@/components/BlogList';
import JsonLd from '@/components/JsonLd';
import SectionHead from '@/components/SectionHead';
import { BLOG_POSTS } from '@/constants';
import { byNewest, isoDate } from '@/lib/date';
import { SITE, breadcrumbs, pageMeta } from '@/lib/site';

export const metadata = pageMeta('Writing on AI, computer vision and the web', 'Articles by Krina Khunt on agriculture AI, computer vision, FastAPI, the MERN stack and modern web engineering.', '/blogs', 'Short notes on computer vision, web speed and what my projects are built with.');

export default function Blogs() {
  return (
    <main className="wrap pt-28">
      <JsonLd data={breadcrumbs(['Writing', '/blogs'])} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Blog', url: `${SITE.url}/blogs`, name: `${SITE.name}: writing`, author: { '@id': `${SITE.url}/#person` },
        blogPost: byNewest(BLOG_POSTS).map(p => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blogs/${p.id}`, datePublished: isoDate(p.date) })),
      }} />
      <SectionHead page title="Writing" intro="Notes on computer vision in farming, web systems and AI." />
      <PageFacts word="Writing" facts={[['Articles', BLOG_POSTS.length], ['With charts', BLOG_POSTS.filter(p => p.content.includes('<!--chart:')).length], ['Feed', 'RSS']]} />
      {/* Article bodies stay on the server */}
      <BlogList all={byNewest(BLOG_POSTS).map(post => ({ ...post, content: undefined }))} />
    </main>
  );
}
