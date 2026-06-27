#!/usr/bin/env node
/**
 * Render smoke test — fetches every route from the preview server
 * and verifies HTTP 200 + essential HTML structure.
 */
const BASE = process.env.PREVIEW_URL ?? 'http://127.0.0.1:4321';

const ROUTES = [
  '/',
  '/the-atelier',
  '/curated-spaces',
  '/curated-spaces/residence-study-a',
  '/curated-spaces/residence-study-b',
  '/bespoke-craftsmanship',
  '/bespoke-craftsmanship/console-piece',
  '/private-residences',
  '/private-residences/heritage-enclave',
  '/private-residences/river-adjacent',
  '/private-residences/established-prestige',
  '/private-residences/contemporary-skyline',
  '/private-residences/villa-enclaves',
  '/private-residences/premium-residential',
  '/private-residences/river-adjacent/tower-residence-a',
  '/private-residences/villa-enclaves/villa-enclave-a',
  '/private-residences/heritage-enclave/boutique-residence-a',
  '/private-residences/established-prestige/prestige-tower-a',
  '/private-residences/contemporary-skyline/skyline-residence-a',
  '/the-journal',
  '/the-journal/on-proportion',
  '/private-enquiry',
  '/legal/privacy',
];

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  return m?.[1]?.trim() ?? '';
}

function extractH1(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  return m?.[1]?.replace(/<[^>]+>/g, '').trim() ?? '';
}

async function testRoute(path) {
  const url = `${BASE}${path}`;
  const res = await fetch(url);
  const html = await res.text();
  const issues = [];

  if (res.status !== 200) issues.push(`status ${res.status}`);
  if (!/<main[^>]*id="main"/.test(html)) issues.push('missing <main id="main">');
  if (!/<header/.test(html)) issues.push('missing header');
  if (!/<footer/.test(html)) issues.push('missing footer');
  if (!/<h1[\s>]/.test(html)) issues.push('missing h1');
  if (!/The Aavro/.test(html)) issues.push('missing brand');
  if (/ENOENT|404 Not Found|Internal Server Error/.test(html)) issues.push('error page content');
  if (/<img[^>]+src="\/images\//.test(html)) issues.push('contains static image reference');

  const title = extractTitle(html);
  const h1 = extractH1(html);

  return { path, ok: issues.length === 0, issues, title, h1, bytes: html.length };
}

async function main() {
  console.log(`Testing ${ROUTES.length} routes at ${BASE}\n`);

  const results = [];
  for (const path of ROUTES) {
    try {
      results.push(await testRoute(path));
    } catch (err) {
      results.push({
        path,
        ok: false,
        issues: [err instanceof Error ? err.message : String(err)],
        title: '',
        h1: '',
        bytes: 0,
      });
    }
  }

  const failed = results.filter((r) => !r.ok);
  const passed = results.filter((r) => r.ok);

  for (const r of passed) {
    console.log(`✓ ${r.path}`);
    console.log(`    title: ${r.title.slice(0, 72)}${r.title.length > 72 ? '…' : ''}`);
    console.log(`    h1:    ${r.h1.slice(0, 72)}${r.h1.length > 72 ? '…' : ''}`);
  }

  if (failed.length) {
    console.log('\nFAILURES:');
    for (const r of failed) {
      console.log(`✗ ${r.path}: ${r.issues.join(', ')}`);
    }
    process.exit(1);
  }

  console.log(`\n${passed.length}/${ROUTES.length} pages rendered successfully.`);
}

main();
