/**
 * home.js — interactions de l'accueil : cadran et recommandations (certificats : awards.js).
 * Tout le contenu est déjà dans le HTML ; ce script ne fait que l'animer.
 */
import { reduceMotion, setupModal } from './site.js';

/* ── Cadran ──────────────────────────────────────────────── */

const RING_OUTER = 452; // bord extérieur du premier anneau (cadran de 1000 unités)
const RING_WIDTH = 48;
const HUB = 116;
const SNAP = 14; // degrés : en dessous, l'anneau relâché se cale tout seul

/** Ramène un angle entre -180 et 180°. */
const normalize = (deg) => ((((deg + 180) % 360) + 360) % 360) - 180;
const ease = (x) => (x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2);

function initDial() {
  const dial = document.querySelector('[data-dial]');
  if (!dial) return;

  const rings = [...dial.querySelectorAll('[data-ring]')];
  const start = rings.map((ring) => Number(ring.dataset.from));
  let angles = reduceMotion.matches ? rings.map(() => 0) : [...start];
  let frame = 0;
  let timer = 0;

  const paint = () => {
    let open = true;
    rings.forEach((ring, i) => {
      const lit = Math.abs(normalize(angles[i])) < 1.5;
      open &&= lit;
      ring.style.transform = `rotate(${angles[i].toFixed(2)}deg)`;
      ring.classList.toggle('is-lit', lit);
    });
    dial.classList.toggle('is-locked', !open);
  };

  /** Fait tourner les anneaux vers `target`, chacun décalé de `stagger` ms. */
  const turn = (target, duration, stagger, done) => {
    cancelAnimationFrame(frame);
    if (reduceMotion.matches) {
      angles = [...target];
      paint();
      done?.();
      return;
    }
    const from = [...angles];
    const t0 = performance.now();
    const step = (now) => {
      let running = false;
      angles = from.map((a, i) => {
        const x = Math.min(1, Math.max(0, (now - t0 - i * stagger) / duration));
        running ||= x < 1;
        return a + (target[i] - a) * ease(x);
      });
      paint();
      if (running) frame = requestAnimationFrame(step);
      else done?.();
    };
    frame = requestAnimationFrame(step);
  };

  const align = () => turn(angles.map((a) => a - normalize(a)), 1300, 190);

  const scramble = () => {
    clearTimeout(timer);
    turn(
      angles.map((a, i) => a + start[(i + 3) % start.length]),
      700,
      40,
      () => (timer = setTimeout(align, 260))
    );
  };

  dial.querySelector('[data-dial-spin]').addEventListener('click', scramble);

  /* Rotation d'un anneau à la main */
  const locate = (e) => {
    const box = dial.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 1000 - 500;
    const y = ((e.clientY - box.top) / box.height) * 1000 - 500;
    return { radius: Math.hypot(x, y), deg: (Math.atan2(y, x) * 180) / Math.PI };
  };
  let held = null;

  dial.addEventListener('pointerdown', (e) => {
    const { radius, deg } = locate(e);
    if (e.button || radius < HUB || radius > RING_OUTER) return;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    held = { ring: Math.min(rings.length - 1, Math.floor((RING_OUTER - radius) / RING_WIDTH)), deg };
    dial.setPointerCapture(e.pointerId);
    dial.classList.add('is-held');
  });

  dial.addEventListener('pointermove', (e) => {
    if (!held) return;
    const { deg } = locate(e);
    angles[held.ring] += normalize(deg - held.deg);
    held.deg = deg;
    paint();
  });

  const release = () => {
    if (!held) return;
    const { ring } = held;
    held = null;
    dial.classList.remove('is-held');
    turn(angles.map((a, i) => (i === ring && Math.abs(normalize(a)) < SNAP ? a - normalize(a) : a)), 260, 0);
  };
  dial.addEventListener('pointerup', release);
  dial.addEventListener('pointercancel', release);

  /* La lumière du métal suit la souris */
  let light = 0;
  document.querySelector('[data-hero]').addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || light) return;
    light = requestAnimationFrame(() => {
      light = 0;
      const box = dial.getBoundingClientRect();
      dial.style.setProperty('--light', `${(((e.clientX - box.left) / box.width - 0.5) * 46).toFixed(1)}deg`);
    });
  });

  paint();
  if (!reduceMotion.matches) timer = setTimeout(() => turn(rings.map(() => 0), 1500, 230), 450);
}

/* ── Recommandations ─────────────────────────────────────── */

