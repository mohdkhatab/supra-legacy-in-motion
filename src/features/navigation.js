import { detectInitialQuality } from '../three/quality-manager.js';

// Floating nav: mobile menu, active-section tracking, quality state.
export function initNavigation({ onQualityChange, scrollTo }) {
  const nav = document.getElementById('siteNav');
  const menuBtn = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const qualitySelect = document.getElementById('qualitySelect');

  let currentQuality = detectInitialQuality();
  const setQuality = (q, source) => {
    currentQuality = q;
    if (qualitySelect && source !== 'select') qualitySelect.value = q === 'auto-detected' ? 'auto' : q;
    if (qualitySelect && source === 'select') { /* already set */ }
    document.querySelectorAll('#qualitySeg button').forEach((b) => {
      const on = b.dataset.quality === q || (b.dataset.quality === 'auto' && q === 'auto');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    const note = document.getElementById('qualityNote');
    if (note) note.textContent = q === 'auto' ? `Auto — detected ${detectInitialQuality()} from this device; live frame rate may adjust it.` : `Graphics set to ${q}.`;
    onQualityChange?.(q === 'auto' ? detectInitialQuality() : q, q);
  };
  qualitySelect?.addEventListener('change', () => setQuality(qualitySelect.value, 'select'));
  document.querySelectorAll('#qualitySeg button').forEach((b) =>
    b.addEventListener('click', () => { if (qualitySelect) qualitySelect.value = b.dataset.quality; setQuality(b.dataset.quality, 'seg'); }));

  menuBtn?.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileMenu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    mobileMenu.classList.remove('open'); menuBtn?.setAttribute('aria-expanded', 'false');
  }));

  // Smooth-scroll all in-page anchors (Lenis-aware when available).
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      scrollTo ? scrollTo(target) : target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Active link + generation rail states via IntersectionObserver.
  const links = document.querySelectorAll('[data-nav]');
  const railBtns = document.querySelectorAll('#genRail button');
  const sectionObs = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const id = e.target.id;
      links.forEach((l) => l.classList.toggle('active', l.dataset.nav === id));
      railBtns.forEach((b) => b.classList.toggle('active', b.dataset.goto === id));
    }
  }, { rootMargin: '-38% 0px -52% 0px' });
  ['heritage', 'generations', 'mk1', 'mk2', 'mk3', 'mk4', 'mk5', 'special-editions', 'showroom', 'engine', 'gallery'].forEach((id) => {
    const el = document.getElementById(id); if (el) sectionObs.observe(el);
  });

  return { getQuality: () => currentQuality, setQuality, applyInitial: () => setQuality(qualitySelect?.value || 'auto', 'init') };
}
