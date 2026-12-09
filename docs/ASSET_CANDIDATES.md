# SUPRA — A LEGACY IN MOTION — Asset Candidates (research record)

- **Role:** AGENT 03 — Internet Asset Acquisition (research part only)
- **Date verified:** 2026-12-09
- **Scope of this file:** find *legally usable, actually downloadable* GLB/glTF models of the
  Toyota Supra generations, plus one CC0 HDRI and OFL font sources.
  **No large files were downloaded for this record.** Verification was `curl -I` (HEAD)
  plus a tiny range request (`curl -r 0-63` / `0-31`) to check magic bytes, and
  unauthenticated Sketchfab / GitHub / Poly Haven / Google Fonts APIs.
- **This file is not legal advice.** License labels are recorded verbatim from the
  publisher/API at check time. A publisher's CC license on Sketchfab establishes the
  *publisher's* terms; it is not independent proof of original authorship and does not
  clear Toyota manufacturer/trademark/design rights (see Limitations).

---

## 1. Bottom line (read this first)

| Generation | Best candidate found | Direct unauthenticated GLB URL verified? | Redistribution verdict |
|---|---|---|---|
| **MK1 A40/A50** (1978–81, Celica Supra / Celica XX 1st gen) | **None found** | No | **No redistributable GLB located — see §4.1 evidence. Do not invent one.** |
| **MK2 A60** (1981–86, Celica Supra / Celica XX 2nd gen) | Пень (@penb) “Toyota Celica Supra XX” — Sketchfab CC-BY, logged-in download only | No (Sketchfab API download = HTTP 401, needs Token/login) | **Permitted CC-BY per publisher** — generation ID is visual inference, medium confidence (§4.2) |
| **MK3 A70** (1986–93) | Nieve5677 “Toyota Supra A70 Liftback” — Sketchfab CC-BY, logged-in download only; lightweight alt: tonielpro520 “1987 Toyota Supra Turbo” | No (401) | **Permitted CC-BY per publisher**, provenance not stated in listing — verify visually after a logged-in download in the acquisition phase |
| **MK4 A80** (1993–2002) | **Martin Trafas “Toyota Supra MK IV (1994)” — CC-BY 4.0**, plus a confirmed downloadable CC-BY adaptation on GitHub | **Yes** — `toyota-a80-supra.glb` on `aiden-jang/portfolio` (HTTP 200, glTF magic verified) | **Permitted CC-BY (attribution + adaptation notice required)** |
| **MK5 A90/GR Supra** (2019– ) | **Jiaxing (@saitoyang) “Toyota Supra” — CC-BY 4.0** (modified from thelightning, also CC-BY), plus confirmed downloadable CC-BY adaptation on GitHub | **Yes** — `toyota-gr-supra.glb` on `aiden-jang/portfolio` (HTTP 200, glTF magic verified) | **Permitted CC-BY (double attribution required)** |
| HDRI (studio, car reflections) | Poly Haven **Studio Small 08**, 1K HDR (1,508,872 B) / 2K HDR (5,930,381 B) | **Yes** (HTTP 200, `#?RADIANCE` magic) | **Permitted CC0** |
| Fonts | Barlow Condensed, Space Grotesk, Inter, JetBrains Mono — google/fonts GitHub raw TTFs | **Yes**, all HTTP 200 | **Permitted OFL-1.1** (include OFL.txt) |

**Key platform finding (Sketchfab):** unauthenticated `GET https://api.sketchfab.com/v3/models/<uid>`
returns license metadata and (via `/v3/search`) archive sizes, but the file download endpoint
`GET https://api.sketchfab.com/v3/models/<uid>/download` returns
**HTTP 401, `content-type: application/json`, `www-authenticate: Token`** without an account token —
verified 2026-12-09 for Trafas (MK4), Jiaxing (MK5), Mona (MK3), Victor Faria (MK2),
penb (MK2), Nieve5677 (MK3) and lbrtwlk (MK5). Sketchfab web-UI download likewise requires a
logged-in account. That is why MK4/MK5 below rely on a GitHub-hosted, license-documented
adaptation for the *confirmed direct URL*, while MK2/MK3 Sketchfab originals still need a
logged-in download in the next phase.

Verdict labels used in this file:

- **Permitted CC-BY/CC0** — publisher license allows redistribution (with attribution for CC-BY);
  still preserve the exact credit strings in §4.
- **Unverified-Unclear-DoNotRedistribute** — license/provenance could not be established as a
  standalone-file redistribution right; do not ship it on the basis of this record.
- **Forbidden-ripped / Forbidden-risk** — listing itself states a game-derived base
  (CSR2, BeamNG mod export, Car Simulator 2, Midnight Rush top-down car, NFS-sourced, …),
  or a noncommercial term conflicts with use; rejected regardless of the Sketchfab label.

---

## 2. Verificationlog (direct URLs actually checked with curl)

Method: `curl -s -I` (and `-L` where needed) + range request for first bytes.
`glTF` magic = bytes `67 6c 54 46` (`glTF`, version 2). `#?RADIANCE` = Radiance HDR.

