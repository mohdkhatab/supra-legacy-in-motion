// Quality detection from capability signals + live frame-rate monitoring.
// Never relies on device RAM alone.
import { QUALITY_PRESETS } from '../core/config.js';

export function detectInitialQuality() {
  // Explicit override (testing / user preference): ?quality=ultra|high|balanced|lite
  try {
    const q = new URLSearchParams(window.location.search).get('quality');
    if (q && ['ultra', 'high', 'balanced', 'lite'].includes(q)) return q;
  } catch { /* ignore */ }
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const smallScreen = Math.min(window.screen.width, window.screen.height) < 500;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 8; // Chromium-only; undefined elsewhere
  const dpr = window.devicePixelRatio || 1;
  // Probe WebGL renderer string where available (best-effort).
  let rendererHint = '';
  try {
    const c = document.createElement('canvas');
    const gl = c.getContext('webgl2') || c.getContext('webgl');
    if (gl) {
      const ext = gl.getExtension('WEBGl_debug_renderer_info'.toLowerCase());
      rendererHint = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : '';
    }
  } catch { /* ignore */ }
  const weakGpu = /swiftshader|llvmpipe|software/i.test(rendererHint);
  if (weakGpu || (coarse && (memory <= 2 || cores <= 2))) return 'lite';
  if (coarse && (smallScreen || memory <= 4 || dpr >= 3)) return 'balanced';
  if (cores <= 2 || memory <= 2) return 'balanced';
  return 'high';
}

export const presetFor = (q) => QUALITY_PRESETS[q] || QUALITY_PRESETS.high;
export const downgrade = (q) => ({ ultra: 'high', high: 'balanced', balanced: 'lite', lite: 'lite' })[q] || 'lite';
