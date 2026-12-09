import { GENERATIONS, hpToKw } from '../data/vehicles.js';

// Technical comparison: labelled, unit-aware, unavailable stays unavailable.
export function initComparison() {
  const table = document.getElementById('compareTable');
  const note = document.getElementById('compareNote');
  if (!table) return;
  const checks = [...document.querySelectorAll('.compare-controls input[type="checkbox"]')];
  let mode = 'printed'; // 'printed' | 'kw'

  const fmtPower = (gen) => {
    const p = gen.headline?.power;
    if (!p) return 'Unavailable';
    if (mode === 'kw' && p.unit === 'hp') return `${hpToKw(p.value)} kW <small>(converted from ${p.value} hp)</small>`;
    return `${p.value} ${p.unit}`;
  };
  const dims = (gen, k, unit = 'mm') => (gen.dimensions?.[k] == null ? 'Unavailable' : `${gen.dimensions[k].toLocaleString()} ${unit}`);
  const weight = (gen) => (gen.dimensions?.weightKg == null ? 'Unavailable' : `${gen.dimensions.weightKg.toLocaleString()} kg <small>(${gen.dimensions.note || ''})</small>`);

  function render() {
    const selected = GENERATIONS.filter((g) => checks.find((c) => c.value === g.id)?.checked);
    if (!selected.length) { table.innerHTML = '<tbody><tr><td>Select at least one generation.</td></tr></tbody>'; return; }
    const hpValues = selected.map((g) => g.headline?.power).filter((p) => p && p.unit === 'hp').map((p) => p.value);
    const maxHp = hpValues.length > 1 ? Math.max(...hpValues) : null;

    const head = '<thead><tr><th scope="col">Specification</th>' + selected.map((g) =>
      `<th scope="col">${g.code}<br><small>${g.chassis} · ${g.era}</small></th>`).join('') + '</tr></thead>';
    const row = (label, fn) => `<tr><th scope="row">${label}</th>${selected.map((g) => `<td>${fn(g)}</td>`).join('')}</tr>`;
    const powerCell = (g) => {
      const p = g.headline?.power;
      let bar = '';
      if (maxHp && p?.unit === 'hp') bar = `<div class="power-bar" aria-hidden="true"><i style="width:${Math.round(p.value / maxHp * 100)}%"></i></div>`;
      return `${fmtPower(g)}<br><small>${g.headline?.label || ''}</small>${bar}`;
    };
    const enginesCell = (g) => g.engines.map((e) =>
      `<div style="margin-bottom:.45rem"><strong>${e.name}</strong> — ${e.market}, ${e.years}: ${e.power ? `${e.power.value} ${e.power.unit}` : 'Unavailable'}<br><small>${e.powerNote || ''}</small></div>`).join('');

    table.innerHTML = head + '<tbody>' +
      row('Production', (g) => g.production) +
      row('Headline power', powerCell) +
      row('Headline torque', (g) => g.headline?.torque || 'Unavailable') +
      row('Engines (all labelled variants)', enginesCell) +
      row('Transmission (headline)', (g) => g.engines[1]?.transmission || g.engines[0]?.transmission || 'Unavailable') +
      row('Drivetrain', (g) => g.engines[0]?.drivetrain || 'RWD') +
      row('Length', (g) => dims(g, 'lengthMm')) +
      row('Width', (g) => dims(g, 'widthMm')) +
      row('Height', (g) => dims(g, 'heightMm')) +
      row('Wheelbase', (g) => dims(g, 'wheelbaseMm')) +
      row('Weight', weight) +
      '</tbody>';
    if (note) note.textContent = maxHp
      ? 'Power bars compare hp-labelled headline figures only. PS / DIN hp rows are shown exactly as printed and are not charted against hp.'
      : 'Power figures are shown exactly as printed for each market; no cross-unit chart is drawn.';
  }
  checks.forEach((c) => c.addEventListener('change', render));
  const bPrinted = document.getElementById('unitPrinted'), bKw = document.getElementById('unitKw');
  const setMode = (m) => {
    mode = m;
    bPrinted?.setAttribute('aria-pressed', m === 'printed' ? 'true' : 'false');
    bKw?.setAttribute('aria-pressed', m === 'kw' ? 'true' : 'false');
    render();
  };
  bPrinted?.addEventListener('click', () => setMode('printed'));
  bKw?.addEventListener('click', () => setMode('kw'));
  render();
}
