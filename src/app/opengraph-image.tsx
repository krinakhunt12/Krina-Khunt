import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Krina Khunt, full stack developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const font = (family: 'inter' | 'syne', weight: 400 | 600) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/${family}/files/${family}-latin-${weight}-normal.woff`));

const TILES = [['Re', '#d3b77a'], ['Nx', '#d3b77a'], ['Nd', '#e0848a'], ['Mg', '#ece39a'], ['Tf', '#74bd93'], ['Fg', '#a9bcd6']];

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: '#0b0e0f', color: '#f1f0e9', fontFamily: 'Inter' }}>
        <div style={{ display: 'flex', fontFamily: 'Syne', fontSize: 104, fontWeight: 600, letterSpacing: -2 }}>Krina Khunt</div>
        <div style={{ display: 'flex', fontSize: 40, fontWeight: 400, color: '#a8a69b' }}>Full stack developer · React, Next.js, Node.js and AI</div>
        <div style={{ display: 'flex', gap: 20, marginTop: 56 }}>
          {TILES.map(([symbol, colour]) => (
            <div key={symbol} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 140, height: 140, borderRadius: 10, background: colour, color: '#0b0e0f', fontSize: 60, fontWeight: 600, boxShadow: '0 14px 30px rgba(0,0,0,0.35)' }}>
              {symbol}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Inter', data: await font('inter', 400), weight: 400 }, { name: 'Inter', data: await font('inter', 600), weight: 600 }, { name: 'Syne', data: await font('syne', 600), weight: 600 }] },
  );
}
