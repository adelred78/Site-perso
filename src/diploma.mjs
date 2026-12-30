/**
 * src/diploma.mjs — carte d'une certification (pages Accueil et Certifications). Style : css/diploma.css.
 * Une certification obtenue prend une légère teinte de son sujet : ajouter une entrée à COVERS
 * (et la classe .diploma--<nom> dans css/diploma.css). Sans entrée, la carte reste neutre.
 */
import { text, esc, loc, icon, external } from './site.mjs';

/* ── Teinte et pictogramme des certifications obtenues ───── */

const COVERS = {
  'linkedin-learning-java': {
    name: 'java',
    icon: '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 2.500c-1 1.200 1 2.300 0 3.500M12.500 2.500c-1 1.200 1 2.300 0 3.500"/>',
  },
  'agile-project-management': {
    name: 'agile',
    icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16M5.500 8h1M5.500 11h1M11.500 8h1M17.500 8h1M17.500 11h1M17.500 14h1"/>',
  },
};

/** Une certification. `level` : niveau du titre dans la page (2 ou 3). `t` : obtained, planned, verify. */
export const diploma = (c, t, lang, level = 2) => {
  const ok = c.status === 'obtained';
  const cover = ok ? COVERS[c.slug] : null;
  const title = text(loc(c.title, lang), lang);
  const cls = cover ? ` diploma--${cover.name}` : '';
  const state = ok ? `<b>${t.obtained}</b> ${esc(c.date ?? '')}` : `<b>${text(loc(c.targetDate, lang) || t.planned, lang)}</b>`;
  return `          <article class="diploma${cls}">
${cover ? `            ${icon(cover.icon, ' class="diploma__icon"').replace('stroke-width="2"', 'stroke-width="1.5"')}\n` : ''}            <p class="diploma__state">${state}</p>
            <h${level} class="diploma__title">${title}</h${level}>
            <p class="diploma__issuer">${text(loc(c.issuer, lang), lang)}</p>
            <p class="diploma__text">${text(loc(c.description, lang), lang)}</p>
${ok && c.verifyUrl ? `            <a class="button button--small" href="${esc(c.verifyUrl)}" ${external}>${t.verify}<span class="sr-only"> ${title}</span></a>\n` : ''}          </article>`;
};
