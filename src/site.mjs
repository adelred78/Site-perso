/**
 * src/site.mjs — ce qui est commun à toutes les pages du nouveau design :
 * <head>, en-tête, pied de page, et petites fonctions d'affichage.
 */

export const SITE = 'https://adelredjemi.vercel.app';
export const LINKEDIN = 'https://www.linkedin.com/in/m-redjemi/';
export const GITHUB = 'https://github.com/adelred78';
export const EMAIL = 'redjemitechkraft@gmail.com';
export const CV = '/assets/cv/CV-Adel-Redjemi.pdf?v=2026-10';

export const ROUTES = {
  fr: { home: '/fr/', projects: '/fr/projets', certs: '/fr/certifications', about: '/fr/a-propos', contact: '/fr/contact', cv: '/fr/cv' },
  en: { home: '/en/', projects: '/en/projects', certs: '/en/certifications', about: '/en/about', contact: '/en/contact', cv: '/en/resume' },
};

const T = {
  fr: {
    skip: 'Aller au contenu principal',
    nav: 'Navigation principale',
    pages: { home: 'Accueil', projects: 'Projets', certs: 'Certifications', about: 'À propos', contact: 'Contact' },
    langLabel: 'View in English',
    toLight: 'Passer en mode clair',
    toDark: 'Passer en mode sombre',
    cv: 'CV',
    menuOpen: 'Ouvrir le menu',
    menuClose: 'Fermer le menu',
    tagline: 'Étudiant Bachelor 02 · EPITECH Paris · Cyber &amp; Full-Stack',
    status: 'Recherche un stage de 4 à 6 mois · mars 2027',
    footerNav: 'Navigation',
    footerContact: 'Contact',
    place: 'Paris &amp; Île-de-France',
    rights: 'Tous droits réservés.',
  },
  en: {
    skip: 'Skip to main content',
    nav: 'Main navigation',
    pages: { home: 'Home', projects: 'Projects', certs: 'Certifications', about: 'About', contact: 'Contact' },
    langLabel: 'Voir en français',
    toLight: 'Switch to light mode',
    toDark: 'Switch to dark mode',
    cv: 'Resume',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    tagline: 'CS Student (B02) · EPITECH Paris · Cyber &amp; Full-Stack',
    status: 'Seeking a 4–6 month internship · March 2027',
    footerNav: 'Navigation',
    footerContact: 'Contact',
    place: 'Paris &amp; Île-de-France',
    rights: 'All rights reserved.',
  },
};

/* ── Fonctions d'affichage ───────────────────────────────── */

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Champ { fr, en } ou simple chaîne. */
export const loc = (field, lang) => (field == null ? '' : typeof field === 'string' ? field : (field[lang] ?? field.fr ?? ''));

