// Verified Supra generation data — corrected from docs/AUTOMOTIVE_SOURCES.md
// (Agent 02, official Toyota sources S1–S17 preferred).
// RULES: every figure keeps its market + period + engine label and its
// printed unit (hp / PS / DIN hp are NEVER merged or silently converted).
// `power: null` = UNAVAILABLE in verified sources (UI shows "Unavailable").

export const GENERATIONS = [
  {
    id: 'mk1', numeral: '01', code: 'MK1', chassis: 'A40 / A50',
    name: 'Toyota Celica Supra', title: 'THE BEGINNING',
    era: '1978 – 1981', production: 'Apr 1978 – Jun 1981 (production); US model years 1979–1981',
    accent: '#C9A227', model3d: null,
    summary: 'Born as the flagship of the Celica family, the first Supra stretched the Celica coupe over a longer wheelbase, added a six-cylinder heart and a liftback silhouette — and quietly announced that Toyota\'s sports coupe would be defined by its engine as much as its shape.',
    design: ['Long-bonnet coupe proportion on a stretched Celica platform', 'Liftback (A50) and coupe (A40) bodies', 'Vintage Japanese GT detailing: steel, chrome and warm cabin materials'],
    facts: ['First Supra offered with a 2.0-litre inline-six in Japan', 'US cars used larger 2.6-litre, then 2.8-litre sixes as the range matured'],
    engines: [
      { name: 'M-EU 2.0', displacement: '2.0 L', config: 'Inline-six', aspiration: 'Naturally aspirated', years: '1978–1981', market: 'Japan', power: { value: 125, unit: 'PS' }, powerNote: '125 PS — Japan-spec figure [secondary source citing period data]', torque: 'Unavailable', transmission: 'Manual / automatic by market', drivetrain: 'RWD' },
      { name: '4M-E 2.6', displacement: '2.6 L', config: 'Inline-six, EFI', aspiration: 'Naturally aspirated', years: '1979 US model year', market: 'USA', power: { value: 110, unit: 'hp' }, powerNote: '110 hp US-spec (Toyota)', torque: 'Unavailable', transmission: 'Manual / automatic by market', drivetrain: 'RWD' },
      { name: '5M-E 2.8', displacement: '2.8 L', config: 'Inline-six, EFI', aspiration: 'Naturally aspirated', years: '1981', market: 'USA / world listings as sourced', power: { value: 116, unit: 'hp' }, powerNote: '116 hp / 145 lb-ft as printed for the 1981 2.8 listing', torque: '145 lb-ft (as printed)', transmission: '5-speed manual / automatic by market', drivetrain: 'RWD' },
    ],
    headline: { label: 'US 1981 5M-E 2.8', power: { value: 116, unit: 'hp' }, torque: '145 lb-ft' },
    dimensions: { lengthMm: null, widthMm: null, heightMm: null, wheelbaseMm: null, weightKg: null, note: 'Unavailable in official sources fetched — not averaged across bodies/markets.' },
    image: 'assets/images/mk1-hero.jpg',
    imageAlt: '1979 Toyota Celica Supra Mk I coupe, front three-quarter view',
  },
  {
    id: 'mk2', numeral: '02', code: 'MK2', chassis: 'A60',
    name: 'Toyota Celica Supra', title: 'THE EVOLUTION',
    era: '1981 – 1986', production: 'Jul 1981 – Dec 1985 (production); US model years 1982–1986',
    accent: '#6FD3E7', model3d: null,
    summary: 'The A60 kept the long-nose formula and sharpened everything: independent rear suspension debuting on a Supra, pop-up headlamps, L- and P-type trim philosophy, and a chassis praised for Lotus-influenced tuning.',
    design: ['Angular 1980s wedge styling with pop-up (retractable) headlamps', 'Independent rear suspension debuts on Supra', 'US L-type luxury / P-type performance trim split'],
    facts: ['Car and Driver "10 Best" honours in 1983–84 (per Toyota retrospective)', 'Turbocharged variants existed in select markets (e.g. Japan MA63) — no single verified power figure is quoted here'],
    engines: [
      { name: '5M-GE 2.8', displacement: '2.8 L', config: 'Inline-six, DOHC', aspiration: 'Naturally aspirated', years: '1982 US model year (launch)', market: 'USA', power: { value: 145, unit: 'hp' }, powerNote: '145 hp US launch figure (Toyota); 155 lb-ft [secondary]', torque: '155 lb-ft [secondary]', transmission: '5-speed manual / 4-speed automatic', drivetrain: 'RWD' },
      { name: '5M-GE 2.8 (later)', displacement: '2.8 L', config: 'Inline-six, DOHC', aspiration: 'Naturally aspirated', years: 'By 1985', market: 'USA', power: { value: 161, unit: 'hp' }, powerNote: '161 hp by 1985 (Toyota) — a later-year figure, not merged with 1982', torque: 'Unavailable (official)', transmission: '5-speed manual / 4-speed automatic', drivetrain: 'RWD' },
      { name: '5M-GEU 2.8', displacement: '2.8 L', config: 'Inline-six, DOHC', aspiration: 'Naturally aspirated', years: '1981 launch grades', market: 'Japan', power: { value: 170, unit: 'PS' }, powerNote: '170 PS Japan launch figure [secondary, as printed]', torque: '24.0 kg·m [secondary]', transmission: '5-speed manual / automatic by market', drivetrain: 'RWD' },
    ],
    headline: { label: 'US 5M-GE 2.8 (1982 launch)', power: { value: 145, unit: 'hp' }, torque: '155 lb-ft [secondary]' },
    dimensions: { lengthMm: 4661, widthMm: 1695, heightMm: 1321, wheelbaseMm: 2614, weightKg: null, note: 'Secondary-source platform figures; width 1,720 mm with P-type flares. Official Toyota dimensions unavailable in fetched sources.' },
    image: 'assets/images/mk2-hero.jpg',
    imageAlt: '1985 Toyota Celica Supra A60 with angular 1980s styling and pop-up headlamps',
  },
  {
    id: 'mk3', numeral: '03', code: 'MK3', chassis: 'A70',
    name: 'Toyota Supra', title: 'THE INDEPENDENCE',
    era: '1986 – 1993', production: 'Feb 1986 – Apr 1993 (production); US from mid-1986 as 1986.5',
    accent: '#E0442E', model3d: null,
    summary: 'No longer a Celica. The A70 became its own car — wider, heavier, more GT than muscle car — and ushered in the turbocharged 7M-GTE era in world markets and the twin-turbo 1JZ-GTE in Japan. It was also the first Supra with ABS.',
    design: ['Standalone Supra identity, no Celica badge', 'Aero-optimised liftback with concealed headlamps', 'First Supra to offer ABS; first US-market Toyota with both turbo and ABS (1987)'],
    facts: ['Japan Turbo A (1988) was a Group A homologation special (270 bhp as printed by Toyota UK; 500 units reported by secondary sources)', 'UK Turbo period tests (Toyota UK Magazine): 0–60 mph 6.1 s, 153 mph — period test figures, not factory claims'],
    engines: [
      { name: '7M-GTEU 3.0 Turbo', displacement: '3.0 L', config: 'Inline-six, DOHC, turbocharged', aspiration: 'Turbocharged', years: 'Japan launch, 6 Feb 1986 (3.0GT Turbo)', market: 'Japan', power: { value: 230, unit: 'PS' }, powerNote: '230 PS net Japan launch figure (Toyota Global)', torque: '33.0 kg·m net (as printed)', transmission: '5-speed manual / 4-speed automatic', drivetrain: 'RWD' },
      { name: '7M-GE 3.0', displacement: '3.0 L', config: 'Inline-six, DOHC', aspiration: 'Naturally aspirated', years: '1987+', market: 'USA', power: { value: 200, unit: 'hp' }, powerNote: '200 hp / 196 lb-ft US-spec (Toyota)', torque: '196 lb-ft', transmission: '5-speed manual / 4-speed automatic', drivetrain: 'RWD' },
      { name: '7M-GTE 3.0 Turbo', displacement: '3.0 L', config: 'Inline-six, DOHC, turbocharged', aspiration: 'Turbocharged', years: '1987+ US model years', market: 'USA', power: { value: 230, unit: 'hp' }, powerNote: '230 hp / 246 lb-ft US-spec (Toyota). Secondary yearly tables list 232 hp from 1989 — kept separate if quoted.', torque: '246 lb-ft', transmission: '5-speed manual / 4-speed automatic', drivetrain: 'RWD' },
      { name: '1JZ-GTE 2.5 Twin Turbo', displacement: '2.5 L', config: 'Inline-six, DOHC, twin-turbo', aspiration: 'Turbocharged', years: 'From Aug 1990 (2.5GT Twin Turbo)', market: 'Japan', power: { value: 280, unit: 'PS' }, powerNote: '280 PS [secondary, citing Toyota catalogue figures]', torque: 'Unavailable (official)', transmission: '5-speed manual / automatic', drivetrain: 'RWD' },
    ],
    headline: { label: 'US 7M-GTE Turbo (1987+)', power: { value: 230, unit: 'hp' }, torque: '246 lb-ft' },
    dimensions: { lengthMm: 4620, widthMm: 1690, heightMm: 1310, wheelbaseMm: 2595, weightKg: 1520, note: 'Japan representative grades (Toyota JP): 1,520 kg is the 3.0GT Turbo. US width/weight differ — do not apply Japan figures to US cars.' },
    image: 'assets/images/mk3-hero.jpg',
    imageAlt: 'Toyota Supra A70 pre-facelift liftback',
  },
  {
    id: 'mk4', numeral: '04', code: 'MK4', chassis: 'A80 / JZA80',
    name: 'Toyota Supra', title: 'THE ICON',
    era: '1993 – 2002', production: 'May 1993 – Aug 2002 (Japan production); US model years 1994–1998',
    accent: '#D8A03C', model3d: 'assets/models/mk4/toyota-a80-supra.glb',
    summary: 'The A80 is the Supra the world remembers: a sequential twin-turbocharged 2JZ-GTE, Toyota\'s first six-speed manual gearbox in a top-spec turbo, and bodywork honed in the wind tunnel. Introduced in 1993, it became an engineering benchmark — and later a global tuning icon.',
    design: ['Wind-tunnel-shaped body with integrated rear spoiler', 'Exposed-projector headlamps and sculpted rear haunches', 'Driver-focused cockpit with technical, aircraft-inspired controls'],
    facts: ['US Turbo rated 320 hp (Toyota) — among the fastest production cars of the early 1990s', 'The 6-speed manual had a one-year US hiatus for 1996'],
    engines: [
      { name: '2JZ-GE 3.0', displacement: '3.0 L', config: 'Inline-six, DOHC', aspiration: 'Naturally aspirated', years: '1994–1998 US model years', market: 'USA', power: { value: 220, unit: 'hp' }, powerNote: '220 hp US-spec NA (Toyota)', torque: 'Unavailable in fetched official row', transmission: '5-speed manual / 4-speed automatic', drivetrain: 'RWD' },
      { name: '2JZ-GTE 3.0 Turbo', displacement: '3.0 L', config: 'Inline-six, DOHC, sequential twin-turbo', aspiration: 'Turbocharged', years: '1994–1998 US model years', market: 'USA', power: { value: 320, unit: 'hp' }, powerNote: '320 hp / 315 lb-ft US-spec Turbo (Toyota)', torque: '315 lb-ft', transmission: '6-speed manual / 4-speed automatic', drivetrain: 'RWD' },
      { name: '2JZ-GTE 3.0 Turbo (Japan)', displacement: '3.0 L', config: 'Inline-six, DOHC, sequential twin-turbo', aspiration: 'Turbocharged', years: 'From May 1993 launch (RZ/GZ)', market: 'Japan', power: { value: 280, unit: 'PS' }, powerNote: '280 PS net Japan-spec (Toyota JP) under the period voluntary limit; export/Europe-turbo listings differ [secondary]', torque: '431 N·m (318 lb-ft) [secondary]', transmission: '6-speed manual (Turbo) / automatic', drivetrain: 'RWD' },
      { name: '2JZ-GE 3.0 (Japan SZ)', displacement: '3.0 L', config: 'Inline-six, DOHC', aspiration: 'Naturally aspirated', years: '1993 launch grades', market: 'Japan', power: { value: 225, unit: 'PS' }, powerNote: '225 PS Japan SZ figure (Toyota JP)', torque: 'Unavailable', transmission: '5-speed manual / automatic', drivetrain: 'RWD' },
    ],
    headline: { label: 'US 2JZ-GTE Turbo (1994–98 MY)', power: { value: 320, unit: 'hp' }, torque: '315 lb-ft' },
    dimensions: { lengthMm: 4517, widthMm: 1811, heightMm: 1265, wheelbaseMm: 2550, weightKg: null, note: 'US Turbo weight ≈3,450 lb (≈1,565 kg) per Toyota retrospective — market-specific. Dimensions listed are the commonly published A80 figures; verify variant before quoting.' },
    image: 'assets/images/mk4-hero.jpg',
    imageAlt: '1993 Toyota Supra RZ (A80) front three-quarter view',
  },
  {
    id: 'mk5', numeral: '05', code: 'MK5', chassis: 'A90 / J29',
    name: 'Toyota GR Supra', title: 'THE RETURN',
    era: '2019 – Present', production: 'Debut Jan 2019; US model years 2020–2026 (US production ends spring 2026 per research)',
    accent: '#FF263F', model3d: 'assets/models/mk5/toyota-gr-supra.glb',
    summary: 'After a seventeen-year absence, the Supra returned as a GR-badged sports car: turbocharged inline-six power, a rear-drive chassis tuned with Gazoo Racing involvement, and — from the 2023 US model year — an available six-speed intelligent manual.',
    design: ['Double-bubble roof and active aero elements', 'Compact two-seater GT proportions', 'GR-badged performance detailing inside and out'],
    facts: ['Developed with Gazoo Racing involvement, including Nürburgring validation', 'Six-speed iMT manual added for 3.0 models from US model year 2023'],
    engines: [
      { name: 'B58 3.0 (launch)', displacement: '3.0 L', config: 'Inline-six, turbocharged', aspiration: 'Turbocharged', years: '2020 US model year', market: 'USA', power: { value: 335, unit: 'hp' }, powerNote: '335 hp / 365 lb-ft US-spec 2020 model year', torque: '365 lb-ft', transmission: '8-speed automatic', drivetrain: 'RWD' },
      { name: 'B58 3.0 (uprated)', displacement: '3.0 L', config: 'Inline-six, turbocharged', aspiration: 'Turbocharged', years: '2021+ US model years', market: 'USA', power: { value: 382, unit: 'hp' }, powerNote: '382 hp / 368 lb-ft US-spec from 2021 (one Toyota sentence prints 367 — spec rows use 368)', torque: '368 lb-ft', transmission: '8-speed automatic; 6-speed iMT manual from MY2023', drivetrain: 'RWD' },
      { name: 'B48 2.0', displacement: '2.0 L', config: 'Inline-four, turbocharged', aspiration: 'Turbocharged', years: '2021+ US model years', market: 'USA', power: { value: 255, unit: 'hp' }, powerNote: '255 hp / 295 lb-ft US-spec 2.0 (introduced for 2021)', torque: '295 lb-ft', transmission: '8-speed automatic', drivetrain: 'RWD' },
      { name: 'B58 3.0 (Europe)', displacement: '3.0 L', config: 'Inline-six, turbocharged', aspiration: 'Turbocharged', years: 'EU specification as published', market: 'Europe', power: { value: 340, unit: 'DIN hp' }, powerNote: '340 DIN hp / 500 Nm Europe-spec (as printed; not merged with US hp)', torque: '500 Nm', transmission: '8-speed automatic', drivetrain: 'RWD' },
    ],
    headline: { label: 'US B58 3.0 (2021+)', power: { value: 382, unit: 'hp' }, torque: '368 lb-ft' },
    dimensions: { lengthMm: 4379, widthMm: 1854, heightMm: 1300, wheelbaseMm: 2469, weightKg: 1443, note: 'US 2.0 weight 3,181 lb (1,443 kg) per Toyota 2021 release; 3.0 and market variants differ. Dimensions are published A90 class figures.' },
    image: 'assets/images/mk5-hero.jpg',
    imageAlt: 'Toyota GR Supra SZ-R (A90) studio view',
  },
];

