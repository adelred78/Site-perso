/**
 * src/awards.mjs — distinctions, fenêtre du certificat et porte de coffre
 * (accueil, Certifications, Contact). Textes : `awards` dans src/home.content.mjs.
 */
import { esc } from './site.mjs';
import { FINE, BOLD } from './art.mjs';

/** @param {object} t textes des distinctions ; @param {string} id ancre ; @param {boolean} intro affiche le sous-titre */
export const awards = (t, id, intro = true) => `
      <section class="section" id="${id}" aria-labelledby="awards-title">
        <div class="wrap">
          <h2 class="title" id="awards-title">${t.title}</h2>
${intro ? `          <p class="muted">${t.text}</p>\n` : ''}          <div class="awards">
${t.items.map((a) => `            <article class="award">
              <div class="award__body">
                <h3>${a.name}<span>${t.place}</span></h3>
                <p class="muted">${a.text}</p>
                <a class="button" href="${a.src}" data-cert data-alt="${esc(a.alt)}" data-name="${esc(a.name)}">${t.view}<span class="sr-only"> ${a.name}</span></a>
              </div>
              <div class="medal" aria-hidden="true"><div class="metal"></div><svg class="ticks" viewBox="0 0 1000 1000">${BOLD}</svg><div class="disc"></div><span>1</span></div>
            </article>`).join('\n')}
          </div>
        </div>
      </section>`;

/** Porte du coffre, coupée en deux battants qui portent chacun la moitié du même volant. */
const half = (side) => `<div class="door door--${side}"><div class="door__wheel"><div class="door__turn"><div class="metal"></div><svg class="ticks" viewBox="0 0 1000 1000">${FINE}${BOLD}</svg><div class="disc" style="inset: 9%; --turn: 20deg"></div><div class="disc" style="inset: 22%; --turn: 90deg"></div><div class="door__eye"></div><div class="door__bar"></div></div></div></div>`;
export const doors = `<div aria-hidden="true">${half('left')}${half('right')}</div>`;

export const certificate = (t) => `    <dialog class="modal certificate" data-certificate>
      <div class="certificate__in">
        <div class="certificate__flash" aria-hidden="true"></div>
        <div class="certificate__frame">
          <img data-cert-img alt="" width="1600" height="1085" />
          <div class="certificate__sheen" aria-hidden="true"></div>
          ${doors}
        </div>
        <div class="certificate__foot">
          <p><b data-cert-name></b><span>${t.place}</span></p>
          <button class="button" type="button" data-close>${t.close}</button>
        </div>
      </div>
    </dialog>`;
