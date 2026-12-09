# SUPRA — A LEGACY IN MOTION
## Automotive research: verified, sourced data for all 5 generations + special editions

> **Agent 02 — Automotive Research.** Scope: only this file + `research-data.json`.
> **Rule applied throughout:** never combine figures across markets, engines, years or trims.
> Every power/torque/dimension figure below carries its market + year + engine + trim/grade label
> and an inlined source URL. Anything not verified in a fetched source is marked **UNAVAILABLE**.
> Units are reproduced **as printed by the source** (hp, PS, DIN hp, bhp, lb-ft, Nm, kg·m) —
> no conversions have been applied by this research, because rating standards differ by market/era.

**Research date:** 9 Dec 2026 (sources fetched this session; several Toyota pages show 2026 site furniture).
**Preferred sources:** official Toyota (Toyota USA Pressroom, Toyota Global Newsroom, Toyota Europe
Newsroom, Toyota UK Magazine, Toyota JP 75th-history vehicle lineage). Secondary sources
(Wikipedia `Toyota Supra`, MotorTrend, CarBuzz, JDMBUYSELL, auto-data.net) are used only where
official Toyota does not publish the figure, and are labelled **[secondary]**.

---

## 0. Source map (official Toyota first)

| # | Source | URL | Used for |
|---|---|---|---|
| S1 | Toyota USA — "The Supra Lineage" (10 Jul 2019) | https://pressroom.toyota.com/the-supra-lineage/ | Gen headings/years as presented by Toyota USA, Mk1 2.6 EFI-first claim, Mk2 5M-GE DOHC, Mk3 standalone + first US Toyota turbo+ABS (1987), Mk4 turbo "320 horsepower" (US) |
| S2 | Toyota USA — "Toyota Supra: An Icon A Half-Century in the Making" (12 May 2019) | https://pressroom.toyota.com/toyota-supra-icon-half-century-in-making/ | Best official US retrospective: Mk1 1979 110 hp 2.6 / 1981 116 hp 2.8; Mk2 145 hp (1982) → 161 hp (by 1985); Mk3 7M-GE 200 hp/196 lb-ft, 7M-GTE 230 hp/246 lb-ft (US); Mk4 2JZ-GE 220 hp, 2JZ-GTE 320 hp/315 lb-ft (US), 6MT hiatus 1996, US sales |
| S3 | Toyota.com (US) — GR Supra discontinued/legacy page | https://www.toyota.com/discontinued-vehicles/grsupra | Current official gen year ranges (MkI 1978–1981 … MkV 2019–2026), A90/J29 code, special-edition summaries (Launch, A91, A91-CF, A91-MT, 45th, Final) |
| S4 | Toyota UK Magazine — "History of the Toyota Supra" | https://mag.toyota.co.uk/history-of-the-toyota-supra/ | Japan launch dates, A40/A60/A70 spine, Mk3 7M-GTE 230 bhp (Japan 3.0GT Turbo) → Turbo A 270 bhp, Mk4 220–326 bhp range note, UK-specific dates, total production 593,337 (Apr 1978–Jul 2002) as stated there |
| S5 | Toyota Global Newsroom — Supra gallery | https://global.toyota/en/mobility/toyota-brand/gallery/supra.html | Corroboration only (1986 / 1993 / 2019 gallery entries; "some information may not be available") |
| S6 | Toyota Global — "TOYOTA INTRODUCES A NEW MODEL — THE SUPRA" (6 Feb 1986) | https://global.toyota/en/detail/7776580 | Japan Mk3 launch: 7M-GTEU 230 PS net @5,600, 33.0 kg·m @4,000; Cd 0.32; double-wishbone, forged-alu upper arms |
| S7 | Toyota Global/TGR — Partially upgraded Supra + "A90 Final Edition" (28 Nov 2024) | https://global.toyota/en/newsroom/toyota/41894560.html | Global A90 Final Edition: 300 units, Japan+Europe; 320 kW (435 PS)/570 Nm; partially-upgraded 3.0: 285 kW (387 PS)/500 Nm (Japan-prototype spec table) |
| S8 | Toyota Global/TGR — Japan launch of partially upgraded RZ + A90 Final Edition (21 Mar 2025) | https://global.toyota/en/newsroom/toyota/42475735.html | **Revised** Japan A90 Final figures: 324 kW (441 PS)/571 Nm, 150 units in Japan, 6MT |
| S9 | Toyota Europe Newsroom — A90 Final Edition + Lightweight EVO (28 Nov 2024) | https://newsroom.toyota.eu/new-high-performance-a90-final-edition-and-upgraded-gr-supra-lightweight-evo-announced | Europe A90 Final: 435 DIN hp (320 kW)/570 Nm, 270 km/h, 300 worldwide, on sale Europe spring 2025; EU base 3.0 cited there as 340 DIN hp/500 Nm |
| S10 | Toyota USA Pressroom — 2020 debut (14 Jan 2019) | https://pressroom.toyota.com/legend-returns-2020-toyota-supra-makes-world-debut/ | US 2020 MY: 335 hp/365 lb-ft, 8-speed auto, preliminary US dimensions/weight |
| S11 | Toyota USA Pressroom — 2021 update (13 Feb / 17 Jun 2020) | https://pressroom.toyota.com/toyota-gr-supra-races-into-2021-with-more-power-and-first-ever-four-cylinder-turbo-model | US 2021 MY: 3.0 → 382 hp/368 lb-ft; new US 2.0: 255 hp/295 lb-ft, 3,181 lb |
| S12 | Toyota USA Pressroom — 2023 MT / A91-MT (28 Apr 2022; sale 7 Sep 2022) | https://pressroom.toyota.com/toyota-gr-supra-adds-manual-transmission-and-enhanced-drive-dynamics-for-2023 | US 2023 MY 6-speed iMT on 3.0/3.0 Premium; A91-MT 500 units US |
| S13 | Toyota USA Pressroom — 45th Anniversary (21 Jun 2023; 2024 MY 17 Aug 2023) | https://pressroom.toyota.com/2024-gr-supra-celebrates-45-years-of-legendary-power | US 2024 45th Anniversary: 900 units, Mikan Blast/Absolute Zero, 382 hp/368 lb-ft, MT or AT |
| S14 | Toyota USA Pressroom — MkV Final Edition (3 Apr 2025) | https://pressroom.toyota.com/take-one-last-lap-in-the-toyota-gr-supra-mkv-final-edition/ | **US** 2026 MkV Final Edition: 382 hp/368 lb-ft (no power increase), larger Brembo, production ends spring 2026 |
| S15 | Toyota JP — 75 Years vehicle lineage, Supra 1st gen (Japan naming) = A70 | https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60006816/index.html | Japan A70 representative grades 1986: dimensions/weights/power (7M-GTEU 230 PS, 1G-GTEU 185 PS, 1G-GEU 140 PS) |
| S16 | Toyota JP — 75 Years vehicle lineage, Supra 2nd gen (Japan naming) = A80 | https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60006850/index.html | Japan A80 launch grades: GZ/RZ 2JZ-GTE 280 PS, SZ 2JZ-GE 225 PS; dimensions/weights |
| S17 | Toyota UK media — GR Supra press kit / spec (May 2022) via search result | https://media.toyota.co.uk/wp-content/uploads/sites/5/pdf/220509M-GR-Supra-Press-Kit.pdf | UK/EU Mk5 dimensions & kerb weights by engine (2.0 vs 3.0) |
| W1 | Wikipedia — Toyota Supra **[secondary]** | https://en.wikipedia.org/wiki/Toyota_Supra | Production vs model years, chassis sub-codes, powertrain tables, dimensions — used only where labelled, cross-checked against S1–S4 where possible |

