#!/usr/bin/env node
/**
 * Génère les pages du nouveau design (aucune dépendance à installer) :
 *
 *   node scripts/build.mjs
 *
 * Lit   : src/ (gabarits et textes) + data/*.json (projets, certifications, recommandations)
 * Écrit : accueil, Projets (liste et détail), Certifications, À propos, Contact et CV, en français et en anglais
 *
 * Le HTML généré est versionné : Vercel sert des fichiers statiques, sans étape de build.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { homePage } from '../src/home.mjs';
import { projectsPage } from '../src/projects.mjs';
import { projectPage } from '../src/project.mjs';
import { certsPage } from '../src/certs.mjs';
import { contactPage } from '../src/contact.mjs';
import { aboutPage } from '../src/about.mjs';
import { cvPage } from '../src/cv.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = (file) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', file), 'utf8'));

const data = {
  projects: json('projects.json').projects,
  certs: json('certifications.json').certifications,
  recos: json('recommendations.json'),
};

const pages = {
  'fr/index.html': homePage('fr', data),
  'en/index.html': homePage('en', data),
  'fr/projets.html': projectsPage('fr', data),
  'en/projects.html': projectsPage('en', data),
  'fr/certifications.html': certsPage('fr', data),
  'en/certifications.html': certsPage('en', data),
  'fr/contact.html': contactPage('fr'),
  'en/contact.html': contactPage('en'),
  'fr/a-propos.html': aboutPage('fr'),
  'en/about.html': aboutPage('en'),
  'fr/cv.html': cvPage('fr', data),
  'en/resume.html': cvPage('en', data),
};
for (const { slug } of data.projects) {
  pages[`fr/projets/${slug}.html`] = projectPage('fr', slug, data);
  pages[`en/projects/${slug}.html`] = projectPage('en', slug, data);
}

for (const [file, html] of Object.entries(pages)) {
  const target = path.join(ROOT, file);
  const same = fs.existsSync(target) && fs.readFileSync(target, 'utf8') === html;
  if (!same) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
  }
  console.log(`${same ? 'inchangé' : 'généré  '}  ${file}  (${(html.length / 1024).toFixed(0)} Ko)`);
}