export const SPECIAL_EDITIONS = [
  { id: 'launch2020', name: '2020 Launch Edition', year: '2020', market: 'USA', count: 'Count unavailable in verified sources', note: 'First-year US launch edition of the GR Supra. Specification: launch-year 3.0 model (335 hp US).', engine: 'B58 3.0 — 335 hp (US, 2020 MY)' },
  { id: 'a91', name: 'GR Supra A91 Edition', year: '2021', market: 'USA', count: '1,000 units (US)', note: 'Uprated-engine edition with exclusive colours and interior accents.', engine: 'B58 3.0 — 382 hp (US)' },
  { id: 'a91cf', name: 'GR Supra A91-CF Edition', year: '2022', market: 'USA', count: '600 units (US)', note: 'Edition distinguished by carbon-fibre elements (CF) and exclusive finishes.', engine: 'B58 3.0 — 382 hp (US)' },
  { id: 'a91mt', name: 'GR Supra A91-MT Edition', year: '2023 model year only', market: 'USA', count: '500 units (US)', note: 'Built around the new six-speed iMT manual; Matte White / Burnout and CU Later Gray finishes, Cognac leather interior.', engine: 'B58 3.0 — 382 hp, 6-speed iMT (US)' },
  { id: 'anniv45', name: '45th Anniversary Edition', year: '2024 model year', market: 'USA', count: '900 units (US)', note: 'Anniversary edition with special badging; available with manual or automatic transmission.', engine: 'B58 3.0 — 382 hp / 368 lb-ft (US)' },
  { id: 'final-global', name: 'GR Supra A90 Final Edition', year: 'Announced Nov 2024; Japan revised Mar 2025', market: 'Japan / Europe (global A90 Final)', count: '300 units worldwide (150 in Japan)', note: 'Manual-only final edition with GR-tuned chassis and uprated engine. Japan figure revised to 441 PS / 571 Nm in March 2025 (Nov 2024 release: 435 DIN hp / 570 Nm).', engine: '441 PS / 571 Nm (Japan, revised Mar 2025 specification)' },
  { id: 'final-us', name: 'GR Supra MkV Final Edition', year: '2026 model year', market: 'USA', count: 'Market-specific allocation', note: 'A distinct US package from the global A90 Final Edition — no power increase over the standard 2026 US car. The two Final Editions must not be merged.', engine: 'B58 3.0 — 382 hp (US, no power bump)' },
];

