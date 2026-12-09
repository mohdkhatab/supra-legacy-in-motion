import { initApp } from './core/app.js';

initApp().catch((e) => {
  console.error('[supra] fatal', e);
  // Progressive enhancement: content is in static HTML even if JS fails late.
  document.getElementById('preloader')?.classList.add('done');
  document.documentElement.classList.add('no-gsap');
});
