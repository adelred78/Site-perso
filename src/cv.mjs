/**
 * src/cv.mjs — page CV : le document affiché en grand, avec téléchargement et aperçu du PDF.
 * Style : css/cv.css. Agrandissement : js/cv.js.
 *
 * Pour changer de CV (Vercel garde les anciens fichiers en mémoire) :
 *   1. remplacer assets/cv/CV-Adel-Redjemi.pdf et changer la date après « ?v= » dans src/site.mjs ;
 *   2. ajouter les trois aperçus sous un nouveau nom (apercu-<date>-900, -1500 et -2480.webp) ;
 *   3. mettre à jour DOC ci-dessous, puis lancer « node scripts/build.mjs ».
 */
import { page, text, esc, loc, external, icon, CV, ROUTES } from './site.mjs';

const DOC = {
  preview: '/assets/cv/apercu-2026-10', // suivi de -900.webp, -1500.webp et -2480.webp
  widths: [900, 1500, 2480],
  width: 1500,
  height: 2121,
  updated: { fr: 'Octobre 2026', en: 'October 2026' },
  projects: ['jobtracker', 'secure-vault', 'codename', 'smartbike'], // cités dans ce CV
};

const T = {
  fr: {
    title: 'Mon CV',
    meta: 'CV — Adel Redjemi · Développeur full-stack, EPITECH Paris',
    description: 'Le CV d’Adel Redjemi, étudiant à EPITECH Paris : à lire en ligne ou à télécharger en PDF. Stage de 4 à 6 mois dès mars 2027.',
    intro: 'À lire ici, ou à garder en PDF.',
    download: 'Télécharger le CV',
    open: 'Ouvrir le PDF',
    newTab: ' (nouvel onglet)',
    alt: 'CV d’Adel Redjemi : expérience chez Glikt, projets, formations, compétences et certifications. Le texte complet est dans le PDF.',
    zoom: 'Agrandir le CV',
    hint: 'Appuyez sur le CV pour l’agrandir.',
    close: 'Fermer',
    facts: 'Informations sur le CV',
    rows: [['Je recherche', 'Stage de 4 à 6 mois, dès mars 2027'], ['Mis à jour', DOC.updated.fr], ['Format', 'PDF, une page A4, en français']],
    projects: 'Les projets de ce CV',
    contact: 'Me contacter',
  },
  en: {
    title: 'My resume',
    meta: 'Resume — Adel Redjemi · Full-stack developer, EPITECH Paris',
    description: 'The resume of Adel Redjemi, student at EPITECH Paris: read it online or download the PDF. Seeking a 4–6 month internship from March 2027.',
    intro: 'Read it here, or keep the PDF.',
    download: 'Download resume',
    open: 'Open the PDF',
    newTab: ' (new tab)',
    alt: 'Resume of Adel Redjemi, in French: experience at Glikt, projects, education, skills and certifications. The full text is in the PDF.',
    zoom: 'Enlarge the resume',
    hint: 'Select the resume to enlarge it.',
    close: 'Close',
    facts: 'About this resume',
    rows: [['Looking for', '4–6 month internship, from March 2027'], ['Last updated', DOC.updated.en], ['Format', 'PDF, one A4 page, in French']],
    projects: 'Projects in this resume',
    contact: 'Contact me',
  },
};

const DOWNLOAD = icon('<path d="M12 4v11M7 10.500 12 15.500l5-5M5 20h14"/>');
const CLOSE = icon('<path d="M6 6l12 12M18 6 6 18"/>');

export function cvPage(lang, { projects }) {
  const t = T[lang];
  const r = ROUTES[lang];
  const srcset = DOC.widths.map((w) => `${DOC.preview}-${w}.webp ${w}w`).join(', ');
  const cited = DOC.projects.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
  const name = (p) => loc(p.title, lang).split(' — ')[0];

  return page({
    lang,
    page: 'cv',
    title: t.meta,
    description: t.description,
    ogTitle: t.meta,
    ogDescription: t.description,
    css: ['/css/cv.css'],
    js: ['/js/cv.js'],
    main: `
      <header class="wrap cv-head">
        <h1 class="page-title">${t.title}</h1>
        <p class="muted">${t.intro}</p>
      </header>

      <div class="wrap cv">
        <aside class="cv__side" aria-label="${t.facts}">
          <div class="cv__actions">
            <a class="button button--main" href="${CV}" download>${DOWNLOAD}${t.download}</a>
            <a class="button" href="${CV}" ${external}>${t.open}<span class="sr-only">${t.newTab}</span></a>
          </div>
          <div class="cv__facts">
            <dl>
${t.rows.map(([k, v]) => `              <div><dt>${k}</dt><dd>${text(v, lang)}</dd></div>`).join('\n')}
            </dl>
            <h2>${t.projects}</h2>
            <ul>
${cited.map((p) => `              <li><a href="${r.projects}/${p.slug}">${text(name(p), lang)}</a></li>`).join('\n')}
            </ul>
            <a class="link" href="${r.contact}">${t.contact}</a>
          </div>
        </aside>

        <div class="cv__page">
          <button class="cv__sheet" type="button" data-cv-zoom aria-label="${t.zoom}">
            <img src="${DOC.preview}-1500.webp" srcset="${srcset}" sizes="(max-width: 1040px) calc(100vw - 40px), 760px" width="${DOC.width}" height="${DOC.height}" alt="${esc(t.alt)}" fetchpriority="high" />
          </button>
          <p class="muted cv__hint">${t.hint}</p>
        </div>
      </div>`,
    modals: `    <dialog class="modal cv-zoom" data-cv-dialog aria-label="${t.title}">
      <img alt="${esc(t.alt)}" width="${DOC.width}" height="${DOC.height}" data-src="${DOC.preview}-2480.webp" />
      <button class="icon-button cv-zoom__close" type="button" data-close aria-label="${t.close}">${CLOSE}</button>
    </dialog>`,
  });
}
