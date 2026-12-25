import type { BlogPost } from '@/types';

/** `<!--chart:name-->` in a post is replaced by the matching chart from PostChart. */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'what-my-projects-are-built-with',
    title: 'What my projects are actually built with',
    description: 'A count of every technology across the projects on this site, drawn from the same data that renders them.',
    date: 'December 25, 2026',
    readTime: '3 min read',
    category: 'Web Development',
    tags: ['React', 'TypeScript', 'Python'],
    image: '/blog/stack.jpg',
    content: `
      <p>Skill lists are easy to write and hard to check. So instead of rating myself out of ten, I counted what appears in the projects on this site. The chart below is calculated from the project list itself: when I add a project, it changes.</p>
      <!--chart:tech-->
      <h3>What the count says</h3>
      <p>Most of my web work starts with React and Tailwind, usually with TypeScript. Python shows up wherever a file has to be processed or a model has to make a prediction, which is why it sits high on a list that looks like a frontend list at first.</p>
      <h3>Where the projects sit</h3>
      <!--chart:kind-->
      <p>The count has a limit worth stating: it says how often I have reached for a tool, not how deeply. One machine learning project can take longer than three landing pages.</p>
    `,
  },
  {
    id: 'png-to-webp-measured',
    title: 'The same screenshots at a fraction of the weight',
    description: 'I re-encoded this site’s original PNG screenshots as WebP and measured every file.',
    date: 'December 24, 2026',
    readTime: '3 min read',
    category: 'Web Development',
    tags: ['Performance', 'WebP', 'sharp'],
    image: '/blog/webp.jpg',
    content: `
      <p>This portfolio used to ship full-size PNG screenshots. To see what the format alone was costing, I took the seven original files and re-encoded each as WebP at quality 84, with the same width and height.</p>
      <!--chart:weight-->
      <h3>Why photographs shrink most</h3>
      <p>PNG stores every pixel exactly. That suits flat interface colour, so the two screenshots that were mostly flat were already small. The ones full of photography, such as the restaurant and the jewellery store, lost the most weight.</p>
      <h3>The script</h3>
      <pre><code>await sharp(input).webp({ quality: 84 }).toFile(output);</code></pre>
      <p>Next.js also resizes and re-encodes images as it serves them, so visitors do not download the source file. Smaller sources still make the repository lighter and the first optimisation faster.</p>
    `,
  },
  {
    id: 'contrast-across-eight-themes',
    title: 'Eight dark themes, one contrast test',
    description: 'Every colour theme on this site, measured against the WCAG contrast formula.',
    date: 'December 23, 2026',
    readTime: '4 min read',
    category: 'Web Development',
    tags: ['Accessibility', 'CSS', 'Design'],
    image: '/blog/contrast.jpg',
    content: `
      <p>A theme can look good and still be hard to read. WCAG gives that a number: the contrast ratio between two colours, from 1:1 to 21:1. Body text needs at least 4.5:1.</p>
      <p>The chart is calculated from the stylesheet that colours this page. For each theme it shows the weaker of two pairs on the card colour: secondary text, and the accent.</p>
      <!--chart:contrast-->
      <h3>Secondary text is the one to watch</h3>
      <p>Headline colours pass easily. The grey used for captions and descriptions is where dark themes usually fail, because it is tempting to push it darker to look refined.</p>
      <h3>One variable set per theme</h3>
      <p>Each theme is only a handful of custom properties. Every component reads those, so adding a theme is a few lines of CSS and this chart picks it up at the next build.</p>
    `,
  },
  {
    id: 'my-github-live',
    title: 'My GitHub, live',
    description: 'Public repositories and recent activity, read from the GitHub API when you open the page.',
    date: 'December 22, 2026',
    readTime: '2 min read',
    category: 'Web Development',
    tags: ['GitHub', 'Next.js', 'API'],
    image: '/blog/github.jpg',
    content: `
      <p>A portfolio goes out of date quietly. This page does not wait for me to edit it: your browser asks GitHub for my public repositories as the page opens.</p>
      <!--chart:github-->
      <h3>How it stays fresh</h3>
      <pre><code>await fetch('https://api.github.com/users/krinakhunt12/repos');</code></pre>
      <p>The article itself is prerendered, so it loads at once and the figures follow. GitHub limits how often one visitor can ask; if the request fails, the page says so instead of showing old or made-up figures.</p>
    `,
  },
];
