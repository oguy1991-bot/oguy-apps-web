import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

import { Resvg } from '@resvg/resvg-js';

/**
 * Render logo Oguy Apps (SVG -> PNG).
 * Persiapan: npm install
 * Jalankan : node build.mjs
 */

const root = process.cwd();
const brand = path.join(root, 'brand');
const out = path.join(root, 'out');
mkdirSync(out, { recursive: true });

function render(svgFile, outFile, width) {
  const svg = readFileSync(path.join(brand, svgFile), 'utf8');
  const png = new Resvg(svg, {
    background: 'rgba(0,0,0,0)',
    fitTo: { mode: 'width', value: width },
    font: { loadSystemFonts: true },
  })
    .render()
    .asPng();
  writeFileSync(path.join(out, outFile), png);
  console.log(`wrote out/${outFile}`);
}

render('oguy-apps-mark.svg', 'oguy-apps-mark-1024.png', 1024);
render('oguy-apps-mark.svg', 'oguy-apps-mark-512.png', 512);
render('oguy-apps-lockup.svg', 'oguy-apps-lockup.png', 1240);
render('oguy-apps-lockup-light.svg', 'oguy-apps-lockup-light.png', 1240);