| URL | Status | Content-Type | Content-Length | Magic / note |
|---|---|---|---|---|
| `https://raw.githubusercontent.com/aiden-jang/portfolio/main/public/models/toyota-a80-supra.glb` | HTTP/2 200 | `application/octet-stream` | 26,584,004 | `glTF` v2 — CC-BY MK4 adaptation (§4.4) |
| `https://raw.githubusercontent.com/aiden-jang/portfolio/main/public/models/toyota-gr-supra.glb` | HTTP/2 200 | `application/octet-stream` | 27,451,472 | `glTF` v2 — CC-BY MK5 adaptation (§4.5) |
| `https://raw.githubusercontent.com/Vivekkk-1/3D-Models/main/Cars/toyota_supra_mk4_a80.glb` | HTTP/2 200 | `application/octet-stream` | 13,547,544 | `glTF` v2 — **rejected**, size-identical to temich CSR2 model (§5) |
| `https://raw.githubusercontent.com/RohitNivale/3D_Sports_Car/master/toyota_gr_supra_a90.glb` | HTTP/2 200 | `application/octet-stream` | 29,314,540 | `glTF` v2 — **unverified**, no license (§5) |
| `https://raw.githubusercontent.com/grimdeathr/models/main/supra.glb` | HTTP/2 200 | `application/octet-stream` | 12,067,300 | `glTF` v2 — **unverified**, no license/generation (§5) |
| `https://api.sketchfab.com/v3/models/<uid>/download` (7 uids checked) | HTTP/2 **401** | `application/json` | 58 | `www-authenticate: Token` — login/token required |
| `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_08_1k.hdr` | HTTP/2 200 | `application/octet-stream` | 1,508,872 | `#?RADIANCE` HDR (§6) |
| `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_08_2k.hdr` | HTTP/2 200 | `application/octet-stream` | 5,930,381 | `#?RADIANCE` HDR (§6) |
| `https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_01_1k.hdr` | HTTP/2 200 | `image/vnd.radiance` | 1,701,440 | `#?RADIANCE` HDR (§6 alt) |
| Font TTFs + OFL.txt files (§7) | HTTP/2 200 | `application/octet-stream` / `text/plain` | per-file in §7 | all seven checked |

GitHub API tree for `aiden-jang/portfolio` (2026-12-09) lists exactly:
`public/models/toyota-a80-supra.glb` — 26,584,004 B and
`public/models/toyota-gr-supra.glb` — 27,451,472 B, matching the HEAD content-lengths above.
That repo's own docs (`docs/model-licenses.md`, `docs/model-license-evidence.json`) state:
*“The source code's MIT license does not cover the car assets”* and record per-model
Sketchfab license evidence, archive SHA-256 and embedded attribution metadata.
GitHub repo license field is `NOASSERTION / Other` — i.e. the repo does **not** relicense
the cars; redistribution rights for the two Supras rest on the upstream Sketchfab CC-BY
licenses documented there and re-verified below via the Sketchfab API.

---

## 3. How candidates were searched

- Sketchfab public API: `GET /v3/models/<uid>` (license, author, downloadable flag, description)
  and `GET /v3/search?type=models&q=…&downloadable=true` (archive sizes incl. `archives.glb.size`).
  Queries included: `Toyota Supra`, `GR Supra`, `Toyota Supra MK4/A80/MK3/A70/MK5 A90`,
  `Celica Supra`, `Toyota Celica Supra XX`, `Supra A60`, `Supra A40`, `Supra MK1/MK2`,
  `MA46 Supra`, `Supra 1978`, `first generation Supra`, `1987 Toyota Supra Turbo`.
- Web search: Sketchfab pages, CGTrader (free + paid), TurboSquid, BlenderKit/Blendkit,
  Wikimedia Commons (API `filetype:model` search), Printables/Thingiverse STL listings.
- GitHub API: repo search (`toyota supra glb` → 0 repo hits) plus direct inspection of
  `aiden-jang/portfolio`, `Vivekkk-1/3D-Models`, `RohitNivale/3D_Sports_Car`, `grimdeathr/models`.
- Small Sketchfab thumbnails (JPEG, ≤63 KB) were fetched for MK2/MK3 candidates solely to
  eyeball generation cues (pop-up headlamps / wedge profile / A70 face). No model files were downloaded.

Sketchfab license verbatim strings returned by the API (used throughout §4):

- **CC-BY:** label `CC Attribution`, fullName `Creative Commons Attribution`,
  requirements `Author must be credited. Commercial use is allowed.`,
  url `http://creativecommons.org/licenses/by/4.0/`
- **CC-BY-NC:** label `CC Attribution-NonCommercial`, fullName `Creative Commons Attribution-NonCommercial`,
  requirements `Author must be credited. No commercial use.`,
  url `http://creativecommons.org/licenses/by-nc/4.0/`
- **CC-BY-NC-SA:** label `CC Attribution-NonCommercial-ShareAlike`,
  url `https://creativecommons.org/licenses/by-nc-sa/4.0/`

---

## 4. Candidates by generation

### 4.4 MK4 A80 — BEST (confirmed downloadable): Martin Trafas

