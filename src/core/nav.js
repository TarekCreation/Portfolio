/** nav.js — floating liquid-glass navbar with a gooey active indicator */
import { navItems, profile } from '../data/profile.js';
import { gsap, ScrollTrigger } from './motion.js';
import { $, $$ } from './util.js';
import { icons } from './icons.js';

export function renderNav() {
  const root = $('#nav-root');
  root.innerHTML = `
    <nav class="nav" aria-label="Main">
      <div class="nav__bar glass glass--alive">
        <a href="#home" class="nav__brand" aria-label="${profile.brand} — home">
          <img src="${profile.logo}" alt="" width="26" height="31" />
          <span>${profile.brand}</span>
        </a>
        <ul class="nav__links" role="list">
          <span class="nav__blob" aria-hidden="true"></span>
          ${navItems.map(n => `<li><a href="#${n.id}" data-nav="${n.id}">${n.label}</a></li>`).join('')}
        </ul>
        <a href="#contact" class="nav__cta btn btn--solid">Let’s talk</a>
        <button class="nav__toggle" aria-expanded="false" aria-controls="navSheet" aria-label="Open menu">${icons.menu}</button>
      </div>
      <div class="nav__sheet glass" id="navSheet" hidden>
        ${navItems.map((n, i) => `<a href="#${n.id}" style="--i:${i}">${n.label}</a>`).join('')}
      </div>
    </nav>`;

  const blob = $('.nav__blob', root), links = $$('[data-nav]', root), bar = $('.nav__bar', root);
  const moveBlob = (a) => {
    if (!a) return;
    const r = a.getBoundingClientRect(), pr = a.closest('ul').getBoundingClientRect();
    gsap.to(blob, { x: r.left - pr.left, width: r.width, opacity: 1, duration: .7, ease: 'elastic.out(1, 0.75)' });
    links.forEach(l => l.classList.toggle('is-active', l === a));
  };
  navItems.forEach(({ id }) => {
    const sec = document.getElementById(id);
    if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: s => s.isActive && moveBlob(links.find(l => l.dataset.nav === id)) });
  });
  // education/testimonials map to their neighbours in the bar
  [['education', 'projects'], ['testimonials', 'certifications']].forEach(([sid, nid]) => {
    const sec = document.getElementById(sid);
    sec && ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: s => s.isActive && moveBlob(links.find(l => l.dataset.nav === nid)) });
  });
  window.addEventListener('resize', () => moveBlob(links.find(l => l.classList.contains('is-active'))));

  // shrink on scroll
  ScrollTrigger.create({ start: 80, end: 'max', onToggle: s => bar.classList.toggle('is-compact', s.isActive) });

  // mobile sheet
  const toggle = $('.nav__toggle', root), sheet = $('#navSheet');
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    if (open) {
      sheet.hidden = false;
      gsap.fromTo(sheet, { clipPath: 'circle(0% at 92% 0%)' }, { clipPath: 'circle(150% at 92% 0%)', duration: .7, ease: 'expo.out' });
      gsap.fromTo($$('a', sheet), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .05, delay: .1, duration: .5, ease: 'power3.out' });
    } else gsap.to(sheet, { clipPath: 'circle(0% at 92% 0%)', duration: .45, ease: 'power3.in', onComplete: () => (sheet.hidden = true) });
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  sheet.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
}
