# Architecture — SUPRA: A Legacy in Motion

One scrollable page. Static `dist/` output via Vite (relative base `./`, deployable to any static host / GitHub Pages sub-path).

## Layers
- **Content (static HTML):** all headings, generation narratives, labelled spec tables, footer credits exist without JS/WebGL (progressive enhancement).
- **Data:** `src/data/vehicles.js` is the single source for generations, engines (market/year/unit-labelled), special editions, timeline, paints. Agent 02's evidence lives in `docs/AUTOMOTIVE_SOURCES.md` + `docs/research-data.json`.
- **3D engine:** `src/three/engine.js` (`CarScene`) — WebGLRenderer, ACES tone mapping, sRGB, PMREM (RoomEnvironment fallback → Poly Haven CC0 HDRI), studio rig (key/rim/fill/accent + strip softboxes + reflective floor), GLTFLoader + MeshoptDecoder, OrbitControls (showroom only), camera keyframe poses for hero scroll, visibility-gated RAF, ResizeObserver, per-model disposal.
- **Materials:** `src/three/materials.js` — paint materials identified by real GLB names (`CAR_PAINT`/`carpaint`); only those are recoloured. Headlight glow only when `MAIN_LIGHT`/`light` materials exist; otherwise the control is hidden.
- **Quality:** `src/three/quality-manager.js` — initial mode from pointer/screen/cores/memory/GPU hints; FPS monitor downgrades in Auto; ULTRA/HIGH/BALANCED/LITE presets adjust pixel ratio + shadows; LITE = photographic fallback (no WebGL hero).
- **Scroll/motion:** Lenis (native scrollbar preserved) + GSAP ScrollTrigger reveals, parallax, hero camera scrub; `prefers-reduced-motion` disables all of it.
- **Features:** navigation, generation selector, paint configurator, comparison (unit-aware: bars only for same-unit hp), gallery/lightbox, timeline, special editions, aerodynamics hotspots, synthesized audio (off by default, labelled original sound design).

## Model strategy (honest fallback)
Verified CC-BY GLBs: MK4 (Trafas) and MK5 (Jiaxing ex thelightning), optimised with glTF-Transform (meshopt + WebP ≤2048) from 26.6→3.0 MB and 27.5→6.3 MB. MK1: none found. MK2/MK3: CC-BY Sketchfab listings are login-gated (no verified direct file). Those generations are photographic showcases, explicitly labelled — no substitute model is ever presented as them.

## Asset pipeline
`scripts/download-assets.mjs` (Commons API metadata → licence/author/sha256 manifest; Google Fonts OFL latin subsets) · `scripts/optimize-assets.mjs` (glTF-Transform; originals outside `public/`) · `scripts/validate-assets.mjs` · `scripts/quality-score.mjs` (evidence-based 100-pt score).
