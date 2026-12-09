import { CarScene } from '../three/engine.js';
import { initShowroom } from '../three/showroom.js';
import { detectInitialQuality, downgrade } from '../three/quality-manager.js';
import { initNavigation } from '../features/navigation.js';
import { initGenerationSelector } from '../features/generation-selector.js';
import { initComparison } from '../features/vehicle-comparison.js';
import { initGallery } from '../features/gallery.js';
import { initTimelineAndEditions, initAerodynamics, GarageAudio } from '../features/timeline-aero-audio.js';
import { initScroll, splitHeroWord, animateHeroIntro, initCounters } from '../animation/scroll-timeline.js';
import { asset, HERO_MODEL, prefersReducedMotion } from './config.js';

// Genuine preloader progress: fonts + poster decode + hero model download/parse.
class Preloader {
  constructor(onDone) {
    this.el = document.getElementById('preloader');
    this.fill = document.getElementById('preBarFill');
    this.pct = document.getElementById('prePct');
    this.status = document.getElementById('preStatus');
    this.onDone = onDone;
    this.fonts = false; this.poster = false; this.model = 0; this.modelDone = false; this.skipped = false;
    document.getElementById('preSkip')?.addEventListener('click', () => this.finish(true));
    this._render();
  }
  _render() {
    const pct = Math.min(100, Math.round((this.fonts ? 15 : 0) + (this.poster ? 15 : 0) + this.model * 60 + (this.modelDone ? 10 : 0)));
    if (this.fill) this.fill.style.width = pct + '%';
    if (this.pct) this.pct.textContent = pct + '%';
    if (this.status) {
      this.status.textContent = !this.fonts ? 'LOADING TYPOGRAPHY…'
        : !this.poster ? 'LOADING EXHIBITION PHOTOGRAPHY…'
        : !this.modelDone ? 'LOADING MK4 3D MODEL…' : 'READY';
    }
    if (pct >= 100 && !this.skipped) this.finish(false);
  }
  setFonts() { this.fonts = true; this._render(); }
  setPoster() { this.poster = true; this._render(); }
  setModelProgress(f) { this.model = Math.max(this.model, Math.min(1, f || 0)); this._render(); }
  setModelDone() { this.model = 1; this.modelDone = true; this._render(); }
  finish(skipped) {
    if (this.skipped) return;
    this.skipped = skipped;
    this.el?.classList.add('done');
    setTimeout(() => this.el?.remove(), 900);
    this.onDone?.();
  }
}

