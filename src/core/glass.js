/**
 * glass.js — pointer-reactive liquid glass + 3D tilt.
 * .glass elements get --mx/--my (specular highlight position).
 * [data-tilt] elements rotate toward the pointer; [data-tilt-max] sets degrees.
 */
import { isTouch, reducedMotion } from './util.js';
import { gsap } from './motion.js';

export function initGlass() {
  if (isTouch()) return;
  let raf = 0, lastEvt = null;
  document.addEventListener('pointermove', (e) => {
    lastEvt = e;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const el = lastEvt.target.closest?.('.glass');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((lastEvt.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--my', `${((lastEvt.clientY - r.top) / r.height) * 100}%`);
    });
  }, { passive: true });
}

export function bindTilt(root = document) {
  if (isTouch() || reducedMotion()) return;
  root.querySelectorAll('[data-tilt]').forEach((el) => {
    if (el.__tilt) return; el.__tilt = true;
    const max = +el.dataset.tiltMax || 10;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transition = 'transform .12s linear';
      el.style.transform = `perspective(1100px) rotateX(${-y * max}deg) rotateY(${x * max}deg) translateZ(0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform .9s cubic-bezier(.16,1,.3,1)';
      el.style.transform = 'perspective(1100px) rotateX(0) rotateY(0)';
    });
  });
}

/** Magnetic hover for small targets (social tiles, buttons) */
export function bindMagnetic(root = document) {
  if (isTouch() || reducedMotion()) return;
  root.querySelectorAll('[data-magnetic]').forEach((el) => {
    const s = +el.dataset.magnetic || 0.3;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * s, y: (e.clientY - r.top - r.height / 2) * s, duration: .4, ease: 'power3.out', overwrite: 'auto' });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1, .4)', overwrite: 'auto' }));
  });
}
