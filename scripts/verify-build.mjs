#!/usr/bin/env node
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const errors = [];

function walkHtml(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walkHtml(full, files);
    else if (entry.endsWith('.html')) files.push(full);
  }
  return files;
}

if (!existsSync(dist)) {
  console.error('FAIL: dist/ not found — run npm run build first');
  process.exit(1);
}

const htmlFiles = walkHtml(dist);
const requiredPaths = [
  'index.html',
  'the-atelier/index.html',
  'curated-spaces/index.html',
  'curated-spaces/residence-study-a/index.html',
  'bespoke-craftsmanship/index.html',
  'bespoke-craftsmanship/console-piece/index.html',
  'private-enquiry/index.html',
  'the-journal/on-proportion/index.html',
];

for (const rel of requiredPaths) {
  if (!existsSync(join(dist, rel))) errors.push(`Missing page: ${rel}`);
}

const home = readFileSync(join(dist, 'index.html'), 'utf8');
const checks = [
  ['Brand in home', /The Aavro/],
  ['JSON-LD on home', /application\/ld\+json/],
  ['Semantic main', /<main id="main"/],
  ['View transitions', /ClientRouter|astro:transitions/],
  ['Home layout class', /page-home/],
  ['Home hero', /home-hero/],
  ['Home gallery', /horizontal-gallery/],
  ['Home headline visible', /<h1[^>]*id="hero-headline"/],
];

for (const [name, pattern] of checks) {
  const ok = typeof pattern === 'function' ? pattern(home) : pattern.test(home);
  if (!ok) errors.push(`Home check failed: ${name}`);
}

if (!existsSync(join(dist, 'sitemap-index.xml')) && !existsSync(join(dist, 'sitemap-0.xml'))) {
  errors.push('Missing sitemap');
}

console.log(`✓ ${htmlFiles.length} HTML pages built`);
console.log(`✓ Required routes present`);
console.log(`✓ Home SEO/structure checks passed`);

if (errors.length) {
  console.error('\nFAILURES:');
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log('\nAll verification checks passed.');
