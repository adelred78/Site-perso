/**
 * about.js — page À propos : lettres du titre à déformer, et traits de rappel entre le texte et ses notes.
 * Rien d'indispensable ici : sans ce script, l'article et ses notes se lisent normalement.
 */
import { reduceMotion } from './site.js';
import { parse, draw } from './bezier.mjs';

/* ── Lettres du titre ────────────────────────────────────── */

const REACH = 16; // px : distance à laquelle un point s'attrape

function initWord(svg, onUse) {
  const paths = [...svg.querySelectorAll('[data-d]')];
  const cmds = parse(svg.querySelector('[data-d="outline"]').getAttribute('d'));
  const cursor = document.createElementNS(svg.namespaceURI, 'path');
  cursor.setAttribute('class', 'word__cursor');
  svg.append(cursor);

  /* Chaque point déplaçable entraîne ceux qui en dépendent : ses doubles et ses deux poignées. */
  const points = [];
  const anchors = new Map();
  let last = null;
  const anchor = (p) => {
    const key = p.join();
    if (!anchors.has(key)) {
      anchors.set(key, { at: p, moves: [] });
      points.push(anchors.get(key));
    }
    anchors.get(key).moves.push(p);
    return anchors.get(key);
  };
  cmds.forEach(({ op, pts }) => {
    if (op === 'M') last = null;
    if (op === 'Z') return;
    const end = anchor(pts.at(-1));
    if (op === 'C') {
      last?.moves.push(pts[0]);
      end.moves.push(pts[1]);
      points.push({ at: pts[0], moves: [pts[0]] }, { at: pts[1], moves: [pts[1]] });
    }
    last = end;
  });

  const render = () => {
    const d = draw(cmds);
    paths.forEach((path) => path.setAttribute('d', d[path.dataset.d]));
  };
  const toUnits = (e) => {
    const m = svg.getScreenCTM();
    return [(e.clientX - m.e) / m.a, (e.clientY - m.f) / m.d, m.a];
  };
  const nearest = (e) => {
    const [x, y, scale] = toUnits(e);
    let best = null;
    let min = REACH / scale;
    points.forEach((p) => {
      const d = Math.hypot(p.at[0] - x, p.at[1] - y);
      if (d < min) [best, min] = [p, d];
    });
    return best;
  };
  const mark = (p) => {
    svg.classList.toggle('is-near', Boolean(p));
    if (p) cursor.setAttribute('d', `M${p.at[0]} ${p.at[1]}h0`);
    else cursor.removeAttribute('d');
  };

  let held = null;
  let frame = 0;
  const place = (dx, dy) => {
    held.moves.forEach((p, i) => {
      p[0] = held.home[i][0] + dx;
      p[1] = held.home[i][1] + dy;
    });
    render();
    mark(held);
  };

  /** Le point relâché revient à sa place, avec un léger rebond. */
  const release = () => {
    svg.classList.remove('is-held');
    const { dx, dy } = held;
    const t0 = performance.now();
    const settle = (now) => {
      const t = (now - t0) / 1000;
      const k = reduceMotion.matches || t > 0.9 ? 0 : Math.exp(-6 * t) * Math.cos(16 * t);
      place(dx * k, dy * k);
      if (k) frame = requestAnimationFrame(settle);
      else {
        held = null;
        mark(null);
      }
    };
    settle(t0);
  };

  // L'écoute se fait autour du mot : les points du bord dépassent du dessin.
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    if (held?.active) {
      const [x, y] = toUnits(e);
      held.dx = x - held.x;
      held.dy = y - held.y;
      place(held.dx, held.dy);
    } else if (!held) mark(e.target.closest?.('.lockup__drawn') ? nearest(e) : null);
  });
  svg.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button || held?.active) return;
    if (held) {
      cancelAnimationFrame(frame);
      place(0, 0);
      held = null;
    }
    const p = nearest(e);
    if (!p) return;
    e.preventDefault();
    const [x, y] = toUnits(e);
    held = Object.assign(p, { x, y, dx: 0, dy: 0, home: p.moves.map((q) => [...q]), active: true });
    svg.classList.add('is-held');
    svg.setPointerCapture(e.pointerId);
  });
  const end = () => {
    if (!held?.active) return;
    held.active = false;
    onUse();
    release();
  };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);
}

function initLettering() {
  const words = document.querySelectorAll('[data-word]');
  if (!words.length || !window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 761px)').matches) return;
  const hint = document.querySelector('[data-hint]');
  hint.hidden = false;
  words.forEach((svg) => initWord(svg, () => (hint.style.visibility = 'hidden')));
}

/* ── Traits de rappel ────────────────────────────────────── */

function initLeaders() {
  const article = document.querySelector('[data-article]');
  const layer = article?.querySelector('[data-leaders]');
  if (!layer) return;
  const pairs = [...article.querySelectorAll('[data-ref]')].map((ref) => ({ ref, note: document.querySelector(ref.hash) }));
  const text = article.querySelector('.article__text');

  const trace = () => {
    if (getComputedStyle(layer).display === 'none') return;
    const base = article.getBoundingClientRect();
    const edge = text.getBoundingClientRect().right - base.left + 14;
    layer.innerHTML = pairs
      .map(({ ref, note }) => {
        const from = [...ref.getClientRects()].at(-1);
        const to = note.getBoundingClientRect();
        const y0 = Math.round(from.bottom - base.top) - 3.5;
        const x1 = Math.round(to.left - base.left) - 22;
        const y1 = Math.round(to.top - base.top) + 12.5;
        const turn = Math.min(Math.abs(y1 - y0), 28) * Math.sign(y1 - y0); // le trait tourne à 45°, puis descend
        const mid = Math.round((edge + x1) / 2);
        const bend = Math.abs(turn) / 2;
        return `<g class="leader"><path class="leader__run" d="M${from.right - base.left} ${y0}H${edge}"/><path d="M${edge} ${y0}H${mid - bend}L${mid} ${y0 + turn / 2}V${y1 - turn / 2}L${mid + bend} ${y1}H${x1}"/><rect x="${edge - 4}" y="${y0 - 4}" width="8" height="8"/><rect x="${x1 - 4}" y="${y1 - 4}" width="8" height="8"/></g>`;
      })
      .join('');
  };

  pairs.forEach(({ ref, note }, i) => {
    const light = (on) => {
      ref.classList.toggle('is-on', on);
      layer.children[i]?.classList.toggle('is-on', on);
    };
    [ref, note].forEach((el) => {
      el.addEventListener('pointerenter', () => light(true));
      el.addEventListener('pointerleave', () => light(false));
      el.addEventListener('focusin', () => light(true));
      el.addEventListener('focusout', () => light(false));
    });
  });

  new ResizeObserver(trace).observe(article);
  document.fonts.ready.then(trace);
}

/* ── Frise : la date du jour ─────────────────────────────── */

function initToday() {
  const path = document.querySelector('[data-path]');
  if (!path) return;
  const total = Number(path.dataset.years) * 12;
  const now = new Date();
  const months = (now.getFullYear() - path.dataset.start) * 12 + now.getMonth() + now.getDate() / 31;
  if (months < 0 || months > total) return; // hors de l'échelle : on garde la valeur du HTML
  const pct = (m) => `${(m / total) * 100}%`;
  path.querySelector('[data-today]').style.left = pct(months);
  path.querySelectorAll('[data-since]').forEach((bar) => (bar.style.width = pct(Math.max(0.5, months - bar.dataset.since))));
}

initLettering();
initLeaders();
initToday();