**Production years vs model years — read this first.** Toyota's own pages use the year
differently by market (Japan production start, US model year, US calendar sale). E.g. Mk4:
Japan production May 1993 → US model years 1994–1998 → sold in US "1993–1998" in Toyota's
retrospective prose. This file always states which meaning a date has and its source. Where
sources disagree, both are shown and flagged — **do not pick one silently in site copy**.

---

## 1. MK1 — A40/A50 (Celica Supra / Celica XX)

**Names:** Toyota Celica Supra (export), Toyota Celica XX (Japan). "Supra" alone crests later.
**Production years:** Apr 1978 – Jun 1981 **[secondary, W1]**; Toyota.com gen range **1978–1981** [S3];
Toyota UK: name revealed Apr 1978, identified by A40 code [S4]; Toyota USA lineage heading
"1979–1981: Celica Supra A-40 (Gen 1)" [S1] — that is the **US-sale** framing. Japan sales preceded overseas sales (export from Jan 1979) **[secondary, W1]**.
**Model years (North America):** 1979–1981 **[secondary, W1]**.
**Chassis codes:** A40 / A50 (model codes) [S3][S4]; sub-codes by engine: MA45 = 2.0 M-EU (Japan),
MA46 = 2.6 4M-E, MA47 = 2.8 5M-E (export/world), MA55/MA56 = later Japan variants **[secondary, W1 powertrain table]**.
**Drivetrain:** Front-engine, rear-wheel drive, all generations (stated generally in S4: "front engine, rear-wheel drive format never altered").
**Assembly:** Tahara, Japan **[secondary, W1 — UNAVAILABLE from official Toyota in sources fetched]**.

### Engines — each figure labelled (never merged)

| Market + period | Engine | Power (as printed) | Torque (as printed) | Source |
|---|---|---|---|---|
| USA, 1979 launch | 2.6 L SOHC I6 (4M-E; engine code not named in S2 prose) | **110 hp** | UNAVAILABLE (not in official Toyota fetched; do not borrow Japan figure) | https://pressroom.toyota.com/toyota-supra-icon-half-century-in-making/ |
| Japan, from Apr 1978 | 2.0 L 12v SOHC I6, M-EU (MA45) | **125 PS (92 kW; 123 hp)** | **136 lb-ft (184 N·m)** [secondary table] | https://en.wikipedia.org/wiki/Toyota_Supra |
| Japan, Apr 1978–Aug 1980 | 2.6 L 12v SOHC I6, 4M-E (MA46) | **140 PS (103 kW; 138 hp)** | 136 lb-ft (184 N·m) **[secondary — same table row groups Japan/NA torque; treat with caution]** | https://en.wikipedia.org/wiki/Toyota_Supra |
| North America, Jan 1979–Aug 1980 | 2.6 L 4M-E (MA46) | **110 hp (82 kW; 112 PS)** | UNAVAILABLE (official) | https://en.wikipedia.org/wiki/Toyota_Supra + 110 hp corroborated by S2 |
| World/US, Aug 1980–Jul 1981 (1981 MY) | 2.8 L 12v SOHC I6, 5M-E (MA47) | **116 hp (87 kW; 118 PS)** | **145 lb-ft (197 N·m)** | Power: S2 (US); torque: https://en.wikipedia.org/wiki/Toyota_Supra |

> ⚠️ Conflict note (Mk1): S1 describes the 2.6 as "first Toyota production engine equipped with
> electronic fuel injection" [S1]. S2 gives only US hp figures. Japan hp figures above come from
> Wikipedia's powertrain table **[secondary]** — site copy should either cite Wikipedia or use
> only the US official figures.

**Transmissions:** 5-speed W50 manual; 4-speed A40D automatic (early) → A43D automatic (1981 2.8) **[secondary, W1]**; "offered in both manual and automatic" [S1]; "standard five-speed manual or optional four-speed automatic" (US 1979) [S2].
**Chassis/brakes (official):** four-wheel independent suspension, four-wheel disc brakes standard [S1].
**Dimensions/weight:** wheelbase 2,630 mm; length 4,600–4,615 mm; width 1,650 mm; height 1,290–1,310 mm; kerb 1,150–1,270 kg — **range across variants, [secondary, W1 infobox]**. Do not publish as single-variant spec. Official Toyota dimension for Mk1: **UNAVAILABLE** in sources fetched.

**Design/history highlights (sourced):**
- Based on 2nd-gen Celica liftback, longer/wider, front elongated for inline-six [S1][S4].
- Japan name Celica XX ("Double X") [S2]; US introduced for 1979 as Celica Supra [S2][S1].
- Semi-trailing-arm rear change in 1980 and 2.6→2.8 engine change in 1980, per Toyota's 45th-Anniversary retrospective prose — source: https://pressroom.toyota.com/2024-gr-supra-celebrates-45-years-of-legendary-power (note: that prose compresses Mk1 history; use with S1/S2).
- Sports Performance Package option for 1981 US (firmer suspension, spoilers) [S2].
- Greatest early motorsport note in S4: pace car, 1979 US Grand Prix [S4].

**Special editions (Mk1):** none verified in sources fetched — **UNAVAILABLE / none listed**.

---

## 2. MK2 — A60 (Celica Supra / Celica XX)