/** Texte brut (JSON) → HTML, avec la typographie de la langue. */
export const text = (s, lang) => {
  const html = esc(s).replace(/'/g, '’');
  return lang === 'fr' ? html.replace(/ ([:;?!»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;') : html;
};

export const icon = (d, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;

export const external = 'target="_blank" rel="noopener"';

/** Drapeau décoratif : le nom de la langue est toujours écrit à côté. */
export const flag = (code, width, height) =>
  `<img class="flag" src="/assets/img/flags/${code}.svg" width="${width}" height="${height}" alt="" />`;

/* ── Page complète ───────────────────────────────────────── */

/**
 * @param {object} p lang, page (clé de ROUTES), title, description, ogTitle, ogDescription,
 *                   jsonLd, css[], js[], main (HTML), modals (HTML)
 *                   Pages de détail : routes { fr, en } et image (partage sur les réseaux)
 */
export function page(p) {
  const { lang, page: key } = p;
  const t = T[lang];
  const other = lang === 'fr' ? 'en' : 'fr';
  const route = (l) => p.routes?.[l] ?? ROUTES[l][key];
  const url = (l) => SITE + route(l);
  const image = SITE + (p.image ?? '/assets/img/og/portfolio.jpg');
  const links = Object.entries(t.pages);
  const current = (k) => (k === key ? ` aria-current="${p.routes ? 'true' : 'page'}"` : '');

  return `<!doctype html>
<!-- Page générée par scripts/build.mjs : modifier src/ ou data/, puis relancer « node scripts/build.mjs ». -->
<html lang="${lang}" data-theme="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${p.title}</title>
    <meta name="description" content="${p.description}" />
    <meta name="theme-color" content="#000000" />

    <!-- Thème posé avant le premier affichage : pas de flash. Sombre par défaut, sinon le choix du visiteur. -->
    <script>
      (function (d) {
        d.classList.add('js');
        try {
          if (localStorage.getItem('theme') === 'light') d.dataset.theme = 'light';
        } catch (e) {}
      })(document.documentElement);
    </script>

    <link rel="canonical" href="${url(lang)}" />
    <link rel="alternate" hreflang="fr" href="${url('fr')}" />
    <link rel="alternate" hreflang="en" href="${url('en')}" />
    <link rel="alternate" hreflang="x-default" href="${url('fr')}" />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${lang === 'fr' ? 'fr_FR' : 'en_US'}" />
    <meta property="og:locale:alternate" content="${lang === 'fr' ? 'en_US' : 'fr_FR'}" />
    <meta property="og:title" content="${p.ogTitle}" />
    <meta property="og:description" content="${p.ogDescription}" />
    <meta property="og:url" content="${url(lang)}" />
    <meta property="og:image" content="${image}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${p.ogTitle}" />
    <meta name="twitter:description" content="${p.ogDescription}" />
    <meta name="twitter:image" content="${image}" />

    <link rel="icon" type="image/svg+xml" href="/assets/favicon.svg?v=3" />
    <link rel="icon" href="/favicon.ico?v=3" />
    <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png?v=3" />

    <link rel="preload" href="/assets/fonts/funnel-display.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="preload" href="/assets/fonts/funnel-sans.woff2" as="font" type="font/woff2" crossorigin />
${['/css/site.css', ...p.css].map((h) => `    <link rel="stylesheet" href="${h}" />`).join('\n')}
${p.jsonLd ? `\n    <script type="application/ld+json">${JSON.stringify(p.jsonLd)}</script>\n` : ''}  </head>
  <body>
    <a class="skip-link" href="#main">${t.skip}</a>

    <header class="header" data-header>
      <div class="wrap header__in">
        <a class="header__logo" href="${ROUTES[lang].home}">Adel REDJEMI</a>
        <nav class="nav" id="nav" data-nav aria-label="${t.nav}">
          <ul>
${links.map(([k, label]) => `            <li><a href="${ROUTES[lang][k]}"${current(k)}>${label}</a></li>`).join('\n')}
            <li class="nav__lang"><a href="${route(other)}" hreflang="${other}" lang="${other}">${t.langLabel}</a></li>
          </ul>
        </nav>
        <div class="header__tools">
          <p class="lang">${['fr', 'en'].map((l) => (l === lang ? `<span aria-hidden="true">${l.toUpperCase()}</span>` : `<a href="${route(l)}" hreflang="${l}" lang="${l}" aria-label="${l.toUpperCase()}, ${t.langLabel}" title="${t.langLabel}">${l.toUpperCase()}</a>`)).join('')}</p>
          <button class="tool" type="button" data-theme-toggle data-to-light="${t.toLight}" data-to-dark="${t.toDark}" aria-label="${t.toLight}">
            ${icon('<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>', ' class="tool__moon"')}
            ${icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>', ' class="tool__sun"')}
          </button>
          <a class="button button--small" href="${ROUTES[lang].cv}"${current('cv')}>${t.cv}</a>
          <button class="tool burger" type="button" data-burger data-open="${t.menuOpen}" data-close="${t.menuClose}" aria-label="${t.menuOpen}" aria-expanded="false" aria-controls="nav">
            ${icon('<path d="M3 8h18"/><path d="M3 16h18"/>')}
          </button>
        </div>
      </div>
    </header>

    <main id="main">
${p.main}
    </main>

    <footer class="footer">
      <div class="wrap footer__main">
        <div>
          <a class="footer__logo" href="${ROUTES[lang].home}">Adel REDJEMI</a>
          <p class="muted">${t.tagline}</p>
          <p>${t.status}</p>
        </div>
        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav">${t.footerNav}</h2>
          <ul>
${links.map(([k, label]) => `            <li><a href="${ROUTES[lang][k]}">${label}</a></li>`).join('\n')}
          </ul>
        </nav>
        <div>
          <h2>${t.footerContact}</h2>
          <ul>
            <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
            <li><a href="${LINKEDIN}" ${external}>LinkedIn</a></li>
            <li><a href="${GITHUB}" ${external}>GitHub</a></li>
            <li><span class="muted">${t.place}</span></li>
          </ul>
        </div>
      </div>
      <div class="wrap footer__end">
        <p>© 2026 Adel Redjemi. ${t.rights}</p>
        <p>v3.0</p>
      </div>
    </footer>

${p.modals ?? ''}
${['/js/site.js', ...p.js].map((s) => `    <script type="module" src="${s}"></script>`).join('\n')}
  </body>
</html>
`;
}
