import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Krina Khunt, full stack developer in Ahmedabad';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Spelled out one by one, so the build traces only these files
const inter400 = join(process.cwd(), 'node_modules/@fontsource/inter/files/inter-latin-400-normal.woff');
const inter600 = join(process.cwd(), 'node_modules/@fontsource/inter/files/inter-latin-600-normal.woff');
const bodoni = join(process.cwd(), 'node_modules/@fontsource/bodoni-moda/files/bodoni-moda-latin-500-italic.woff');
const photo = join(process.cwd(), 'public/girl.png');

const TILES = ['Re', 'Nx', 'Nd', 'Mg', 'Py', 'Tf'];
const MINT = '#99e2d0';

/** The picture shown when a link to the site is shared. Drawn once, at build time. */
export default async function Image() {
  const portrait = `data:image/png;base64,${(await readFile(photo)).toString('base64')}`;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#090b0b', color: '#f4f8f7', fontFamily: 'Inter' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: 780, paddingLeft: 80 }}>
          <div style={{ display: 'flex', fontSize: 26, letterSpacing: 6, color: MINT }}>FULL STACK DEVELOPER</div>
          <div style={{ display: 'flex', marginTop: 12, fontFamily: 'Bodoni Moda', fontStyle: 'italic', fontSize: 112 }}>Krina Khunt</div>
          <div style={{ display: 'flex', marginTop: 8, fontSize: 32, color: '#9ca3af' }}>React, Next.js, Node.js and machine learning</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 52 }}>
            {TILES.map(symbol => (
              <div key={symbol} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 86, height: 86, border: `2px solid ${MINT}`, color: MINT, fontSize: 36, fontWeight: 600 }}>
                {symbol}
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', marginTop: 52, fontSize: 26, color: '#9ca3af' }}>krinakhunt.in · Ahmedabad</div>
        </div>
        {/* The portrait in the same arch as the home page */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', width: 340, height: 560, marginTop: 70, overflow: 'hidden', borderRadius: '170px 170px 0 0', background: '#ffffff' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portrait} alt="" width={340} height={510} />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Inter', data: await readFile(inter400), weight: 400 },
        { name: 'Inter', data: await readFile(inter600), weight: 600 },
        { name: 'Bodoni Moda', data: await readFile(bodoni), style: 'italic' },
      ],
    },
  );
}
