import { testimonials } from '../data/testimonials.js';
import { gsap } from '../core/motion.js';
import { secHead, $, $$, reducedMotion } from '../core/util.js';
import { icons } from '../core/icons.js';

const initials = (name) => name.split(' ').map(w => w[0]).slice(0, 2).join('');
const LINK_ICONS = {
  linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3V9.75zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.07 3.79-2.07 4.05 0 4.8 2.66 4.8 6.13V21h-4v-4.9c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59V21h-4V9.75z"/></svg>',
  generic: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
};
const linkBtn = (t) => !t.link ? '' :
  `<a class="quote__link" href="${esc(t.link)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(t.name)} — ${/linkedin\.com/i.test(t.link) ? 'LinkedIn profile' : 'open link'}">${/linkedin\.com/i.test(t.link) ? LINK_ICONS.linkedin : LINK_ICONS.generic}</a>`;
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export function renderTestimonials(el) {
  el.innerHTML = `
  <div class="wrap">
    ${secHead({ kicker: 'Testimonials', lines: ['In their', { text: 'words', outline: true }], text: 'From mentors and the people who handed out the awards.' })}
    <div class="carousel" id="carousel" aria-roledescription="carousel">
      <div class="carousel__stage">
        ${testimonials.map((t, i) => `
          <figure class="quote glass glass--round ${t.quote.length > 220 ? 'quote--long' : ''}" data-q="${i}" aria-roledescription="slide" aria-label="${i + 1} of ${testimonials.length}">
            <span class="quote__mark" aria-hidden="true">“</span>
            ${t.kind ? `<span class="quote__kind">${t.kind}</span>` : ''}
            <blockquote>${t.quote}</blockquote>
            <figcaption>
              <span class="quote__avatar" aria-hidden="true" data-initials="${esc(initials(t.name))}">${t.image
                ? `<img src="${esc(t.image)}" alt="" loading="lazy" decoding="async" />`
                : initials(t.name)}</span>
              <span class="quote__who"><strong>${t.name}</strong><span>${t.role}${t.date ? ` · ${t.date}` : ''}</span></span>
              ${linkBtn(t)}
            </figcaption>
          </figure>`).join('')}
      </div>
      <div class="carousel__controls">
        <button class="icon-btn" data-dir="-1" aria-label="Previous testimonial">${icons.arrowL}</button>
        <div class="carousel__dots">${testimonials.map((_, i) => `<button data-to="${i}" aria-label="Go to testimonial ${i + 1}"></button>`).join('')}</div>
        <button class="icon-btn" data-dir="1" aria-label="Next testimonial">${icons.arrowR}</button>
      </div>
    </div>
  </div>`;

  // missing / broken avatar image → fall back to initials
  $$('.quote__avatar img', el).forEach(im => im.addEventListener('error', () => {
    im.parentElement.textContent = im.parentElement.dataset.initials;
  }, { once: true }));

  const cards = $$('.quote', el), dots = $$('[data-to]', el), n = cards.length;
  let cur = 0, timer;
  const place = (animate = true) => {
    cards.forEach((c, i) => {
      let off = i - cur; if (off > n / 2) off -= n; if (off < -n / 2) off += n;
      const abs = Math.abs(off);
      const props = { xPercent: off * 62, z: -abs * 220, rotateY: -off * 32, opacity: abs > 2 ? 0 : 1 - abs * 0.35, scale: 1 - abs * 0.06, zIndex: 10 - abs, filter: `blur(${abs * 1.6}px)` };
      animate ? gsap.to(c, { ...props, duration: 1, ease: 'expo.out' }) : gsap.set(c, props);
      c.setAttribute('aria-hidden', String(off !== 0)); c.style.pointerEvents = abs > 1 ? 'none' : 'auto';
    });
    dots.forEach((d, i) => d.classList.toggle('is-on', i === cur));
  };
  const go = (to) => { cur = (to + n) % n; place(); restart(); };
  const restart = () => { clearInterval(timer); if (!reducedMotion()) timer = setInterval(() => go(cur + 1), 6000); };
  $$('[data-dir]', el).forEach(b => b.addEventListener('click', () => go(cur + +b.dataset.dir)));
  dots.forEach(d => d.addEventListener('click', () => go(+d.dataset.to)));
  cards.forEach((c, i) => c.addEventListener('click', () => i !== cur && go(i)));
  $$('.quote__link', el).forEach(a => ['click', 'pointerdown', 'pointerup'].forEach(ev => a.addEventListener(ev, e => e.stopPropagation())));
  // swipe
  let sx = null; const stage = $('.carousel__stage', el);
  stage.addEventListener('pointerdown', e => (sx = e.clientX));
  stage.addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) go(cur + (e.clientX < sx ? 1 : -1)); sx = null; });
  place(false); restart();
}