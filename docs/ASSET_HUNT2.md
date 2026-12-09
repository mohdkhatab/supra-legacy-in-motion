# SUPRA — A LEGACY IN MOTION — Deep Asset Hunt 2 (MK1 / MK2 / MK3 direct-download verification)

- **Role:** AGENT 03B — deep asset hunt, internet sources only, nothing self-made
- **Date verified:** 2026-12-09 (all HTTP timestamps GMT, this session)
- **Supersedes for MK1–MK3 direct-URL purposes:** `docs/ASSET_CANDIDATES.md` §4.1–4.3, §5 (MK4/MK5 §4.4–4.5 unchanged and out of scope here)
- **Method:** `curl -I` (HEAD) + range requests only (`0-63`, plus one `0-70000` read of the
  ElMyloso GLB JSON chunk, §3.2). **No file >2 MB was downloaded.** Unauthenticated APIs only:
  BlenderKit, Wikimedia Commons, GitHub, Sketchfab. This file is not legal advice; license
  strings are recorded verbatim from the publisher/API at check time. A publisher CC label
  does not clear Toyota manufacturer/trademark/design rights.

---

## 1. Bottom line (read this first)

| Generation | Direct unauthenticated GLB URL verified (HTTP 200 + `glTF` magic)? | Best candidate found | Redistribution verdict |
|---|---|---|---|
| **MK1 A40/A50** (1978–81) | **No — none exists in any source checked** | **None.** No MK1 model at all on BlenderKit, Wikimedia, GitHub, or Sketchfab downloadable search | **Unverified (absent)** — do not relabel any other generation |
| **MK2 A60** (1981–86) | **No** | Пень (@penb) “Toyota Celica Supra XX”, Sketchfab CC-BY — download endpoint HTTP **401** | **Permitted CC-BY per publisher** (logged-in download required; generation = visual inference, medium confidence) |
| **MK3 A70** (1986–93) | **No** | Nieve5677 “Toyota Supra A70 Liftback”, Sketchfab CC-BY — download endpoint HTTP **401**; lightweight alt tonielpro520 “1987 Toyota Supra Turbo” (5,221,252 B) | **Permitted CC-BY per publisher** (logged-in download required; provenance unstated — verify visually) |

**The one new directly-downloadable GLB found this hunt is a trap and is rejected:**
`ElMyloso/a-frame` `models/toyotasupra.glb` (HTTP 200, `glTF` magic, 15,095,060 B) is, per its
own embedded asset metadata, Ddiaz Design's **1994 MKIV Bomex (MK4)**, licensed
**CC-BY-NC-SA-4.0**, CSR2-based per the prior hunt — wrong generation, NC, game-derived (§3.2).

No source produced a curl-verifiable, unauthenticated, redistributable MK1/MK2/MK3 GLB.
Every MK1–MK3 lead terminates in exactly one of: login/token gate (401/403), paid marketplace,
no-license repo, license-less listing, NC term, or game-rip provenance. Evidence per source
is in §2–§6.

---

## 2. Per-generation verdict tables

Verdict labels (per task): **Permitted CC0/CC-BY** · **NC-No** · **Unverified** · **Game-rip-Rejected**.
Sketchfab “size” = API `archives.glb.size` (publisher metadata via `/v3/search`); the file
itself returned HTTP 401 unauthenticated, so no HEAD size exists for Sketchfab rows.
GitHub rows: size = tree size + HEAD `content-length` agree (verified this session).

### 2.1 MK1 — A40/A50 (1978–81, Celica Supra / Celica XX first generation)

| Candidate | Creator | Source URL | Direct file URL | Size (verified) | License (verbatim) | Verdict |
|---|---|---|---|---|---|---|
| — **none found** — | — | — | **none** | — | — | **Unverified (absent)** |

Evidence of absence (all checked 2026-12-09, details §3–§6):

- **Sketchfab** `/v3/search?type=models&downloadable=true`: `Supra A40` → 0, `Toyota Supra MK1` → 0,
  `Supra 1979` → 0 (identical to prior hunt §4.1; re-run this session).
