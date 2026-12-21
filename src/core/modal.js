/**
 * modal.js — one shared dialog. Opens by "growing" out of the element
 * that was clicked (FLIP), so every game / certificate / photo
 * visibly unfolds from its card. Supports galleries with prev/next.
 */
import { gsap, lenis } from './motion.js';
import { $ } from './util.js';
import { icons } from './icons.js';

let sceneRef = null, originEl = null, onCloseCb = null, keyHandler = null, lastFocus = null;
const modal = () => $('#modal'), panel = () => $('#modalPanel'), body = () => $('#modalBody');

export function initModal(scene) {
  sceneRef = scene;
  modal().addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeModal(); });
}

export function openModal({ html, origin, wide = false, onOpen, onClose, theme }) {
  const m = modal(), p = panel();
  lastFocus = document.activeElement;
  originEl = origin || null; onCloseCb = onClose || null;
  body().innerHTML = html;
  p.classList.toggle('modal__panel--wide', wide);
  p.style.setProperty('--modal-accent', theme || 'var(--leaf)');
  m.setAttribute('aria-hidden', 'false');
  m.classList.add('is-open');
  lenis?.stop();
  document.documentElement.style.overflow = 'hidden';
  sceneRef?.pulse();

  // FLIP from origin rect
  const to = p.getBoundingClientRect();
  gsap.killTweensOf(p);
  gsap.fromTo($('.modal__scrim', m), { opacity: 0 }, { opacity: 1, duration: .5 });
  if (originEl) {
    const from = originEl.getBoundingClientRect();
    gsap.fromTo(p, {
      x: from.left + from.width / 2 - (to.left + to.width / 2),
      y: from.top + from.height / 2 - (to.top + to.height / 2),
      scaleX: from.width / to.width, scaleY: from.height / to.height,
      rotateX: 12, opacity: .4, borderRadius: 18
    }, { x: 0, y: 0, scaleX: 1, scaleY: 1, rotateX: 0, opacity: 1, duration: .85, ease: 'expo.out', clearProps: 'transform' });
  } else {
    gsap.fromTo(p, { y: 60, scale: .92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .7, ease: 'expo.out' });
  }
  gsap.fromTo(body().children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .06, delay: .25, ease: 'power3.out' });

  keyHandler = (e) => {
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') body().querySelector('[data-next]')?.click();
    if (e.key === 'ArrowLeft') body().querySelector('[data-prev]')?.click();
  };
  document.addEventListener('keydown', keyHandler);
  setTimeout(() => p.focus({ preventScroll: true }), 50);
  onOpen?.(body());
}

export function closeModal() {
  const m = modal(), p = panel();
  if (!m.classList.contains('is-open')) return;
  document.removeEventListener('keydown', keyHandler);
  const done = () => {
    m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true');
    body().innerHTML = ''; gsap.set(p, { clearProps: 'all' });
    lenis?.start(); document.documentElement.style.overflow = '';
    onCloseCb?.(); lastFocus?.focus?.({ preventScroll: true });
  };
  gsap.to($('.modal__scrim', m), { opacity: 0, duration: .4 });
  if (originEl && document.body.contains(originEl)) {
    const from = originEl.getBoundingClientRect(), to = p.getBoundingClientRect();
    gsap.to(p, {
      x: from.left + from.width / 2 - (to.left + to.width / 2), y: from.top + from.height / 2 - (to.top + to.height / 2),
      scaleX: from.width / to.width, scaleY: from.height / to.height, opacity: 0, duration: .55, ease: 'power3.inOut', onComplete: done
    });
  } else gsap.to(p, { y: 40, opacity: 0, scale: .95, duration: .4, onComplete: done });
}

/** Simple image lightbox gallery: items = [{src, title, meta}] */
export function openGallery(items, index, origin, { theme } = {}) {
  let i = index;
  const render = () => {
    const it = items[i];
    return `
      <figure class="lb">
        <div class="lb__stage"><img src="${it.src}" alt="${it.title || ''}" class="lb__img" /></div>
        <figcaption class="lb__cap">
          <div><h3 class="lb__title">${it.title || ''}</h3>${it.meta ? `<p class="lb__meta">${it.meta}</p>` : ''}</div>
          ${items.length > 1 ? `<div class="lb__nav">
            <button class="icon-btn" data-prev aria-label="Previous">${icons.arrowL}</button>
            <span class="lb__count">${i + 1} / ${items.length}</span>
            <button class="icon-btn" data-next aria-label="Next">${icons.arrowR}</button></div>` : ''}
          ${it.link ? `<a class="btn btn--volt" href="${it.link}" target="_blank" rel="noopener">${icons.external} View credential</a>` : ''}
        </figcaption>
      </figure>`;
  };
  const wire = (root) => {
    const go = (d) => {
      i = (i + d + items.length) % items.length;
      const img = root.querySelector('.lb__img');
      gsap.to(img, { x: -d * 60, opacity: 0, duration: .22, ease: 'power2.in', onComplete: () => {
        root.innerHTML = render(); wire(root);
        gsap.fromTo(root.querySelector('.lb__img'), { x: d * 60, opacity: 0 }, { x: 0, opacity: 1, duration: .45, ease: 'expo.out' });
      } });
    };
    root.querySelector('[data-next]')?.addEventListener('click', () => go(1));
    root.querySelector('[data-prev]')?.addEventListener('click', () => go(-1));
  };
  openModal({ html: render(), origin, wide: true, theme, onOpen: wire });
}
