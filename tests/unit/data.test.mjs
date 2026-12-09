import assert from 'node:assert';
import { GENERATIONS, SPECIAL_EDITIONS, TIMELINE, PAINTS } from '../../src/data/vehicles.js';

assert.equal(GENERATIONS.length, 5, 'exactly five generations');
assert.deepEqual(GENERATIONS.map((g) => g.id), ['mk1', 'mk2', 'mk3', 'mk4', 'mk5']);
const UNITS = new Set(['hp', 'PS', 'DIN hp']);
for (const g of GENERATIONS) {
  assert.ok(g.chassis && g.production && g.summary.length > 40, `${g.id} identity fields`);
  assert.ok(Array.isArray(g.engines) && g.engines.length >= 2, `${g.id} engines`);
  for (const e of g.engines) {
    assert.ok(e.name && e.market && e.years, `${g.id}/${e.name} must carry market+years (no merged specs)`);
    if (e.power !== null && e.power !== undefined) {
      assert.ok(Number.isFinite(e.power.value) && UNITS.has(e.power.unit), `${g.id}/${e.name} power needs value+printed unit`);
    }
  }
  assert.ok(g.headline?.power?.value > 0, `${g.id} headline power`);
  assert.ok(g.image?.startsWith('assets/images/'), `${g.id} image path`);
}
// Special editions are MK5 variants, market-labelled, US/global finals kept separate.
assert.ok(SPECIAL_EDITIONS.length >= 5);
for (const s of SPECIAL_EDITIONS) assert.ok(s.market && s.name && s.engine, `special edition ${s.id} labelled`);
assert.ok(SPECIAL_EDITIONS.some((s) => s.id === 'final-global') && SPECIAL_EDITIONS.some((s) => s.id === 'final-us'), 'both Final Editions present and separate');
// Timeline references valid generations, chronological.
const ids = new Set(GENERATIONS.map((g) => g.id));
let prev = 0;
for (const t of TIMELINE) { assert.ok(ids.has(t.gen), `timeline ${t.year} gen valid`); assert.ok(t.year >= prev, 'timeline chronological'); prev = t.year; }
// Paints: visualisation presets with physical params.
assert.ok(PAINTS.length >= 6);
for (const p of PAINTS) assert.ok(/^#[0-9a-f]{6}$/i.test(p.hex) && p.name.includes('visualisation'), `paint ${p.id} labelled visualisation`);
// 3D only where a licensed model exists.
assert.equal(GENERATIONS[0].model3d, null); assert.equal(GENERATIONS[1].model3d, null); assert.equal(GENERATIONS[2].model3d, null);
assert.ok(GENERATIONS[3].model3d?.includes('mk4')); assert.ok(GENERATIONS[4].model3d?.includes('mk5'));
console.log('data.test: all assertions passed');
