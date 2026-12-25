import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// AI training scrapers are blocked; search engines are welcome.
const AI_BOTS = ['GPTBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-Web', 'CCBot', 'Google-Extended', 'FacebookBot', 'cohere-ai', 'omgilibot', 'PerplexityBot', 'Anthropic-AI'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: AI_BOTS, disallow: '/' }, { userAgent: '*', allow: '/' }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
