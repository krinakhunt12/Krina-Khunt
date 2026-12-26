import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import PostChart from '@/components/PostChart';
import { BLOG_POSTS } from '@/constants';
import { SITE, absolute, breadcrumbs, pageMeta } from '@/lib/site';
import { isoDate } from '@/lib/date';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => BLOG_POSTS.map(p => ({ id: p.id }));

const find = async (params: Props['params']) => {
  const { id } = await params;
  return BLOG_POSTS.find(p => p.id === id) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  const meta = pageMeta(post.title, post.description, `/blogs/${post.id}`);
  const images = [post.image];
  return {
    ...meta,
    keywords: post.tags,
    openGraph: { ...meta.openGraph, type: 'article', publishedTime: isoDate(post.date), authors: [SITE.url], tags: post.tags, images },
    twitter: { ...meta.twitter, images },
  };
}

export default async function BlogPost({ params }: Props) {
  const post = await find(params);
  // The page title is the h1, so section headings in the body are h2.
  const html = post.content.replace(/<(\/?)h3>/g, '<$1h2>');

  return (
    <main className="wrap pt-28">
      <JsonLd data={breadcrumbs(['Writing', '/blogs'], [post.title, `/blogs/${post.id}`])} />
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'BlogPosting',
        headline: post.title, description: post.description, image: absolute(post.image), keywords: post.tags.join(', '),
        datePublished: isoDate(post.date), dateModified: isoDate(post.date), inLanguage: 'en-IN', articleSection: post.category,
        wordCount: post.content.replace(/<!--.*?-->|<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
        publisher: { '@id': `${SITE.url}/#person` }, mainEntityOfPage: `${SITE.url}/blogs/${post.id}`,
        author: { '@id': `${SITE.url}/#person`, '@type': 'Person', name: SITE.name, url: SITE.url },
      }} />
      <article className="mx-auto max-w-3xl">
        <Link href="/blogs" className="font-semibold underline decoration-accent decoration-2 underline-offset-4">← All articles</Link>
        <h1 className="mt-6 text-4xl md:text-5xl">{post.title}</h1>
        <p className="mt-4 text-sm font-semibold text-muted">
          <time dateTime={isoDate(post.date)}>{post.date}</time> · {post.readTime} · {post.category}
        </p>
        <div className="panel relative my-10 aspect-[16/9] overflow-hidden">
          <Image src={post.image} alt="" fill preload sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>
        <div className="article">
          {/* Text and chart markers alternate after splitting */}
          {html.split(/<!--chart:(\w+)-->/).map((part, i) => (i % 2
            ? <PostChart key={i} name={part} />
            : <div key={i} dangerouslySetInnerHTML={{ __html: part }} />))}
        </div>
        <ul className="mt-10 flex flex-wrap gap-2">
          {post.tags.map(t => <li key={t} className="chip">{t}</li>)}
        </ul>
      </article>
      <nav className="mx-auto mt-16 max-w-3xl border-t border-line pt-6" aria-label="More articles">
        <h2 className="mb-3 text-2xl">Keep reading</h2>
        <ul className="space-y-2">
          {BLOG_POSTS.filter(p => p.id !== post.id).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3).map(p => (
            <li key={p.id}><Link href={`/blogs/${p.id}`} className="underline decoration-line decoration-2 underline-offset-4">{p.title}</Link></li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
