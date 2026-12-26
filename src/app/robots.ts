import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// AI training scrapers are blocked. Search engines, and bots that fetch a page to answer someone's question
// (ChatGPT, Perplexity, Claude), are welcome, so the site can be quoted and linked.
const AI_BOTS = ['GPTBot', 'ClaudeBot', 'CCBot', 'Google-Extended', 'FacebookBot', 'cohere-ai', 'omgilibot', 'Anthropic-AI'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: AI_BOTS, disallow: '/' }, { userAgent: '*', allow: '/', disallow: '/api/' }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
