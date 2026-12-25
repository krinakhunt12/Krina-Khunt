import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PROJECTS } from '@/constants';
import { tally } from '@/lib/tally';
import { elementForTech } from './elements';

export interface Row { label: string; value: number; before?: number }

export const techUsage = () => tally(PROJECTS.flatMap(p => [...new Set(p.tech.map(t => elementForTech(t)?.name ?? t))])).slice(0, 10);

const KINDS = { frontend: 'Frontend', backend: 'Backend', fullstack: 'Full stack', ml: 'Machine learning' };
export const projectKinds = () => tally(PROJECTS.map(p => KINDS[p.category]));

/** Kilobytes, measured on 25 December 2026 with sharp at quality 84 on the original 1900px-wide files. */
export const IMAGE_WEIGHTS: Row[] = [
  { label: 'GrandDine', before: 3141, value: 256 },
  { label: 'Aurelia Luxe', before: 1256, value: 66 },
  { label: 'Sukhayu', before: 1031, value: 80 },
  { label: 'Luxeva', before: 928, value: 85 },
  { label: 'PDF Merge', before: 858, value: 59 },
  { label: 'SecureScan', before: 173, value: 44 },
  { label: 'Converter', before: 147, value: 49 },
];

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

const NAMES: Record<string, string> = { mint: 'Ice Mint', moderno: 'Moderno Tan', rose: 'Dusty Rose', lime: 'Acid Lime', lavender: 'Muted Lavender', orange: 'Burnt Orange', sage: 'Sage Green', butter: 'Butter Yellow' };

/** Read from themes.css, so the figures always describe the colours actually in use. */
export function themeContrast(): Row[] {
  const css = readFileSync(join(process.cwd(), 'src/app/themes.css'), 'utf8');
  return [...css.matchAll(/data-palette="(\w+)"\]\s*\{([^}]+)\}/g)].map(([, id, body]) => {
    const v = Object.fromEntries([...body.matchAll(/--p-(\w+):\s*(#[0-9a-f]{6})/gi)].map(m => [m[1], m[2]]));
    return { label: NAMES[id] ?? id, value: Math.round(Math.min(ratio(v.muted, v.card), ratio(v.accent, v.card)) * 10) / 10 };
  }).sort((a, b) => b.value - a.value);
}
