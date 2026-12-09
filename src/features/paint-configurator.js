import { PAINTS } from '../data/vehicles.js';

// Paint configurator UI. Only operates on materials identified in materials.js.
export function buildPaintControls(container, onPaint, onFinish) {
  const nameEl = document.getElementById('paintName');
  let currentPaint = null, currentFinish = 'glossy';
  PAINTS.forEach((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.style.background = `linear-gradient(135deg, ${p.hex}, #00000055), ${p.hex}`;
    b.dataset.paint = p.id;
    b.setAttribute('aria-pressed', i === 0 ? 'false' : 'false');
    b.setAttribute('aria-label', p.name);
    b.title = p.name;
    b.addEventListener('click', () => {
      currentPaint = p;
      container.querySelectorAll('.swatch').forEach((s) => s.setAttribute('aria-pressed', s === b ? 'true' : 'false'));
      if (nameEl) nameEl.textContent = p.name;
      onPaint?.(p, currentFinish);
    });
    container.appendChild(b);
  });
  document.querySelectorAll('#finishSeg button').forEach((b) => {
    b.addEventListener('click', () => {
      currentFinish = b.dataset.finish;
      document.querySelectorAll('#finishSeg button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      if (currentPaint) onPaint?.(currentPaint, currentFinish);
    });
  });
  return { getPaint: () => currentPaint, applyCurrent: () => currentPaint && onPaint?.(currentPaint, currentFinish) };
}
