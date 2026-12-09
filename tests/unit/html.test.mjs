import assert from 'node:assert';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const html = readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const REQUIRED_IDS = ['hero', 'heritage', 'generations', 'mk1', 'mk2', 'mk3', 'mk4', 'mk5', 'special-editions', 'showroom', 'engine', 'aerodynamics', 'interiors', 'compare', 'timeline', 'motorsport', 'gallery', 'outro', 'main', 'preloader', 'showroomCanvas', 'heroCanvas'];
for (const id of REQUIRED_IDS) assert.ok(html.includes(`id="${id}"`), `missing #${id}`);
// SEO / social / a11y contract
for (const needle of ['name="viewport"', 'name="description"', 'property="og:title"', 'name="twitter:card"', 'application/ld+json', 'class="skip-link"', 'rel="icon"']) {
  assert.ok(html.includes(needle), `missing ${needle}`);
}
// Every in-page anchor target exists.
const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
for (const m of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(m[1]), `anchor #${m[1]} has no target`);
// Local images referenced in static HTML exist in public/.
for (const m of html.matchAll(/src="(assets\/[^"]+)"/g)) {
  assert.ok(existsSync(path.join(ROOT, 'public', m[1])), `missing local asset ${m[1]}`);
}
// No lorem ipsum / placeholder cars.
assert.ok(!/lorem ipsum|placeholder.*car|TODO.*model/i.test(html), 'no placeholder content');
// All buttons have an accessible name (text or aria-label).
const buttons = [...html.matchAll(/<button([^>]*)>([\s\S]*?)<\/button>/g)];
assert.ok(buttons.length >= 15, `expected many buttons, found ${buttons.length}`);
for (const [, attrs, inner] of buttons) {
  const text = inner.replace(/<[^>]*>/g, '').trim();
  assert.ok(text.length > 0 || /aria-label/.test(attrs), `button without accessible name: ${attrs.slice(0, 80)}`);
}
console.log(`html.test: all assertions passed (${buttons.length} buttons checked)`);
