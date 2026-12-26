import { BLOG_POSTS, EDUCATION, EXPERIENCE, PROFILE_FAQ, PROJECTS } from '@/constants';
import { byNewest } from '@/lib/date';
import { projectPath } from '@/lib/projects';
import { SITE, absolute } from '@/lib/site';

export const dynamic = 'force-static';

/** A plain-text summary of the site for AI tools (llmstxt.org), built from the same data as the pages. */
export function GET() {
  const text = [
    `# ${SITE.name}`,
    `> ${SITE.description}`,
    '## About',
    PROFILE_FAQ.map(f => `### ${f.q}\n${f.a}`).join('\n\n'),
    '## Experience',
    EXPERIENCE.map(e => `- ${e.role}, ${e.company} (${e.period}): ${e.desc}`).join('\n'),
    '## Education',
    EDUCATION.map(e => `- ${e.title}, ${e.place} (${e.period})`).join('\n'),
    '## Projects',
    PROJECTS.map(p => `- [${p.title}](${absolute(projectPath(p))}): ${p.description}`).join('\n'),
    '## Articles',
    byNewest(BLOG_POSTS).map(p => `- [${p.title}](${SITE.url}/blogs/${p.id}): ${p.description}`).join('\n'),
    '## Contact',
    `- Email: ${SITE.email}\n- [Contact form](${SITE.url}/contact)\n- [GitHub](${SITE.github})\n- [LinkedIn](${SITE.linkedin})`,
  ].join('\n\n');
  return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
