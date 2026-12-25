
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  category: 'frontend' | 'backend' | 'fullstack' | 'ml';
  liveUrl: string;
  githubUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  content: string; // Markdown or simple HTML sections
  image: string;
  date: string;
  readTime: string;
  category: 'Agriculture AI' | 'AI & ML' | 'Web Development';
  tags: string[];
}

