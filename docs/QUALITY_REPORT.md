# Visual Quality Report — SUPRA: A Legacy in Motion

**Agent 13 (independent visual review) · 9 Dec 2026**
**Evidence:** rendered PNGs in `artifacts/screenshots/`, inspected directly with the read tool.
Required set (16) plus three additional captures (`desktop-mk2.png`, `desktop-showroom.png`, `mobile-compare.png`) checked to resolve context claims. No code changes made; this report is the only file written.

**Overall visual verdict: CONDITIONAL FAIL.** The desktop photographic editorial sections are strong and accurate. The interactive 3D, the engine statistics, and mobile hero/showroom framing are not ready on visual evidence alone, due to the two critical defects below.

> **Critical defect, stated plainly:** `desktop-engine.png` renders every headline engine statistic as **0 HP / 0 LB-FT / 0 SPEED / 0.0 L**, and `desktop-showroom-mk5.png` does **not** show the MK5 at all — it shows the red MK4 again. The claimed yellow-original-paint MK5 model appears in **none** of the required screenshots.

---

## 1. Per-screenshot verdicts (required set)

| # | Screenshot (size) | Verdict | Key observations |
|---|---|---|---|
| 1 | `desktop-hero.png` (1440×900) | **Major issues** | Fallback-photo state, not 3D: the centred banner “Interactive 3D is unavailable on this device or connection” sits over the SUPRA outline lettering and the car's roofline. Silver MK4 photo is cropped at the nose (left) and rear wing (top-right); a museum placard intrudes bottom-right. White body copy over the light-silver bonnet/fender has poor contrast. Nav and rail are clear of text; rail overlays door/rear quarter. |
| 2 | `desktop-hero-3d.png` (1280×800) | **Conditional pass** | Same hero, successful 3D state, red MK4 recognisable (long bonnet, set-back cabin, rear wing, oval lamps, 5-spoke wheels). Materials/lighting are toy-like: oversaturated candy-red paint, blown white specular streaks on bonnet/roof/shoulders, flat black glass and tyres, no floor reflection, hard horizon line, oversized red floor ring, and a detached red hotspot ahead of the nose. SUPRA outline's lower halves are abruptly clipped by the floor gradient. Car occupies only ~50% of frame width under a large black void. |
| 3 | `desktop-mk1.png` (1440×1098) | **Pass** | Cream A40/A50 photographed accurately (long-nose liftback, period wheels). Headline fits; table aligned; “Photographic showcase” disclaimer present. Minor: rail covers the red background car at the right edge; photo credit is low-contrast grey-on-black; literal backslash visible in “Toyota\'s”. |
| 4 | `desktop-mk3.png` (1440×1208) | **Pass** | White A70 rear three-quarter is authentic (targa roof, rear wing, legible “TÜ MK 386H” plate). Two-line headline fits. Minor: rail overlaps the wing tip/plate's right edge; credit line low contrast. |
| 5 | `desktop-mk4.png` (1440×1075) | **Pass** | Silver A80 museum photo, left-column layout reversed vs MK1/3/5, works well; front wheel and side sculpting clear, nose crop is intentional-looking. Minor: credit line low contrast; “Toyota\'s” backslash again. Button + model credit legible. |
| 6 | `desktop-mk5.png` (1440×1123) | **Pass** | Red A90 photo authentic (sharp nose, door surfacing, multi-spoke wheel). Background dealership signage (“RAIZ…”), yellow chain and black wheel chock are clutter but truthful context. Rail overlays only the photo's right edge, not the car. Minor: credit line low contrast. |
| 7 | `desktop-showroom-model.png` (1280×800) | **Major issues** | Red MK4 renders at a consistent three-quarter angle but fills only ~40–45% of canvas width; vast empty black upper half and maroon floor below; hard synthetic horizon; oversized red ring; paint/glass/tyre material limits as in hero-3d. Badge “MK4 · A80” clears the fixed nav. Paint/lighting/model controls are entirely below the captured fold. |
| 8 | `desktop-showroom-mk5.png` (1280×800) | **FAIL — critical** | Despite the filename, this shows the **same red MK4** as #7: badge reads “MK4 · A80”, and the MODEL controls at the bottom edge show “MK4 · A80” selected with “MK5 · A90” unselected. The claimed yellow MK5 is nowhere in evidence — its proportions, paint and materials cannot be verified. Control row is also clipped mid-row by the viewport bottom in this capture. |
| 9 | `desktop-engine.png` (1440×1393) | **FAIL — critical** | Engine-bay photographs are sharp (2JZ-GTE tuned bay, B58 cover) and captions are honest. But all animated counters are stuck at their initial state in the rendered page: “0 HP / 0 LB-FT / 0 SPEED” (2JZ) and “0 HP / 0 LB-FT / 0.0 L” (B58). The dashed “schematic” boxes contain only bullet words, no diagram. Rail slightly overlaps the right card's corner. |
| 10 | `desktop-aerodynamics.png` (1440×1344) | **Pass as diagram** | Confirms the stated context: a flat grey generic silhouette with dashed red airflow lines and numbered markers 1–8 — an organisational illustration, not any generation. Disclaimers (“artistic visualisation only”, “no drag coefficient is claimed”, footer “original organisational illustration, not a traced vehicle blueprint”) are present and accurate. Minor: silhouette proportions are not any real Supra (oversized simple wheels, generic roofline); markers 1, 5, 6 float outside the body and 7 sits on the rear hub; large empty space in the card's upper half; marker 5 sits beside a small detached red tab. |
| 11 | `desktop-compare.png` (1440×1973) | **Pass** | Clean three-generation table; hp bars (116 / 320 / 382) aligned under hp-labelled rows only; PS and DIN hp kept separate and labelled; “Unavailable” shown where no figure exists. Minor: the fixed rail overlays the table's right border/empty edge (glyphs remain readable); dense engine cell and small italic sub-labels are low-contrast but legible at 1440px. |
| 12 | `desktop-timeline.png` (1440×1910) | **Pass** | Vertical timeline is clean: large year numerals, red nodes on a single rule, consistent rhythm, no clipping. Minor: content column occupies only the left ~45% of the viewport, leaving a large empty black right half (rail floats in void); “generation\'s” backslash artifact in the intro. |
| 13 | `mobile-hero.png` (390×844) | **Major issues** | Collapsed nav (SUPRA / SOUND / Auto / MENU) fits; fallback banner is readable. But the photo is cropped so tightly only the MK4's front fender, door, windshield and a partial wheel are visible — the car as a whole is not identifiable. The orange side-marker pokes through the body-copy line; white copy over the light door panel is low contrast; SUPRA outline is faint behind the headline. Bottom generation rail crowds the hero's bottom edge below the pills. |
| 14 | `mobile-mk4.png` (390×1598) | **Conditional pass** | Three-column spec table wraps and fits with no horizontal overflow; chips and CTA are legible; headline block works stacked. Minor: in this tall capture the photo and table appear *before* the “04 / THE ICON” title, which reads disjointedly; photo credit wraps onto a dark floor at very low contrast; “1993–2002” is a widow on its own line; “Toyota\'s” backslash present. Fixed nav/rail are out of frame in this capture. |
| 15 | `mobile-showroom.png` (390×844) | **FAIL (major)** | A bright white diagonal bar slashes across the top of the 3D canvas, behind/over the “MK4 · A80” badge and cropped by the canvas's left edge — it reads as a stray studio light-plane/geometry artifact at mobile aspect, not as intentional UI. The car is small in the lower third under a large black void; the bottom generation rail overlays the canvas's lower edge; model/paint/lighting controls are off-screen below. Nav pill itself fits. |
| 16 | `tablet-hero.png` (820×1180) | **Major issues** | No fixed nav or brand is visible at all in this capture (frame starts below it) — as evidence, tablet navigation is unverified. Photo is extremely cropped (windshield, door, front wheel only; placard bottom-right is cut by frame and buttons). White copy over light silver paint is low contrast; SUPRA outline is faint over the windshield. Vertical rail overlays the photo's right edge with very small targets. Pills and SCROLL indicator are clear. |