| Field | Value |
|---|---|
| Title (Sketchfab) | “Toyota Supra MK IV (1994)” |
| Author | **Martin Trafas** (@TinoD2 on Sketchfab; archive credit line gives profile `https://sketchfab.com/Bexxie`) |
| Source URL | https://sketchfab.com/3d-models/toyota-supra-mk-iv-1994-eb9bb1eb41db431cb078088ae1ce45f8 |
| API evidence | `https://api.sketchfab.com/v3/models/eb9bb1eb41db431cb078088ae1ce45f8` — `isDownloadable: true`, 261,968 faces / 137.3k verts in listing (≈262k triangles) |
| License (verbatim) | `CC Attribution` / `Creative Commons Attribution` / “Author must be credited. Commercial use is allowed.” / http://creativecommons.org/licenses/by/4.0/ |
| Original archive size (Sketchfab search `archives.glb.size`) | 37,275,352 B (≈35.55 MiB) GLB; glTF archive 33,148,330 B |
| Direct download URL (verified, adaptation) | `https://raw.githubusercontent.com/aiden-jang/portfolio/main/public/models/toyota-a80-supra.glb` — HTTP 200, `application/octet-stream`, 26,584,004 B (25.35 MiB), `glTF` magic |
| Format | GLB (binary glTF), optimized adaptation: meshopt-compressed geometry + WebP textures, decoded vertex/triangle/texture pixels retained per evidence record |
| Redistribution verdict | **Permitted CC-BY** — attribute Trafas, link license, indicate adaptation. The `aiden-jang` evidence record (verified 2026-10-20) quotes the official archive `license.txt` and states listing/comments/archive checked with *no upstream game source declared*. That verifies the publisher license, not Toyota rights — see Limitations. |

Exact credit string (from the official archive `license.txt`, preserved in the evidence record):