function initRecos() {
  const section = document.querySelector('[data-recos]');
  if (!section) return;

  const stage = section.querySelector('[data-stage]');
  const spot = section.querySelector('[data-spot]');
  const tabs = [...section.querySelectorAll('[role="tab"]')];
  const panels = [...section.querySelectorAll('[role="tabpanel"]')];
  const filters = [...section.querySelectorAll('[data-trait-filter]')];
  const count = section.querySelector('[data-count]');
  const playButton = section.querySelector('[data-autoplay]');
  const n = tabs.length;

  let index = 0;
  let trait = null;
  let playing = !reduceMotion.matches;
  const holds = new Set(['offscreen']); // raisons de suspendre le défilement

  /* Chaque mot de la citation apparaît l'un après l'autre */
  panels.forEach((panel) => {
    let i = 0;
    const walker = document.createTreeWalker(panel.querySelector('[data-quote]'), NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const parts = node.data.split(/([ \n]+)/).map((part) => {
        if (!part.trim()) return part;
        const word = document.createElement('span');
        word.className = 'word';
        word.style.setProperty('--i', i++);
        word.textContent = part;
        return word;
      });
      node.replaceWith(...parts);
    });
  });

  /* Barres de progression : ce sont elles qui rythment le défilement */
  const bars = [...section.querySelectorAll('[data-ms]')].map((el) => {
    const bar = el.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: Number(el.dataset.ms), fill: 'both' });
    bar.pause();
    bar.addEventListener('finish', () => {
      if (playing && bars[index] === bar) show(neighbour(1));
    });
    return bar;
  });

  const matches = (i) => !trait || tabs[i].dataset.traits.split(' ').includes(trait);
  const neighbour = (dir) => {
    for (let k = 1; k <= n; k += 1) {
      const i = (index + dir * k + n * n) % n;
      if (matches(i)) return i;
    }
    return index;
  };

  const syncBars = () =>
    bars.forEach((bar, i) => {
      if (i === index && playing) {
        if (holds.size) bar.pause();
        else if (bar.playState !== 'running') bar.play();
        return;
      }
      bar.pause();
      bar.currentTime = i <= index ? bar.effect.getTiming().duration : 0;
    });

  const hold = (reason, on) => {
    holds[on ? 'add' : 'delete'](reason);
    syncBars();
  };

  const setPlaying = (on) => {
    playing = on;
    playButton.classList.toggle('is-paused', !on);
    playButton.setAttribute('aria-label', on ? playButton.dataset.pause : playButton.dataset.play);
    if (on) bars[index].currentTime = 0;
    syncBars();
  };

  const enter = (panel) => {
    panel.classList.remove('is-in');
    void panel.offsetWidth; // relance l'animation des mots
    panel.classList.add('is-in');
  };

  function show(i, { user = false, focus = false } = {}) {
    const changed = i !== index;
    index = i;
    if (user) setPlaying(false);
    tabs.forEach((tab, k) => {
      tab.setAttribute('aria-selected', String(k === i));
      tab.tabIndex = k === i ? 0 : -1;
    });
    panels.forEach((panel, k) => {
      panel.classList.toggle('is-active', k === i);
      panel.inert = k !== i;
    });
    count.textContent = i + 1;
    bars[i].currentTime = 0;
    syncBars();
    if (changed) enter(panels[i]);
    if (focus) tabs[i].focus();
  }

  /* Onglets : souris, doigt et clavier */
  tabs.forEach((tab, i) => tab.addEventListener('click', () => show(i, { user: true })));
  tabs[0].parentElement.addEventListener('keydown', (e) => {
    const target = { ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1, Home: 0, End: n - 1 }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    show((target + n) % n, { user: true, focus: true });
  });
  section.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => show(neighbour(Number(b.dataset.step)), { user: true })));
  playButton.addEventListener('click', () => setPlaying(!playing));

  let swipe = null;
  spot.addEventListener('pointerdown', (e) => (swipe = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY }));
  spot.addEventListener('pointercancel', () => (swipe = null));
  spot.addEventListener('pointerup', (e) => {
    if (!swipe) return;
    const dx = e.clientX - swipe.x;
    const dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) show(neighbour(dx < 0 ? 1 : -1), { user: true });
  });

  /* Filtre par qualité */
  const setTrait = (id) => {
    trait = id;
    [section, document.querySelector('[data-reader]')].forEach((el) => {
      el.classList.toggle('has-trait', Boolean(id));
      el.querySelectorAll('mark[data-trait]').forEach((m) => m.classList.toggle('is-hot', m.dataset.trait === id));
    });
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.traitFilter === id)));
    tabs.forEach((tab, i) => tab.classList.toggle('is-dim', !matches(i)));
    if (!matches(index)) show(neighbour(1), { user: true });
  };
  filters.forEach((b) => b.addEventListener('click', () => setTrait(trait === b.dataset.traitFilter ? null : b.dataset.traitFilter)));

  /* Le défilement s'arrête au survol, au clavier, hors de l'écran ou onglet masqué */
  stage.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && hold('hover', true));
  stage.addEventListener('pointerleave', () => hold('hover', false));
  stage.addEventListener('focusin', (e) => hold('focus', e.target.matches(':focus-visible')));
  stage.addEventListener('focusout', () => hold('focus', false));
  document.addEventListener('visibilitychange', () => hold('hidden', document.hidden));
  new IntersectionObserver(([entry]) => hold('offscreen', !entry.isIntersecting), { threshold: 0.35 }).observe(spot);

  /* Liseuse */
  const reader = document.querySelector('[data-reader]');
  const pages = [...reader.querySelectorAll('[data-reader-item]')];
  const readerCount = reader.querySelector('[data-reader-count]');
  let page = 0;
  setupModal(reader);

  const turnTo = (i) => {
    page = (i + n) % n;
    pages.forEach((el, k) => (el.hidden = k !== page));
    pages[page].querySelector('.reader__scroll').scrollTop = 0;
    readerCount.textContent = page + 1;
  };

  section.querySelector('[data-read]').addEventListener('click', () => {
    setPlaying(false);
    turnTo(index);
    reader.showModal();
  });
  reader.addEventListener('close', () => page !== index && show(page));
  reader.addEventListener('click', (e) => {
    const step = e.target.closest('[data-reader-step]');
    if (step) turnTo(page + Number(step.dataset.readerStep));

    const lang = e.target.closest('[data-reader-lang]')?.dataset.readerLang;
    if (lang) {
      reader.querySelectorAll('[data-reader-text]').forEach((el) => (el.hidden = el.dataset.readerText !== lang));
      reader.querySelectorAll('[data-reader-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.readerLang === lang)));
    }
  });
  reader.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') turnTo(page + 1);
    if (e.key === 'ArrowLeft') turnTo(page - 1);
  });

  setPlaying(playing);
  show(0);
}

initDial();
initRecos();