- **BlenderKit** `/api/v1/search/?query=…`: `MK1 Supra` → **count 0**; `A40` → 1 irrelevant hit
  (“Procedural decorative tree”); `Celica XX` → 1 hit, a Celica GT4 (not a Supra).
- **GitHub** repo search: `supra mk1` → **total 0**; `celica supra` → 1 unrelated manual repo.
- **Wikimedia Commons**: `Supra filetype:model` → **0 hits** (`{"batchcomplete":""}`); Commons
  Supra holdings are photographs (first 50 `allimages` under prefix “Toyota Supra” are all `image/jpeg`).
- **Web search** `"Celica Supra" 1979 OR 1978 OR A40 3d model GLB` → paid blueprints ($24),
  TurboSquid/CGTrader Celica (non-Supra) listings, STL clips — no full-car GLB.

**Verdict MK1: no redistributable — in fact no downloadable — MK1 GLB exists in the checked
sources. Do not relabel the MK2 A60-consistent models (§2.2) as MK1, and do not fill the slot
with a game rip.** Filling MK1 requires an original/commissioned model (outside this task's
“internet only” scope) or a future CC release.

### 2.2 MK2 — A60 (1981–86, Celica Supra / Celica XX second generation)

Naming caution (unchanged from prior hunt): “Celica Supra”/“Celica XX” was used for **both**
MK1 and MK2. No listing below states a chassis code; generation is inferred from thumbnail/
year cues — **medium confidence for penb/Victor, low for duczoey**. Eyeball in viewer before
labelling anything “MK2” in UI.