> This work is based on "Toyota Supra MK IV (1994)" (https://sketchfab.com/3d-models/toyota-supra-mk-iv-1994-eb9bb1eb41db431cb078088ae1ce45f8) by Martin Trafas (https://sketchfab.com/Bexxie) licensed under CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)

Evidence-record hashes for the GitHub adaptation: reference (original GLB) 37,270,244 B,
optimized 26,584,004 B, asset SHA-256 `b5e491a42b392755102c4ef221a6cbc5cc11885ca46093190a0c555e3dbaa755`,
archive (zip) SHA-256 `bd871f952bd8530c5877275319e68b84e312f787c45716347245774081a96322`,
glTF validation 0 errors / 0 warnings. Sketchfab-original download still needs login (401);
the GitHub file is the practical confirmed-direct route, and CC-BY expressly permits
sharing adaptations under the same terms with attribution.

**Other MK4 CC-BY Sketchfab originals (login-gated backups, no direct URL verified):**

- Black Snow (@BlackSnow02), “Toyota Supra mk4”, uid `8bebdee25b774067929bb33e648533ac`,
  CC-BY 4.0 (same verbatim string), GLB archive 13,359,776 B (12.74 MiB), 226,718 faces,
  `isDownloadable: true`. No provenance statement in listing.
  https://sketchfab.com/3d-models/toyota-supra-mk4-8bebdee25b774067929bb33e648533ac
- nourelshaer (@nourelshaer), “Toyota supra mk4”, uid `d7b6008cedc643069700e492a4135c07`,
  CC-BY 4.0, GLB archive **6,053,252 B (5.77 MiB)** — smallest credible MK4 GLB found,
  200,866 faces, “made by blender … can be used in unity or any 3dengine”.
  https://sketchfab.com/3d-models/toyota-supra-mk4-d7b6008cedc643069700e492a4135c07
- Ilya (@delovoy_ilyxa), “Toyota Supra” = **A80 Mk IV** per its own description/tags
  (`a80`, `mk4`), uid `841a4ba03252425ba8281f88a20ef6ce`, CC-BY 4.0,
  GLB archive 1,343,792 B, 27,524 faces (explicitly *low-poly* — quality tradeoff).
  https://sketchfab.com/3d-models/toyota-supra-841a4ba03252425ba8281f88a20ef6ce
- Mike Farrant (@MikeFarrant), “Toyota Supra MK4 (LowPoly)”, uid `36e53ad2f8f04e819baf5519dcb1bf7a`,
  CC-BY 4.0, 28.1k triangles, 4096² material slot, PBR. GLB archive size not in the
  search pages sampled; login-gated. (Listing-level candidate only.)

### 4.5 MK5 A90 / GR Supra — BEST (confirmed downloadable): Jiaxing (+ thelightning upstream)

| Field | Value |
|---|---|
| Title (Sketchfab) | “Toyota Supra” (GR Supra A90; description: *“Modified Supra model from thelightning. Fixed bugs, changed textures, remodeled some parts.”*) |
| Author | **Jiaxing** (@saitoyang), **crediting thelightning** (@thelightning) as upstream creator |
| Source URL | https://sketchfab.com/3d-models/toyota-supra-b7616ec43ecf4ffd8ed810d94f15eea6 |
| Upstream source | https://sketchfab.com/3d-models/toyota-gr-supra-9231f2d5e71a43dd87603dc0b339d99d — “Toyota GR Supra” by thelightning, also **CC-BY 4.0** (API-verified 2026-12-09: `CC Attribution`, commercial use allowed, `isDownloadable: true`) |
| API evidence | `https://api.sketchfab.com/v3/models/b7616ec43ecf4ffd8ed810d94f15eea6` — 1,443,866 faces (listing ≈1.4M triangles / 757.9k verts) |
| License (verbatim) | `CC Attribution` / `Creative Commons Attribution` / “Author must be credited. Commercial use is allowed.” / http://creativecommons.org/licenses/by/4.0/ (both Jiaxing listing and thelightning upstream) |
| Original archive size | Jiaxing GLB 56,835,680 B (54.20 MiB); thelightning GLB 57,545,140 B (54.88 MiB) |
| Direct download URL (verified, adaptation) | `https://raw.githubusercontent.com/aiden-jang/portfolio/main/public/models/toyota-gr-supra.glb` — HTTP 200, `application/octet-stream`, 27,451,472 B (26.18 MiB), `glTF` magic |
| Format | GLB, optimized adaptation (meshopt/WebP, pixels/materials/hierarchy retained; 1,443,662 triangles in evidence record) |
| Redistribution verdict | **Permitted CC-BY** — **double attribution**: Jiaxing *and* credit upstream thelightning, link both sources + license, indicate adaptation. Provenance caveat as for MK4: publisher licenses verified, original authorship/Toyota rights not independently cleared. |

Exact credit string (official archive `license.txt`, preserved in evidence record):

> This work is based on "Toyota Supra" (https://sketchfab.com/3d-models/toyota-supra-b7616ec43ecf4ffd8ed810d94f15eea6) by Jiaxing (https://sketchfab.com/saitoyang) licensed under CC-BY-4.0 (http://creativecommons.org/licenses/by/4.0/)

Evidence-record hashes: reference 56,826,588 B, optimized 27,451,472 B,
asset SHA-256 `2911f40989b41f9b482b31d2b54e6d93a92641bc95a20fd4e765ce3a30de64a7`,
glTF validation 0 errors / 0 warnings; both listing licenses checked (record dated 2026-10-22).

**Other MK5 CC-BY Sketchfab originals (login-gated backups):**

- thelightning (@thelightning), “Toyota GR Supra”, uid `9231f2d5e71a43dd87603dc0b339d99d`,
  CC-BY 4.0, GLB 57,545,140 B, 1,443,778 faces. The unmodified upstream of Jiaxing's model.
  https://sketchfab.com/3d-models/toyota-gr-supra-9231f2d5e71a43dd87603dc0b339d99d
- lbrtwlk (@lbrtwlk), “Toyota Supra MK5 A90”, uid `30528ef37af844919074498f979b9515`,
  CC-BY 4.0, GLB 29,671,284 B (28.30 MiB), 857,092 faces, “Including detailed interior. Car is ready for rig.”
  https://sketchfab.com/3d-models/toyota-supra-mk5-a90-30528ef37af844919074498f979b9515
- 3dmodels.cars (@3dcarsmodels), “Toyota GR Supra”, uid `86f609515557438e93bd3c6145ef99ca`,
  CC-BY 4.0, GLB 26,459,764 B, 626,183 faces, “Ready to use in games. Includes Highly detailed Interior.”
  https://sketchfab.com/3d-models/toyota-gr-supra-86f609515557438e93bd3c6145ef99ca

### 4.3 MK3 A70 — best Sketchfab CC-BY (login-gated; no direct URL found)

| Field | Primary candidate | Lightweight alternative |
|---|---|---|
| Title | “Toyota Supra A70 Liftback” | “1987 Toyota Supra Turbo” (= A70, 1987) |
| Author | **Nieve5677** (@niev) | **tonielpro520** (@tonielpro520) |
| Source URL | https://sketchfab.com/3d-models/toyota-supra-a70-liftback-710e8b6748f249b2b6349cb555386811 | https://sketchfab.com/3d-models/1987-toyota-supra-turbo-f3cb2d62134144c6b8bec82514f97d08 |
| UID | `710e8b6748f249b2b6349cb555386811` | `f3cb2d62134144c6b8bec82514f97d08` |
| License (verbatim) | `CC Attribution` / “Author must be credited. Commercial use is allowed.” / http://creativecommons.org/licenses/by/4.0/ | same CC-BY 4.0 string |
| GLB archive size | 32,144,580 B (30.66 MiB); glTF archive 13,102,585 B | **5,221,252 B (4.98 MiB)**; glTF archive 2,906,715 B |
| Faces / verts | 989,363 / 591,218 | 78,879 / 44.2k |
| Downloadable? | `isDownloadable: true` (API); download endpoint HTTP 401 unauthenticated | same |
| Listing provenance | **None stated** (empty description, no tags) | Minimal (“1987 Toyota Supra Turbo”, reference image link) |
| Generation check | Thumbnail (fetched this research): front view with closed pop-ups, A70 face/grille, “TOYOTA” lettering — consistent with A70 | Title year 1987 is within A70 production (1986–93); thumbnail not separately classified |
| Verdict | **Permitted CC-BY per publisher** — but provenance unstated, so acquisition phase must visually verify shape/interior and keep the credit. No game-derived base is declared. | Same verdict; preferable if web weight matters more than poly detail. |

Second Nieve5677 MK3: “Toyota Supra Mk3”, uid `a46862525101481c9bed6c4e11900aae`,
CC-BY 4.0, GLB archive 18,999,776 B (18.12 MiB, from search response `archives.glb.size`),
547,453 faces, empty description.
https://sketchfab.com/3d-models/toyota-supra-mk3-a46862525101481c9bed6c4e11900aae

**Rejected MK3 candidates (do not use on this record):**

- Mona x Supercars (@Car2022), “Toyota Supra 2.5 GT Twin Turbo (A70)”,
  uid `6d002956a62a4e1085c6aab41b088ab1`, CC-BY 4.0, GLB 14,869,488 B, 97,987 faces —
  **Forbidden-risk**: description states *“Based on a Midnight Rush 6 top down car.”*
  A game-derived base with no evidence of underlying permission; the publisher CC-BY
  label does not clear it. Thumbnail confirms A70 shape, which makes the trap easy to miss.
- SIU Car Garage (@Game_mode), “1988 Toyota Supra 3.0GT Turbo A (MA70)”,
  uid `7d71e560080c4d9489ef93957fed2104`, **CC-BY-NC 4.0** (“Author must be credited. No commercial use.”),
  GLB 2,671,588 B — **Unverified-Unclear for this project** (noncommercial-only term;
  listing text is written around Need-for-Speed game appearances).

### 4.2 MK2 A60 — best Sketchfab CC-BY (login-gated; generation = visual inference)

Naming caution: “Celica Supra” was sold in both generations and “Celica XX” was the Japanese
name for **both** MK1 A40/A50 (1978–81) and MK2 A60 (1981–86, second-generation Celica XX).
Neither listing below states a chassis code, so generation was judged from the fetched
thumbnails (angular wedge nose, closed pop-up lamps, liftback) — **medium confidence, must be
eyeballed in the viewer during acquisition before labelling anything “MK2” in the UI.**

| Field | Primary candidate | Lightweight alternative |
|---|---|---|
| Title | “Toyota Celica Supra XX” | “Toyota Celica Supra” |
| Author | **Пень** (@penb) | **Victor Faria** (@IamBiscoito) |
| Source URL | https://sketchfab.com/3d-models/toyota-celica-supra-xx-b87e197f1b8e4b0da81da6d7f8f5655a | https://sketchfab.com/3d-models/toyota-celica-supra-f5f49c272f8f4b6a8b49bde5b412af26 |
| UID | `b87e197f1b8e4b0da81da6d7f8f5655a` | `f5f49c272f8f4b6a8b49bde5b412af26` |
| License (verbatim) | `CC Attribution` / “Author must be credited. Commercial use is allowed.” / http://creativecommons.org/licenses/by/4.0/ | same CC-BY 4.0 string |
| GLB archive size | 23,150,424 B (22.08 MiB) — texture-heavy | **525,952 B (0.50 MiB)** — very light |
| Faces / verts | 22,132 / 11,983 | 7,306 / 5,312 |
| Listing provenance | *“Low-poly Toyota Celica Supra XX developed as a university project. SOFTWARE: Blender, RizomUV, Substance 3D Painter.”* — strongest stated provenance of any MK1/MK2 candidate | None stated (empty description) |
| Thumbnail check | Silver side profile, fender mirrors (pre-1983 Japanese-spec cue), wedge/pop-up A60-consistent | Red wedge coupe, pop-up-consistent front — A60-consistent, cruder |
| Verdict | **Permitted CC-BY per publisher** (generation medium-confidence) | **Permitted CC-BY per publisher** (generation medium-confidence; quality low) |

Other-source MK2 note (not a GLB candidate): Printables “Toyota Celica Supra MK2 Wall-mounted”
by MehTechArt is a *wall-art STL remix* (origin: whega's Thingiverse model) with a separate
commercial licence offered via Cults3D — wrong form factor (relief sculpture, STL) and licence
not verified here; rejected for this project. CGTrader's paid “Toyota Celica XX 2800GT — Supra MKII”
by Lowbudgeter ($15.45, royalty-free, GLTF listed 29 MB) is a purchase-gated alternative —
see §5, not a free redistributable file.

### 4.1 MK1 A40/A50 — NO confirmed redistributable GLB found

This is stated plainly because it is true on the evidence gathered 2026-12-09:

- Sketchfab API search (`downloadable=true`): `Supra A40` → **0 results**;
  `Supra MK1` → **0**; `Toyota Supra MK1` → **0**; `MA46 Supra` → **0**;
  `Supra A50` → **0**; `first generation Supra` → **0**; `Celica Supra 1979` → **0**;
  `Toyota Supra 1980` → **0**. `Supra 1978` returned only MK4/MK5-era models.
  The two “Celica Supra / Celica XX” CC-BY models in §4.2 are wedge/pop-up cars that
  read as A60; neither claims A40/A50, and neither was counted as MK1.
- CGTrader: the only “MK1” hit is a paid **keychain** STL/OBJ/SKP/DXF ($3.99) — not a
  full-car GLB and not redistributable as a project asset.
- Wikimedia Commons API: `srsearch="Toyota Supra" filetype:model` → **0 hits**
  (Commons Supra holdings are photographs; the `Supra glb` text hits are false positives
  in unrelated PDFs). Useful photos, no 3D model.
- GitHub repo search for Supra GLBs surfaced no MK1 model at all (§5 lists what it did surface).

**Verdict for MK1: Unverified-Unclear — in fact, absent.** Options for the acquisition phase,
in order of licence cleanliness: (1) commission / model an original A40/A50, (2) ask a
Sketchfab creator of a Celica-Supra model to confirm generation + license in writing,
(3) keep searching non-Sketchfab CC sources. Do **not** relabel the §4.2 A60-consistent
models as MK1, and do not ship a game-ripped MK1 (e.g. from a racing-game asset dump)
to fill the slot.

---

## 5. Rejected and unverified sources (checked, do not use on this record)

### GitHub GLB repos — direct files exist, rights do not

| Repo / file | Verified direct URL facts | Why rejected |
|---|---|---|
| `Vivekkk-1/3D-Models` — `Cars/toyota_supra_mk4_a80.glb` | HTTP 200, 13,547,544 B, `glTF` magic. Repo license field: BSL-1.0; README: *“Please verify the license of each model before commercial or public use. I do not claim ownership of these assets; this repo serves as a personal collection”*, thanks “creators on Sketchfab”. | **Forbidden-risk.** File size is byte-identical to temich's Sketchfab GLB archive (13,547,544 B) — temich's listing states *“Based on CSR2 model … NOT FOR COMMERCIAL USE!”* under **CC-BY-NC**. The repo disclaims ownership; its BSL-1.0 field cannot license someone else's CSR2-based model. |
| `RohitNivale/3D_Sports_Car` — `toyota_gr_supra_a90.glb` | HTTP 200, 29,314,540 B, `glTF` magic. No repo license (`license: None`), no README. | **Unverified-Unclear-DoNotRedistribute.** No author, source or license anywhere in the repo. |
| `grimdeathr/models` — `supra.glb` | HTTP 200, 12,067,300 B, `glTF` magic. No license, no README, generation unstated. | **Unverified-Unclear-DoNotRedistribute.** |

### Sketchfab game-derived / noncommercial listings (publisher label ≠ clearance)

- **temich** “TOYOTA SUPRA MK4 (A80)” — *“Based on CSR2 model + some tuning stuff. NOT FOR COMMERCIAL USE!”*, CC-BY-NC 4.0. **Forbidden-risk** (see above; this is the model mirrored by Vivekkk-1).
- **Ddiaz Design** Supras (e.g. “2020 LB★WORKS TOYOTA SUPRA (A90) ver.2”, “1994 Toyota Supra MK IV Bomex”) — listings state *“Based on a CSR2 3d model”*, licensed **CC-BY-NC-SA 4.0**. **Forbidden-risk** for redistribution here (game base + NC + ShareAlike).
- **Jean Wally's™** “Toyota Supra Mk4 Supra 1997” — *“This car is the one from CAR SIMULATOR 2”*, publisher CC-BY. **Forbidden-risk**: self-declared game source.
- **BHP3D** “1998 Toyota Supra” — *“exported from a BeamNG mod. Credits: StivgGames: model…”*, publisher CC-BY. **Unverified/Forbidden-risk**: a game-mod export; upstream game-mod permission is not established by the uploader's CC label.
- **SIU Car Garage** Supras — CC-BY-NC 4.0, descriptions framed around NFS appearances. **Unverified-Unclear** (NC term + game framing).
- **vecarz** “ToyotaGR Supra GT300” (CC-BY label) — the `aiden-jang` review explicitly *excludes* a Supra GT300 because the credited builder's source uses Sketchfab **Free Standard** (restricts standalone-file access) and identifies an unlinked downloaded base model. **Unverified-Unclear-DoNotRedistribute** based on a reupload label alone. (Sketchfab “Free Standard” is a platform terms tier, not a Creative Commons license.)
- Popular CC-BY-**NC** originals (Lexyc16 A80 1993, Pooya_dh MK4 1997, SpatialNeglect, 0verly GR Supra, etc.) are **not plain CC-BY** — usable only if the project is strictly noncommercial *and* attribution is kept; recorded here as **Unverified-Unclear for unrestricted redistribution**, not as recommended candidates.

### Other marketplaces checked — no confirmed free redistributable GLB

- **BlenderKit / Blendkit:** “Toyota supra (2021)” by Jayrenn Reeve — Free tier, *Royalty free* license, 51.4 MiB, 347,714 polys, delivered as `.blend` via the BlenderKit addon/account; “Car_Toyota Supra Mk4” by Reza Yousefi — **Full Plan** (paid subscription), *Royalty free*, 8.7 MiB `.blend`. No direct GLB URL exists to verify; “royalty-free” marketplace terms are not CC and do not grant standalone source-file redistribution. **Unverified-Unclear-DoNotRedistribute** (would need the BlenderKit licence text + a permitted export route).
- **CGTrader (free listings):** rogerharsh “Toyota Supra Mk4 3D” — Free, **Editorial License (no AI)**, native `.blend` 64.7 MB, GLTF exchange listed 47.2 MB (2,261,462 polys); hooman-belly “TOYOTA SUPRA 1993” — Free/Royalty Free but formats are STL/OBJ/SKP/BIP (no GLB); manimahin83 MK4 — Free/Royalty Free `.blend`/FBX only; blendus3d “Toyota Supra GR Detailed” — Free/Royalty Free, GLTF listed 129 MB. All require a CGTrader account download; editorial/royalty-free marketplace terms do not equal a right to redistribute the source file in this repo. **Unverified-Unclear-DoNotRedistribute.** Paid CGTrader alternatives exist (e.g. Lowbudgeter Celica XX MKII $15.45 with GLB; blendart A60/A70 royalty-free packs) — purchasing would still not make the *file* redistributable without the seller's terms saying so.
- **TurboSquid:** 334 Supra listings, overwhelmingly paid; sampled paid listings carry Standard-license editorial restrictions for Toyota IP (e.g. A90 Liberty Walk, $38, *“brands Toyota … must be used under editorial use restrictions”*). No free GLB with redistribution rights was confirmed. **No candidate.**
- **Wikimedia Commons:** photographs only for Supra (see §4.1). No GLB/glTF model file found (`filetype:model` = 0 hits).

---

## 6. HDRI — Poly Haven CC0 studio environment (verified)

Poly Haven assets are published under **CC0** (asset pages show “CC0 License”;
license page: https://polyhaven.com/license — “CC0 means absolute freedom”).
Attribution is not required. API (needs a `User-Agent` header; bare requests get HTTP 403):
`https://api.polyhaven.com/files/<id>` and `https://api.polyhaven.com/info/<id>`.

**Recommended (small variant): “Studio Small 08” by Sergej Majboroda**
— *“soft, low-contrast indoor studio lighting with large softboxes and octabox highlights,
neutral tone and even wraparound illumination”* — even wrap is kind to car paint and glazing.

| Variant | Direct URL | Size (API + HEAD agree) | MD5 (API) |
|---|---|---|---|
| **1K HDR (primary, smallest)** | https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_08_1k.hdr | **1,508,872 B (1.44 MiB)**, HTTP 200, `#?RADIANCE` | `de3ba64222895aca876b1d1c2e0cf81a` |
| 2K HDR (quality upgrade) | https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_08_2k.hdr | 5,930,381 B (5.66 MiB), HTTP 200, `#?RADIANCE` | `18571cc63a24b0b7b9e9e7c909b3e8ee` |
| 1K EXR (smallest bytes; needs EXR loader) | https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/1k/studio_small_08_1k.exr | 1,033,507 B (0.99 MiB), HTTP 200 | `40d8c35ba3ee4e150899fbbdf3e3fddb` |

Asset page: https://polyhaven.com/a/studio_small_08 ·
Files API: https://api.polyhaven.com/files/studio_small_08 · Info API: https://api.polyhaven.com/info/studio_small_08

**Higher-contrast alternative: “Studio Small 01” by Greg Zaal**
— *“bright bare lamps producing hard speculars, white cyc fill, dark curtains”* — hard strip
speculars read very “studio car shoot”, at the cost of harsher reflections.

| Variant | Direct URL | Size |
|---|---|---|
| 1K HDR | https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/studio_small_01_1k.hdr | 1,701,440 B (1.62 MiB), HTTP 200 `image/vnd.radiance`, MD5 `d53167ca2993398293869a3a0a88910b` |
| 2K HDR | https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_01_2k.hdr | 6,730,854 B, MD5 `6a3be666f6fa9a0afca7a621cda55b29` |
| 1K EXR | https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/1k/studio_small_01_1k.exr | 1,492,461 B, MD5 `067c38b8f8e144295bb2f48175f5ba05` |

Asset page: https://polyhaven.com/a/studio_small_01

Also verified in the same API shape (not primary): `studio_small_09` (Sergej Majboroda;
1K HDR 1,615,248 B), `studio_small_03` (Greg Zaal; 1K HDR 1,686,299 B),
`photo_studio_01` (Sergej Majboroda; 1K HDR 1,597,273 B).
For three.js: `.hdr` → `RGBELoader` (+ `PMREMGenerator`); `.exr` → `EXRLoader`.
Start with Studio Small 08 **1K HDR** for load weight; keep 2K HDR as the quality fallback.

---

## 7. Fonts — OFL-1.1, google/fonts GitHub (all verified HTTP 200)

Source repo: `google/fonts` (`ofl/<family>/`). All four families are licensed under the
**SIL Open Font License 1.1** — redistribution permitted provided the OFL.txt travels with
the fonts (and the font names/reserved-name conditions in that text are respected);
do not sell the font files standalone. Copyright lines below are verbatim from each OFL.txt.

| Family | File (raw GitHub URL) | Size (HEAD) | OFL.txt |
|---|---|---|---|
| **Barlow Condensed** (static weights) | Regular: https://raw.githubusercontent.com/google/fonts/main/ofl/barlowcondensed/BarlowCondensed-Regular.ttf | 102,480 B | https://raw.githubusercontent.com/google/fonts/main/ofl/barlowcondensed/OFL.txt |
| | Medium: …/BarlowCondensed-Medium.ttf | 103,360 B | |
| | SemiBold: …/BarlowCondensed-SemiBold.ttf | 109,428 B | |
| | Bold: …/BarlowCondensed-Bold.ttf | 109,912 B | |
| | (Full family dir: Thin→Black, italics ≈100–113 KB each) | | |
| **Space Grotesk** (variable wght) | https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/SpaceGrotesk%5Bwght%5D.ttf | 136,676 B | https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/OFL.txt |
| **Inter** (variable opsz+wght) | https://raw.githubusercontent.com/google/fonts/main/ofl/inter/Inter%5Bopsz%2Cwght%5D.ttf | 876,576 B (full variable font — consider subsetting/instancing in build) | https://raw.githubusercontent.com/google/fonts/main/ofl/inter/OFL.txt |
| **JetBrains Mono** (variable wght) | https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf | 187,208 B | https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/OFL.txt |

Full raw base for the table: `https://raw.githubusercontent.com/google/fonts/main/ofl/<family>/<file>`
(Barlow files listed with `…` expand to that base; bracketed variable-font filenames are
percent-encoded as `%5B`/`%5D`/`%2C` in the URLs above — the GitHub API `download_url` values).

OFL copyright headers (verbatim, first lines):

- Barlow Condensed: `Copyright 2017 The Barlow Project Authors (https://github.com/jpt/barlow)` — *“This Font Software is licensed under the SIL Open Font License, Version 1.1.”*
- Space Grotesk: `Copyright 2020 The Space Grotesk Project Authors (https://github.com/floriankarsten/space-grotesk)` — OFL 1.1
- Inter: `Copyright 2020 The Inter Project Authors (https://github.com/rsms/inter)` — OFL 1.1
- JetBrains Mono: `Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)` — OFL 1.1

Italic variable files also exist in the same directories where listed in §2 research
(`Inter-Italic[opsz,wght].ttf` 906,596 B; `JetBrainsMono-Italic[wght].ttf` 191,556 B) — same OFL.

---

## 8. Limitations and next-phase notes

1. **Publisher license ≠ provenance proof.** For every Sketchfab CC-BY model above, what was
   verified is the *listing/API license and the archive license.txt* (for MK4/MK5, via the
   `aiden-jang` evidence record). As that record itself puts it: this “verifies the publisher
   license, not independent proof of authorship or clearance of manufacturer rights.”
   Toyota vehicle-design/trademark rights are not granted by any creator CC label.
   Keep this project's branding editorial/descriptive and keep the credits file.
2. **No account was created and no model file was downloaded in this phase** (per task scope:
   HEAD + ≤64-byte ranges + small thumbnails only). Sketchfab CC-BY originals for MK2/MK3
   (and pristine MK4/MK5 originals, if preferred over the GitHub adaptations) require a
   logged-in download; the acquisition phase should pull them via the account UI/API token,
   then visually confirm generation, scale (meters), normals/materials and interior/exterior
   completeness before committing. MK2 generation IDs in particular are **visual inferences**.
3. **File weight.** Even the optimized MK4 (25.35 MiB) and MK5 (26.18 MiB) GitHub GLBs, and
   the 22–31 MiB Sketchfab MK2/MK3 originals, are far too heavy to ship raw on the web.
   Budget a build step (meshopt/Draco, texture downscale/WebP-KTX2, LOD) — any such
   processing is an adaptation: keep the CC-BY attribution + “adapted from …” notice with
   the asset, per §4 credit strings.
4. **MK1 remains an open hole** (§4.1). Filling it requires an original/commissioned model
   or a newly-found CC source — not a racing-game rip.
5. **Date sensitivity.** Sketchfab licenses, archive sizes and GitHub contents were live-checked
   2026-12-09; re-run the §2 HEAD/API checks at acquisition time (creators can re-license or
   delist, and the `aiden-jang` optimize-and-host record may update its hashes).
6. Poly Haven API answered HTTP 403 to header-less clients; scripts must send a User-Agent.
   HDRI sizes/MD5s above are from `api.polyhaven.com/files/<id>` and matched HEAD content-lengths.

### Recommended acquisition order for the next phase

1. **MK4:** download `toyota-a80-supra.glb` (GitHub adaptation, verified) — or the Trafas
   Sketchfab original (37.3 MB) via logged-in account if a pristine source is preferred.
2. **MK5:** download `toyota-gr-supra.glb` (GitHub adaptation, verified) with double credit.
3. **MK3:** logged-in Sketchfab download — Nieve5677 A70 Liftback (quality) or tonielpro520
   1987 Turbo (5.0 MB, weight). Visually verify; do not use the Mona/Midnight-Rush model.
4. **MK2:** logged-in Sketchfab download — penb Celica Supra XX (stated university project),
   visually confirm A60 vs A40 before labelling. Victor Faria (0.5 MB) as lightweight fallback.
5. **MK1:** commission/original-model track; no downloadable redistributable GLB found.
6. **HDRI:** Studio Small 08 1K HDR (1.44 MiB) primary; 2K HDR fallback.
7. **Fonts:** copy the §7 TTFs + each family's OFL.txt into the project's font directory.
