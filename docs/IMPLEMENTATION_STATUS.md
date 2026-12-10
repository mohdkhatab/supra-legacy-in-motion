# Implementation status

Updated incrementally by Agent 01. Honest state only — items are marked done only when executed and verified in this session.

## Done & verified
- Project scaffold (Vite, relative base, static `dist/`), pinned deps: three 0.170, gsap, lenis. `npm run build` passes.
- Semantic single-page HTML with all 22 sections; content readable without JS/WebGL.
- CSS design system (12 modules), exact brief palette tokens, fluid `clamp()` type, bundled OFL fonts (local woff2).
- Three.js engine: ACES/sRGB, PMREM HDRI (Poly Haven CC0) + RoomEnvironment fallback, studio rig, meshopt GLTF loading, model normalisation, disposal, visibility-gated rendering, resize handling, portrait FOV widening.
- Hero: genuine preloader (fonts + poster decode + model progress), red MK4 model, mouse parallax, ScrollTrigger camera poses, photographic fallback (LITE/no-WebGL).
- Showroom: MK4+MK5, orbit/zoom limits, preset views, paint (identified materials only) + finish, 3 lighting environments, headlight toggle only when supported, auto-rotate, reset, fullscreen, PNG screenshot, quality presets + Auto FPS step-down.
- Generations MK1–MK5, special editions (7 verified, US/global finals separate), timeline (11 milestones), comparison (unit-aware), aero hotspots (labelled artistic), interior gallery (verified interiors only), motorsport (sourced claims), photography gallery + lightbox.
- Assets: 22 Wikimedia Commons photos with per-file licence/author/sha256 manifest; 2 CC-BY GLBs optimised 26.6→3.0 MB (MK4) and 27.5→6.3 MB (MK5); CC0 HDRI; OFL fonts. `npm run assets:validate` passes (79/79 at last run).
- Accessibility: skip link, focus rings, ARIA on controls/dialog, reduced-motion path, keyboard-accessible selector/timeline/gallery.
- SEO: title/description/OG/Twitter, JSON-LD WebSite, robots.txt, sitemap.xml, favicon.

## In progress / pending at this checkpoint
- Independent visual review (Agent 13 subagent) of captured screenshots — docs/QUALITY_REPORT.md.
- Deep hunt for MK1/MK2/MK3 direct GLBs completed (docs/ASSET_HUNT2.md): **no unauthenticated redistributable GLB exists for any of the three**; MK2/MK3 CC-BY Sketchfab originals are login-gated (HTTP 401 verified). User-supplied downloads of those CC-BY files would be integrated immediately if provided.

## Hosting
- GitHub repo (public): https://github.com/mohdkhatab/supra-legacy-in-motion (`main` = source, `gh-pages` = production build). `vercel.json` committed; Vercel imports the repo directly.
- Vercel temporary deployment (anonymous; expires 60 minutes after deploy unless claimed): https://fast-orbit-bern10x.tmp.now — verified HTTP 200 for index, fonts, images and both GLBs at deploy time. Claim URL was issued at deploy time (see final report to owner); claiming with a free Vercel account makes it permanent. Expired anonymous identities are reset by deleting the gitignored `.vercel/` directory before redeploying with `--temporary`.
- GitHub Pages is built and enabled, but the account-level custom domain `stackio.me` (user-site CNAME; its DNS does not point to GitHub Pages) forces project pages to redirect to `stackio.me/<repo>/` which 404s. Removing that CNAME from the user-site Pages settings restores the working `mohdkhatab.github.io/supra-legacy-in-motion/` URL. Not changed without owner instruction.

## Known limitations (honest)
1. **3D coverage 2/5 generations.** MK4 + MK5 have verified CC-BY GLBs. MK1: no redistributable model found anywhere. MK2/MK3: CC-BY Sketchfab listings exist but downloads are login-gated (Sketchfab API returns 401 without a token) and no verified direct mirror was found; BlenderKit has no free Supra MK1–MK3 (only a free MK5, already covered by a CC-BY model). MK1–MK3 are therefore photographic showcases, explicitly labelled. No unrelated/game-ripped model is substituted.
2. **Paint identification** depends on GLB material names (`CAR_PAINT`/`carpaint` verified present in both shipped models). Models without such materials keep original paint (palette disables with explanation).
3. **Headlight/door/hood/pop-up animations** only where geometry/materials support them (none of the shipped models expose opening panels; headlight glow is material-based).
4. **Interior camera** not offered — shipped models' interiors are not verified accurate.
5. **Aero airflow** is an artistic visualisation; no Cd is claimed.
6. **Performance figures** in this environment are from a 2-core software-GL VM; GPU numbers will differ. LITE mode (weak GPU) uses the photographic poster by design.
7. **Audio** is original synthesized garage ambience (WebAudio), labelled as such — not a Supra engine recording.
8. Spec conflicts (PS vs hp vs DIN hp, MK3/MK4 year ranges, Final Edition counts) are documented in docs/AUTOMOTIVE_SOURCES.md §6 and never merged in the UI.

## Test evidence (final run, 2026-12-09)
- `npm run test` (unit data + HTML contract): **passed** (57 buttons checked).
- `npm run test:e2e`: **20/20 passed** — title, preloader, hero fallback honesty, rail navigation, paint label change, lighting preset, auto-rotate, MK4→MK5 switch, disabled MK1–MK3 controls, comparison (MK3 + printed units), lightbox open/close, timeline navigation, mobile menu, no 390px horizontal overflow, reduced-motion visibility, zero fatal console/page errors.
- `npm run test:visual`: **26 screenshots, 0 failures** (desktop/mobile/tablet incl. genuine WebGL hero + showroom MK4/MK5 frames).
- `npm run assets:validate`: **79/79 passed** (existence, sha256, JPEG/GLB magic, licences).
- Paint recolour verified visually: MK4 red → Titanium Silver changed only the identified paint material.
- `npm run quality:score`: **80/100** evidence-based — deductions are the missing MK1–MK3 models (−6), unverified-by-Lighthouse performance (−3), and partial lighting/scroll/showroom/responsive/SEO evidence. Not adjusted upward.
