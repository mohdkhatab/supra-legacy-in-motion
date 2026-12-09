# SUPRA — A LEGACY IN MOTION

**Five generations. One extraordinary legacy.** An interactive cinematic 3D exhibition of the Toyota Supra, 1978 → today.

> Independent automotive enthusiast showcase. Not affiliated with or endorsed by Toyota Motor Corporation. Toyota and Supra are trademarks of their respective owners.

## Experience
- Full-screen Three.js hero (MK4) with scroll-choreographed camera + genuine loading preloader
- Five generation showcases (MK1–MK5) with market/year/engine-labelled specifications
- Verified special editions · 360° showroom with paint/lighting/camera configurator (MK4 + MK5 CC-BY models)
- Engine showcase · aerodynamic breakdown (artistic visualisation) · interior & photography galleries
- Unit-aware specification comparison · interactive timeline · motorsport heritage
- Fully responsive (320px → ultrawide), WCAG-targeted accessibility, reduced-motion support, WebGL photographic fallback

## Run it
```bash
npm install
npm run dev        # development server (Vite)
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Test & quality
```bash
npm run test           # unit: data integrity + HTML contract
npm run test:e2e       # Playwright smoke/interaction report -> artifacts/reports/e2e-results.json
npm run test:visual    # Playwright screenshots (desktop+mobile) -> artifacts/screenshots/
npm run assets:validate
npm run quality:score  # evidence-based 100-point score -> artifacts/reports/quality-score.json
npm run lint           # manifest presence/licence checks
```

## Assets
Licensed photography (Wikimedia Commons, per-file licence/author recorded in `docs/ASSET_MANIFEST.json`), two CC-BY GLB models (MK4 © Martin Trafas; MK5 © Jiaxing ex thelightning — optimised, originals kept outside `dist/`), CC0 Poly Haven HDRI, OFL fonts bundled locally. MK1/MK2/MK3 have no redistributable GLB under suitable terms and are photographic showcases — see `docs/IMPLEMENTATION_STATUS.md` (Known limitations) and `THIRD_PARTY_NOTICES.md`.

## Deploy
Ship the contents of `dist/` to any static host (GitHub Pages, Netlify, any web server). Base path is relative (`./`), so project sub-paths work. After deploying, set the canonical/`og:` absolute URLs noted in `index.html`.

## Specs note
Every power/torque figure keeps its market, model-year/production period, engine and printed unit (hp / PS / DIN hp are never merged). Sources and conflicts: `docs/AUTOMOTIVE_SOURCES.md`.
