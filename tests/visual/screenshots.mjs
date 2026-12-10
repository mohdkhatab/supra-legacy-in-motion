// Visual capture: actual rendered screenshots across viewports/sections.
// Requires a prior `npm run build`. Output -> artifacts/screenshots/ + visual-results.json.
// Pass A (auto quality): photographic/layout sections — fast and stable everywhere.
// Pass B (?quality=balanced, 1280px): genuine WebGL hero + showroom frames, isolated
// page so software-GL test machines are not starved by two simultaneous contexts.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { loadPlaywright } from '../playwright-loader.mjs';

const ROOT = process.cwd();
const PORT = 4174;
let server = null;
let base = process.env.SUPRA_URL;
if (!base) {
  if (!existsSync(path.join(ROOT, 'dist/index.html'))) { console.error('dist/ missing — run npm run build first'); process.exit(2); }
  base = `http://127.0.0.1:${PORT}`;
  server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--host', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
}
for (let i = 0; i < 40; i++) {
  try { const r = await fetch(base, { signal: AbortSignal.timeout(2000) }); if (r.ok) break; } catch { /* wait */ }
  if (i === 39) { console.error('server did not start'); server?.kill(); process.exit(2); }
  await new Promise((r) => setTimeout(r, 500));
}

const { chromium } = await loadPlaywright();
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const shotsDir = path.join(ROOT, 'artifacts/screenshots');
mkdirSync(shotsDir, { recursive: true });
const taken = [];
const failures = [];

async function jumpTo(page, id) {
  await page.evaluate((i) => {
    const el = document.getElementById(i);
    if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70);
  }, id);
  await page.waitForTimeout(1400);
}
async function shoot(page, id, label) {
  const file = `${label}.png`;
  try {
    await jumpTo(page, id);
    await page.locator(`#${id}`).screenshot({ path: path.join(shotsDir, file), timeout: 120000 });
    taken.push({ id, label, file, viewport: page.viewportSize(), mode: 'element' });
    console.log('shot', file);
  } catch (e) { failures.push({ id, label, error: String(e).slice(0, 200) }); console.log('FAIL shot', file, String(e).slice(0, 120)); }
}
async function shootViewport(page, id, label) {
  const file = `${label}.png`;
  try {
    await jumpTo(page, id);
    await page.screenshot({ path: path.join(shotsDir, file), fullPage: false, timeout: 120000 });
    taken.push({ id, label, file, viewport: page.viewportSize(), mode: 'viewport' });
    console.log('shot', file);
  } catch (e) { failures.push({ id, label, error: String(e).slice(0, 200) }); console.log('FAIL shot', file, String(e).slice(0, 120)); }
}
async function waitPreloader(page) {
  await page.waitForFunction(() => !document.getElementById('preloader') || document.getElementById('preloader').classList.contains('done'), null, { timeout: 90000 }).catch(() => {});
}

try {
  // ---- Pass A: layout/photography (auto quality) ----
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await waitPreloader(page);
  await page.waitForTimeout(1500);
  for (const id of ['hero', 'heritage', 'generations', 'mk1', 'mk2', 'mk3', 'mk4', 'mk5', 'special-editions', 'engine', 'aerodynamics', 'interiors', 'compare', 'timeline', 'motorsport', 'gallery', 'outro']) {
    await shoot(page, id, `desktop-${id}`);
  }
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(shotsDir, 'desktop-footer.png'), timeout: 120000 }).catch(() => {});
  await page.close();

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await mobile.goto(base, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await waitPreloader(mobile);
  await mobile.waitForTimeout(1500);
  await shoot(mobile, 'hero', 'mobile-hero');
  await shoot(mobile, 'mk4', 'mobile-mk4');
  await shootViewport(mobile, 'showroom', 'mobile-showroom');
  await shoot(mobile, 'compare', 'mobile-compare');
  await mobile.close();

  const tablet = await browser.newPage({ viewport: { width: 820, height: 1180 } });
  await tablet.goto(base, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await waitPreloader(tablet);
  await shoot(tablet, 'hero', 'tablet-hero');
  await shoot(tablet, 'generations', 'tablet-generations');
  await tablet.close();

  // ---- Pass B: genuine WebGL frames (isolated pages, smaller viewport) ----
  try {
    const glPage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await glPage.goto(`${base}/?quality=balanced`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await waitPreloader(glPage);
    await glPage.waitForFunction(() => document.getElementById('heroLoading')?.hidden || document.getElementById('heroFallback')?.hidden === false, null, { timeout: 120000 }).catch(() => {});
    await glPage.waitForTimeout(3000);
    await shootViewport(glPage, 'hero', 'desktop-hero-3d');
    await glPage.close();
  } catch (e) { failures.push({ id: 'hero', label: 'desktop-hero-3d', error: String(e).slice(0, 200) }); console.log('FAIL 3d hero pass', String(e).slice(0, 150)); }

  try {
    const srPage = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    await srPage.goto(`${base}/?quality=balanced&nohero=1`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await waitPreloader(srPage);
    await jumpTo(srPage, 'showroomStage');
    await srPage.waitForFunction(() => document.getElementById('showroomLoading')?.hidden || !document.getElementById('showroomLoading'), null, { timeout: 120000 }).catch(() => {});
    await srPage.waitForTimeout(3000);
    await shootViewport(srPage, 'showroomStage', 'desktop-showroom-model');
    await srPage.evaluate(() => document.querySelector('#modelSeg button[data-model-gen="mk5"]')?.click());
    await srPage.waitForFunction(() => (document.getElementById('showroomModelLabel')?.textContent || '').includes('MK5') && document.getElementById('showroomLoading')?.hidden, null, { timeout: 180000 }).catch(() => {});
    await srPage.waitForTimeout(3000);
    await shootViewport(srPage, 'showroomStage', 'desktop-showroom-mk5');
    await srPage.close();
  } catch (e) { failures.push({ id: 'showroom', label: 'desktop-showroom-3d', error: String(e).slice(0, 200) }); console.log('FAIL 3d showroom pass', String(e).slice(0, 150)); }
} finally {
  await browser.close().catch(() => {});
  server?.kill();
}

mkdirSync(path.join(ROOT, 'artifacts/reports'), { recursive: true });
writeFileSync(path.join(ROOT, 'artifacts/reports/visual-results.json'), JSON.stringify({ at: new Date().toISOString(), base, passed: taken.length, failed: failures.length, failures, screenshots: taken }, null, 2));
console.log(`\n${taken.length} screenshots captured, ${failures.length} failures`);
process.exit(failures.length ? 1 : 0);
