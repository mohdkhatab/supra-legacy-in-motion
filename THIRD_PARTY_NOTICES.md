# Third-party notices & asset licences

Authoritative per-file records (creator, licence, source URL, SHA-256, size, modifications) are generated in `docs/ASSET_MANIFEST.json` and shipped as `assets/manifest.json`. Summary:

## 3D models (CC BY 4.0)
- **MK4:** “Toyota Supra MK IV (1994)” by **Martin Trafas** (@TinoD2) — https://sketchfab.com/3d-models/toyota-supra-mk-iv-1994-eb9bb1eb41db431cb078088ae1ce45f8 — CC BY 4.0 (http://creativecommons.org/licenses/by/4.0/). This work is based on that model. Optimised adaptation (glTF-Transform: meshopt, WebP textures ≤2048px, weld/dedup/prune) via github.com/aiden-jang/portfolio. Original retained outside `dist/` in `assets-original/`.
- **MK5:** “Toyota Supra” by **Jiaxing** (@saitoyang) — https://sketchfab.com/3d-models/toyota-supra-b7616ec43ecf4ffd8ed810d94f15eea6 — CC BY 4.0. The Jiaxing model is a modification of “Toyota GR Supra” by **thelightning** (@thelightning), also CC BY 4.0 — upstream creator credited here and in the footer. Same optimisation as MK4.
- Sketchfab publisher CC-BY licences are reproduced as verified by Agent 03 (docs/ASSET_CANDIDATES.md); they do not constitute Toyota trademark/design clearance. The site is an independent enthusiast showcase and makes no affiliation claim.

## Photography (Wikimedia Commons, per-file licences)
CC0: TTTNIS (MK4 RZ/rear, MK1 Celica XX), crash71100-class files where recorded; CC BY 2.0/4.0: Sicnag, Ddoherty958, Rutger van der Maar, Kieran White, chen chin, Charles (Port Chester, NY) etc.; CC BY-SA 4.0: Alexander-93, Alexander Migl, Tokumeigakarinoaoshima, Dietmar Rabich, Ethan Llamas, MercurySable99, Pixelatedfacealex etc.; Public domain: OSX (MK3 MA70). Exact creator + licence + source per file: `docs/ASSET_MANIFEST.json`. Resized via Commons thumbnails (≤1920px); no content alteration.

## HDRI (CC0)
Poly Haven “Studio Small 08” © Sergej Majboroda — https://polyhaven.com/a/studio_small_08 — CC0. 1K HDR variant.

## Fonts (SIL Open Font License 1.1)
Barlow Condensed, Space Grotesk, Inter, JetBrains Mono — Google Fonts, latin subsets bundled locally (`public/assets/fonts/`). OFL texts: https://github.com/google/fonts/tree/main/ofl (per-family `OFL.txt`).

## Libraries (MIT / ISC as packaged)
Three.js (MIT), GSAP (standard “no charge” licence terms), Lenis (MIT), Vite/esbuild tooling (MIT). Pinned versions in package.json / package-lock.json. glTF-Transform used offline for optimisation (MIT).

## Rejected assets (not used)
Game-derived models (CSR2/Forza/BeamNG exports), CC-BY-NC listings, login-gated Sketchfab GLBs without verified direct files, and any asset without a verifiable licence — see docs/ASSET_CANDIDATES.md §5 for evidence.
