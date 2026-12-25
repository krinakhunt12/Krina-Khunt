import { PROJECTS } from '@/constants';
import type { Project } from '@/types';

export type FamilyId = 'interface' | 'server' | 'data' | 'intelligence' | 'craft';

export interface Family {
  id: FamilyId;
  name: string;
  /** Columns the family takes in the wide table. */
  cols: number;
}

export interface Element {
  symbol: string;
  name: string;
  family: FamilyId;
  /** Spellings used in `PROJECTS[].tech`. */
  aliases: string[];
  /** Used in the day job (see the CV), whether or not a public project lists it. */
  atWork?: boolean;
  note: string;
}

export const FAMILIES: Family[] = [
  { id: 'interface', name: 'Interface', cols: 2 },
  { id: 'server', name: 'Server', cols: 1 },
  { id: 'data', name: 'Data', cols: 1 },
  { id: 'intelligence', name: 'Intelligence', cols: 3 },
  { id: 'craft', name: 'Craft', cols: 1 },
];

const el = (
  symbol: string, name: string, family: FamilyId, note: string,
  aliases: string[] = [name], atWork = false,
): Element => ({ symbol, name, family, note, aliases, atWork });

export const ELEMENTS: Element[] = [
  el('Re', 'React', 'interface', 'Component-driven interfaces with hooks, context and client-side routing.', ['React.js', 'React'], true),
  el('Nx', 'Next.js', 'interface', 'Routing and SEO-friendly rendering on top of React.'),
  el('Ts', 'TypeScript', 'interface', 'Typed contracts between components and APIs.'),
  el('Js', 'JavaScript', 'interface', 'The language underneath everything on the web side.', ['JavaScript'], true),
  el('Hc', 'HTML & CSS', 'interface', 'Semantic, responsive, accessible markup and layout.', ['HTML/CSS'], true),
  el('Tw', 'Tailwind', 'interface', 'Utility-first styling and consistent design tokens.', ['Tailwind', 'Tailwind CSS']),
  el('Fm', 'Framer Motion', 'interface', 'Motion that explains what just changed.'),

  el('Nd', 'Node.js', 'server', 'APIs and services in JavaScript.', ['Node.js'], true),
  el('Ex', 'Express', 'server', 'Routing and middleware for REST backends.', ['Express.js'], true),
  el('Py', 'Python', 'server', 'Backends, data work and model training.'),
  el('Fa', 'FastAPI', 'server', 'Typed, asynchronous Python APIs.'),
  el('Ra', 'REST APIs', 'server', 'Designing and integrating HTTP interfaces.', ['REST APIs'], true),

  el('Mg', 'MongoDB', 'data', 'Document modelling for web applications.', ['MongoDB'], true),
  el('My', 'MySQL', 'data', 'Relational schemas and SQL.'),

  el('Tf', 'TensorFlow', 'intelligence', 'Training and serving deep learning models.'),
  el('Kr', 'Keras', 'intelligence', 'Model building on top of TensorFlow.'),
  el('Pt', 'PyTorch', 'intelligence', 'Neural networks for language tasks.'),
  el('Cv', 'OpenCV', 'intelligence', 'Image preprocessing and computer vision.'),
  el('Sk', 'scikit-learn', 'intelligence', 'Classical machine learning models.', ['Scikit-learn', 'Scikit-Learn']),
  el('Sp', 'spaCy', 'intelligence', 'Natural language processing.', ['Spacy']),
  el('Pd', 'pandas', 'intelligence', 'Cleaning and reshaping tabular data.', ['Panda', 'Pandas']),
  el('Np', 'NumPy', 'intelligence', 'Numerical arrays and maths.', ['Numpy']),
  el('Mp', 'Matplotlib', 'intelligence', 'Plotting and model diagnostics.'),
  el('Sb', 'Seaborn', 'intelligence', 'Statistical visualisation.'),
  el('Jn', 'Jupyter', 'intelligence', 'Exploratory notebooks.', ['Jupyter Notebook']),

  el('Fg', 'Figma', 'craft', 'Wireframes and high-fidelity prototypes.'),
  el('Ux', 'UI/UX', 'craft', 'Hierarchy, flows and accessibility.', ['UI/UX Design']),
  el('Gt', 'Git', 'craft', 'Version control, pull requests and code review.', ['Git & GitHub'], true),
  el('Vs', 'VS Code', 'craft', 'Daily editor.'),
];

export const projectsFor = (e: Element): Project[] =>
  PROJECTS.filter(p => p.tech.some(t => e.aliases.includes(t)));

export const elementForTech = (tech: string) => ELEMENTS.find(e => e.aliases.includes(tech));