**Production years:** Jul 1981 – Dec 1985 **[secondary, W1]**; Toyota UK: launched Japan Jul 1981, Europe Aug 1982, production ended Dec 1985 [S4]. **Model years:** 1982–1986 [W1]; Toyota.com gen range 1982–1986 [S3]; S1 heading "1982–1986: A60 (Gen 2)".
**Chassis codes:** A60; sub-codes reported: MA61 (2.8 Japan/export), MA63 (Japan 2.0 turbo M-TEU), MA67 (North America wide-body 2.8), GA61 (Japan 2.0 1G) **[secondary, W1 + Automobiles Japonaises A60 page]**.
**Drivetrain:** RWD; independent rear suspension debut on Supra (not shared with 4-cyl Celica) [S2].

### Engines — labelled rows only

| Market + period | Engine | Power (as printed) | Torque (as printed) | Source |
|---|---|---|---|---|
| USA, 1982 MY launch | 2.8 L DOHC 5M-GE | **145 hp** | **155 lb-ft (210 N·m) @4,400** [secondary] | hp: https://pressroom.toyota.com/toyota-supra-icon-half-century-in-making/ ; torque: https://en.wikipedia.org/wiki/Toyota_Supra |
| USA, by 1985 | 2.8 L DOHC 5M-GE | **161 hp** ("161 hp by 1985"; no torque given) | UNAVAILABLE (official) | https://pressroom.toyota.com/toyota-supra-icon-half-century-in-making/ |
| Japan, Jul 1981 launch grades | 2.8 L 5M-GEU (2800GT, MA61) | **170 PS** [secondary, citing Toyota period releases — as printed, not converted] | 24.0 kg·m [secondary] | https://www.jdmbuysell.com/learn/toyota/supra/a60 |
| Japan, Jul 1981 launch grades | 2.0 L 1G-EU (2000 L/S, GA61) | **125 PS** [secondary, as above] | 17.5 kg·m [secondary] | https://www.jdmbuysell.com/learn/toyota/supra/a60 |
| Japan, from 17 Aug 1982 | 2.0 L DOHC 24v 1G-GEU (2000GT Twin Cam 24) | **160 hp as printed** (source prints "hp"; other sources print PS — **do not relabel**) [secondary] | 18.5 kg·m [secondary] | https://www.jdmbuysell.com/learn/toyota/supra/a60 |
| Europe/UK | 2.8 L 5M-GE | **UNAVAILABLE as a single official figure** — S4 names the engine only. Wikipedia powertrain table lists MA61 Europe/UK at 170 PS **[secondary; conflicts with other secondary tables giving up to 181]** — do not use US 145 hp for UK cars. | UNAVAILABLE | https://mag.toyota.co.uk/history-of-the-toyota-supra/ ; https://en.wikipedia.org/wiki/Toyota_Supra |