| Candidate | Creator | Source URL | Direct file URL | Size (verified) | License (verbatim) | Verdict |
|---|---|---|---|---|---|---|
| “Toyota Celica Supra XX” uid `b87e197f1b8e4b0da81da6d7f8f5655a` | Пень (@penb) | https://sketchfab.com/3d-models/toyota-celica-supra-xx-b87e197f1b8e4b0da81da6d7f8f5655a | `https://api.sketchfab.com/v3/models/b87e197f1b8e4b0da81da6d7f8f5655a/download` → **HTTP 401** | 23,150,424 B (API `archives.glb.size`); 22,132 faces | `CC Attribution` / “Author must be credited. Commercial use is allowed.” / http://creativecommons.org/licenses/by/4.0/ | **Permitted CC-BY per publisher** — login-gated; stated provenance: *“Low-poly Toyota Celica Supra XX developed as a university project. SOFTWARE: Blender, RizomUV, Substance 3D Painter.”* |
| “Toyota Celica Supra” uid `f5f49c272f8f4b6a8b49bde5b412af26` | Victor Faria (@IamBiscoito) | https://sketchfab.com/3d-models/toyota-celica-supra-f5f49c272f8f4b6a8b49bde5b412af26 | `…/models/f5f49c272f8f4b6a8b49bde5b412af26/download` → **HTTP 401** | 525,952 B (API); 7,306 faces — very light, crude | same CC-BY 4.0 string | **Permitted CC-BY per publisher** — login-gated; provenance unstated |
| “TOYOTA SUPRA VICE 1985” uid `59c5ebaf5cfe4f3fac51f7442a032282` | duczoey (@duczoey) | https://sketchfab.com/3d-models/toyota-supra-vice-1985-59c5ebaf5cfe4f3fac51f7442a032282 | `…/models/59c5ebaf5cfe4f3fac51f7442a032282/download` → **HTTP 401** | 64,280,660 B (API); 170,057 faces | `Free Standard` / “Under basic restrictions, use worldwide, on all types of media, commercially or not, and in all types of derivative works” / https://sketchfab.com/licenses | **Unverified** — Free Standard is a Sketchfab platform tier, not CC; Sketchfab license page forbids allowing others access to the asset *“as a stand-alone file”*. Year “1985” is A60-consistent but description is empty (low confidence) |
| “Toyota Celica Supra” uid `9796d6e13a4140ceae906e6296ad4015` | Xerdess (@Xerdess) | https://sketchfab.com/3d-models/toyota-celica-supra-9796d6e13a4140ceae906e6296ad4015 | `…/download` → **HTTP 401**; `isDownloadable: false` | n/a (not downloadable); 57,856 faces | `{}` (no license returned by API) | **Unverified** — no license, not downloadable; *“Made for Project Zomboid Workshop”* (game mod) |
| “Toyota Supra MKII (A60) Car Model” | ShapeShift 3D Creations (MakerWorld) | https://makerworld.com/en/models/1738183-toyota-supra-mkii-a60-car-model | none verified (page **HTTP 403** to fetcher/curl) | unknown | unverified (403; MakerWorld print-model terms not retrieved) | **Unverified** — 3D-print STL model, account-gated; wrong pipeline (STL relief/kit, not a viewer GLB) without a license read |
| “Toyota Supra A60” (3DExport #459880) | IMPOZZIBLE | https://3dexport.com/kr/3d-model-toyota-supra-a60-459880 | none (paid listing) | GLB listed in formats | “Royalty Free” marketplace license (per snippet) | **Unverified** — **paid** ($5.50, was $11.00); marketplace royalty-free ≠ standalone-file redistribution (same pattern as BlenderKit §3.1) |

**Best MK2 direct URL: none exists unauthenticated.** Best logged-in route remains penb (only
candidate with an explicit original-authoring provenance statement), Victor Faria as 0.5 MB fallback.

### 2.3 MK3 — A70 (1986–93)

| Candidate | Creator | Source URL | Direct file URL | Size (verified) | License (verbatim) | Verdict |
|---|---|---|---|---|---|---|
| “Toyota Supra A70 Liftback” uid `710e8b6748f249b2b6349cb555386811` | Nieve5677 (@niev) | https://sketchfab.com/3d-models/toyota-supra-a70-liftback-710e8b6748f249b2b6349cb555386811 | `…/models/710e8b6748f249b2b6349cb555386811/download` → **HTTP 401** | 32,144,580 B (API); glTF archive 13,102,585 B; 989,363 faces | `CC Attribution` / “Author must be credited. Commercial use is allowed.” / http://creativecommons.org/licenses/by/4.0/ | **Permitted CC-BY per publisher** — login-gated; provenance unstated (empty description/tags) |
| “1987 Toyota Supra Turbo” uid `f3cb2d62134144c6b8bec82514f97d08` | tonielpro520 (@tonielpro520) | https://sketchfab.com/3d-models/1987-toyota-supra-turbo-f3cb2d62134144c6b8bec82514f97d08 | `…/download` → **HTTP 401** | **5,221,252 B** (API) — smallest credible MK3 GLB; 78,879 faces | same CC-BY 4.0 string | **Permitted CC-BY per publisher** — login-gated; 1987 = A70 year; minimal listing |
| “Toyota Supra Mk3” uid `a46862525101481c9bed6c4e11900aae` | Nieve5677 (@niev) | https://sketchfab.com/3d-models/toyota-supra-mk3-a46862525101481c9bed6c4e11900aae | `…/download` → **HTTP 401** | 18,999,776 B (API); 547,453 faces | same CC-BY 4.0 string | **Permitted CC-BY per publisher** — login-gated backup |
| “1993 Toyota Supra” uid `e1ec5fd99278423ea7c52bc5cf813a8d` | chrissantana6779 (@chrissantana6779) | https://sketchfab.com/3d-models/toyota-supra-1993-e1ec5fd99278423ea7c52bc5cf813a8d | `…/download` → **HTTP 401** | 41,790,864 B (API); 1,239,484 faces | same CC-BY 4.0 string | **Permitted CC-BY per publisher, with caution** — listing self-labels “1993 Toyota Supra A70” but description is a fictionalised delivery story with no software/provenance statement; treat as unverified provenance until visually inspected after a logged-in download. New this hunt (missed previously because it surfaces under `Supra A70`, not `MK3`) |
| “Toyota Supra A70 MK3” uid `487ecf224d92486899012c7141f59dce` | AiMOps19 (@aimops19) | https://sketchfab.com/3d-models/toyota-supra-a70-mk3-487ecf224d92486899012c7141f59dce | `…/download` → **HTTP 401**; `isDownloadable: false` | n/a; 2,444 faces (low-poly, tags contradictorily include both `a70` and `a80`) | `{}` (no license returned) | **Unverified** — no license, not downloadable. Same model/design appears resold on CGTrader (“Royalty Free License”, paid) — resale does not create a free direct file |
| “Toyota Supra 2.5 GT Twin Turbo (A70)” uid `6d002956a62a4e1085c6aab41b088ab1` | Mona x Supercars (@Car2022) | https://sketchfab.com/3d-models/toyota-supra-25-gt-twin-turbo-a70-6d002956a62a4e1085c6aab41b088ab1 | login-gated | 14,869,488 B (API) | CC-BY 4.0 label, **but** description: *“Based on a Midnight Rush 6 top down car.”* | **Game-rip-Rejected** (unchanged from prior hunt) |
| “1988 Toyota Supra 3.0GT Turbo A (MA70)” uid `7d71e560080c4d9489ef93957fed2104` | SIU Car Garage (@Game_mode) | https://sketchfab.com/3d-models/1988-toyota-supra-30gt-turbo-a-ma70-7d71e560080c4d9489ef93957fed2104 | login-gated | 2,671,588 B (API) | `CC Attribution-NonCommercial` / “Author must be credited. No commercial use.” / http://creativecommons.org/licenses/by-nc/4.0/ | **NC-No** |
| “Toyota Supra 1993” / A70 (3DModels.org, Hum3D family) | 3DModels.org (staff model) | https://3dmodels.org/3d-models/toyota-supra-1986/ | none — page returns **HTTP 403 Cloudflare challenge** (`cf-mitigated: challenge`) to curl and to fetcher | snippet: 506,000 polygons / 511,000 vertices | snippet: “Royalty Free License” | **Unverified** — paid marketplace listing; royalty-free purchase terms ≠ standalone GLB redistribution; no direct URL retrievable |

**Best MK3 direct URL: none exists unauthenticated.** Best logged-in route remains Nieve5677
A70 Liftback (quality) or tonielpro520 1987 Turbo (5.0 MB, weight); chrissantana6779 is a
distant third pending visual/provenance inspection. BlenderKit has **zero** MK3 assets (§3.1).

---

## 3. Source-by-source evidence

### 3.1 BlenderKit API — `https://www.blenderkit.com/api/v1/search/?query=supra`

Response (2026-12-09): `count: 11`, all `assetType: "model"`. **Every hit is MK4 or MK5/Mk5/2021/2022 —
none is MK1, MK2, or MK3:**

| # | Name | Author | `license` | `isFree` | `canDownload` (anonymous) | glTF file (API) |
|---|---|---|---|---|---|---|
| 1 | Toyota Supra 2022 Sport Car | AmJViZ | `royalty_free` | false | false — `User is anonymous` | 36,218,740 B `.glb` |
| 2 | Toyota Supra MK4 Turbo | Dimensionalworks | `royalty_free` | false | false | 16,247,000 B `.glb` |
| 3 | Toyota Supra (customize) | Jayrenn Reeve | **`cc_zero`** | **false** | false | 13,513,448 B `.glb` |
| 4 | Supra MK 4 | m awais | `royalty_free` | false | false | 2,608,380 B `.glb` |
| 5 | Toyota-Supra-mk4 | Reza Yousefi | `royalty_free` | false | false | 7,484,292 B `.glb` |
| 6 | Toyota Supra 2022 | M Sameer | `royalty_free` | false | false | (no gltf file listed) |
| 7 | Toyota Supra M5 | m awais | `royalty_free` | false | false | 9,815,160 B `.glb` |
| 8 | Toyota supra (2021) | Jayrenn Reeve | `royalty_free` | **true** | **true** (only one) | 8,543,624 B `.glb` |
| 9 | Toyota Supra M5 | 3d cars studio | `royalty_free` | false | false | 6,299,736 B `.glb` |
| 10 | 1997 A80 Toyota Supra | M Sameer | `royalty_free` | false | false | 32,591,268 B `.glb` |
| 11 | 1997 A80 Toyota Supra | M Sameer | `royalty_free` | false | false | 3,307,544 B `.glb` |

Follow-up queries (same API, this session): `MK3 Supra` → 0, `MK2 Supra` → 0, `MK1 Supra` → 0,
`1987 Supra` → 0; `A70` → 2 ceiling lights; `A60` → wallet/weapon/metal sheet; `A40` → 1 tree;
`Celica Supra`/`Celica XX` → 1 (Toyota Celica GT4, file 8,446,228 B, royalty_free, not a Supra);
`Supra A70`/`Supra A60` → fuzzy fallback to the same 11 MK4/MK5 assets. **No MK1/MK2/MK3 asset exists on BlenderKit.**

Download-gate verification (unauthenticated `curl -I` + range `0-63` on the API `downloadUrl`s):
even the single `isFree/canDownload: true` asset (2021 MK5, out of scope) and the `cc_zero`
asset both return

```
HTTP/2 403  content-type: application/json  content-length: 61
{"detail": "Parameter scene_uuid not set", "statusCode": 403}
```

i.e. **there is no unauthenticated direct GLB URL on BlenderKit at all** — downloads require the
BlenderKit client/account session (`scene_uuid`).

Redistribution terms for the file itself (fetched this session):

- BlenderKit license docs (`blendkit.com/docs/licenses/`): *“royalty free license doesn't allow
  to re-sell 3D models even if modified”*; *“doesn't allow for re-sale of the asset in the same
  form (eg. a 3D model sold as a 3D model or part of assetpack or game level on a marketplace)”*.
  CC0, by contrast, is described as allowing reuse *“for any purposes without restriction”*.
- Terms 2026 (`blendkit.com/terms-and-conditions-2026/`): *“You are strictly prohibited to
  redistribute the product without the incorporation in the project… You are not allowed to
  grant a licence… to a separate product, or distribute it in any shape or form to a third party
  other than as part of your project… you are obligated to secure your project so that the
  product cannot be separated from your project.”*

**BlenderKit verdict for MK1–MK3: Unverified/absent** — no matching generation exists; 10/11
assets are `royalty_free` + `isFree:false` + anonymous-blocked anyway, and both license tiers
fail the “ship a standalone GLB file” test (royalty-free expressly; CC0 would pass but the only
CC0 Supra is `isFree:false` + 403-gated, and is a customised MK4, not MK1–MK3).

### 3.2 GitHub — repository search + `git/trees?recursive=1` per repo

Unauthenticated constraints encountered (recorded, not worked around with credentials):
repository search works (≈10/min; two batches hit `403 rate limit exceeded` and were re-run
after pacing); **code search is unavailable unauthenticated** —
`GET api.github.com/search/code?q=supra+extension:glb` → **HTTP 401**. Trees were therefore
enumerated per-repo from repository-search results (24 unique repos in batch 1 + 8 in batch 2).

Repository searches run: `supra glb` (1), `supra threejs` (1), `toyota supra` (98), `celica supra` (1),
`supra a70` (0), `a70 supra` (0), `supra mk3` (1), `supra car threejs` (0), `toyota supra glb` (0),
`celica supra glb` (0), `supra showroom` (2), `supra gltf` (0), `1987 supra` (0), `supra mk2` (0),
`supra mk1` (0), `celica glb` (0), `supra 3d model` (2), `toyota supra threejs` (0).

Trees inspected (default branch, recursive, `truncated:false` unless noted). **GLB-bearing repos:**

| Repo | License (API) | GLB paths (tree size) | HEAD/range verification | Provenance (README/index/embedded) | Verdict |
|---|---|---|---|---|---|
| `ElMyloso/a-frame` | `None` | `models/toyotasupra.glb` — 15,095,060 B (only 3 paths in repo) | **HTTP 200**, `application/octet-stream`, `accept-ranges: bytes`; range `0-63` = `67 6c 54 46 02…` (`glTF` v2); GLB total-length field `0xe65514` = 15,095,060 ✓ | No README/LICENSE. `index.html` (735 B) is a bare A-Frame scene, no credit. **Embedded GLB asset extras (JSON chunk, range read 70,001 B):** `author: Ddiaz Design (https://sketchfab.com/ddiaz-design)`, `license: CC-BY-NC-SA-4.0`, `source: …/1994-toyota-supra-mk-iv-bomex-fast-furious-126c1858…`, title *“1994 Toyota Supra MK IV Bomex Fast & Furious”*, node names `Toyota_SupraMKIVF1_1994…`, generator `Sketchfab-16.74.0` | **Game-rip-Rejected** — MK4 (wrong generation), CC-BY-NC-SA, and Ddiaz listings state a CSR2 base (prior hunt §5). Direct URL exists; rights and generation both fail |
| `ranajee5614/supra` | `None` | none — `suprra.usdz` 16,216,431 B + `Supra.mp4` 5,266,036 B + AR Quick-Look `index.html` | not GLB; generation unstated; no README/license | “supra QR 3D model” (AR QR viewer) | **Unverified** — USDZ not GLB, no license, no generation |
| `grimdeathr/models` | `None` (re-checked) | `supra.glb` — HEAD `content-length: 12067300`, HTTP 200, `glTF` v2 magic ✓ (re-verified this session) | no README, no license, generation unstated (unchanged from prior hunt) | **Unverified** — direct file, zero rights/provenance; cannot be assigned to MK1/MK2/MK3 |
| `Vivekkk-1/3D-Models`, `RohitNivale/3D_Sports_Car` | BSL-1.0 (self-disclaimed) / `None` | MK4/MK5 files only | (prior hunt §2/§5) | CSR2-size-identical / no provenance | **Game-rip-Rejected / Unverified** — MK4/MK5 scope, unchanged |
| `luvreggaeph-eng/Supra-mk-4-fast-and-furious-glb-file` | `None` | **no GLB in tree** (1 path: `README.md`, 38 B: `# Supra-mk-4-fast-and-furious-glb-file`) | — | MK4 by name; file absent | **Unverified** — empty vessel |
| `IlyasDiker/Toyota-Supra-MKIV-tuned` | MIT (repo code) | **no GLB** — 152 paths of Assetto Corsa mod (`*.kn5`, `data/*.ini`, ksAnim) | — | MK4 game mod; MIT field covers repo code, model is a game-mod export | **Game-rip-Rejected** for this project (MK4, game mod, not GLB) |

Trees with **zero GLB/glTF** (MK-relevant names checked, all image/site repos): `huseinz/mk3supra`
(98 paths: Flask site, CSS, brochure JPG placeholders, PDFs — no model), `Kambal07/ToyotaSupra`
(PNGs named `A40A50.png`/`A60.png`/`A70.png` — images, not models), `Sidaddy09/supra-mk`
(`supra mk1.jpg`, `mk2.jpg`, `mk3.jpg` photos + one HTML page), `iskaRRR/PWA` (`mk5.png`),
`omkar-shinde7031/Toyota-Supra-Edition-Project` (PNG/JPG/MP4 + fonts), `temaantonov11/ToyotaSupraPage`
(3 tiny HTML + JS), `aryadevipraviz/-ToyotaSupra` (1 HTML), `ElMyloso` excepted above,
`zidanpasya16-design/*` (Android/Gradle shells; `SupraDrivingSimulator` tree API → HTTP 409 empty),
`supraatechnology-hub/supraa-showroom-*` (interior-visualisation SaaS, no car model),
plus head-unit/HUD/language repos (`Sq00ky`, `OBDb`, `FarazzShaikh`, …) with no model files.

**GitHub verdict: no MK1/MK2/MK3 GLB with a redistributable license exists in the searched
repos. The only MK1–MK3-adjacent direct GLB (`ElMyloso`) is a mislabelled MK4 NC-SA game-based file.**

### 3.3 Wikimedia Commons — `filetype:model` / 3D search

API (`commons.wikimedia.org/w/api.php`, `generator=search`, namespace 6) — all **0 hits**:

- `"Toyota Supra" filetype:model`, `"Celica Supra" filetype:model`, `"Supra" filetype:model`,
  `supra filetype:model`, `Celica XX filetype:model`, `Toyota Celica Supra glb`, `Toyota Supra glb`,
  `Toyota Supra gltf` → 0 pages each (first batch).
- Re-query this session after HTTP 429 rate-limiting on a burst: `Supra filetype:model` →
  `{"batchcomplete":""}` (0 hits, confirmed).
- Control check: `list=allimages&aiprefix=Toyota Supra&ailimit=50` → 50 files, **all `image/jpeg`**
  (photographs). No `.glb`/`.gltf`/3D mime type appears in any Supra/Celica result.

**Wikimedia verdict: Unverified/absent — Commons holds Supra photographs only; no 3D model file.**

### 3.4 Web search — raw filenames, mirrors, marketplaces

Queries run (this session): `"supra-mk3.glb" OR "a70-supra.glb" OR "celica-supra.glb" github`,
`"toyota-supra" glb github raw mk3 OR a70 OR celica`, `"supra-mk3.glb" OR "mk3-supra.glb" OR "a70.glb"`,
`"celica-supra.glb" OR "celica-supra-xx" glb`, `"Toyota Supra A70" "GLB" download free`,
`site:github.com supra glb … .glb`, `site:raw.githubusercontent.com glb`, MK1/MK2-specific
(`1978/1979/A40`, `MK2/A60 glb download free`), `poly.pizza OR opengameart … CC0` (Poly Pizza
returned a Cloudflare challenge to curl; search index shows no Supra-specific model there —
generic Quaternius cars only).

Results: **no raw filename (`supra-mk3.glb`, `a70-supra.glb`, `celica-supra.glb`, …) resolves to
any hosted file.** Everything surfaced was already-known Sketchfab listings, paid marketplaces
(CGTrader A70 print model $20 / AiMOps19 resale; 3DExport A60 $5.50; 3DModels.org A70
Royalty-Free paid, §2.3; TurboSquid Celica Supra 1984 $80–$159), print-model sites
(MakerWorld MK3 collection / MK2 A60 STL — 403/account models, STL pipeline), or game-mod
dumps (VOSAN “Toyota Supra MK3 A70 — Unecrypted”, 53 MB `.kn5` — **Game-rip-Rejected** class).
One mirror was checked end-to-end: Polyzon `sf-16ab211659114ad1bf45095a67c0d325` = SpatialNeglect
“Toyota Supra”, API license **CC-BY-NC** (“Author must be credited. No commercial use.”),
download → HTTP 401 — a mirror grants no rights beyond the original NC term (**NC-No**).

### 3.5 Sketchfab — re-verification of download endpoints (all unauthenticated)

`GET https://api.sketchfab.com/v3/models/<uid>/download` for **nine** UIDs this session
(2026-12-09 12:04–12:09 GMT) — identical result every time:

```
HTTP/2 401   content-type: application/json   content-length: 58
www-authenticate: Token
{"detail":"Authentication credentials were not provided."}
```

| UID | Model (creator) | API license (verbatim label) | `isDownloadable` | Download endpoint |
|---|---|---|---|---|
| `b87e197f1b8e4b0da81da6d7f8f5655a` | Toyota Celica Supra XX (Пень) | CC Attribution | true | **401** |
| `f5f49c272f8f4b6a8b49bde5b412af26` | Toyota Celica Supra (Victor Faria) | CC Attribution | true | **401** |
| `710e8b6748f249b2b6349cb555386811` | Toyota Supra A70 Liftback (Nieve5677) | CC Attribution | true | **401** |
| `f3cb2d62134144c6b8bec82514f97d08` | 1987 Toyota Supra Turbo (tonielpro520) | CC Attribution | true | **401** |
| `a46862525101481c9bed6c4e11900aae` | Toyota Supra Mk3 (Nieve5677) | CC Attribution | true | **401** |
| `e1ec5fd99278423ea7c52bc5cf813a8d` | 1993 Toyota Supra / “A70” (chrissantana6779) | CC Attribution | true | **401** |
| `59c5ebaf5cfe4f3fac51f7442a032282` | TOYOTA SUPRA VICE 1985 (duczoey) | Free Standard | true | **401** |
| `487ecf224d92486899012c7141f59dce` | Toyota Supra A70 MK3 (AiMOps19) | `{}` none | **false** | **401** |
| `9796d6e13a4140ceae906e6296ad4015` | Toyota Celica Supra (Xerdess) | `{}` none | **false** | **401** |
| `16ab211659114ad1bf45095a67c0d325` | Toyota Supra (SpatialNeglect, via Polyzon) | CC Attribution-NonCommercial | true | **401** |

CC-BY verbatim (all CC-BY rows): label `CC Attribution`, fullName `Creative Commons Attribution`,
requirements `Author must be credited. Commercial use is allowed.`,
url `http://creativecommons.org/licenses/by/4.0/`.
Free Standard verbatim (duczoey): label/fullName `Free Standard`, requirements
`Under basic restrictions, use worldwide, on all types of media, commercially or not, and in all types of derivative works`,
url `https://sketchfab.com/licenses` — and that license page (via search extract; page is
JS-rendered to curl) states: *“You may not use the 3D asset in a way that allows others to use
or access the 3D asset as a stand-alone file (for instance, no sub-license or sale by…)”*.
Shipping a standalone GLB in a static site is precisely that use → **Free Standard = Unverified
for this project**, never relabel as CC-BY.

**Sketchfab verdict: licenses are real and permissive where CC-BY, but there is no
credential-free download path. “Best direct URL” for every Sketchfab candidate is therefore
the 401 endpoint above — i.e., none.**

---

## 4. Conclusion — best direct URL per generation

| Generation | Best direct (unauthenticated, curl-verifiable) GLB URL | Disposition |
|---|---|---|
| **MK1 A40/A50** | **None exists** — evidenced absence across BlenderKit (0), GitHub (`supra mk1` total 0), Wikimedia (`filetype:model` 0), Sketchfab downloadable search (0), and filename web search (0) | Do not invent, do not relabel MK2 models, do not use game rips. Original/commissioned model track required (outside “internet only” scope) |
| **MK2 A60** | **None exists unauthenticated.** Nearest: penb CC-BY Sketchfab (401) — requires a logged-in Sketchfab download in the acquisition phase, then visual A60 confirmation | Permitted CC-BY per publisher once obtained with account; Victor Faria 0.5 MB fallback |
| **MK3 A70** | **None exists unauthenticated.** Nearest: Nieve5677 A70 Liftback CC-BY (401), tonielpro520 1987 Turbo 5.2 MB CC-BY (401) | Permitted CC-BY per publisher once obtained with account; verify visually, keep credits; chrissantana6779 only with provenance caution |

Direct GLBs that *do* resolve unauthenticated this hunt — `ElMyloso/a-frame/models/toyotasupra.glb`
(MK4, CC-BY-NC-SA, CSR2-based) and `grimdeathr/models/supra.glb` (no license, no generation) —
are both **rejected** and neither is MK1, MK2, or MK3. Honesty over optimism: on the evidence
of 2026-12-09, the free internet offers **no directly downloadable, redistributable GLB for
Supra MK1, MK2, or MK3** — only logged-in CC-BY Sketchfab originals for MK2/MK3, and nothing
at all for MK1.