### Additional captures inspected (beyond the required minimum)

- `desktop-mk2.png` — **Major (rail clipping):** the headline “THE EVOLUTION” runs under the fixed right rail; the final “N” is partially obscured by the rail pill. Otherwise the A60 photo and layout are good. The rail-over-content pattern seen elsewhere here actually destroys a glyph.
- `desktop-showroom.png` (older, 11:52) — loading-state capture: “LOADING MK4 · A80…” badge while the studio floor disc fills the frame and no car is visible. Later captures (#7/#8) show the model loaded, so treat this as loading/framing evidence, not final state — but the placeholder framing is poor.
- `mobile-compare.png` — **Major (overflow):** on 390px the compare table's right-hand generation columns are clipped mid-glyph at the viewport edge with no visible scroll affordance in the capture; only the MK1 column is fully readable.

---

## 2. Defect list (severity-rated)

### Critical
1. **Engine statistics render as zero** (`desktop-engine.png`). “0 HP / 0 LB-FT / 0 SPEED / 0.0 L” contradicts the adjacent prose and the generation/compare tables. Whether caused by counter animation never triggering or by capture timing, the delivered screenshot — and any user with the same trigger path — sees wrong headline numbers. “0 SPEED” is also a nonsensical label for the manual-option stat.
2. **MK5 showroom evidence is a duplicate MK4** (`desktop-showroom-mk5.png`). Badge, selected model button, car colour and angle all show MK4 · A80. The yellow-original-paint MK5 claimed in the brief is **not verifiable from any required screenshot**. This may be a capture-script failure rather than an app failure — visual inspection alone cannot distinguish the two — but as delivered evidence the MK5 3D claim is unproven and the file is mislabelled.

### Major
3. **Mobile showroom white bar artifact** (`mobile-showroom.png`): a stray bright diagonal plane slices the canvas top and badge area; primary interactive section is visually broken at 390px, with the car small and controls off-screen.
4. **Hero state inconsistency + fallback banner** (`desktop-hero.png` vs `desktop-hero-3d.png`): two captures of the same hero disagree (photo fallback vs working 3D). In fallback, the “Interactive 3D is unavailable…” banner overlays the SUPRA lettering and roofline, and white copy over light paint fails contrast. The same low-contrast/cropping issues recur on mobile and tablet hero.
5. **3D materials and lighting are toy-like** (`desktop-hero-3d.png`, `desktop-showroom-model.png`): oversaturated candy-red paint with blown specular streaks; glass is a flat black void (no reflections, pillars or interior readable); tyres have no tread/sidewall detail vs the photographic sections; floor is a featureless maroon gradient with a hard horizon, no reflection or contact grounding beyond a soft blob, an oversized red ellipse ring, and a detached red light pool ahead of the nose with no visible source.
6. **Mobile/tablet hero framing** (`mobile-hero.png`, `tablet-hero.png`): the silver MK4 is cropped to fender/door/windshield/wheel fragments; neither nose nor rear nor whole silhouette is visible, so the hero car is effectively unidentifiable on small screens. Buttons overlay the wheel (tablet) and the side-marker intrudes into the copy (mobile).
7. **Fixed generation rail occludes content**: destroys the final letter of “THE EVOLUTION” (`desktop-mk2.png`); covers the MK3 wing tip/plate edge, MK1/MK5 photo edges, the compare table's right border, and the aero card edge; on mobile it overlays the showroom canvas bottom and crowds the hero bottom. Intermediate states are semi-transparent so most glyphs survive — MK2's does not.
8. **Showroom framing wastes the canvas** (desktop and mobile): the model fills ~40–50% of width with large empty black/maroon areas; in `desktop-showroom-model.png` and `mobile-showroom.png` the configuration controls are below the fold, and in `desktop-showroom-mk5.png` they are clipped mid-row.
9. **Mobile compare table clipped** (`mobile-compare.png`, additional): right-hand columns cut off mid-word at the viewport edge.

### Minor
10. Literal backslash-apostrophe in rendered copy: “Toyota\'s” (MK1, MK4 desktop + mobile) and “generation\'s” (timeline intro).
11. Photo credit lines are low-contrast grey on near-black under photo gradients — barely legible on desktop, worse on mobile MK4. (Attribution exists; legibility does not.)
12. Giant SUPRA outline lettering is sunk/clipped by the 3D floor gradient in hero-3d and faint over the windshield in photo heroes (mobile/tablet) — layering reads as accidental crop rather than design.
13. Aero diagram: marker placement (1/5/6 outside body, 7 on hub, 5 beside a detached red tab), generic silhouette proportions, and empty upper card area. Mitigated by honest labelling — it is correctly presented as an organisational illustration, not a model.
14. Timeline's large empty right half; tablet hero capture shows no nav (evidence gap or hidden-nav defect — cannot tell from the PNG alone); rail type is very small (~6–8px labels) at desktop/tablet sizes.
15. Engine “schematic” boxes contain bullet words only — placeholder-looking rather than diagrammatic, despite the honest “illustrative schematic only” label.

---

## 3. What was verified as good

- **Photographic generation sections (MK1, MK3, MK4, MK5)** show the correct, authentic car for each generation (cream A50 liftback, white A70 with targa roof/wing/plate, silver A80, red A90), with credible proportions, period wheels, and natural paint/glass/metal materials. MK1–MK3 “photographic showcase” disclaimers are present and honest, per the brief's stated design.
- **Desktop editorial system** is consistent and polished: fixed top nav with clear active states, brand lockup, and red “EXPLORE 3D” CTA; alternating photo/text columns; outlined generation numerals with per-generation accent colours; aligned spec tables with market/year/engine labels retained and hp ≠ PS ≠ DIN hp never merged (compare bars only under hp rows; DIN hp row kept separate).
- **Compare and timeline** (desktop) are legible, unclipped, and rhythmically clean; the timeline's production/launch/MY labelling intent is visible in copy.
- **Aero section honesty**: disclaimers against claiming a drag coefficient or a traced blueprint are actually rendered, and the illustration is labelled as organisational — the visual matches the claim.
- **Hero-3D / showroom MK4 model**, despite material limits, is a recognisable A80: long bonnet, set-back glasshouse, fastback, rear wing, oval headlamps, front intake, five-spoke wheels; the same model/angle is consistent between hero and showroom. Paint colour change/scene dressing (red ring, studio floor) renders without geometry errors on desktop.
- **No desktop horizontal overflow** in the generation, compare, timeline or aero captures; mobile MK4's table wraps correctly in three columns; mobile nav collapses to a fitting pill row; active generation is clearly highlighted in the rail on desktop (red circle) and mobile (bottom bar).

---

## 4. Visual sub-scores (honest, not inflated)

These are this agent's visual-only contributions; they are not total category scores.

- **Materials — 5.0 / 10.** Photographic sections show excellent real materials (paint, glass, chrome, tyre lettering) but that is photography, not authored site material. The authored 3D material system — the core of a “materials” judgement for the showroom — is mediocre: glossy clearcoat-style paint is present but plastic/toy-like with blown highlights, glass and tyres are flat black, the studio floor has no reflection or texture, and the detached hotspot undermines the lighting. The MK5 (yellow) material receives no credit because it is absent from the evidence. Aero illustration is intentionally flat. Average: real photos pull the score up; authored 3D and the missing MK5 cap it at midpoint.
- **Design (visual portion only) — 9.5 / 15.** Desktop layout, typography hierarchy, colour system, table design and photographic art direction are genuinely strong and consistent. Deductions: two critical content-rendering failures (zero engine stats, MK5/MK4 confusion), rail-over-content occlusion culminating in a clipped headline glyph, a broken mobile showroom canvas, weak mobile/tablet hero cropping and contrast, backslash copy artifacts, and low-legibility credits. A polished desktop editorial experience with unresolved interactive/responsive visual defects is a 60–65% visual design contribution, not a near-maximum one.

**Bottom line:** approve the desktop photographic editorial sections visually; do not approve the visual release until (a) engine counters render their labelled figures, (b) a genuine MK5 showroom screenshot (yellow model, MK5 badge/selected state) replaces the duplicate MK4 file, (c) the mobile showroom white-bar artifact and framing are fixed, and (d) the rail stops overlaying headline/table content.

---

## Post-review fixes (Agent 01 response, verified by recapture 2026-12-10)

All four release blockers above were fixed and the full 26-screenshot set was recaptured (0 failures), e2e re-passed 20/20:

- **(a) Engine counters:** values are now seeded in HTML (320 HP / 315 LB-FT / 6 SPEED; 382 HP / 368 LB-FT / 3.0 L) so figures render correctly before/without animation; recaptured `desktop-engine.png` shows the labelled figures.
- **(b) MK5 screenshot:** capture script now clicks via dispatched event and waits for the MK5 label + load completion; recaptured `desktop-showroom-mk5.png` shows the yellow GR Supra with "MK5 · A90" badge and selected MK5 control (HEADLIGHTS present).
- **(c) Mobile showroom:** visible strip-light meshes removed entirely (white bar gone in recapture); portrait camera radius/FOV widened (`_radius()` aspect scaling, FOV 64) so the car is never side-clipped.
- **(d) Rail occlusion:** desktop wrap reservation widened to a 13rem channel; recaptured `desktop-mk2.png` shows "THE EVOLUTION" fully clear of the rail.

Also fixed: literal `\'` artifacts in copy (10 occurrences), stronger figcaption legibility, calmer paint reflections (env intensity/exposure reduced), hero wordmark raised clear of the floor horizon, aero hotspot positions tightened onto the silhouette, compare table min-width reduced for small screens. Remaining known visual limits: source-model paint/glass fidelity (authored by the CC-BY model creators), and the aero SVG is a deliberately flat organisational illustration.
