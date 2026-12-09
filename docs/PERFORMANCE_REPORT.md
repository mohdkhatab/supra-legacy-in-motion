# Performance report

Measured in this build environment (2-core VM, software GL for browser tests — GPU timings on real hardware will be better; no Lighthouse run was performed, so no Lighthouse scores are claimed).

## Production payload (Vite build)
| Asset | Size | Gzip |
|---|---|---|
| JS bundle | 812 KB | 230 KB |
| CSS bundle | 27 KB | 6.5 KB |
| HTML | 47 KB | 13 KB |
| MK4 GLB (meshopt+WebP, palette off) | 3.0 MB (was 26.6 MB) | — |
| MK5 GLB (meshopt+WebP, palette off) | 6.2 MB (was 27.5 MB) | — |
| HDRI (Poly Haven 1K CC0) | 1.5 MB | — |
| Photography (22 localised Commons images) | ~11 MB total, lazy-loaded below fold | — |
| dist/ total | 23 MB | — |

## Loading strategy
- Only the hero model (MK4, 3.0 MB) loads at startup, behind a genuine-progress preloader; MK5 (6.2 MB) loads only when the showroom requests it.
- Showroom boots lazily near viewport; rendering pauses off-screen and when the tab is hidden.
- Images are `loading="lazy"` except the hero poster (`fetchpriority="high"`).
- Graphics Auto mode: capability-detected start + live FPS step-down (Ultra/High/Balanced/Lite presets adjust pixel ratio and shadows); LITE renders the photographic hero with no WebGL cost.

## Measured observations (this VM, SwiftShader)
- Hero MK4 model ready-to-interactive: ~16 s wall-clock under software GL on 2 cores (dominated by CPU meshopt decode + texture upload). On any discrete/integrated GPU this is expected to be ~1–3 s; not measured here.
- All Playwright e2e checks (20/20) and visual captures (26/26) completed with zero console/page errors.
- No horizontal overflow at 390 px (verified programmatically).

## Honest gaps
- No Lighthouse LCP/INP/CLS run in this session — targets in the brief (LCP ≤2.5 s etc.) are **not** claimed as met.
- GPU frame-rate figures (60 FPS desktop / 30 FPS low-end) are engineering targets implemented via adaptive quality, not measured results.
