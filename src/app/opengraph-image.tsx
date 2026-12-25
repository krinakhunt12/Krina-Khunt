import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Krina Khunt, full stack developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const font = (family: 'inter', weight: 400 | 600) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff`));

const TILES = [['Re', '#99e2d0'], ['Nx', '#99e2d0'], ['Nd', '#c6eee4'], ['Mg', '#7fbfb0'], ['Tf', '#f4f8f7'], ['Fg', '#9ca3af']];

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#090b0b', color: '#f4f8f7', fontFamily: 'Inter' }}>
        <div style={{ display: 'flex', fontSize: 104, fontWeight: 600, letterSpacing: -2 }}>Krina Khunt</div>
        <div style={{ display: 'flex', fontSize: 40, fontWeight: 400, color: '#9ca3af' }}>Full stack developer · React, Next.js, Node.js and AI</div>
        <div style={{ display: 'flex', gap: 20, marginTop: 56 }}>
          {TILES.map(([symbol, colour]) => (
            <div key={symbol} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 140, height: 140, borderRadius: 10, background: colour, color: '#090b0b', fontSize: 60, fontWeight: 600, boxShadow: '0 14px 30px rgba(0,0,0,0.35)' }}>
              {symbol}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Inter', data: await font('inter', 400), weight: 400 }, { name: 'Inter', data: await font('inter', 600), weight: 600 }] },
  );
}
