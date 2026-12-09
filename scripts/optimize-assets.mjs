// Optimise 3D models with glTF Transform (meshopt + WebP textures).
// IMPORTANT: --palette false is required — the palette step merges materials
// into PaletteMaterial textures and destroys paint/headlight material identity
// that the showroom configurator depends on (verified 2026-12-09).
// Originals live in assets-original/ (outside public/, never shipped in dist/).
// Optimised outputs land in public/assets/models/<gen>/.
// Requires network once for npx @gltf-transform/cli. Safe to re-run: skips if
// the optimised output already exists and is newer than the original.
// Usage: npm run assets:optimize
import { spawnSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';

const JOBS = [
  { gen: 'mk4', orig: 'assets-original/mk4/toyota-a80-supra.original.glb', out: 'public/assets/models/mk4/toyota-a80-supra.glb' },
  { gen: 'mk5', orig: 'assets-original/mk5/toyota-gr-supra.original.glb', out: 'public/assets/models/mk5/toyota-gr-supra.glb' },
];
for (const job of JOBS) {
  if (!existsSync(job.orig)) { console.log(`skip ${job.gen}: original not found at ${job.orig}`); continue; }
  if (existsSync(job.out) && statSync(job.out).mtimeMs >= statSync(job.orig).mtimeMs) {
    console.log(`skip ${job.gen}: optimised output is up to date (${job.out})`); continue;
  }
  console.log(`optimising ${job.gen}: ${job.orig} -> ${job.out}`);
  const r = spawnSync('npx', ['-y', '@gltf-transform/cli@4.2.1', 'optimize', job.orig, job.out, '--compress', 'meshopt', '--texture-compress', 'webp', '--texture-size', '2048', '--palette', 'false'], { stdio: 'inherit' });
  if (r.status !== 0) { console.error(`gltf-transform failed for ${job.gen}`); process.exit(1); }
}
console.log('\nDone. Re-run `npm run assets:download` to refresh hashes in the manifest.');
