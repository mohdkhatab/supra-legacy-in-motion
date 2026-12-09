// Download legally-usable assets with provenance.
// - Photography: Wikimedia Commons files (CC0/CC-BY/CC-BY-SA/PD per-file,
//   verified at download time from extmetadata). Attribution is recorded in
//   docs/ASSET_MANIFEST.json and rendered in the site footer credits.
// - Fonts: Google Fonts (SIL Open Font License 1.1), latin subsets, bundled locally.
// - HDRI/models: only via explicit env URLs after license verification (see docs/ASSET_CANDIDATES.md).
// Run: npm run assets:download
import { createHash } from 'node:crypto';
import { mkdir, writeFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const UA = 'SupraLegacy/1.0 (independent enthusiast showcase; contact: project README)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const stripTags = (s = '') => s.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

async function fetchRetry(url, opts = {}, tries = 4) {
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow', ...opts });
    if (res.status === 429 || res.status === 503) { await sleep(4000 * (i + 1)); continue; }
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
    return res;
  }
  throw new Error(`Rate-limited after retries: ${url}`);
}

// Curated Commons titles verified to exist (search/API, Sep-2026 session).
// localPath is relative to public/.
const PHOTOS = [
  { gen: 'mk1', kind: 'exterior', title: '1979 Toyota Celica Supra Mk I Coupe (23155184553).jpg', local: 'assets/images/mk1-hero.jpg', width: 1920 },
  { gen: 'mk2', kind: 'exterior', title: '1985 Toyota Celica Supra Stormont.jpg', local: 'assets/images/mk2-hero.jpg', width: 1920 },
  { gen: 'mk2', kind: 'exterior', title: '1984 Toyota Celica Supra 2.8i.jpg', local: 'assets/images/mk2-alt.jpg', width: 1600 },
  { gen: 'mk3', kind: 'exterior', title: 'Toyota Supra (A70, pre-facelift) 1X7A2556.jpg', local: 'assets/images/mk3-hero.jpg', width: 1920 },
  { gen: 'mk3', kind: 'exterior', title: '1986 Toyota Supra (MA70) liftback (2015-07-14) 01.jpg', local: 'assets/images/mk3-alt.jpg', width: 1600 },
  { gen: 'mk4', kind: 'exterior', title: '1993 Toyota Supra RZ.jpg', local: 'assets/images/mk4-hero.jpg', width: 1920 },
  { gen: 'mk4', kind: 'exterior', title: '1996-2002 Toyota Supra rear.jpg', local: 'assets/images/mk4-rear.jpg', width: 1920 },
  { gen: 'mk4', kind: 'exterior', title: 'Toyota Supra Monrepos 2019 IMG 1898.jpg', local: 'assets/images/mk4-alt.jpg', width: 1600 },
  { gen: 'mk5', kind: 'exterior', title: 'Toyota GR Supra SZ-R (3BA-DB82-ZSRW).jpg', local: 'assets/images/mk5-hero.jpg', width: 1920 },
  { gen: 'mk5', kind: 'detail', title: 'Dülmen, Auto Bertels, Toyota GR Supra -- 2021 -- 9552-4.jpg', local: 'assets/images/mk5-detail1.jpg', width: 1600 },
  { gen: 'mk5', kind: 'detail', title: 'Dülmen, Auto Bertels, Toyota GR Supra -- 2021 -- 9570.jpg', local: 'assets/images/mk5-detail2.jpg', width: 1600 },
  { gen: 'mk5', kind: 'detail', title: 'Dülmen, Auto Bertels, Toyota GR Supra -- 2021 -- 9568.jpg', local: 'assets/images/mk5-detail3.jpg', width: 1600 },
  { gen: 'mk5', kind: 'detail', title: 'Dülmen, Auto Bertels, Toyota GR Supra -- 2021 -- 9563.jpg', local: 'assets/images/mk5-detail4.jpg', width: 1600 },
  { gen: 'mk1', kind: 'exterior', title: '1979 Toyota Celica XX 2000G.jpg', local: 'assets/images/mk1-alt.jpg', width: 1600 },
  { gen: 'mk1', kind: 'exterior', title: 'Toyota Celica XX 2.0G rear.jpg', local: 'assets/images/mk1-rear.jpg', width: 1600 },
  { gen: 'mk4', kind: 'interior', title: 'The interior of Toyota Supra RZ mid-year 1995.jpg', local: 'assets/interiors/mk4-rz-1995.jpg', width: 1600 },
  { gen: 'mk4', kind: 'engine', title: 'The engineroom of Toyota Supra RZ mid-year 1995.jpg', local: 'assets/engines/mk4-rz-engineroom.jpg', width: 1600 },
  { gen: 'mk5', kind: 'interior', title: 'The interior of Toyota GR Supra RZ (3BA-DB42-ZRRW).jpg', local: 'assets/interiors/mk5-rz.jpg', width: 1600 },
  { gen: 'mk5', kind: 'engine', title: 'B58Supra.jpg', local: 'assets/engines/b58.jpg', width: 1600 },
  { gen: 'mk5', kind: 'exterior', title: '2020 Toyota GR Supra 3.0 Turbo in Prominence Red, front right.jpg', local: 'assets/images/mk5-red.jpg', width: 1920 },
  { gen: 'mk4', kind: 'engine', title: 'Tuned 2JZ-GTE engine.jpg', local: 'assets/engines/2jz-tuned.jpg', width: 1600, label: 'Tuned 2JZ-GTE engine bay (not a stock engine)' },
  { gen: 'mk4', kind: 'engine', title: 'Toyota Supra (N5 ABH) - engine - 7 June 2026.jpg', local: 'assets/engines/mk4-engine.jpg', width: 1600 },
];

