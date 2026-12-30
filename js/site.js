/**
 * site.js — comportements communs aux pages du nouveau design :
 * thème sombre / clair, en-tête, menu mobile et fenêtres <dialog>.
 */

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const root = document.documentElement;

/* ── Thème ───────────────────────────────────────────────── */

/** Le thème est déjà posé par le script en ligne du <head> : ici on gère seulement le bouton. */
function initTheme() {
  const button = document.querySelector('[data-theme-toggle]');
  const meta = document.querySelector('meta[name="theme-color"]');

  const sync = () => {
    const light = root.dataset.theme === 'light';
    meta?.setAttribute('content', light ? '#ffffff' : '#000000');
    button?.setAttribute('aria-label', light ? button.dataset.toDark : button.dataset.toLight);
  };

  sync();
  button?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('theme', root.dataset.theme);
    } catch {
      /* Stockage bloqué : le thème vaut seulement pour cette page. */
    }
    sync();
  });
}

/* ── En-tête et menu mobile ──────────────────────────────── */

function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;

  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const burger = header.querySelector('[data-burger]');
  const nav = header.querySelector('[data-nav]');
  if (!burger || !nav) return;

  const outside = document.querySelectorAll('main, footer');
  const setOpen = (open) => {
    root.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? burger.dataset.close : burger.dataset.open);
    outside.forEach((el) => (el.inert = open));
  };

  burger.addEventListener('click', () => setOpen(!root.classList.contains('menu-open')));
  nav.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('menu-open')) {
      setOpen(false);
      burger.focus();
    }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => e.matches && setOpen(false));
}

/* ── Fenêtres ────────────────────────────────────────────── */

/**
 * Prépare un <dialog class="modal"> : fermeture animée par Échap, clic sur le fond ou [data-close].
 * Le navigateur gère lui-même le piège à focus et le retour du focus sur le déclencheur.
 */
export function setupModal(dialog) {
  const close = () => {
    if (!dialog.open || dialog.classList.contains('is-closing')) return;
    if (reduceMotion.matches) {
      dialog.close();
      return;
    }
    dialog.classList.add('is-closing');
    setTimeout(() => dialog.close(), 180);
  };

  let downOnVeil = false;
  dialog.addEventListener('pointerdown', (e) => (downOnVeil = e.target === dialog));
  dialog.addEventListener('click', (e) => {
    if ((e.target === dialog && downOnVeil) || e.target.closest('[data-close]')) close();
  });
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  dialog.addEventListener('close', () => dialog.classList.remove('is-closing'));

  return { close };
}

initTheme();
initHeader();