export async function initApp() {
  splitHeroWord();
  let resolvePreloader;
  const preloaderDone = new Promise((res) => { resolvePreloader = res; });
  const preloader = new Preloader(() => resolvePreloader());

  let qualityMode = 'auto';
  let effectiveQuality = detectInitialQuality();
  let heroScene = null, heroReady = false, showroom = null;

  const applyQuality = (q, raw) => {
    effectiveQuality = q;
    if (raw) qualityMode = raw;
    heroScene?.applyQuality(q);
    showroom?.applyQuality(q);
  };
  const onFpsLow = (fps) => {
    if (qualityMode !== 'auto') return;
    const next = downgrade(effectiveQuality);
    if (next !== effectiveQuality) {
      console.info(`[perf] ${Math.round(fps)} FPS in auto mode — stepping graphics to ${next}`);
      effectiveQuality = next;
      heroScene?.applyQuality(next); showroom?.applyQuality(next);
      const note = document.getElementById('qualityNote');
      if (note) note.textContent = `Auto adjusted graphics to ${next} to protect frame rate (${Math.round(fps)} FPS measured).`;
    }
  };

  // Dynamic content first so scroll animations include it.
  initTimelineAndEditions(null); // scrollTo wired below via re-init guard (buttons also use data-goto fallback)
  initComparison();
  initGallery(asset);
  initAerodynamics();
  new GarageAudio(document.getElementById('soundToggle'));
  initCounters();
  renderCredits();

  const scroll = initScroll({
    onHeroProgress: (t) => heroScene?.applyScrollPose(t),
    heroProgressEnabled: () => heroReady,
  });
  const scrollTo = (el) => scroll.scrollToEl(el);

  initGenerationSelector({ scrollTo, onShowroomGen: (gen) => showroom?.setModel(gen) });
  const nav = initNavigation({ onQualityChange: applyQuality, scrollTo });
  // Timeline edition buttons were created before scrollTo existed; wire anchors generically:
  document.querySelectorAll('#timelineList .tl-item').forEach((b) => {
    b.addEventListener('click', () => scrollTo(document.getElementById(b.dataset.gen)));
  });
  nav.applyInitial();
  effectiveQuality = qualityMode === 'auto' ? detectInitialQuality() : effectiveQuality;

  showroom = initShowroom({ getQuality: () => effectiveQuality, asset, onReady: () => scroll.refresh() });

  // Hero poster + fonts progress (genuine tasks).
  const posterEl = document.getElementById('heroPoster');
  posterEl?.decode?.().then(() => preloader.setPoster()).catch(() => preloader.setPoster());
  document.fonts?.ready.then(() => preloader.setFonts()).catch(() => preloader.setFonts());

  const heroCanvas = document.getElementById('heroCanvas');
  const heroLoading = document.getElementById('heroLoading');
  const heroFallback = document.getElementById('heroFallback');
  const liteSkip = effectiveQuality === 'lite' || new URLSearchParams(window.location.search).has('nohero'); // ?nohero = test/low-power photographic hero

  if (!liteSkip && heroCanvas) {
    try {
      heroScene = new CarScene(heroCanvas, { interactive: false, quality: effectiveQuality, onFpsLow });
      const info = await heroScene.loadModel(HERO_MODEL.url, {
        yaw: HERO_MODEL.yaw,
        onProgress: (f) => preloader.setModelProgress(f),
      }).catch(async (err) => {
        console.error('[hero] MK4 model failed, retrying once', err);
        return heroScene.loadModel(HERO_MODEL.url, { yaw: HERO_MODEL.yaw, onProgress: (f) => preloader.setModelProgress(f) });
      });
      heroReady = true;
      heroScene.cameraView('hero');
      if (posterEl) posterEl.style.opacity = '0'; // canvas is transparent; wordmark layer shows through instead
      if (heroLoading) heroLoading.hidden = true;
      preloader.setModelDone();
      console.info('[hero] MK4 loaded', info);
    } catch (e) {
      console.error('[hero] 3D unavailable — photographic fallback engaged', e);
      if (heroFallback) heroFallback.hidden = false;
      if (heroLoading) heroLoading.hidden = true;
      preloader.setModelDone();
    }
  } else {
    if (heroFallback) heroFallback.hidden = false;
    if (heroLoading) heroLoading.hidden = true;
    preloader.setModelProgress(1); preloader.setModelDone();
  }

  // Pointer parallax on hero (disabled for reduced motion / touch-only).
  const hero = document.getElementById('hero');
  if (hero && !prefersReducedMotion()) {
    hero.addEventListener('pointermove', (e) => {
      if (!heroReady || !heroScene) return;
      const r = hero.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      heroScene.setParallax(x, y);
    }, { passive: true });
  }

  await preloaderDone;
  animateHeroIntro();
  scroll.refresh();
  window.addEventListener('load', () => scroll.refresh());
}

async function renderCredits() {
  const list = document.getElementById('creditsList');
  if (!list) return;
  try {
    const res = await fetch(asset('assets/manifest.json'));
    if (!res.ok) throw new Error(res.status);
    const m = await res.json();
    const items = [];
    for (const p of m.photos || []) items.push(`<li><a href="${p.sourceUrl}" target="_blank" rel="noopener">${p.title}</a> — ${p.creator}, ${p.license}</li>`);
    for (const mo of m.models || []) items.push(`<li>3D ${mo.generation.toUpperCase()}: <a href="${mo.sourceUrl}" target="_blank" rel="noopener">${mo.creator}</a>, ${mo.license} (optimised adaptation)</li>`);
    for (const h of m.hdri || []) items.push(`<li>HDRI: <a href="${h.sourceUrl}" target="_blank" rel="noopener">${h.creator}</a>, ${h.license}</li>`);
    list.innerHTML = items.join('') || '<li>Credit manifest unavailable offline — see THIRD_PARTY_NOTICES.md.</li>';
  } catch {
    list.innerHTML = '<li>Credits manifest could not be loaded — see THIRD_PARTY_NOTICES.md in the project repository.</li>';
  }
}