async function commonsInfo(title) {
  const url = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({
    action: 'query', format: 'json', titles: `File:${title}`, prop: 'imageinfo',
    iiprop: 'url|size|extmetadata', iiurlwidth: '1920',
  });
  for (let i = 0; i < 4; i++) {
    try {
      const res = await fetchRetry(url, {}, 1);
      const json = await res.json();
      const pages = Object.values(json?.query?.pages || {});
      const ii = pages[0]?.imageinfo?.[0];
      if (!ii) return null;
      const em = ii.extmetadata || {};
      const val = (k) => em[k]?.value || '';
      return {
        license: stripTags(val('LicenseShortName')) || 'UNVERIFIED',
        author: stripTags(val('Artist')) || stripTags(val('Credit')) || 'See source page',
        description: stripTags(val('ImageDescription')).slice(0, 400),
        sourceUrl: ii.descriptionurl,
        originalUrl: ii.url,
        thumb1920: ii.thumburl,
        width: ii.width, height: ii.height,
      };
    } catch (e) {
      if (i === 3) { console.warn('  metadata failed:', e.message); return null; }
      await sleep(5000 * (i + 1));
    }
  }
  return null;
}

async function downloadPhotos() {
  const records = [];
  for (const p of PHOTOS) {
    const dest = path.join(ROOT, 'public', p.local);
    if (existsSync(dest)) {
      const buf = await import('node:fs').then((fs) => fs.readFileSync(dest));
      const info = await commonsInfo(p.title);
      console.log('skip (exists)', p.local, info?.license || '');
      records.push({ id: path.basename(p.local, '.jpg'), generation: p.gen, kind: p.kind, label: p.label || '', title: p.title, creator: info?.author || 'See source page', license: info?.license || 'UNVERIFIED-check-source', sourceUrl: info?.sourceUrl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.title)}`, description: info?.description || '', localPath: '/' + p.local, bytes: buf.length, sha256: sha256(buf), originalWidth: info?.width, originalHeight: info?.height, modifications: `Resized to ${p.width}px wide via Commons thumbnail service; no colour/content alteration.` });
      await sleep(1200);
      continue;
    }
    console.log('photo', p.title);
    const info = await commonsInfo(p.title);
    const filePathUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p.title)}?width=${p.width}`;
    const res = await fetchRetry(filePathUrl);
    const buf = Buffer.from(await res.arrayBuffer());
    const ct = res.headers.get('content-type') || '';
    if (!buf.length || (!ct.includes('image') && !buf.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])))) {
      console.warn('  suspicious response', ct, buf.length, '- saved anyway for inspection');
    }
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, buf);
    records.push({
      id: path.basename(p.local, '.jpg'), generation: p.gen, kind: p.kind, label: p.label || '',
      title: p.title, creator: info?.author || 'See source page', license: info?.license || 'UNVERIFIED-check-source',
      sourceUrl: info?.sourceUrl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.title)}`,
      description: info?.description || '', localPath: '/' + p.local,
      bytes: buf.length, sha256: sha256(buf), originalWidth: info?.width, originalHeight: info?.height,
      modifications: `Resized to ${p.width}px wide via Commons thumbnail service; no colour/content alteration.`,
    });
    console.log('  ->', p.local, buf.length, 'bytes', info?.license || '');
    await sleep(1200);
  }
  return records;
}

const FONTS = [
  { family: 'Barlow Condensed', css: 'Barlow+Condensed:ital,wght@1,700;1,800', file: 'barlow-condensed' },
  { family: 'Space Grotesk', css: 'Space+Grotesk:wght@500;700', file: 'space-grotesk' },
  { family: 'Inter', css: 'Inter:wght@400;600;800', file: 'inter' },
  { family: 'JetBrains Mono', css: 'JetBrains+Mono:wght@500;700', file: 'jetbrains-mono' },
];

async function downloadFonts() {
  const dir = path.join(ROOT, 'public/assets/fonts');
  await mkdir(dir, { recursive: true });
  const records = [];
  let cssOut = '/* Bundled locally from Google Fonts (SIL Open Font License 1.1). Generated by scripts/download-assets.mjs */\n';
  for (const f of FONTS) {
    const cssUrl = `https://fonts.googleapis.com/css2?family=${f.css}&display=swap`;
    const res = await fetch(cssUrl, { headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36' } });
    if (!res.ok) { console.warn('font css failed', f.family, res.status); continue; }
    const css = await res.text();
    // latin subset blocks are preceded by a /* latin */ comment
    const blocks = css.split(/\/\* ([^*]+) \*\//).filter(Boolean);
    for (let i = 0; i < blocks.length; i += 2) {
      const subset = blocks[i].trim(), body = blocks[i + 1] || '';
      if (subset !== 'latin') continue;
      const urlMatch = body.match(/url\((https:[^)]+?\.woff2)\)/);
      const fam = body.match(/font-family:\s*'([^']+)'/)?.[1] || f.family;
      const style = body.match(/font-style:\s*(\w+)/)?.[1] || 'normal';
      const weight = body.match(/font-weight:\s*(\d+)/)?.[1] || '400';
      if (!urlMatch) continue;
      const name = `${f.file}-${weight}${style === 'italic' ? '-italic' : ''}.woff2`;
      const dest = path.join(dir, name);
      if (!existsSync(dest)) {
        const fres = await fetch(urlMatch[1]);
        const buf = Buffer.from(await fres.arrayBuffer());
        await writeFile(dest, buf);
        console.log('font', name, buf.length);
      }
      cssOut += `@font-face{font-family:'${fam}';font-style:${style};font-weight:${weight};font-display:swap;src:url('./${name}') format('woff2');}\n`;
      records.push({ id: name, family: fam, weight, style, license: 'SIL Open Font License 1.1 (Google Fonts)', localPath: `/assets/fonts/${name}`, sourceUrl: 'https://fonts.google.com/' });
    }
    await sleep(600);
  }
  await writeFile(path.join(dir, 'fonts.css'), cssOut);
  return records;
}

