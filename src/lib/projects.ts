import type { Project } from '@/types';

export const slugOf = (project: Project) => project.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const projectPath = (project: Project) => `/projects/${slugOf(project)}`;

export const KINDS: Record<Project['category'], string> = {
  frontend: 'Frontend', backend: 'Backend', fullstack: 'Full stack', ml: 'Machine learning',
};

/** A bare profile URL is not a repository, and a repo URL is not a live demo. */
export const isRepo = (url: string) => /github\.com\/[^/]+\/[^/]+/.test(url);
