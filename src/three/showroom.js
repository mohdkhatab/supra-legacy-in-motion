import { CarScene } from './engine.js';
import { SHOWROOM_MODELS } from '../core/config.js';
import { PAINTS } from '../data/vehicles.js';
import { buildPaintControls } from '../features/paint-configurator.js';

// 360 showroom controller: loads lazily, only operates supported features.
export function initShowroom({ getQuality, asset, onReady }) {
  const stage = document.getElementById('showroomStage');
  const canvas = document.getElementById('showroomCanvas');
  const poster = document.getElementById('showroomPoster');
  const loading = document.getElementById('showroomLoading');
  const fallback = document.getElementById('showroomFallback');
  const modelLabel = document.getElementById('showroomModelLabel');
  const headlightBtn = document.getElementById('headlightToggle');
  if (!stage || !canvas) return { setModel: () => {} };

  let scene = null, currentGen = 'mk4', initPromise = null, booted = false;

  async function ensureScene() {
    if (scene) return scene;
    if (initPromise) return initPromise;
    initPromise = (async () => {
      try {
        scene = new CarScene(canvas, { interactive: true, preserveDrawingBuffer: true, quality: getQuality(), onFpsLow: (fps) => console.info(`[showroom] ${Math.round(fps)} FPS — consider lower graphics`) });
        booted = true;
        return scene;
      } catch (e) {
        console.error('[showroom] WebGL unavailable', e);
        if (fallback) fallback.hidden = false;
        if (loading) loading.textContent = '3D unavailable — showing photograph';
        throw e;
      }
    })();
    return initPromise;
  }

  const applyPaint = buildPaintControls(
    document.getElementById('paintSwatches'),
    async (paint, finish) => { try { (await ensureScene()).setPaint(paint, finish); } catch { /* fallback shown */ } },
    () => {}
  );

  async function setModel(gen) {
    if (!SHOWROOM_MODELS[gen]) return;
    currentGen = gen;
    document.querySelectorAll('#modelSeg button[data-model-gen]').forEach((b) => {
      if (b.disabled) return;
      b.setAttribute('aria-pressed', b.dataset.modelGen === gen ? 'true' : 'false');
    });
    if (modelLabel) modelLabel.textContent = SHOWROOM_MODELS[gen].label;
    if (loading) { loading.hidden = false; loading.textContent = `Loading ${SHOWROOM_MODELS[gen].label}…`; }
    try {
      const s = await ensureScene();
      const info = await s.loadModel(SHOWROOM_MODELS[gen].url, { yaw: SHOWROOM_MODELS[gen].yaw });
      if (poster) poster.style.opacity = '0';
      if (loading) loading.hidden = true;
      s.setLighting(document.querySelector('#lightingSeg button[aria-pressed="true"]')?.dataset.lighting || 'studio');
      s.cameraView('front34');
      applyPaint.applyCurrent();
      if (headlightBtn) headlightBtn.hidden = !info.headlightsSupported;
      const nameEl = document.getElementById('paintName');
      if (nameEl && !applyPaint.getPaint()) nameEl.textContent = info.paintCount
        ? `Original model paint (${info.paintCount} paint material${info.paintCount > 1 ? 's' : ''} identified)`
        : 'Original model paint (no paint material identified — palette disabled for this model)';
      if (!info.paintCount) document.querySelectorAll('#paintSwatches .swatch').forEach((sw) => { sw.disabled = true; sw.title = 'No body-paint material identified in this model'; });
      else document.querySelectorAll('#paintSwatches .swatch').forEach((sw) => { sw.disabled = false; });
      onReady?.(info);
    } catch (e) {
      console.error('[showroom] model failed', e);
      if (fallback) fallback.hidden = false;
      if (loading) loading.textContent = 'Model failed to load — photograph shown';
      if (poster) poster.style.opacity = '1';
    }
  }

  document.querySelectorAll('#modelSeg button[data-model-gen]').forEach((b) => {
    if (b.disabled) return;
    b.addEventListener('click', () => setModel(b.dataset.modelGen));
  });
  document.querySelectorAll('#lightingSeg button').forEach((b) => b.addEventListener('click', async () => {
    document.querySelectorAll('#lightingSeg button').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    if (scene) scene.setLighting(b.dataset.lighting);
  }));
  document.querySelectorAll('#viewSeg button').forEach((b) => b.addEventListener('click', async () => {
    const s = await ensureScene().catch(() => null);
    s?.cameraView(b.dataset.view);
  }));
  const autoBtn = document.getElementById('autoRotateToggle');
  autoBtn?.addEventListener('click', async () => {
    const s = await ensureScene().catch(() => null); if (!s) return;
    s.autoRotate = !s.autoRotate;
    if (s.controls) s.controls.autoRotate = s.autoRotate;
    autoBtn.setAttribute('aria-pressed', s.autoRotate ? 'true' : 'false');
  });
  headlightBtn?.addEventListener('click', async () => {
    const s = await ensureScene().catch(() => null); if (!s) return;
    s.setHeadlights(!s.headlightsOn);
    headlightBtn.setAttribute('aria-pressed', s.headlightsOn ? 'true' : 'false');
  });
  document.getElementById('resetCam')?.addEventListener('click', async () => { (await ensureScene().catch(() => null))?.cameraView('front34'); });
  document.getElementById('fullscreenBtn')?.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else stage.requestFullscreen?.().catch(() => {});
  });
  document.getElementById('screenshotBtn')?.addEventListener('click', async () => {
    const s = await ensureScene().catch(() => null); if (!s) return;
    const blob = await s.screenshot();
    if (!blob) return;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `supra-${currentGen}-showroom.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  });

  // Boot when the stage approaches the viewport (lazy WebGL + model).
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); setModel(currentGen); }
  }, { rootMargin: '700px 0px' });
  io.observe(stage);

  return {
    setModel,
    applyQuality: (q) => scene?.applyQuality(q),
    isBooted: () => booted,
    getScene: () => scene,
  };
}
