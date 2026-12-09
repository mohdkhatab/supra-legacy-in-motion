export const BASE = import.meta.env.BASE_URL || './';
export const asset = (p) => `${BASE}${p.replace(/^\//, '')}`;

export const HERO_MODEL = { gen: 'mk4', url: 'assets/models/mk4/toyota-a80-supra.glb', yaw: 0 };
export const SHOWROOM_MODELS = {
  mk4: { url: 'assets/models/mk4/toyota-a80-supra.glb', label: 'MK4 · A80', yaw: 0 },
  mk5: { url: 'assets/models/mk5/toyota-gr-supra.glb', label: 'MK5 · A90', yaw: 0 },
};
export const HDRI_URL = 'assets/hdri/studio_small_08_1k.hdr';
export const QUALITY_PRESETS = {
  ultra:    { pixelRatio: 2.0,  shadowMap: 2048, envIntensity: 1.15, label: 'Ultra' },
  high:     { pixelRatio: 1.75, shadowMap: 1024, envIntensity: 1.0,  label: 'High' },
  balanced: { pixelRatio: 1.25, shadowMap: 1024, envIntensity: 0.9,  label: 'Balanced' },
  lite:     { pixelRatio: 1.0,  shadowMap: 0,    envIntensity: 0.75, label: 'Lite' },
};
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