> ⚠️ Conflict note (Mk2): secondary yearly tables differ (e.g. CarBuzz US/Canada table:
> 145 hp '82 → 150 '83 → 161 '85, with torques 155→169 lb-ft). Only the two official Toyota
> anchors (145 hp at US launch; 161 hp by 1985) are treated as verified here:
> https://carbuzz.com/45-years-of-toyota-supra-part-1-the-celica-years **[secondary]**.

**Transmissions:** 5-speed manual (W58 standard US 1982 per W1; W55/W57 variants by market) or 4-speed automatic (A43DL → A43DE) **[secondary, W1]**; official: "five-speed manual or four-speed automatic" (US) [S2].
**Dimensions:** wheelbase 2,614 mm; length 4,661 mm; width 1,695 mm (1,720 mm with flares, P-type); height 1,321 mm **[secondary, W1 infobox]**. Official Toyota dimension: UNAVAILABLE. Cd = 0.348 reported **[secondary, W1/AJ]**.

**Design/history highlights (sourced):**
- Pop-up (retractable) headlights; exclusive front end vs Celica [S3][S2][S4].
- US trims: **L-type (Luxury)** and **P-type (Performance)** — mechanically identical, P adds flares/wider wheels+tyres/sport interior [S1]; P standard limited-slip **[secondary, CarBuzz]**.
- Lotus chassis tuning praised by Toyota USA retrospective [S2]; Car & Driver "10 Best" 1983–84 [S2].
- UK allocation ~100 cars/month, Europe availability from Aug 1982 [S4].
- ~115,000 sold in US (Toyota figure, S2) — sales, not production total.
- Motorsport: Win Percy BSCC win 1984, Barry Sheene 1985, Per Eklund Ulster Rally Group A champion 1985 [S4].

**Special editions (Mk2):** Japan "Super 2000GT" limited cars reported by secondary source (800 cars, ENGINE magazine via JDMBUYSELL) — **not verified from official Toyota; treat as UNAVAILABLE for site claims**: https://www.jdmbuysell.com/learn/toyota/supra/a60

---

## 3. MK3 — A70 (first standalone Supra)

**Production years:** Feb 1986 – Apr 1993 **[secondary, W1]**; Japan launch 6 Feb 1986 [S6][S15].
US: arrived mid-1986 as **1986.5** [S2 says "arrived in mid-1986"; W1 model years 1986–1993].
Toyota.com gen range: **1986–1993** [S3]. ⚠️ S1 heading reads "1988–1993: A70 (Gen 3)" but its own text
says Supra got its own identity in 1986 and turbo in 1987 — the heading appears to be a US-turbo-era
framing error; prefer 1986 start [S1 text]. S4 says Toyota "continued producing the third-generation
until 1992" (context: pre-A80 patience) — conflicts with Apr 1993 end; flag, don't merge.
**Chassis codes:** A70; MA70 (3.0 7M), GA70 (2.0 1G, Japan), JZA70 (2.5 1JZ, Japan from 1990) [S15][secondary JDM guides].
**Name change:** dropped Celica/XX; Japan also "Supra" from 1986 [S15]. Celica went FWD, Supra stayed RWD [S2][S4].

### Engines — labelled rows only

| Market + period | Engine | Power (as printed) | Torque (as printed) | Source |
|---|---|---|---|---|
| Japan, 6 Feb 1986 launch, 3.0GT Turbo (MA70) | 2,954 cc 7M-GTEU twin-cam turbo, air-cooled intercooler | **230 PS net @5,600** | **33.0 kg·m net @4,000** | https://global.toyota/en/detail/7776580 |
| Japan, 1986 launch, 2.0GT Twin Turbo (GA70) | 1,988 cc 1G-GTEU twin-turbo | **185 PS @6,200** (Toyota JP table) | UNAVAILABLE in S6 prose (table image only) | https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60006816/index.html |
| Japan, 1986 launch, 2.0GT (GA70) | 1,988 cc 1G-GEU DOHC | **140 PS @6,400** (Toyota JP table) | UNAVAILABLE | same Toyota JP URL as above |
| Japan, Turbo A (1988 homologation) | 7M-GTE (uprated) | **270 bhp** (as printed by Toyota UK; no rpm given there) | UNAVAILABLE | https://mag.toyota.co.uk/history-of-the-toyota-supra/ |
| Japan, from Aug 1990, 2.5GT Twin Turbo (JZA70) | 2.5 L 1JZ-GTE twin-turbo | **280 PS** [secondary, citing Toyota catalogue figures] | UNAVAILABLE (official in fetched sources) | https://www.jdmbuysell.com/learn/toyota/supra/a70 |
| USA, 1986.5 launch | 3.0 L DOHC 7M-GE | **200 hp** | **196 lb-ft** | https://pressroom.toyota.com/toyota-supra-icon-half-century-in-making/ |
| USA, 1987+ Supra Turbo | 3.0 L 7M-GTE turbo/intercooled | **230 hp** | **246 lb-ft** | https://pressroom.toyota.com/toyota-supra-icon-half-century-in-making/ |
| USA, from 1989 (secondary) | 7M-GTE | 232 hp @5,600 **[secondary]** | 254 lb-ft @3,200 **[secondary]** | https://en.wikipedia.org/wiki/Toyota_Supra |
| UK, Jul 1986 launch | 7M-GE (naturally aspirated relative = launch engine in UK) | **UNAVAILABLE absolute figure in S4** (S4 gives only that turbo later added "+15% power, +35% torque") | UNAVAILABLE | https://mag.toyota.co.uk/history-of-the-toyota-supra/ |
| UK, Aug 1989 Turbo (after facelift) | 7M-GTE (same engine as Japan 3.0GT Turbo per S4) | no absolute hp in S4; **torque 254 lb-ft**, top speed 153 mph, 0–60 mph 6.1 s (S4 test figures) | **254 lb-ft** | https://mag.toyota.co.uk/history-of-the-toyota-supra/ |

> ⚠️ Conflict note (Mk3): Toyota USA retrospective simplifies US Turbo as 230 hp/246 lb-ft [S2],
> while secondary sources split 1987–88 (230/246) vs 1989+ (232/254). Both are shown above with
> provenance. Do **not** apply US hp to Japan PS cars or vice versa.

**Transmissions:** NA 5-speed W58; Turbo 5-speed R154; both optional 4-speed A340E automatic **[secondary, W1]**; official US prose confirms 5MT / 4AT availability [S2].
**Drivetrain:** RWD; double-wishbone all corners, forged-aluminium upper arms, subframe-mounted links [S6][S4].
**Dimensions (Japan representative grades, Toyota JP [S15]):** length 4,620 mm; width 1,690 mm; height 1,310 mm; wheelbase 2,595 mm; weight 1,520 kg (3.0GT Turbo) / 1,440 kg (GT Twin Turbo) / 1,370 kg (GT). ⚠️ Export/US width and weight differ — **UNAVAILABLE from official Toyota fetched; do not apply Japan width to US cars.**
**Cd:** 0.32 [S6].

**Design/history highlights (sourced):**
- First Supra to offer ABS; first US-market Toyota available with both turbo and ABS (1987) [S2][S1].
- TEMS electronically modulated suspension; Sport Package (LSD + TEMS) [S2].
- Sport Roof / targa lift-off panel [S2]; Japan "aero top" from Jun 1986 [S15][secondary].
- ~109,000 sold in US (Toyota figure) [S2].
- Turbo A homologated for Group A racing [S4]; count 500 reported by secondary sources **[secondary]**: https://www.toyota-supra.info/supra/1988 — verify before publishing count.

**Special editions (Mk3):** 3.0GT Turbo A (Japan, 1988) — see engine row above. Wide-body 3.0 Turbo Limited (Japan, Jan 1987) [S15]. Others: UNAVAILABLE in official sources fetched.

---

## 4. MK4 — A80 (JZA80)

**Production years:** May 1993 – Aug 2002 **[secondary, W1]**; Japan launch 24 May 1993 [S16].
**Model years / sale windows:** North America 1994–1998 **[secondary, W1]**; Toyota retrospective:
"Offered in the U.S. market from 1993–1998 and in Japan until 2002" [S2] (calendar framing);
"left U.S. lineup after 1998… produced until 2002" [S10]. Toyota.com gen range: **1993–2002** [S3].
UK discontinued late 1996 [S4]. ⚠️ Publish as: *production 1993–2002 (Japan); US model years 1994–1998* with citations, not as a single merged range.
**Chassis:** A80; Japan code **JZA80 for all grades** [S16]. Chief engineer Isao Tsuzuki [S4].
**Drivetrain:** RWD, front-engine [S4 general statement].

### Engines — labelled rows only

| Market + period | Engine | Power (as printed) | Torque (as printed) | Source |
|---|---|---|---|---|
| Japan, May 1993 launch, SZ (JZA80) | 2,997 cc 2JZ-GE DOHC NA | **225 PS @6,000** (net) | UNAVAILABLE in S16 table (power only) | https://www.toyota.co.jp/jpn/company/history/75years/vehicle_lineage/car/id60006850/index.html |
| Japan, May 1993 launch, RZ & GZ (JZA80) | 2,997 cc 2JZ-GTE sequential twin-turbo | **280 PS @5,600** (net) | 431 N·m (318 lb-ft) @3,600 **[secondary]** | Power: S16 URL above; torque: https://en.wikipedia.org/wiki/Toyota_Supra |
| USA, 1994–1998 MY, NA Supra | 2JZ-GE | **220 hp** | 210 lb-ft @4,800 **[secondary]** | hp: https://pressroom.toyota.com/toyota-supra-icon-half-century-in-making/ ; torque: https://en.wikipedia.org/wiki/Toyota_Supra |
| USA, 1994–1998 MY, Supra Turbo | 2JZ-GTE sequential twin-turbo, iron block | **320 hp** | **315 lb-ft** | https://pressroom.toyota.com/toyota-supra-icon-half-century-in-making/ |
| Europe (export turbo), 1993–97 | 2JZ-GTE (export-spec turbos/injectors) | **326 hp (330 PS / 243 kW)** **[secondary]** | **325 lb-ft (441 N·m)** **[secondary]** | https://en.wikipedia.org/wiki/Toyota_Supra |
| Japan voluntary-limit note | — | Japan makers' voluntary ceiling **280 PS** explains Japan rating; S4 range statement "220 bhp to 326 bhp" spans markets — **do not treat 326 as Japan figure** | — | https://mag.toyota.co.uk/history-of-the-toyota-supra/ |
| Europe/UK availability | — | S4: UK press — Mk4 "only available as a turbo version in Europe" | — | https://mag.toyota.co.uk/history-of-the-toyota-supra/ |

> ⚠️ Conflict note (Mk4 power): US official retrospective = **320 hp** [S2]; Wikipedia text =
> export/US 321 hp and Europe 326 hp **[secondary]**. Listings elsewhere round to 320. Site copy
> must label market: US 320 hp (Toyota official) vs Japan 280 PS vs Europe 326 hp [secondary].

**Transmissions:** NA: 5-speed W58 manual / 4-speed A340E auto. Turbo: 6-speed V160 (Getrag 233) manual / 4-speed A340E auto **[secondary, W1]**; official US: NA 5MT/4AT, Turbo 6MT/4AT with manual-mode auto, **6MT had a one-year hiatus for 1996 (US)** [S2]. Japan SZ-R received 6MT from Apr 1996 **[secondary]**: https://www.jdmbuysell.com/learn/toyota/supra/a80
**Dimensions (Japan launch representative grades, Toyota JP [S16]):** length 4,520 mm; width 1,810 mm; height 1,275 mm; wheelbase 2,550 mm; weight GZ 1,540 kg / RZ 1,490 kg / SZ 1,410 kg.
**Weight (US Turbo, Toyota retrospective):** ~3,450 lb, ~125 lb less than predecessor [S2] — US-market figure, do not convert/merge with Japan kg rows above.

**Design/history highlights (sourced):**
- Proportions echo 2000GT; long low bonnet, high optional rear spoiler; "less is more", shorter/lower/wider than Mk3, ~100 kg lighter, hollow carpet fibres [S4][S2].
- Aluminium hood/roof/bumper supports (US retrospective) [S2].
- First six-speed gearbox for Toyota (top-spec turbo) [S4].
- Sequential twin-turbo operation (secondary technical detail) **[secondary, W1]**.
- Just over 11,200 sold in US, nearly 7,000 Turbos (Toyota) [S2]; UK: 600 sales to late-1996 discontinuation, of 16,000 UK Supras all gens [S4].
- Total Supra production Apr 1978–Jul 2002: **593,337 units** as stated by Toyota UK [S4] (all-gen total, not Mk4-only).
- Motorsport: Le Mans, JGTC dominance 1995–2003 etc. [S4] — background colour, not spec.

**Special editions (Mk4):** none verified by name in official Toyota sources fetched — **UNAVAILABLE**. (Do not present tuner/movie cars as factory special editions.)

---

## 5. MK5 — A90 / J29 (GR Supra)

**Names/codes:** Toyota GR Supra; **A90** (Toyota, from camouflaged prototype markings reported in S10) / **J29** (shared-platform code) — "GR Supra A90/J29" [S3]. Co-developed with BMW Z4 (G29) **[secondary, W1]** — Toyota official fetched sources emphasise GR development/Nürburgring rather than BMW co-development; cite W1 if site mentions BMW.
**Production/sale years:** debut Jan 2019 (NAIAS Detroit) [S10]; first US model year **2020**; Toyota.com gen range **2019–2026** [S3]; US: "production of fifth-generation GR Supra will end Spring 2026" [S14]. Exact production-start month: **UNAVAILABLE** in official sources fetched (do not state a month).
**Drivetrain:** Front-engine RWD, 2-seat coupé [S10][S14].
**Design (official):** FT-1 concept-inspired (CALTY), "Condensed Extreme", double-bubble roof nod to 2000GT, golden-ratio wheelbase/track 1.55 [S2][S17-search/EU press kit]. First global model developed by TOYOTA GAZOO Racing [S10].

### Engines by market/year — labelled rows only (this gen changes by year!)

**United States (Toyota USA Pressroom):**

| Model year (US) | Engine (as named by Toyota USA) | Power | Torque | Transmission | Source |
|---|---|---|---|---|---|
| 2020 (3.0, 3.0 Premium, Launch Edition) | 3.0 L twin-scroll turbocharged I6 | **335 hp** | **365 lb-ft** (@1,600–4,500 in 2021 article's retrospective) | 8-speed automatic w/ paddles only | https://pressroom.toyota.com/legend-returns-2020-toyota-supra-makes-world-debut/ |
| 2021–2025* (3.0, 3.0 Premium, A91 Editions) | 3.0 L turbo I6 (dual-branch manifold, 10.2:1) | **382 hp @5,800–6,500** | **368 lb-ft @1,800–5,000** | 8AT; +6MT iMT from 2023 MY (see below) | https://pressroom.toyota.com/toyota-gr-supra-races-into-2021-with-more-power-and-first-ever-four-cylinder-turbo-model |
| 2021–2024* (2.0 grade) | 2.0 L turbo I4 (twin-scroll, DI) | **255 hp @5,000–6,500** | **295 lb-ft @1,550–4,400** | 8-speed automatic | same URL as above |
| 2023+ (3.0/3.0 Premium, MT option) | same 3.0 I6, 382 hp per Toyota | **382 hp** | 368 lb-ft (2021 spec carried forward; ⚠️ one 2022 retrospective in S12-story prints "367 lb-ft" — majority/official spec tables say 368; flag conflict) | **6-speed intelligent Manual (iMT)**, developed for GR Supra, shorter final drive per S3 | https://pressroom.toyota.com/toyota-gr-supra-adds-manual-transmission-and-enhanced-drive-dynamics-for-2023 |

\*Year ranges beyond the fetched press releases (2025 US MY details) are **UNAVAILABLE** in this
research except 2026 MkV Final Edition [S14], which states 382 hp/368 lb-ft for 2026 3.0 grades.
US 2.0 grade for 2025/2026: UNAVAILABLE from fetched official sources — do not assume continuation.

**Europe / UK (Toyota Europe / UK, DIN ratings — different standard, do not convert to US hp):**

| Market + period | Engine | Power (as printed) | Torque | Source |
|---|---|---|---|---|
| Europe, pre-Final 3.0 (base cited in Final Edition release) | 3.0 L turbo I6 | **340 DIN hp (250 kW)** | **500 Nm** | https://newsroom.toyota.eu/new-high-performance-a90-final-edition-and-upgraded-gr-supra-lightweight-evo-announced |
| Europe, 2.0 (from Mar 2020) | 2.0 L turbo I4 | **258 DIN hp (190 kW) @5,000–6,500** | **400 Nm @1,550–4,400** | Toyota Europe GR Supra 2.0 spec (search result): https://newsroom.toyota.eu/2020-toyota-gr-supra-20-dpl |
| Europe, 6MT introduction | 3.0 + new iMT | (engine output unchanged per EU release) | — | S9 URL above ("introduced a six-speed iMT in Europe in 2022") |

**Japan (Toyota Global, PS/kW):**

| Market + period | Engine | Power (as printed) | Torque | Source |
|---|---|---|---|---|
| Japan, partially upgraded 3.0 (prototype spec, Nov 2024; on sale spring 2025) | B58B30O1, 2.997 L I6 | **285 kW (387 PS) @5,800** | **500 N·m @1,800–5,000** | https://global.toyota/en/newsroom/toyota/41894560.html |

> ⚠️ Mk5 rating warning: US 382 hp ≠ EU 340 DIN hp ≠ Japan 387 PS are **market ratings/tunes**,
> not errors to average. Always label. EU 2.0 (258 DIN hp) vs US 2.0 (255 hp) likewise separate.

**Transmissions (official):** 8-speed automatic (2020 launch) [S10]; 6-speed iMT manual added for 2023 US MY on 3.0 grades [S12]; MT weight 3,389 lb (US, Sep 2022 release) — US-market figure only.
**Dimensions/weight (labelled, do not merge):**
- US preliminary 2020 spec [S10]: wheelbase 97.2 in; length 172.5 in; width 73.0 in; height 50.9 in; track F 62.8 / R 62.6 in; curb weight 3,397 lb. *(labelled "preliminary" by Toyota)*
- UK/EU press kit (May 2022) [S17]: length 4,379 mm; width 1,854 mm; height 1,292 mm; wheelbase 2,470 mm; tread F 1,594 / R 1,589 mm; kerb (no driver) 2.0: 1,395 kg, 3.0: 1,495 kg.
- Japan prototype spec (Nov 2024) [S7]: width 1,865 mm; height 1,295 mm (partially upgraded) — differs from UK kit; method/market difference, keep separate.
- US 2021 2.0 grade weight: 3,181 lb [S11] — US figure only.

### Special editions — MK5 (each verified separately; names are market-specific!)

| Edition | Market / MY | Verified facts (sourced) | Source |
|---|---|---|---|
| **Launch Edition** | US, 2020 MY (A90, on 3.0 Premium) | Red mirror caps; carbon-fibre dash plaque with production number + Akio Toyoda signature; 335 hp / 365 lb-ft (2020 US 3.0 spec). Exact unit count: **UNAVAILABLE** in fetched sources — do not guess. | https://www.toyota.com/discontinued-vehicles/grsupra ; engine: S10 URL above |
| **A91 Edition** | US, 2021 MY | 1,000 units (Toyota vehicle page); exclusive colours, black wheels, red calipers, carbon accents; 382 hp / 368 lb-ft, 0–60 as low as 3.9 s (S3 summary) | https://pressroom.toyota.com/vehicle/2021-toyota-supra ; https://www.toyota.com/discontinued-vehicles/grsupra |
| **A91-CF Edition** (A91-Carbon Fiber) | US, 2022 MY | 600 units; carbon-fibre splitter/canards/rockers/duckbill, forged matte-black wheels; 382 hp, 0–60 3.9 s (press release) | https://pressroom.toyota.com/toyota-launches-exclusive-gr-supra-a91-cf-edition/ |
| **A91-MT Edition** | US, MY2023 only | 500 units **for US market**; Matte White/Burnout + CU Later Gray; Cognac leather interior; unique badge; 6-speed iMT | https://pressroom.toyota.com/toyota-gr-supra-adds-manual-transmission-and-enhanced-drive-dynamics-for-2023 |
| **45th Anniversary Edition** | US, 2024 MY | 900 units US (split Mikan Blast / Absolute Zero); on 3.0 Premium; manually adjustable rear wing (~3 in above decklid); 19-in matte-black wheels; Mikan Blast strut braces; MT **or** AT; **382 hp / 368 lb-ft** | https://pressroom.toyota.com/2024-gr-supra-celebrates-45-years-of-legendary-power |
| **A90 Final Edition** (global) | Japan + Europe, from spring 2025 | **300 units worldwide**; 6-speed manual only; KW suspension (16 rebound/12 compression), Brembo 19-in front, wider Cup 2 tyres, Akrapovič muffler, RECARO Podium CF seats. Nov 2024 figures: **435 DIN hp (320 kW) / 570 Nm**, 270 km/h (EU). **Revised Japan launch figures (Mar 2025): 324 kW (441 PS) / 571 N·m, 150 units in Japan.** Treat 435→441 as a dated revision, not two facts to merge. | https://global.toyota/en/newsroom/toyota/41894560.html ; https://newsroom.toyota.eu/new-high-performance-a90-final-edition-and-upgraded-gr-supra-lightweight-evo-announced ; https://global.toyota/en/newsroom/toyota/42475735.html |
| **MkV Final Edition** | **US**, 2026 MY (different name/spec from global A90 Final!) | 382 hp / 368 lb-ft (**no power increase** vs US 3.0); larger Brembo discs, revised camber/bushings/braces, carbon ducktail, front arch flaps/spats; optional GT4 Style Pack (from fall 2025, Burnout/Undercover matte). Toyota.com legacy page describes Final Edition as "1,300-unit global tribute" — **conflicts/overlaps with the 300-unit global A90 Final above; present as separate market packages and flag the count discrepancy, do not merge.** Production ends spring 2026. | https://pressroom.toyota.com/take-one-last-lap-in-the-toyota-gr-supra-mkv-final-edition/ ; https://www.toyota.com/discontinued-vehicles/grsupra |
| **Lightweight EVO** (EU name) / partially upgraded RZ (Japan name) | Europe / Japan et al., spring 2025 | Updated 3.0 (not the 441 PS Final): larger Brembo front brakes (18-in Japan spec), revised suspension/camber/aero ducktail; Japan spec 387 PS/500 Nm (see Japan engine row). EU name "Lightweight EVO" in S9. | S7 + S9 URLs above |

---

## 6. Cross-generation conflicts & limitations (master: read before writing copy)

1. **Year ranges differ by source/market.** Toyota.com [S3] gives clean gen ranges (MkI 1978–81, MkII 1982–86, MkIII 1986–93, MkIV 1993–2002, MkV 2019–2026). Production/model-year splits (W1) and market windows (S2/S4) differ at the edges (Mk1 1978 JP vs 1979 US; Mk3 ending 1992 vs Apr 1993; Mk4 US MY 1994–98 vs "1993–98" prose). **Use labelled ranges in §1–5, not S3 alone as "production years".**
2. **Power units are not interchangeable.** PS (Japan JIS net), SAE hp (US), DIN hp (EU), bhp (UK prose) appear in sources. This research never converts. Site must show unit + market every time.
3. **Mk3 US Turbo:** official retrospective 230 hp/246 lb-ft vs secondary 1989+ 232/254 — both listed.
4. **Mk4 turbo:** US official 320 hp vs secondary export 321 / Europe 326 — all listed separately.
5. **Mk5 3.0 torque typo:** one Toyota USA retrospective sentence prints 367 lb-ft for 2021+; spec-led releases consistently print 368 lb-ft. Flagged in §5.
6. **Final Editions are two different packages:** global **A90 Final Edition** (300 units, 435→441 PS, MT only, JP/EU) vs US **MkV Final Edition** (382 hp US, 2026 MY). Toyota.com's "1,300-unit global" line for "Final Edition" [S3] does not reconcile with the 300-unit global A90 release [S7–S9] — **unresolved conflict; do not publish a merged unit count.**
7. **A90 Final power revision:** Nov 2024 = 435 PS/570 Nm [S7][S9]; Japan launch Mar 2025 = 441 PS/571 Nm [S8]. EU May-2025 secondary coverage also prints 441 — consistent with a revision, but EU official Nov-2024 page still says 435/270 km/h. Present with dates.
8. **Dimensions:** Japan/EU/US homologation widths/heights/weights differ for the same generation (esp. Mk3, Mk5). Only labelled rows above are safe.
9. **UNAVAILABLE items** (not searched to exhaustion; absent from fetched official sources): Mk1 Japan-spec torque corroboration; Mk2 Europe/UK official power; Mk3 UK NA absolute power; Mk4 Japan torque (official table); Mk5 production-start month; Mk5 Launch Edition unit count; most Mk1–Mk4 official dimensions. Secondary dimensions are labelled **[secondary, W1]** where used.
10. **No engine-code invention for Mk5 US launches:** Toyota USA releases name the 3.0/2.0 by displacement/layout; "B58" is named by Toyota USA in the 2024 45th release and "B58B30O1" in Japan spec tables [S7][S13]. US 2020 release does not print B58 — site copy should attribute accordingly.

---

## 7. Wikimedia Commons photographs (freely licensed) — for master to download & eyeball

**Method & honesty note:** file existence, licence and author were confirmed via the Wikimedia
Commons API (`action=query`, `prop=imageinfo`) this session (search-result metadata). Views
(front/rear/interior/engine) are taken from **file titles + API descriptions**, not from visual
inspection of every image — **master must open each file page and visually confirm orientation,
generation-correctness and that the car is acceptably stock before publishing.** Tuned/show cars
are flagged. Mk1/Mk2 interior & engine photos: **UNAVAILABLE** (no confirmed Commons file found
in searches performed; Commons API returned HTTP 429 on follow-up searches — retry later if needed).
Direct URLs below have the API's `?utm_…` tracking parameters stripped.

### MK1 — A40/A50
- Exterior: **File:1979 Toyota Celica XX 2000G.jpg** — CC0, author **TTTNIS** —
  page: https://commons.wikimedia.org/wiki/File:1979_Toyota_Celica_XX_2000G.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/b/bd/1979_Toyota_Celica_XX_2000G.jpg (orientation not in metadata — verify)
- Rear: **File:Toyota Celica XX 2.0G rear.jpg** — CC0, **TTTNIS** —
  page: https://commons.wikimedia.org/wiki/File:Toyota_Celica_XX_2.0G_rear.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/b/b0/Toyota_Celica_XX_2.0G_rear.jpg
- Rear (alt): **File:1979 Toyota Celica XX 2000G rear.jpg** — CC0, **TTTNIS** —
  page: https://commons.wikimedia.org/wiki/File:1979_Toyota_Celica_XX_2000G_rear.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/e/ea/1979_Toyota_Celica_XX_2000G_rear.jpg
- Exterior (US Mk I): **File:1979 Toyota Celica Supra Mk I Coupe (23155184553).jpg** — CC BY 2.0, **Sicnag** —
  page: https://commons.wikimedia.org/wiki/File:1979_Toyota_Celica_Supra_Mk_I_Coupe_(23155184553).jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/4/4e/1979_Toyota_Celica_Supra_Mk_I_Coupe_%2823155184553%29.jpg
- Interior: **UNAVAILABLE** · Engine: **UNAVAILABLE**

### MK2 — A60
- Exterior: **File:1984 Toyota Celica Supra 2.8 Auto.jpg** — CC BY 2.0, **Kieran White** —
  page: https://commons.wikimedia.org/wiki/File:1984_Toyota_Celica_Supra_2.8_Auto.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/8/82/1984_Toyota_Celica_Supra_2.8_Auto.jpg
- Exterior: **File:1983 Toyota Supra A60 MkII 2800GT (30529730192).jpg** — CC BY 2.0, **Sicnag** —
  page: https://commons.wikimedia.org/wiki/File:1983_Toyota_Supra_A60_MkII_2800GT_(30529730192).jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/3/37/1983_Toyota_Supra_A60_MkII_2800GT_%2830529730192%29.jpg
- Exterior (large): **File:Toyota Celica Supra (1984) (53778667852).jpg** — CC BY 2.0, **Charles (Port Chester, NY)** —
  page: https://commons.wikimedia.org/wiki/File:Toyota_Celica_Supra_(1984)_(53778667852).jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/9/99/Toyota_Celica_Supra_%281984%29_%2853778667852%29.jpg
- Rear-specific / Interior / Engine: **UNAVAILABLE** (no confirmed file in searches performed)

### MK3 — A70
- Exterior front/side: **File:1988 Toyota A70 Supra MkIII 3.0 Turbo (30646890485).jpg** — CC BY 2.0, **Sicnag** —
  page: https://commons.wikimedia.org/wiki/File:1988_Toyota_A70_Supra_MkIII_3.0_Turbo_(30646890485).jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/0/02/1988_Toyota_A70_Supra_MkIII_3.0_Turbo_%2830646890485%29.jpg
- Front (pair): **File:1986.5 Toyota Supra, front right, 09-03-2023.jpg** — CC BY-SA 4.0, **MercurySable99** —
  page: https://commons.wikimedia.org/wiki/File:1986.5_Toyota_Supra,_front_right,_09-03-2023.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/5/50/1986.5_Toyota_Supra%2C_front_right%2C_09-03-2023.jpg
- Rear (pair with above): **File:1986.5 Toyota Supra, rear left, 09-03-2023.jpg** — CC BY-SA 4.0, **MercurySable99** —
  page: https://commons.wikimedia.org/wiki/File:1986.5_Toyota_Supra,_rear_left,_09-03-2023.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/3/39/1986.5_Toyota_Supra%2C_rear_left%2C_09-03-2023.jpg
- Rear (alt): **File:1986-1992 Toyota Supra rear.jpg** — CC0, **Carluver23** —
  page: https://commons.wikimedia.org/wiki/File:1986-1992_Toyota_Supra_rear.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/d/d9/1986-1992_Toyota_Supra_rear.jpg
- Engine: **File:7mgte mounted.jpg** — CC BY-SA 3.0, **Neodarkshadow** (7M turbo engine, mounted — not necessarily in a Supra bay; verify) —
  page: https://commons.wikimedia.org/wiki/File:7mgte_mounted.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/4/4d/7mgte_mounted.jpg
- Interior: **UNAVAILABLE**

### MK4 — A80
- Front: **File:1994 Toyota Supra Sport Roof in Red, front left.jpg** — CC BY-SA 3.0, **Mr.choppers** —
  page: https://commons.wikimedia.org/wiki/File:1994_Toyota_Supra_Sport_Roof_in_Red,_front_left.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/7/72/1994_Toyota_Supra_Sport_Roof_in_Red%2C_front_left.jpg
- Rear: **File:1994 Toyota Supra Sport Roof in Red, rear left.jpg** — CC BY-SA 3.0, **Mr.choppers** —
  page: https://commons.wikimedia.org/wiki/File:1994_Toyota_Supra_Sport_Roof_in_Red,_rear_left.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/7/72/1994_Toyota_Supra_Sport_Roof_in_Red%2C_rear_left.jpg
- Rear (alt, CC0): **File:1996-2002 Toyota Supra rear.jpg** — CC0, **TTTNIS** —
  page: https://commons.wikimedia.org/wiki/File:1996-2002_Toyota_Supra_rear.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/4/47/1996-2002_Toyota_Supra_rear.jpg
- Exterior (CC0): **File:Toyota Supra - 48289867046.jpg** — CC0, **crash71100** —
  page: https://commons.wikimedia.org/wiki/File:Toyota_Supra_-_48289867046.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/8/82/Toyota_Supra_-_48289867046.jpg
- Interior: **File:The interior of Toyota Supra RZ mid-year 1995.jpg** — CC BY-SA 4.0, **Tokumeigakarinoaoshima** —
  page: https://commons.wikimedia.org/wiki/File:The_interior_of_Toyota_Supra_RZ_mid-year_1995.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/4/4d/The_interior_of_Toyota_Supra_RZ_mid-year_1995.jpg
- Engine bay: **File:The engineroom of Toyota Supra RZ mid-year 1995.jpg** — CC BY-SA 4.0, **Tokumeigakarinoaoshima** —
  page: https://commons.wikimedia.org/wiki/File:The_engineroom_of_Toyota_Supra_RZ_mid-year_1995.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/2/24/The_engineroom_of_Toyota_Supra_RZ_mid-year_1995.jpg
- Engine (tuned — flag): **File:Tuned 2JZ-GTE engine.jpg** — CC BY 2.0, **chen chin** —
  page: https://commons.wikimedia.org/wiki/File:Tuned_2JZ-GTE_engine.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/f/fa/Tuned_2JZ-GTE_engine.jpg

### MK5 — A90/J29 (GR Supra)
- Front: **File:2020 Toyota GR Supra 3.0 Turbo in Prominence Red, front right.jpg** — CC BY-SA 4.0, **Ethan Llamas** —
  page: https://commons.wikimedia.org/wiki/File:2020_Toyota_GR_Supra_3.0_Turbo_in_Prominence_Red,_front_right.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/3/35/2020_Toyota_GR_Supra_3.0_Turbo_in_Prominence_Red%2C_front_right.jpg
- Front (Japan SZ-R): **File:Toyota Supra SZ-R (3BA-DB22-ZTRW) front.jpg** — CC BY-SA 4.0, **Tokumeigakarinoaoshima** —
  page: https://commons.wikimedia.org/wiki/File:Toyota_Supra_SZ-R_(3BA-DB22-ZTRW)_front.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/2/21/Toyota_Supra_SZ-R_%283BA-DB22-ZTRW%29_front.jpg
- Rear: **File:Dülmen, Auto Bertels, Toyota GR Supra -- 2021 -- 9544.jpg** — CC BY-SA 4.0, **Dietmar Rabich** (API description: rear view, showroom) —
  page: https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Auto_Bertels,_Toyota_GR_Supra_--_2021_--_9544.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/2/2e/D%C3%BClmen%2C_Auto_Bertels%2C_Toyota_GR_Supra_--_2021_--_9544.jpg
- Interior: **File:The interior of Toyota GR Supra RZ (3BA-DB42-ZRRW).jpg** — CC BY-SA 4.0, **Tokumeigakarinoaoshima** —
  page: https://commons.wikimedia.org/wiki/File:The_interior_of_Toyota_GR_Supra_RZ_(3BA-DB42-ZRRW).jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/8/87/The_interior_of_Toyota_GR_Supra_RZ_%283BA-DB42-ZRRW%29.jpg
- Engine: **File:B58Supra.jpg** — CC BY-SA 4.0, **Pixelatedfacealex** (API description: USDM 2020 Supra B58B30M0 engine) —
  page: https://commons.wikimedia.org/wiki/File:B58Supra.jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/1/11/B58Supra.jpg
- Engine (alt): **File:Toyota Supra Engine (53422232033).jpg** — CC BY 2.0, **Thomas Vogt** (Essen Motor Show 2023; variant unspecified — verify) —
  page: https://commons.wikimedia.org/wiki/File:Toyota_Supra_Engine_(53422232033).jpg —
  direct: https://upload.wikimedia.org/wikipedia/commons/f/f0/Toyota_Supra_Engine_%2853422232033%29.jpg

> Licence note: CC BY / CC BY-SA require attribution to the author above + licence link on the
> site credit line. CC0 / Public domain files should still be credited in captions as good practice.
> Always re-check the licence on the file page at download time (licences can be superseded).

---

*End of research file. Companion machine-readable data: `research-data.json` (same figures, same labels).*