export const TIMELINE = [
  { year: 1978, gen: 'mk1', label: 'MK1 debuts in Japan', text: 'The Celica Supra A40/A50 introduces the six-cylinder flagship concept (Apr 1978).' },
  { year: 1979, gen: 'mk1', label: 'US arrival', text: 'Celica Supra reaches US showrooms with the 2.6-litre 4M-E (110 hp).' },
  { year: 1981, gen: 'mk2', label: 'A60 evolution', text: 'Independent rear suspension debuts on Supra; pop-up headlamps arrive.' },
  { year: 1985, gen: 'mk2', label: 'US 5M-GE reaches 161 hp', text: 'The later-year US DOHC six is officially quoted at 161 hp.' },
  { year: 1986, gen: 'mk3', label: 'A70 independence', text: 'Supra becomes its own model line, dropping the Celica name (Feb 1986, Japan).' },
  { year: 1987, gen: 'mk3', label: 'First US Toyota with turbo + ABS', text: 'The A70 Turbo brings both technologies to US showrooms.' },
  { year: 1990, gen: 'mk3', label: '1JZ-GTE in Japan', text: 'Twin-turbo 2.5-litre six joins the A70 range in Japan (Aug 1990).' },
  { year: 1993, gen: 'mk4', label: 'A80 — the icon', text: 'Sequential twin-turbo 2JZ-GTE power defines a generation (May 1993, Japan).' },
  { year: 2019, gen: 'mk5', label: 'GR Supra debuts', text: 'The Supra returns after 17 years, developed with GR involvement (Jan 2019).' },
  { year: 2020, gen: 'mk5', label: 'US sales begin', text: '2020-model-year GR Supra goes on sale in the United States.' },
  { year: 2023, gen: 'mk5', label: 'Manual returns (US)', text: 'A six-speed iMT manual becomes available on US 3.0 models.' },
  { year: 2025, gen: 'mk5', label: 'Final Editions announced', text: 'Market-specific A90 / MkV Final Editions summarise the MK5 programme.' },
];

