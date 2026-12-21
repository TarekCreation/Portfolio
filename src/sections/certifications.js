/**
 * certifications.js — Certifications & Achievements
 *  1. Moments: a deck of polaroids that fans open on scroll; each opens its story
 *  2. The vault: filterable flip-cards; the back shows the real certificate
 */
import { certificates, certCategories, moments } from '../data/certificates.js';
import { gsap, ScrollTrigger } from '../core/motion.js';
import { secHead, $, $$, isTouch } from '../core/util.js';
import { openModal, openGallery } from '../core/modal.js';
import { icons } from '../core/icons.js';

export function renderCerts(el) {
  el.innerHTML = `
  <div class="wrap">
    ${secHead({ kicker: 'Certifications & achievements', lines: ['Proof of', { text: 'play', outline: true }], text: 'The moments that shaped the last few years, and the certificates behind them.' })}

    <div class="moments">
      <div class="moments__deck" id="deck">
        ${moments.map((m, i) => `
          <button class="polaroid" data-moment="${i}" style="--i:${i}" aria-label="${m.title}, ${m.date}">
            <img src="${m.img}" alt="" loading="lazy" />
          </button>`).join('')}
      </div>
      <p class="moments__hint">Tap a polaroid to open the story</p>
    </div>

    <div class="vault">
      <div class="vault__filters glass" role="tablist" aria-label="Filter certificates">
        <span class="vault__blob" aria-hidden="true"></span>
        ${certCategories.map((c, i) => `<button role="tab" aria-selected="${i === 0}" data-filter="${c.id}">${c.label}<sup>${c.id === 'all' ? certificates.length : certificates.filter(x => x.category === c.id).length}</sup></button>`).join('')}
      </div>
      <div class="vault__grid" id="vaultGrid">
        ${certificates.map((c, i) => `
          <button class="cert ${c.featured ? 'cert--featured' : ''}" data-cert-i="${i}" data-cat="${c.category}" aria-label="Open certificate: ${c.title}">
            <span class="cert__inner">
              <span class="cert__face cert__front glass">
                <span class="cert__cat cert__cat--${c.category}">${certCategories.find(x => x.id === c.category).label.replace(/s$/, '')}</span>
                ${c.featured ? `<span class="cert__trophy">${icons.trophy}</span>` : ''}
                <strong class="cert__title">${c.title}</strong>
                <span class="cert__issuer">${c.issuer}</span>
                <span class="cert__date">${c.date}</span>
              </span>
              <span class="cert__face cert__back">
                <img src="${c.img}" alt="" loading="lazy" />
                <span class="cert__open">${icons.expand}</span>
              </span>
            </span>
          </button>`).join('')}
      </div>
    </div>
  </div>`;

  // moments → story modal
  $$('[data-moment]', el).forEach(b => b.addEventListener('click', () => {
    const m = moments[+b.dataset.moment];
    openModal({
      origin: b, theme: 'var(--gold)',
      html: `<div class="story">
        <img class="story__polaroid" src="${m.img}" alt="Polaroid: ${m.title}" />
        <div class="story__copy">
          <span class="story__tag">${m.tag} · ${m.date}</span>
          <h3>${m.title}</h3>
          <p>${m.text}</p>
          ${m.photo ? `<img class="story__photo" src="${m.photo}" alt="${m.title}" loading="lazy" />` : ''}
        </div></div>`
    });
  }));

  // vault filters
  const grid = $('#vaultGrid', el), tabs = $$('[data-filter]', el), blob = $('.vault__blob', el);
  const moveBlob = (t) => gsap.to(blob, { x: t.offsetLeft, width: t.offsetWidth, duration: .6, ease: 'elastic.out(1, .8)' });
  requestAnimationFrame(() => moveBlob(tabs[0]));
  window.addEventListener('resize', () => moveBlob(tabs.find(t => t.getAttribute('aria-selected') === 'true')));
  tabs.forEach(t => t.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', String(x === t))); moveBlob(t);
    const f = t.dataset.filter, cards = $$('.cert', grid);
    const first = new Map(cards.map(c => [c, c.getBoundingClientRect()]));     // FLIP: record
    cards.forEach(c => c.hidden = !(f === 'all' || c.dataset.cat === f));
    cards.filter(c => !c.hidden).forEach((c, i) => {                           // FLIP: invert + play
      const a = first.get(c), b = c.getBoundingClientRect();
      if (a.width) gsap.fromTo(c, { x: a.left - b.left, y: a.top - b.top }, { x: 0, y: 0, duration: .7, ease: 'expo.out' });
      else gsap.fromTo(c, { scale: .6, opacity: 0, rotateY: -90 }, { scale: 1, opacity: 1, rotateY: 0, duration: .7, delay: i * .03, ease: 'expo.out' });
    });
    ScrollTrigger.refresh();
  }));

  // flip on tap for touch devices, open on click
  $$('.cert', el).forEach(card => card.addEventListener('click', () => {
    if (isTouch() && !card.classList.contains('is-flipped')) {
      $$('.cert.is-flipped', el).forEach(c => c.classList.remove('is-flipped'));
      card.classList.add('is-flipped'); return;
    }
    const visible = $$('.cert', grid).filter(c => !c.hidden);
    const items = visible.map(c => { const d = certificates[+c.dataset.certI]; return { src: d.img, title: d.title, meta: [d.issuer, d.date].filter(Boolean).join(' · '), link: d.link }; });
    openGallery(items, visible.indexOf(card), card, { theme: 'var(--gold)' });
  }));
}

export function animateCerts(el, { reduced }) {
  const cards = $$('.polaroid', el), n = cards.length;
  const fan = () => {
    const w = $('#deck', el).clientWidth, spread = Math.min(190, w / (n + 0.4));
    return (i) => ({ x: (i - (n - 1) / 2) * spread, y: Math.abs(i - (n - 1) / 2) * 18, rotate: (i - (n - 1) / 2) * 7 });
  };
  if (reduced) { const f = fan(); cards.forEach((c, i) => gsap.set(c, f(i))); return; }
  gsap.set(cards, { x: 0, y: 40, rotate: (i) => (i - 2) * 2.5, scale: .9 });
  ScrollTrigger.create({
    trigger: '#deck', start: 'top 75%', once: true,
    onEnter: () => { const f = fan(); cards.forEach((c, i) => gsap.to(c, { ...f(i), scale: 1, duration: 1.4, delay: i * .06, ease: 'expo.out' })); }
  });
  window.addEventListener('resize', () => { const f = fan(); cards.forEach((c, i) => gsap.set(c, f(i))); });

  gsap.from($$('.cert', el), {
    scrollTrigger: { trigger: '#vaultGrid', start: 'top 85%' },
    rotateX: -80, y: 60, opacity: 0, transformOrigin: '50% 0%', duration: 1, stagger: { each: .04, grid: 'auto', from: 'start' }, ease: 'expo.out'
  });
}
