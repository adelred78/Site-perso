/**
 * projects-page.js — cadran et filtres de la page Projets.
 * Tous les projets sont déjà dans le HTML ; ce script ne fait que les montrer ou les cacher.
 */
import { reduceMotion } from './site.js';

const selector = document.querySelector('[data-selector]');
const stops = [...selector.querySelectorAll('[data-domain]')];
const types = [...document.querySelectorAll('.segment [data-type]')];
const tiles = [...document.querySelectorAll('.tile')];
const grid = document.querySelector('[data-tiles]');
const none = document.querySelector('[data-none]');
const knob = selector.querySelector('[data-knob]');
const needle = selector.querySelector('[data-turn]');
const hub = selector.querySelector('[role="status"]');

const STEP = 360 / stops.length;
let domain = 0; // cran choisi
let type = 'all';
let angle = 0; // angle réel de l'aiguille, sans repasser par 0

/** Plus court chemin entre deux angles, entre -180 et 180°. */
const shortest = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;

const turnTo = (deg) => {
  angle = deg;
  needle.style.transform = `rotate(${deg.toFixed(1)}deg)`;
};

const fits = (tile, key) => (key === 'all' || tile.dataset.domain === key) && (type === 'all' || tile.dataset.type === type);

function filter() {
  const key = stops[domain].dataset.domain;
  let shown = 0;
  // Relance l'apparition des blocs à chaque nouveau choix.
  grid.classList.remove('is-filtered');
  void grid.offsetWidth;
  tiles.forEach((tile) => {
    tile.hidden = !fits(tile, key);
    if (!tile.hidden) tile.style.animationDelay = `${Math.min(shown++, 8) * 40}ms`;
  });
  grid.classList.add('is-filtered');
  none.hidden = shown > 0;

  hub.querySelector('[data-shown]').textContent = shown;
  hub.querySelector('[data-unit]').textContent = shown > 1 ? hub.dataset.many : hub.dataset.one;
  stops.forEach((stop, i) => {
    stop.setAttribute('aria-pressed', String(i === domain));
    stop.querySelector('[data-count]').textContent = tiles.filter((tile) => fits(tile, stop.dataset.domain)).length;
  });
  types.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.type === type)));
}

function pick(i) {
  domain = i;
  turnTo(angle + shortest(i * STEP - angle));
  filter();
}

stops.forEach((stop, i) => stop.addEventListener('click', () => pick(i)));
types.forEach((button) =>
  button.addEventListener('click', () => {
    type = button.dataset.type;
    filter();
  })
);

/* ── Tourner le cadran à la main ─────────────────────────── */

let held = null;
const pointerAngle = (e) => {
  const box = knob.getBoundingClientRect();
  return (Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2) * 180) / Math.PI;
};

knob.addEventListener('pointerdown', (e) => {
  if (e.button) return;
  held = { deg: pointerAngle(e), moved: 0 };
  knob.setPointerCapture(e.pointerId);
  knob.classList.add('is-held');
});

knob.addEventListener('pointermove', (e) => {
  if (!held) return;
  const deg = pointerAngle(e);
  const delta = shortest(deg - held.deg);
  held.deg = deg;
  held.moved += Math.abs(delta);
  turnTo(angle + delta);
  const nearest = ((Math.round(angle / STEP) % stops.length) + stops.length) % stops.length;
  if (nearest !== domain) {
    domain = nearest;
    filter();
  }
});

const release = () => {
  if (!held) return;
  const { moved } = held;
  held = null;
  knob.classList.remove('is-held');
  // Simple clic : cran suivant. Après une rotation : l'aiguille se cale sur le cran choisi.
  if (moved < 4) pick((domain + 1) % stops.length);
  else turnTo(angle + shortest(domain * STEP - angle));
};
knob.addEventListener('pointerup', release);
knob.addEventListener('pointercancel', () => {
  if (!held) return;
  held = null;
  knob.classList.remove('is-held');
  turnTo(angle + shortest(domain * STEP - angle));
});

/* La lumière du métal suit la souris */
if (!reduceMotion.matches) {
  let frame = 0;
  document.querySelector('.picker').addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const box = knob.getBoundingClientRect();
      knob.style.setProperty('--light', `${(((e.clientX - box.left) / box.width - 0.5) * 24).toFixed(1)}deg`);
    });
  });
}
