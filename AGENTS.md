# AGENTS.md — SUPRA: A Legacy in Motion

Master orchestrator: Agent 01 (Creative Director). This file is the shared contract.

## Hard rules (all agents)
- Static site only: HTML5 + CSS3 + vanilla JS modules + Three.js + GSAP (+Lenis). No backend/DB/login/paid APIs.
- Never invent specifications. Every figure keeps market + model-year/production + engine + trim labels and its printed unit (hp ≠ PS ≠ DIN hp).
- Never use game-ripped models (Forza/GTA/CSR2 etc.), unlicensed assets, or unrelated cars presented as a Supra generation.
- Only modify your owned files (see docs/AGENT_ASSIGNMENTS.md). Core files are integrated by Agent 01 only.
- Report: implemented features · modified files · actual test results · integration needs · known limitations.
- Never claim a test passed unless it was run. Never fake loading progress — the preloader tracks fonts, poster decode and model download.

## Ownership
| Area | Owner |
|---|---|
| index.html, integration, final QA | Agent 01 |
| docs/AUTOMOTIVE_SOURCES.md, docs/research-data.json | Agent 02 |
| docs/ASSET_CANDIDATES.md, docs/ASSET_MANIFEST.json | Agent 03 |
| src/three/* | Agent 01 (04+05 workstream executed by master) |
| src/animation/*, kinetic type | Agent 01 (06+07) |
| styles/*, semantic HTML | Agent 01 (08) |
| Images/gallery pipeline | Agent 01 (09) + scripts/download-assets.mjs |
| Responsive/adaptive quality | Agent 01 (10+11) |
| tests/*, artifacts/* | Agent 12 workstream (master-executed, see IMPLEMENTATION_STATUS) |
| Visual review | Agent 13 (independent inspection of screenshots) |
| SEO/release | Agent 01 (14) |

## Commands
`npm install && npm run dev` · `npm run build` · `npm run preview` · `npm run test` · `npm run test:e2e` · `npm run test:visual` · `npm run assets:validate` · `npm run quality:score`
