/**
 * Writes atmospheric SVG placeholders to public/images/gallery/.
 * Re-run when story-svg scenes change: npm run gallery:generate
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { storySvg } from '../src/utils/visual/story-svg.ts';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dirname, '../public/images/gallery');

const WIDTH = 480;
const HEIGHT = 600;

const placeholders = [
  { file: 'residence.svg', scene: 'living' },
  { file: 'workplace.svg', scene: 'workspace' },
  { file: 'hospitality.svg', scene: 'hospitality' },
  { file: 'kitchen.svg', scene: 'kitchen' },
  { file: 'woodwork.svg', scene: 'build' },
];

mkdirSync(outDir, { recursive: true });

for (const { file, scene } of placeholders) {
  const path = join(outDir, file);
  writeFileSync(path, storySvg(scene, WIDTH, HEIGHT), 'utf8');
  console.log(`Wrote ${path}`);
}
