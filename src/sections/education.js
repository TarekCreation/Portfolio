import { education, selfLearning } from '../data/education.js';
import { gsap } from '../core/motion.js';
import { secHead, $, $$ } from '../core/util.js';
import { openGallery } from '../core/modal.js';
import { icons } from '../core/icons.js';

export function renderEducation(el) {
  el.innerHTML = `
  <div class="wrap">
    ${secHead({ kicker: 'Education', lines: ['Always', { text: 'levelling up', outline: true }], text: 'A national programme for young developers, cloud foundations, and plenty of self-taught craft.' })}
    <ol class="timeline" role="list">
      <span class="timeline__rail" aria-hidden="true"><span class="timeline__fill"></span></span>
      ${education.map((e, i) => `
        <li class="tl ${i % 2 ? 'tl--right' : 'tl--left'}">
          <span class="tl__node" aria-hidden="true"></span>
          <article class="tl__card glass">
            <span class="tl__year">${e.year}</span>
            <h3>${e.title}</h3>
            <p class="tl__org">${e.org}</p>
            <p class="tl__text">${e.text}</p>
            ${e.cert ? `<button class="tl__cert" data-cert="${e.cert}" data-title="${e.title}" data-org="${e.org}">
              <img src="${e.cert}" alt="" loading="lazy" /><span>${icons.expand} View certificate</span></button>` : ''}
          </article>
        </li>`).join('')}
    </ol>
    <div class="selflearn" data-reveal>
      <span class="selflearn__label">Self-taught along the way</span>
      ${selfLearning.map(s => `<span class="chip"><strong>${s.title}</strong>&nbsp;${s.org}</span>`).join('')}
    </div>
  </div>`;
  $$('[data-cert]', el).forEach(b => b.addEventListener('click', () =>
    openGallery([{ src: b.dataset.cert, title: b.dataset.title, meta: b.dataset.org }], 0, b)));
}

export function animateEducation(el, { reduced }) {
  if (reduced) return;
  const line = $('.timeline', el);
  gsap.fromTo($('.timeline__fill', el), { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: line, start: 'top 70%', end: 'bottom 60%', scrub: .6 } });
  $$('.tl', el).forEach((item) => {
    const left = item.classList.contains('tl--left');
    const tl = gsap.timeline({ scrollTrigger: { trigger: item, start: 'top 80%' } })
      .from($('.tl__node', item), { scale: 0, duration: .5, ease: 'back.out(3)' })
      .from($('.tl__card', item), { x: left ? -80 : 80, rotateY: left ? 35 : -35, opacity: 0, duration: 1, ease: 'expo.out' }, '<.1');
    const cert = $('.tl__cert', item);
    if (cert) tl.from(cert, { clipPath: 'inset(0 100% 0 0)', duration: .8, ease: 'expo.inOut' }, '-=.6');
  });
}
