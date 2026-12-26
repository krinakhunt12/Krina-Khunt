// Draws the KK icons once per palette in src/data/palettes.json. Run `npm run icons` after changing a colour.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.join(import.meta.dirname, '..', 'public');
const palettes = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, '..', 'src', 'data', 'palettes.json'), 'utf8'));

// The KK mark inside the arch that frames the portrait on the home page.
const svgFor = ({ bg, accent }) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">
  <clipPath id="c"><rect width="1200" height="1200" rx="260"/></clipPath><g clip-path="url(#c)"><rect width="1200" height="1200" fill="${bg}"/>
  <path fill="${accent}" d="M150 1200V580C150 331 351 130 600 130S1050 331 1050 580V1200Z"/>
  <g transform="translate(193 298) scale(.75)" fill="${bg}">
    <path d="M123 178H263V420L480 208Q510 178 553 178H615V245Q615 290 585 320L263 632V840H123ZM318 608L380 547Q400 533 420 547L585 708Q615 740 615 788V840H553Q510 840 480 812L318 650Q305 629 318 608Z"/>
    <path fill-opacity=".62" d="M475 488L612 355V420L830 208Q860 178 900 178H962V245Q962 290 932 320L612 632V668L475 530Q465 509 475 488ZM665 608L727 547Q747 533 767 547L932 708Q962 740 962 788V840H900Q860 840 830 812L665 650Q652 629 665 608Z"/>
  </g></g>
</svg>
`;

async function draw(palette, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const rounded = Buffer.from(svgFor(palette));
  const square = Buffer.from(svgFor(palette).replace(' rx="260"', ''));
  const png = (source, size) => sharp(source, { density: 300 }).resize(size, size).png().toBuffer();
  fs.writeFileSync(path.join(dir, 'favicon.svg'), rounded);
  for (const [file, source, size] of [['favicon.png', rounded, 512], ['favicon-32x32.png', rounded, 32], ['favicon-16x16.png', rounded, 16], ['apple-touch-icon.png', square, 180], ['icon-192.png', rounded, 192], ['icon-maskable.png', square, 512]]) {
    fs.writeFileSync(path.join(dir, file), await png(source, size));
  }

  // An .ico is a small directory followed by the PNGs.
  const sizes = [16, 32, 48];
  const images = await Promise.all(sizes.map(size => png(rounded, size)));
  const head = Buffer.alloc(6 + 16 * sizes.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(sizes.length, 4);
  let offset = head.length;
  sizes.forEach((size, i) => {
    const at = 6 + 16 * i;
    head[at] = head[at + 1] = size;
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(images[i].length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += images[i].length;
  });
  fs.writeFileSync(path.join(dir, 'favicon.ico'), Buffer.concat([head, ...images]));
}

(async () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'site.webmanifest'), 'utf8'));
  for (const palette of palettes) {
    const dir = path.join(root, 'icons', palette.id);
    await draw(palette, dir);
    fs.writeFileSync(path.join(dir, 'site.webmanifest'), `${JSON.stringify({ ...manifest, theme_color: palette.bg, background_color: palette.bg }, null, 2)}\n`);
  }
  // The files at the top of public/ are the default palette, used by `next dev`.
  await draw(palettes[0], root);
})();
