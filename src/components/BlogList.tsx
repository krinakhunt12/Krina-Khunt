'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import type { BlogPost } from '@/types';

const CATEGORIES = ['All', 'Agriculture AI', 'AI & ML', 'Web Development'];

export default function BlogList({ all }: { all: (Omit<BlogPost, 'content'> & { content?: undefined })[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const q = query.toLowerCase();
  const posts = all.filter(p =>
    (category === 'All' || p.category === category) &&
    [p.title, p.description, ...p.tags].some(text => text.toLowerCase().includes(q)));

  return (
    <>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:justify-between">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map(c => (
            <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}
              className={`rounded-full border border-line px-4 py-1.5 text-sm font-semibold ${category === c ? 'bg-accent text-accent-ink' : 'bg-card'}`}>
              {c}
            </button>
          ))}
        </div>
        <input type="search" aria-label="Search articles" placeholder="Search articles" value={query} onChange={e => setQuery(e.target.value)} className="field md:max-w-xs" />
      </div>

      {posts.length === 0 ? (
        <p className="text-muted">No articles match. Try another word or category.</p>
      ) : (
        <ul className="border-t border-line">
          {posts.map((p, i) => (
            <li key={p.id} className="reveal border-b border-line">
              <Link href={`/blogs/${p.id}`} className={`group grid gap-5 py-6 ${i === 0 ? 'md:grid-cols-2 md:items-center md:gap-8' : 'sm:grid-cols-[200px_1fr]'}`}>
                <span className="relative block aspect-[16/10] self-start overflow-hidden rounded-lg border border-line">
                  <Image src={p.image} alt="" fill sizes={i === 0 ? '(max-width: 768px) 100vw, 560px' : '(max-width: 640px) 100vw, 200px'} className="object-cover transition-transform duration-500 group-hover:scale-110" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-muted">{p.date} · {p.readTime} · {p.category}</span>
                  <h2 className="mt-1 text-2xl group-hover:text-accent">{p.title}</h2>
                  <span className="mt-2 block text-muted">{p.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
