import BlogList from '@/components/BlogList';
import JsonLd from '@/components/JsonLd';
import SectionHead from '@/components/SectionHead';
import { BLOG_POSTS } from '@/constants';
import { byNewest } from '@/lib/date';
import { breadcrumbs, pageMeta } from '@/lib/site';

export const metadata = pageMeta('Writing on AI, computer vision and the web', 'Articles by Krina Khunt on agriculture AI, computer vision, FastAPI, the MERN stack and modern web engineering.', '/blogs');

export default function Blogs() {
  return (
    <main className="wrap pt-32">
      <JsonLd data={breadcrumbs(['Writing', '/blogs'])} />
      <SectionHead page title="Writing" intro="Notes on computer vision in farming, web systems and AI." />
      {/* Article bodies stay on the server */}
      <BlogList all={byNewest(BLOG_POSTS).map(post => ({ ...post, content: undefined }))} />
    </main>
  );
}
