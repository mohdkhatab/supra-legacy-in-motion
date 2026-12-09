// Generation selector: rail buttons, cards, "view in showroom" buttons.
export function initGenerationSelector({ scrollTo, onShowroomGen }) {
  const go = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    scrollTo ? scrollTo(el) : el.scrollIntoView({ behavior: 'smooth' });
  };
  document.querySelectorAll('[data-goto]').forEach((b) => b.addEventListener('click', () => go(b.dataset.goto)));
  document.querySelectorAll('[data-showroom-gen]').forEach((b) =>
    b.addEventListener('click', () => { onShowroomGen?.(b.dataset.showroomGen); go('showroom'); }));
  return { go };
}
