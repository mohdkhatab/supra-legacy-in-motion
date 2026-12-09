// Validate every asset recorded in docs/ASSET_MANIFEST.json:
// file exists, size > 0, sha256 matches (photos/models/hdri), GLB magic bytes,
// font CSS present. Exit 1 on any failure. Report -> artifacts/reports/asset-validation.json
// Usage: npm run assets:validate   |   npm run lint  (manifest presence only)
import { createHash } from 'node:crypto';
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const lintOnly = process.argv.includes('--lint-only');
const manifestPath = path.join(ROOT, 'docs/ASSET_MANIFEST.json');
const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); if (!ok) console.error('FAIL', name, detail); else console.log('ok  ', name, detail); };

if (!existsSync(manifestPath)) { console.error('ASSET_MANIFEST.json missing — run npm run assets:download'); process.exit(1); }
const m = JSON.parse(readFileSync(manifestPath, 'utf8'));
check('manifest generatedAt present', !!m.generatedAt, m.generatedAt || '');
check('photos recorded', (m.photos || []).length >= 10, `${(m.photos || []).length} photos`);
check('every photo has a license (no UNVERIFIED)', (m.photos || []).every((p) => p.license && !p.license.startsWith('UNVERIFIED')), (m.photos || []).filter((p) => !p.license || p.license.startsWith('UNVERIFIED')).map((p) => p.id).join(', '));
check('models recorded (MK4 + MK5 CC-BY)', (m.models || []).length === 2, `${(m.models || []).length} models`);

if (!lintOnly) {
  const all = [...(m.photos || []), ...(m.models || []), ...(m.hdri || [])];
  for (const a of all) {
    const file = path.join(ROOT, 'public', a.localPath);
    if (!existsSync(file)) { check(`exists ${a.id}`, false, a.localPath); continue; }
    const buf = readFileSync(file);
    check(`exists ${a.id}`, buf.length > 0, `${a.localPath} (${buf.length} B)`);
    if (a.sha256) check(`sha256 ${a.id}`, createHash('sha256').update(buf).digest('hex') === a.sha256, '');
    if (a.localPath.endsWith('.glb')) check(`glTF magic ${a.id}`, buf.subarray(0, 4).toString() === 'glTF', '');
    if (a.localPath.endsWith('.jpg')) check(`jpeg magic ${a.id}`, buf[0] === 0xff && buf[1] === 0xd8, '');
  }
  check('fonts.css present', existsSync(path.join(ROOT, 'public/assets/fonts/fonts.css')), '');
}
const failed = results.filter((r) => !r.ok);
mkdirSync(path.join(ROOT, 'artifacts/reports'), { recursive: true });
writeFileSync(path.join(ROOT, 'artifacts/reports/asset-validation.json'), JSON.stringify({ at: new Date().toISOString(), lintOnly, passed: results.length - failed.length, failed: failed.length, results }, null, 2));
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