export const MOTORSPORT = [
  { title: 'IMSA GTO campaign — A70 era', text: 'In the late 1980s, All American Racers campaigned turbocharged Supras in IMSA GTO racing, establishing the model\'s North American motorsport credibility.' },
  { title: 'British & rally success — A60 era', text: 'Toyota UK Magazine records Win Percy\'s 1984 BSCC win, Barry Sheene\'s 1985 success and Per Eklund\'s 1985 Ulster Rally Group A title in Celica Supras.' },
  { title: 'JGTC / Super GT heritage', text: 'Supra raced at the top level of Japan\'s GT series in A80-based form in the early 2000s, and the GR Supra GT500 has contested Super GT since 2014 as Toyota\'s flagship GT machine. Verify championship details per season in the sources file.' },
];

export const PAINTS = [
  { id: 'racing-red', name: 'Racing Red (visualisation)', hex: '#C90020', metalness: 0.85, roughness: 0.32, clearcoat: 1.0 },
  { id: 'titanium', name: 'Titanium Silver (visualisation)', hex: '#C4C8CD', metalness: 0.95, roughness: 0.28, clearcoat: 1.0 },
  { id: 'pearl', name: 'Pearl White (visualisation)', hex: '#F2F2F0', metalness: 0.25, roughness: 0.38, clearcoat: 1.0 },
  { id: 'obsidian', name: 'Obsidian Black (visualisation)', hex: '#0B0B0D', metalness: 0.8, roughness: 0.35, clearcoat: 1.0 },
  { id: 'midnight', name: 'Midnight Blue (visualisation)', hex: '#16283F', metalness: 0.85, roughness: 0.3, clearcoat: 1.0 },
  { id: 'orange', name: 'Burnt Orange (visualisation)', hex: '#B5501F', metalness: 0.7, roughness: 0.36, clearcoat: 1.0 },
  { id: 'racing-green', name: 'Racing Green (visualisation)', hex: '#123527', metalness: 0.8, roughness: 0.33, clearcoat: 1.0 },
  { id: 'graphite-matte', name: 'Matte Graphite (visualisation)', hex: '#3A3D40', metalness: 0.4, roughness: 0.65, clearcoat: 0.15 },
];

// Unit helpers are ONLY used where the UI explicitly labels the conversion.
export const hpToKw = (hp) => (hp == null ? null : Math.round(hp * 0.7457));
export const lbftToNm = (v) => Math.round(v * 1.35582);
