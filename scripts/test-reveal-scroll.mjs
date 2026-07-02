/**
 * Browser test: home page reveal elements stay visible after scroll up/down.
 * Run: npx playwright install chromium && node scripts/test-reveal-scroll.mjs
 */
import { chromium } from 'playwright';

const BASE_URL = process.env.TEST_URL || 'http://localhost:3000/';

const scrollTo = async (page, y) => {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  await page.waitForTimeout(150);
};

const getRevealStats = async (page) =>
  page.evaluate(() => {
    const reveals = [...document.querySelectorAll('.reveal')];
    const hidden = reveals.filter((el) => !el.classList.contains('is-visible'));
    return {
      total: reveals.length,
      visible: reveals.length - hidden.length,
      hidden: hidden.length,
      hiddenSamples: hidden.slice(0, 5).map((el) => ({
        tag: el.tagName.toLowerCase(),
        className: el.className,
        top: Math.round(el.getBoundingClientRect().top),
      })),
    };
  });

const main = async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

  let response;
  try {
    response = await page.goto(BASE_URL, { waitUntil: 'networkidle', timeout: 15000 });
  } catch (err) {
    console.error(`Failed to load ${BASE_URL}:`, err.message);
    await browser.close();
    process.exit(1);
  }

  if (!response?.ok()) {
    console.error(`HTTP ${response?.status()} from ${BASE_URL}`);
    await browser.close();
    process.exit(1);
  }

  await page.waitForTimeout(500);

  const maxScroll = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);

  const rounds = [
    { label: 'initial', y: 0 },
    { label: 'mid', y: Math.floor(maxScroll * 0.45) },
    { label: 'bottom', y: maxScroll },
    { label: 'back-top', y: 0 },
    { label: 'mid-again', y: Math.floor(maxScroll * 0.55) },
    { label: 'top-again', y: 0 },
    { label: 'bottom-fast', y: maxScroll },
    { label: 'top-fast', y: 0 },
  ];

  const results = [];
  for (const round of rounds) {
    await scrollTo(page, round.y);
    const stats = await getRevealStats(page);
    results.push({ step: round.label, scrollY: round.y, ...stats });
  }

  // Rapid oscillation stress test
  for (let i = 0; i < 8; i++) {
    await scrollTo(page, i % 2 === 0 ? maxScroll : 0);
  }
  const afterStress = await getRevealStats(page);
  results.push({ step: 'stress-oscillation', scrollY: 0, ...afterStress });

  await browser.close();

  console.log(`\nReveal scroll test — ${BASE_URL}\n`);
  for (const r of results) {
    console.log(
      `${r.step.padEnd(18)} scroll=${String(r.scrollY).padStart(5)}  visible=${String(r.visible).padStart(2)}/${r.total}  hidden=${r.hidden}`
    );
    if (r.hidden > 0) {
      for (const sample of r.hiddenSamples) {
        console.log(`  hidden: <${sample.tag} class="${sample.className}" top=${sample.top}px>`);
      }
    }
  }

  const failures = results.filter((r) => {
    // At bottom/mid, some below-fold items may still be hidden — that's OK.
    // Failure: hidden elements that are in/near viewport after settling.
    if (r.step === 'bottom' || r.step === 'bottom-fast') return false;
    return r.hidden > 0 && r.hiddenSamples.some((s) => s.top < 700 && s.top > -200);
  });

  if (failures.length > 0) {
    console.error('\nFAIL: reveal elements stayed hidden in viewport after scrolling.');
    process.exit(1);
  }

  console.log('\nPASS: no in-viewport reveal elements stuck hidden after scroll cycles.');
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
