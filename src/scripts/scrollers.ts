/**
 * Bandes qui défilent à l’horizontale (menu principal, pastilles de filtre, stories) :
 * - un fondu sur le bord (classes `fade-l` / `fade-r`) signale qu’il reste des éléments hors écran ;
 * - l’élément actif (page courante, filtre choisi) est ramené dans la zone visible au chargement.
 * Sans JavaScript, les bandes défilent normalement, sans fondu.
 */
const SELECTOR = '.nav-links, .chips, .stories';

function update(strip: HTMLElement) {
  const max = strip.scrollWidth - strip.clientWidth;
  strip.classList.toggle('fade-l', max > 2 && strip.scrollLeft > 2);
  strip.classList.toggle('fade-r', max > 2 && strip.scrollLeft < max - 2);
}

function reveal(strip: HTMLElement) {
  const active = strip.querySelector<HTMLElement>('[aria-current="page"], [aria-pressed="true"]');
  if (!active || strip.scrollWidth <= strip.clientWidth) return;
  const left = active.offsetLeft - strip.offsetLeft;
  if (left + active.offsetWidth > strip.clientWidth) {
    strip.scrollLeft = left - (strip.clientWidth - active.offsetWidth) / 2;
  }
}

const strips = [...document.querySelectorAll<HTMLElement>(SELECTOR)];
for (const strip of strips) {
  reveal(strip);
  update(strip);
  strip.addEventListener('scroll', () => update(strip), { passive: true });
}
window.addEventListener('resize', () => strips.forEach(update), { passive: true });
