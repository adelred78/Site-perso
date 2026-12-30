/**
 * src/certs.mjs — page Certifications. Contenu : data/certifications.json.
 * Cartes : src/diploma.mjs.
 */
import { page } from './site.mjs';
import { BOLD } from './art.mjs';
import { awards, certificate } from './awards.mjs';
import { diploma } from './diploma.mjs';
import home from './home.content.mjs';

const T = {
  fr: {
    title: 'Certifi&shy;cations',
    name: 'Certifications',
    intro: 'Validations officielles et objectifs en préparation.',
    description: 'Certifications obtenues et en préparation par Adel Redjemi : Java, gestion de projets Agile, CS50, réseaux et cybersécurité.',
    list: 'Certifications obtenues et en préparation',
    obtained: 'Obtenue',
    planned: 'En préparation',
    verify: 'Vérifier la certification',
  },
  en: {
    title: 'Certifi&shy;cations',
    name: 'Certifications',
    intro: 'Official validations and upcoming goals.',
    description: 'Certifications earned and in progress by Adel Redjemi: Java, Agile project management, CS50, networking and cybersecurity.',
    list: 'Certifications earned and in progress',
    obtained: 'Earned',
    planned: 'In progress',
    verify: 'Verify certificate',
  },
};

/* ── Page ────────────────────────────────────────────────── */

export function certsPage(lang, data) {
  const t = T[lang];
  const honours = home[lang].awards;
  const byOrder = [...data.certs].sort((a, b) => a.order - b.order);
  const list = [...byOrder.filter((c) => c.status === 'obtained'), ...byOrder.filter((c) => c.status !== 'obtained')];
  return page({
    lang,
    page: 'certs',
    title: `${t.name} — Adel Redjemi`,
    description: t.description,
    ogTitle: `${t.name} — Adel Redjemi`,
    ogDescription: t.description,
    css: ['/css/awards.css', '/css/diploma.css', '/css/certs.css'],
    js: ['/js/awards.js'],
    main: `
      <section class="wrap certs-head">
        <div>
          <h1 class="page-title">${t.title}</h1>
          <p>${t.intro}</p>
        </div>
        <div class="rack" aria-hidden="true">${[0, 40, 90, 150].map((turn, i) => `<div style="--i: ${i}"><div class="metal"></div><svg class="ticks" viewBox="0 0 1000 1000">${BOLD}</svg><div class="disc" style="--turn: ${turn}deg"></div></div>`).join('')}</div>
      </section>

      <section class="wrap certs-list" aria-label="${t.list}">
        <div class="diplomas">
${list.map((c) => diploma(c, t, lang)).join('\n')}
        </div>
      </section>
${awards(honours, 'distinctions', false)}`,
    modals: `${certificate(honours)}\n`,
  });
}
