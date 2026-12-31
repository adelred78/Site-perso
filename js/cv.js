/**
 * cv.js — page CV : agrandit le document. L'image en haute définition n'est chargée qu'à la demande.
 */
import { setupModal } from './site.js';

const dialog = document.querySelector('[data-cv-dialog]');
const image = dialog.querySelector('img');
const sheet = document.querySelector('[data-cv-zoom]');
setupModal(dialog);

sheet.addEventListener('click', (e) => {
  image.src ||= sheet.querySelector('img').currentSrc;
  if (image.dataset.src) {
    const large = new Image();
    large.src = image.dataset.src;
    large.decode().then(() => (image.src = large.src), () => {});
    delete image.dataset.src;
  }
  // On ouvre sur l'endroit touché (au clavier : en haut de la page).
  const box = sheet.getBoundingClientRect();
  const [x, y] = e.detail ? [(e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height] : [0, 0];
  dialog.showModal();
  dialog.scrollTo(x * dialog.scrollWidth - dialog.clientWidth / 2, y * dialog.scrollHeight - dialog.clientHeight / 2);
});
