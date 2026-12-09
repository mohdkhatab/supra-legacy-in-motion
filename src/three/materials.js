import * as THREE from 'three';

// Material identification from REAL GLB material names. Only explicitly
// identified body-paint materials are recoloured — never glass, tyres,
// brake discs, lights or interior materials.
export function collectMaterials(root) {
  const mats = new Set();
  root.traverse((o) => {
    if (!o.isMesh) return;
    (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m && mats.add(m));
  });
  return [...mats];
}

export function findPaintMaterials(materials) {
  const exact = materials.filter((m) => /(^|[^a-z])car[_-]?paint([^a-z]|$)/i.test(m.name || ''));
  if (exact.length) return exact;
  // Fallback: paints excluding known non-body paints (e.g. gloss-black trim).
  return materials.filter((m) => /paint/i.test(m.name || '') && !/gloss|black|trim/i.test(m.name || ''));
}

export function findHeadlightMaterials(materials) {
  return materials.filter((m) => /main[_-]?light|headlight|^light$/i.test(m.name || ''));
}

const FINISHES = {
  glossy:   { metalnessMul: 1.0,  roughnessMul: 0.85, clearcoat: 1.0,  envMapIntensity: 1.15 },
  metallic: { metalnessMul: 1.15, roughnessMul: 0.9,  clearcoat: 1.0,  envMapIntensity: 1.35 },
  matte:    { metalnessMul: 0.45, roughnessMul: 1.9,  clearcoat: 0.12, envMapIntensity: 0.55 },
};

// Smoothly animated paint application: stores a target the render loop lerps to.
export function applyPaintTarget(materials, paint, finish = 'glossy') {
  const f = FINISHES[finish] || FINISHES.glossy;
  const color = new THREE.Color(paint.hex);
  for (const m of materials) {
    m.userData.paintTarget = {
      color,
      metalness: Math.min(1, paint.metalness * f.metalnessMul),
      roughness: Math.min(1, paint.roughness * f.roughnessMul),
      clearcoat: 'clearcoat' in m ? Math.min(1, paint.clearcoat * (f.clearcoat / (paint.clearcoat || 1)) * paint.clearcoat || f.clearcoat) : undefined,
      envMapIntensity: f.envMapIntensity,
    };
    if ('clearcoat' in m) m.userData.paintTarget.clearcoat = f.clearcoat * Math.min(1, paint.clearcoat + 0.25);
    m.needsUpdate = false;
  }
}

export function stepPaint(materials, dt) {
  const k = Math.min(1, dt * 6);
  for (const m of materials) {
    const t = m.userData.paintTarget;
    if (!t) continue;
    if (m.color && t.color) m.color.lerp(t.color, k);
    if ('metalness' in m) m.metalness += (t.metalness - m.metalness) * k;
    if ('roughness' in m) m.roughness += (t.roughness - m.roughness) * k;
    if ('clearcoat' in m && t.clearcoat != null) m.clearcoat += (t.clearcoat - m.clearcoat) * k;
    if ('envMapIntensity' in m) m.envMapIntensity += ((t.envMapIntensity ?? 1) - m.envMapIntensity) * k;
  }
}

export function setHeadlightGlow(materials, on) {
  for (const m of materials) {
    if (m.emissive) {
      if (m.userData._origEmissive === undefined) {
        m.userData._origEmissive = m.emissive.getHex();
        m.userData._origEmissiveI = m.emissiveIntensity ?? 1;
      }
      m.emissive.setHex(on ? 0xffe9b8 : m.userData._origEmissive);
      m.emissiveIntensity = on ? 2.6 : m.userData._origEmissiveI;
    }
    if ('opacity' in m && /glass/i.test(m.name || '')) m.opacity = on ? 0.85 : 1;
  }
}
