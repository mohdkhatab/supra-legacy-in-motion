import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { prefersReducedMotion } from '../core/config.js';

// Scroll system: Lenis smooth scroll (never hijacks native scrollbar),
// GSAP reveals, parallax photography, hero camera choreography hooks.
export function initScroll({ onHeroProgress, heroProgressEnabled }) {
  const reduced = prefersReducedMotion();
  const testMode = new URLSearchParams(window.location.search).has('quality'); // deterministic test runs: native scroll
  let lenis = null;
  if (!reduced && !testMode && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);
  }
  gsap.registerPlugin(ScrollTrigger);

  const scrollToEl = (el) => {
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -90, duration: 1.2 });
    else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  if (!reduced) {
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.to(el, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
    gsap.utils.toArray('[data-parallax]').forEach((img) => {
      gsap.fromTo(img, { yPercent: -6 }, {
        yPercent: 6, ease: 'none',
        scrollTrigger: { trigger: img.closest('.gen-media') || img, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });
    const hero = document.getElementById('hero');
    if (hero) {
      ScrollTrigger.create({
        trigger: hero, start: 'top top', end: 'bottom top', scrub: true,
        onUpdate: (self) => { if (heroProgressEnabled()) onHeroProgress?.(self.progress); },
      });
    }
  } else {
    document.documentElement.classList.add('no-gsap');
  }
  return { scrollToEl, refresh: () => ScrollTrigger.refresh() };
}

// Kinetic typography: split hero word into chars for GSAP stagger (original logic).
export function splitHeroWord() {
  const el = document.querySelector('[data-split]');
  if (!el || prefersReducedMotion()) return;
  const text = el.textContent;
  el.textContent = '';
  el.setAttribute('aria-label', text);
  [...text].forEach((ch) => {
    const s = document.createElement('span');
    s.className = 'char'; s.setAttribute('aria-hidden', 'true'); s.textContent = ch;
    el.appendChild(s);
  });
}

export function animateHeroIntro() {
  if (prefersReducedMotion()) return;
  gsap.ticker.lagSmoothing(false); // heavy WebGL frames must not freeze CSS-time animations
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo('.hero-redline', { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' })
    .fromTo('.hero-word .char', { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.06, immediateRender: false }, '-=0.45')
    .fromTo('.hero-content [data-reveal]', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, clearProps: 'transform' }, '-=0.4')
    .fromTo('#siteNav', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.45');
}

export function initCounters() {
  const done = new WeakSet();
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting || done.has(e.target)) continue;
      done.add(e.target);
      const target = Number(e.target.dataset.count || 0);
      const reduced = prefersReducedMotion();
      if (reduced) { e.target.textContent = target.toLocaleString(); continue; }
      const obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 1.6, ease: 'power2.out',
        onUpdate: () => { e.target.textContent = Math.round(obj.v).toLocaleString(); },
      });
    }
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach((el) => io.observe(el));
}