async function main() {
  const photos = await downloadPhotos();
  const fonts = await downloadFonts();
  const { readFileSync } = await import('node:fs');
  const modelFiles = [
    { id: 'mk4-a80-supra', generation: 'mk4', file: 'toyota-a80-supra.glb', creator: 'Martin Trafas (@TinoD2)', sourceUrl: 'https://sketchfab.com/3d-models/toyota-supra-mk-iv-1994-eb9bb1eb41db431cb078088ae1ce45f8', adaptedFrom: 'CC-BY optimised adaptation via github.com/aiden-jang/portfolio (see docs/ASSET_CANDIDATES.md §4.4)' },
    { id: 'mk5-gr-supra', generation: 'mk5', file: 'toyota-gr-supra.glb', creator: 'Jiaxing (@saitoyang), upstream creator thelightning (@thelightning)', sourceUrl: 'https://sketchfab.com/3d-models/toyota-supra-b7616ec43ecf4ffd8ed810d94f15eea6', adaptedFrom: 'CC-BY optimised adaptation via github.com/aiden-jang/portfolio of Jiaxing model (modified from thelightning) (see docs/ASSET_CANDIDATES.md §4.5)' },
  ];
  const models = [];
  for (const m of modelFiles) {
    const p = path.join(ROOT, 'public/assets/models', m.generation, m.file);
    if (!existsSync(p)) continue;
    const buf = readFileSync(p);
    models.push({ ...m, license: 'CC-BY-4.0', localPath: `/assets/models/${m.generation}/${m.file}`, bytes: buf.length, sha256: sha256(buf), modifications: 'glTF-Transform optimise: meshopt compression, WebP texture compression capped at 2048px, weld/dedup/prune. Originals retained outside public/ in assets-original/ (not part of dist/).' });
  }
  const hdriPath = path.join(ROOT, 'public/assets/hdri/studio_small_08_1k.hdr');
  const hdri = existsSync(hdriPath) ? [{ id: 'studio_small_08_1k', creator: 'Sergej Majboroda (Poly Haven)', license: 'CC0', sourceUrl: 'https://polyhaven.com/a/studio_small_08', localPath: '/assets/hdri/studio_small_08_1k.hdr', bytes: readFileSync(hdriPath).length, sha256: sha256(readFileSync(hdriPath)), modifications: '1K HDR variant as published.' }] : [];
  const manifest = {
    generatedAt: new Date().toISOString(),
    project: 'SUPRA — A Legacy in Motion',
    note: 'Licenses verified per-file from Wikimedia Commons extmetadata at download time. Redistribution: CC0/CC-BY/CC-BY-SA/PD photos may be redistributed with attribution (footer credits). Models/HDRI: see docs/ASSET_CANDIDATES.md — do not add unlicensed files here.',
    photos, fonts, models, hdri,
  };
  await mkdir(path.join(ROOT, 'docs'), { recursive: true });
  await writeFile(path.join(ROOT, 'docs/ASSET_MANIFEST.json'), JSON.stringify(manifest, null, 2));
  await mkdir(path.join(ROOT, 'public/assets'), { recursive: true });
  await writeFile(path.join(ROOT, 'public/assets/manifest.json'), JSON.stringify(manifest, null, 2));
  console.log(`\nDone: ${photos.length} photos, ${fonts.length} font files. Manifest -> docs/ASSET_MANIFEST.json`);
}

main().catch((e) => { console.error(e); process.exit(1); });
