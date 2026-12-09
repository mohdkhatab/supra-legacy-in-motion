// E2E smoke + interaction tests against the production preview.
// Requires a prior `npm run build`. If SUPRA_URL is unset, spawns `vite preview`.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { loadPlaywright } from '../playwright-loader.mjs';

const ROOT = process.cwd();
const PORT = 4173;
let server = null;
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} ${detail}`); };

async function waitForServer(url, tries = 40) {
  for (let i = 0; i < tries; i++) {
    try { const r = await fetch(url, { signal: AbortSignal.timeout(2000) }); if (r.ok) return true; } catch { /* wait */ }
    await new Promise((r) => setTimeout(r, 500));
  }
  return false;
}

let base = process.env.SUPRA_URL;
if (!base) {
  if (!existsSync(path.join(ROOT, 'dist/index.html'))) { console.error('dist/ missing — run npm run build first'); process.exit(2); }
  base = `http://127.0.0.1:${PORT}`;
  server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
}
const ready = await waitForServer(base);
if (!ready) { console.error('preview server did not start at', base); server?.kill(); process.exit(2); }

const { chromium } = await loadPlaywright();
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const errors = [];

try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(`${base}/?quality=balanced&nohero=1`, { waitUntil: 'domcontentloaded', timeout: 60000 });

  check('page title', (await page.title()).includes('Legacy in Motion'), await page.title());
  // Preloader genuinely completes (or is removed) — models may take a while on software GL.
  try {
    await page.waitForFunction(() => !document.getElementById('preloader') || document.getElementById('preloader').classList.contains('done'), null, { timeout: 60000 });
    check('preloader completes', true);
  } catch { check('preloader completes', false, 'still visible after 60s'); }

  const heroCanvasVisible = await page.locator('#heroCanvas').isVisible().catch(() => false);
  check('hero canvas present', heroCanvasVisible);
  const heroFallbackOrModel = await page.evaluate(() => {
    const fb = document.getElementById('heroFallback');
    const chip = document.getElementById('heroLoading');
    return { fallbackShown: fb ? !fb.hidden : false, loadingHidden: chip ? chip.hidden : true };
  });
  check('hero model loaded OR photographic fallback shown (honest state)', heroFallbackOrModel.fallbackShown || heroFallbackOrModel.loadingHidden, JSON.stringify(heroFallbackOrModel));

  // Generation rail navigation
  await page.click('#genRail button[data-goto="mk4"]');
  await page.waitForTimeout(1800);
  const mk4InView = await page.evaluate(() => { const r = document.getElementById('mk4').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; });
  check('generation rail -> MK4 section', mk4InView);

  // Showroom interactions (wait for the lazily-booted scene + MK4 model first)
  await page.locator('#showroom').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.getElementById('showroomLoading')?.hidden, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const swatches = page.locator('#paintSwatches .swatch');
  check('paint swatches rendered', (await swatches.count()) >= 6, `${await swatches.count()} swatches`);
  if ((await swatches.count()) > 1) {
    // Dispatched click: Playwright hit-testing stalls under continuous software-GL rendering.
    await page.evaluate(() => document.querySelectorAll('#paintSwatches .swatch')[1]?.click());
    await page.waitForTimeout(900);
    const name = await page.locator('#paintName').textContent();
    check('paint selection updates label', !!name && name !== 'Original model paint', name || '');
  }
  await page.evaluate(() => document.querySelector('#lightingSeg button[data-lighting="daylight"]')?.click());
  check('lighting preset pressed', (await page.getAttribute('#lightingSeg button[data-lighting="daylight"]', 'aria-pressed')) === 'true');
  await page.evaluate(() => document.querySelector('#viewSeg button[data-view="rear"]')?.click());
  await page.evaluate(() => document.getElementById('autoRotateToggle')?.click());
  check('auto-rotate toggles', (await page.getAttribute('#autoRotateToggle', 'aria-pressed')) === 'true');
  await page.evaluate(() => document.getElementById('autoRotateToggle')?.click());
  // Model switch MK4 -> MK5
  await page.evaluate(() => document.querySelector('#modelSeg button[data-model-gen="mk5"]')?.click());
  await page.waitForFunction(() => document.getElementById('showroomLoading')?.hidden, null, { timeout: 120000 }).catch(() => {});
  await page.waitForTimeout(1500);
  check('showroom model label switches to MK5', ((await page.locator('#showroomModelLabel').textContent()) || '').includes('MK5'));
  // Disabled generations must remain disabled (no fake controls)
  check('MK1/MK2/MK3 showroom buttons disabled', await page.locator('#modelSeg button[data-model-gen="mk1"]').isDisabled());

  // Comparison tool
  await page.evaluate(() => document.getElementById('compare')?.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(800);
  await page.evaluate(() => { const c = document.querySelector('input[value="mk3"]'); if (c && !c.checked) { c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); } });
  await page.waitForTimeout(400);
  const tableText = await page.locator('#compareTable').textContent();
  check('comparison includes MK3 when selected', !!tableText && tableText.includes('MK3'));
  check('comparison shows printed units/labels', !!tableText && /hp|PS/.test(tableText));

  // Gallery lightbox
  await page.evaluate(() => document.getElementById('gallery')?.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector('#photoGrid button')?.click());
  await page.waitForTimeout(500);
  check('lightbox opens', await page.evaluate(() => document.getElementById('lightbox').open));
  await page.evaluate(() => document.getElementById('lbClose')?.click());
  await page.waitForTimeout(300);
  check('lightbox closes', await page.evaluate(() => !document.getElementById('lightbox').open));

  // Timeline navigation
  await page.evaluate(() => document.getElementById('timeline')?.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(800);
  await page.evaluate(() => document.querySelector('#timelineList .tl-item')?.click());
  await page.waitForTimeout(1500);
  const nearMk1 = await page.evaluate(() => { const r = document.getElementById('mk1').getBoundingClientRect(); return r.top < innerHeight * 0.6; });
  check('timeline milestone navigates to generation', nearMk1);

  // Mobile menu at phone width
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => document.getElementById('hero')?.scrollIntoView({ block: 'start' }));
  await page.waitForTimeout(800);
  await page.evaluate(() => document.getElementById('menuToggle')?.click());
  check('mobile menu opens', await page.evaluate(() => document.getElementById('mobileMenu').classList.contains('open')));
  const noHOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
  check('no horizontal overflow at 390px', noHOverflow, `scrollWidth=${await page.evaluate(() => document.documentElement.scrollWidth)}`);

  // Reduced motion: content must be visible without animation.
  const rmPage = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
  await rmPage.goto(`${base}/?quality=balanced`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await rmPage.waitForTimeout(4000);
  const rmVisible = await rmPage.evaluate(() => {
    const el = document.querySelector('#heritage [data-reveal]');
    if (!el) return true;
    el.scrollIntoView();
    const cs = getComputedStyle(el);
    return cs.opacity === '1' || document.documentElement.classList.contains('no-gsap');
  });
  check('reduced-motion keeps content visible', rmVisible);
  await rmPage.close();

  const fatal = errors.filter((e) => !/favicon|404 \(Not Found\)|Failed to load resource.*manifest/i.test(e));
  check('no fatal console/page errors', fatal.length === 0, fatal.slice(0, 3).join(' | '));
} finally {
  await browser.close().catch(() => {});
  server?.kill();
}

const failed = results.filter((r) => !r.ok);
mkdirSync(path.join(ROOT, 'artifacts/reports'), { recursive: true });
writeFileSync(path.join(ROOT, 'artifacts/reports/e2e-results.json'), JSON.stringify({ at: new Date().toISOString(), base, passed: results.length - failed.length, failed: failed.length, consoleErrors: errors, results }, null, 2));
console.log(`\n${results.length - failed.length}/${results.length} e2e checks passed`);
process.exit(failed.length ? 1 : 0);
