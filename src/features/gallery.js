// Photography gallery + accessible lightbox dialog.
export const GALLERY = [
  { src: 'assets/images/mk1-hero.jpg', alt: '1979 Toyota Celica Supra Mk I coupe', credit: 'Sicnag — CC BY 2.0', href: 'https://commons.wikimedia.org/wiki/File:1979_Toyota_Celica_Supra_Mk_I_Coupe_(23155184553).jpg' },
  { src: 'assets/images/mk1-alt.jpg', alt: '1979 Toyota Celica XX 2000G (MK1, Japan-market name)', credit: 'TTTNIS — CC0', href: 'https://commons.wikimedia.org/wiki/File:1979_Toyota_Celica_XX_2000G.jpg' },
  { src: 'assets/images/mk2-hero.jpg', alt: '1985 Toyota Celica Supra A60', credit: 'Ddoherty958 — CC BY 4.0', href: 'https://commons.wikimedia.org/wiki/File:1985_Toyota_Celica_Supra_Stormont.jpg' },
  { src: 'assets/images/mk2-alt.jpg', alt: '1984 Toyota Celica Supra 2.8i', credit: 'Rutger van der Maar — CC BY 2.0', href: 'https://commons.wikimedia.org/wiki/File:1984_Toyota_Celica_Supra_2.8i.jpg' },
  { src: 'assets/images/mk3-hero.jpg', alt: 'Toyota Supra A70 pre-facelift', credit: 'Alexander-93 — CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:Toyota_Supra_(A70,_pre-facelift)_1X7A2556.jpg' },
  { src: 'assets/images/mk3-alt.jpg', alt: '1986 Toyota Supra MA70 liftback', credit: 'OSX — Public domain', href: 'https://commons.wikimedia.org/wiki/File:1986_Toyota_Supra_(MA70)_liftback_(2015-07-14)_01.jpg' },
  { src: 'assets/images/mk4-hero.jpg', alt: '1993 Toyota Supra RZ front view', credit: 'TTTNIS — CC0', href: 'https://commons.wikimedia.org/wiki/File:1993_Toyota_Supra_RZ.jpg' },
  { src: 'assets/images/mk4-rear.jpg', alt: 'Toyota Supra A80 rear view with integrated spoiler', credit: 'TTTNIS — CC0', href: 'https://commons.wikimedia.org/wiki/File:1996-2002_Toyota_Supra_rear.jpg' },
  { src: 'assets/images/mk5-red.jpg', alt: '2020 Toyota GR Supra 3.0 Turbo in Prominence Red', credit: 'Ethan Llamas — CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:2020_Toyota_GR_Supra_3.0_Turbo_in_Prominence_Red,_front_right.jpg' },
  { src: 'assets/images/mk5-detail1.jpg', alt: 'Toyota GR Supra in a showroom', credit: 'Dietmar Rabich — CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:D%C3%BClmen,_Auto_Bertels,_Toyota_GR_Supra_--_2021_--_9552-4.jpg' },
  { src: 'assets/interiors/mk4-rz-1995.jpg', alt: 'Interior of a 1995 Toyota Supra RZ', credit: 'Tokumeigakarinoaoshima — CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:The_interior_of_Toyota_Supra_RZ_mid-year_1995.jpg' },
  { src: 'assets/interiors/mk5-rz.jpg', alt: 'Interior of a Toyota GR Supra RZ', credit: 'Tokumeigakarinoaoshima — CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:The_interior_of_Toyota_GR_Supra_RZ_(3BA-DB42-ZRRW).jpg' },
  { src: 'assets/engines/2jz-tuned.jpg', alt: 'Tuned 2JZ-GTE engine from a Toyota Supra Mk IV (modified engine, not stock)', credit: 'chen chin — CC BY 2.0', href: 'https://commons.wikimedia.org/wiki/File:Tuned_2JZ-GTE_engine.jpg' },
  { src: 'assets/engines/b58.jpg', alt: 'Toyota GR Supra B58 engine', credit: 'Pixelatedfacealex — CC BY-SA 4.0', href: 'https://commons.wikimedia.org/wiki/File:B58Supra.jpg' },
];

export function initGallery(asset) {
  const grid = document.getElementById('photoGrid');
  const dialog = document.getElementById('lightbox');
  const img = document.getElementById('lbImg');
  const caption = document.getElementById('lbCaption');
  if (!grid || !dialog) return;
  let index = 0;
  const show = (i) => {
    index = (i + GALLERY.length) % GALLERY.length;
    const it = GALLERY[index];
    img.src = asset(it.src); img.alt = it.alt;
    caption.innerHTML = `${it.alt}<br><a href="${it.href}" target="_blank" rel="noopener">${it.credit} · Wikimedia Commons</a>`;
  };
  GALLERY.forEach((it, i) => {
    const fig = document.createElement('figure');
    const btn = document.createElement('button');
    btn.type = 'button'; btn.setAttribute('aria-label', `Enlarge photograph: ${it.alt}`);
    btn.innerHTML = `<img src="${asset(it.src)}" alt="${it.alt.replace(/"/g, '&quot;')}" width="800" height="520" loading="lazy">`;
    btn.addEventListener('click', () => { show(i); dialog.showModal(); });
    const cap = document.createElement('figcaption');
    cap.innerHTML = `${it.credit} · <a href="${it.href}" target="_blank" rel="noopener">source</a>`;
    cap.querySelector('a').addEventListener('click', (e) => e.stopPropagation());
    fig.append(btn, cap);
    grid.appendChild(fig);
  });
  document.getElementById('lbClose')?.addEventListener('click', () => dialog.close());
  document.getElementById('lbPrev')?.addEventListener('click', () => show(index - 1));
  document.getElementById('lbNext')?.addEventListener('click', () => show(index + 1));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });
}
