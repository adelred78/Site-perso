/**
 * project-page.js — page d'un projet : agrandit les images de la galerie.
 */
import { setupModal } from './site.js';

const dialog = document.querySelector('[data-zoom-dialog]');
const image = dialog?.querySelector('[data-zoom-image]');
const caption = dialog?.querySelector('[data-zoom-caption]');

if (dialog) {
  setupModal(dialog);
  document.querySelector('[data-gallery]').addEventListener('click', (e) => {
    const figure = e.target.closest('[data-zoom]')?.closest('figure');
    if (!figure) return;
    const small = figure.querySelector('img');
    image.src = small.src;
    image.width = small.getAttribute('width');
    image.height = small.getAttribute('height');
    image.alt = caption.textContent = figure.querySelector('figcaption').textContent;
    dialog.showModal();
  });
}
