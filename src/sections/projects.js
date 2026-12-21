/**
 * projects.js — My Work
 *  1. Spotlights: Harvest (Game of the Year) + Malware Mash (Digitopia)
 *  2. The Arcade: a draggable 3D orbit of all 8 games; each card opens a game file
 *  3. 3D Studio: pinned horizontal gallery of Blender / Maya renders
 */
import { games, ITCH_PROFILE } from '../data/games.js';
import { renders } from '../data/renders.js';
import { gsap, ScrollTrigger } from '../core/motion.js';
import { secHead, $, $$, isTouch, reducedMotion } from '../core/util.js';
import { icons } from '../core/icons.js';
import { openModal, openGallery } from '../core/modal.js';
import { bindTilt } from '../core/glass.js';

const featured = games.find(g => g.featured);
const featured2 = games.find(g => g.featured2);

/* Everything that differs between the two spotlights lives here.
   The markup, CSS (.spot + .spot--digitopia) and slideshow code are shared. */
const SPOTLIGHTS = [
  {
    id: 'spotlight',
    mod: '',
    game: featured,
    award: '1st Place Globally - Game of the Year 2025',
    awardSub: 'Games for Change Student Challenge',
    polaroids: [
      { src: 'assets/photos/g4c-stage-2.webp', alt: 'On stage at the Games for Change Awards' },
      { src: 'assets/photos/g4c-portrait.webp', alt: 'At the Games for Change Awards' }
    ],
    chips: ['Outplaying Hunger', 'Healthy habits', 'Healthy plates', 'Crop defence', 'Waste sorting', 'Bonus levels'],
    playLabel: 'Play Harvest',
    theme: 'var(--gold)',
    awardGallery: [
      { src: 'assets/certificates/g4c-goty.webp', title: '2025 G4C Student Challenge — Game of the Year', meta: 'Harvest · Games for Change' },
      { src: 'assets/photos/g4c-team.webp', title: 'Award Ceremony for Student Game Challenge', meta: 'G4C Award Ceremony' },
      { src: 'assets/photos/g4c-stage.webp', title: 'On stage at the Games for Change Awards', meta: 'New York' },
      { src: 'assets/photos/g4c-2.webp', title: 'Our Panel On Youtube', meta: 'New York' },
      { src: 'assets/photos/g4c-3.webp', title: 'Hooked on the Environment Panel', meta: 'New York' },
      { src: 'assets/photos/nyc-team.webp', title: 'With fellow creators', meta: 'New York' },
      { src: 'assets/certificates/award.webp', title: 'Award', meta: 'New York' }
    ]
  },
  {
    id: 'spotlight-digitopia',
    mod: 'spot--digitopia',
    game: featured2,
    award: '1st Place Locally - Cybersecurity Challenge',
    awardSub: 'Digitopia - 2025',
    polaroids: [
      { src: 'assets/photos/digi1.webp', alt: 'On stage at Digitopia festival' },
      { src: 'assets/photos/digi2.webp', alt: 'With friends at Digitopia Competition' }
    ],
    chips: ['Cybersecurity Awareness', 'Trojan Horses', 'Viruses', 'Strong Passwords', 'Preventing spyware', 'Scanning for threats'],
    playLabel: 'Play Malware Mash',
    theme: '#4a7dff',
    // Add your Digitopia certificate here if you have one, e.g.
     
    awardGallery: [
      { src: 'assets/certificates/digitopia.webp', title: 'Digitopia 2025 — 1st Place', meta: 'Malware Mash' },
      { src: 'assets/photos/digi1.webp', title: 'Digitopia 2025 — 1st Place', meta: 'Malware Mash · Cybersecurity Challenge' },
      { src: 'assets/photos/digi4.webp', title: 'Live on MBC Masr', meta: 'Malware Mash · Live on MBC Masr' },
      { src: 'assets/photos/digi3.webp', title: 'My team', meta: 'Malware Mash · Team' },
      { src: 'assets/photos/digi2.webp', title: 'With friends at Digitopia', meta: 'Malware Mash · With friends' },
    ]
  }
];

function spotlightMarkup(s) {
  const g = s.game;
  const imgs = [g.cover, ...g.shots];
  return `
    <article class="spot ${s.mod} glass glass--round" id="${s.id}" data-reveal>
      <div class="spot__sparkles" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join('')}</div>
      <div class="spot__media">
        <div class="spot__screen" data-tilt data-tilt-max="8">
          <div class="spot__slides">
            ${imgs.map((src, i) => `<img src="${src}" alt="${g.title} screenshot ${i + 1}" class="spot__slide ${i === 0 ? 'is-on' : ''}" loading="${i < 2 ? 'eager' : 'lazy'}" />`).join('')}
          </div>
          <div class="spot__dots">${imgs.map((_, i) => `<button aria-label="Show image ${i + 1}" data-dot="${i}" class="${i === 0 ? 'is-on' : ''}"></button>`).join('')}</div>
        </div>
        <figure class="spot__polaroid spot__polaroid--a" data-speed="-0.12"><img src="${s.polaroids[0].src}" alt="${s.polaroids[0].alt}" loading="lazy"/></figure>
        <figure class="spot__polaroid spot__polaroid--b" data-speed="0.1"><img src="${s.polaroids[1].src}" alt="${s.polaroids[1].alt}" loading="lazy"/></figure>
      </div>
      <div class="spot__copy">
        <div class="spot__award">
          <span class="spot__trophy">${icons.trophy}</span>
          <span><strong>${s.award}</strong><span>${s.awardSub}</span></span>
        </div>
        <h3 class="spot__title">${g.title}</h3>
        <p class="spot__tagline">${g.tagline}</p>
        <p class="spot__desc">${g.description}</p>
        <ul class="spot__chips" role="list">${s.chips.map(c => `<li class="chip">${c}</li>`).join('')}</ul>
        <div class="spot__ctas">
          <a class="btn btn--solid" href="${g.url}" target="_blank" rel="noopener">${icons.play} ${s.playLabel}</a>
          <button class="btn btn--gold" data-open-award="${s.id}">${icons.trophy} See the award</button>
          <button class="btn btn--volt" data-open-game="${g.slug}">${icons.expand} Game file</button>
        </div>
      </div>
    </article>`;
}

export function renderProjects(el) {
  el.innerHTML = `
  <div class="wrap">
    ${secHead({ kicker: 'Projects / My work', lines: ['Projects I’ve', { text: 'created', outline: true }], text: 'Eight games published on itch.io, plus the 3D scenes I model, light and render.' })}

    <!-- 1 · Spotlights -->
    ${SPOTLIGHTS.map(spotlightMarkup).join('')}

    <!-- 2 · Arcade orbit -->
    <div class="arcade">
      <div class="arcade__head" data-reveal>
        <h3>The arcade</h3>
        <p>Drag the ring or pick a title. Every cartridge opens.</p>
      </div>
      <div class="orbit" id="orbit">
        <div class="orbit__core" aria-hidden="true">
          <img src="assets/brand/logo-mark.png" alt="" />
          <span class="orbit__ring"></span><span class="orbit__ring orbit__ring--2"></span>
        </div>
        <div class="orbit__track" id="orbitTrack">
          ${games.map((g, i) => `
            <button class="cart ${g.featured ? 'cart--goty' : ''} ${g.featured2 ? 'cart--digitopia' : ''}" data-game="${g.slug}" style="--c:${g.color}; --i:${i}" aria-label="Open ${g.title}">
              <span class="cart__shell glass">
                <span class="cart__label"><img src="${g.cover}" alt="" loading="lazy" /></span>
                <span class="cart__meta"><strong>${g.title}</strong><span>${g.genre.slice(0, 2).join(' · ')}</span></span>
                ${g.featured ? `<span class="cart__goty">${icons.trophy} GOTY 2025</span>` : ''}${g.featured2 ? `<span class="cart__digitopia">${icons.trophy} Digitopia 2025</span>` : ''}
              </span>
              <span class="cart__reflect" aria-hidden="true"><img src="${g.cover}" alt="" loading="lazy" /></span>
            </button>`).join('')}
        </div>
        <div class="orbit__floor" aria-hidden="true"></div>
      </div>
      <div class="arcade__index" role="list">
        ${games.map((g, i) => `<button role="listitem" class="arcade__pick" data-pick="${i}" style="--c:${g.color}">${g.title}</button>`).join('')}
        <a class="arcade__pick arcade__pick--all" href="${ITCH_PROFILE}" target="_blank" rel="noopener">${icons.itch} All on itch.io</a>
      </div>
    </div>

    <!-- 3 · 3D studio -->
    <div class="studio" id="studio">
      <div class="studio__head" data-reveal>
        <h3>3D studio</h3>
        <p>Modelled, textured and lit by me. Click any frame to open it.</p>
      </div>
      <div class="studio__viewport">
        <div class="studio__track" id="studioTrack">
          ${renders.map((r, i) => `
            <button class="frame" data-render="${i}" aria-label="Open render: ${r.title}">
              <span class="frame__inner glass" data-tilt data-tilt-max="10">
                <img src="${r.src}" alt="${r.title}" loading="lazy" />
                <span class="frame__cap"><strong>${r.title}</strong><span>${r.tool}</span></span>
              </span>
            </button>`).join('')}
        </div>
      </div>
    </div>
  </div>`;

  $$('.spot', el).forEach(wireSlideshow);
  wireOrbit(el);

  $$('[data-render]', el).forEach(b => b.addEventListener('click', () =>
    openGallery(renders.map(r => ({ src: r.src, title: r.title, meta: `3D render · ${r.tool}` })), +b.dataset.render, b, { theme: 'var(--volt)' })));

  // each button opens ITS OWN game / award (previously both opened Harvest)
  $$('[data-open-game]', el).forEach(b => b.addEventListener('click', () => openGame(b.dataset.openGame, b)));
  $$('[data-open-award]', el).forEach(b => b.addEventListener('click', (e) => {
    const s = SPOTLIGHTS.find(x => x.id === b.dataset.openAward);
    openGallery(s.awardGallery, 0, e.currentTarget, { theme: s.theme });
  }));
}

/* ---------- Spotlight slideshow (one instance per spotlight) ---------- */
function wireSlideshow(root) {
  const slides = $$('.spot__slide', root), dots = $$('[data-dot]', root);
  if (!slides.length) return;
  let i = 0, timer;
  const show = (n) => {
    slides[i].classList.remove('is-on'); dots[i].classList.remove('is-on');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('is-on'); dots[i].classList.add('is-on');
  };
  const start = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 3200); };
  dots.forEach(d => d.addEventListener('click', () => { show(+d.dataset.dot); start(); }));
  start();
}

/* ---------- Arcade orbit ---------- */
let orbitState = null;
function wireOrbit(el) {
  const track = $('#orbitTrack', el), carts = $$('.cart', track), orbit = $('#orbit', el);
  const n = carts.length, step = 360 / n;
  const st = orbitState = { angle: 0, target: 0, vel: 0, drag: false, lx: 0, moved: 0, hover: false, visible: false, radius: 0 };

  const layout = () => {
    const w = orbit.clientWidth;
    st.radius = w < 600 ? Math.max(170, w * 0.5) : Math.max(300, Math.min(560, w * 0.42));
    carts.forEach((c, i) => c.style.setProperty('--rot', `${i * step}deg`));
    orbit.style.setProperty('--radius', `${st.radius}px`);
  };
  layout(); window.addEventListener('resize', layout);
  new IntersectionObserver(([e]) => (st.visible = e.isIntersecting), { rootMargin: '100px' }).observe(orbit);

  orbit.addEventListener('pointerdown', (e) => { st.drag = true; st.lx = e.clientX; st.moved = 0; st.vel = 0; });
  window.addEventListener('pointermove', (e) => {
    if (!st.drag) return;
    const dx = e.clientX - st.lx; st.lx = e.clientX; st.moved += Math.abs(dx);
    st.target += dx * 0.25; st.vel = dx * 0.25;
  });
  window.addEventListener('pointerup', () => { if (st.drag) { st.drag = false; st.target += st.vel * 8; snap(); } });
  orbit.addEventListener('pointerenter', () => (st.hover = true));
  orbit.addEventListener('pointerleave', () => (st.hover = false));

  const snap = () => { st.target = Math.round(st.target / step) * step; };
  carts.forEach((c, i) => c.addEventListener('click', (e) => {
    if (st.moved > 8) { e.preventDefault(); return; }       // was a drag
    const front = frontIndex();
    if (front !== i) { rotateTo(i); setTimeout(() => openGame(c.dataset.game, c), 600); return; } // swing to front, then open
    openGame(c.dataset.game, c);
  }));
  // the title pills under the ring (these had been renamed to data-pick2, so nothing was listening)
  $$('[data-pick]', el).forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.pick; rotateTo(i);
    setTimeout(() => openGame(games[i].slug, carts[i]), 650);
  }));
  function rotateTo(i) {
    const cur = st.target, want = -i * step;
    const diff = ((want - cur) % 360 + 540) % 360 - 180;     // shortest path
    st.target = cur + diff;
  }
  function frontIndex() { return ((Math.round(-st.target / step) % n) + n) % n; }

  const reduced = reducedMotion();
  let idle = 0;
  const picks = $$('[data-pick]', el);
  const frame = () => {
    requestAnimationFrame(frame);
    if (!st.visible) return;
    if (!st.drag && !st.hover && !reduced) {
      idle++;
      if (idle > 200 && idle % 240 === 0) st.target -= step;   // auto-advance every ~4s
    } else idle = 0;
    st.angle += (st.target - st.angle) * 0.08;
    track.style.transform = `translateZ(calc(var(--radius) * -1)) rotateY(${st.angle}deg)`;
    const fi = frontIndex();
    carts.forEach((c, i) => {
      // cos of the card's angle relative to the viewer → depth fade
      const a = ((i * step + st.angle) % 360 + 360) % 360;
      const d = Math.cos(a * Math.PI / 180);
      c.style.setProperty('--depth', d.toFixed(3));
      c.classList.toggle('is-front', i === fi);
      c.tabIndex = i === fi ? 0 : -1;
    });
    picks.forEach((b, i) => b.classList.toggle('is-on', i === fi));
  };
  requestAnimationFrame(frame);
}

/* ---------- Game file modal ---------- */
export function openGame(slug, origin) {
  const g = games.find(x => x.slug === slug);
  if (!g) return;
  const gallery = [g.cover, ...g.shots];
  const awardText = g.award || g.award2;
  const awardClass = g.award ? 'gfile__award' : 'gfile__digitopia';
  openModal({
    origin, wide: true, theme: g.color,
    html: `
      <div class="gfile" style="--c:${g.color}">
        <div class="gfile__hero">
          <img src="${g.cover}" alt="${g.title} cover" />
          ${awardText ? `<span class="${awardClass}">${icons.trophy} ${awardText}</span>` : ''}
        </div>
        <div class="gfile__body">
          <div class="gfile__info">
            <h3>${g.title}</h3>
            <p class="gfile__tag">${g.tagline}</p>
            <p>${g.description}</p>
            <ul class="gfile__chips" role="list">${g.genre.map(x => `<li class="chip">${x}</li>`).join('')}<li class="chip">${g.engine}</li></ul>
            <div class="gfile__ctas">
              <a class="btn btn--solid" style="--c:${g.color}" href="${g.url}" target="_blank" rel="noopener">${icons.play} Play on itch.io</a>
              <a class="btn btn--volt" href="${ITCH_PROFILE}" target="_blank" rel="noopener">${icons.itch} More games</a>
            </div>
          </div>
          <div class="gfile__shots">
            ${gallery.map((s, i) => `<button class="gfile__shot" data-shot="${i}" aria-label="Open screenshot ${i + 1}"><img src="${s}" alt="" loading="lazy" /></button>`).join('')}
          </div>
        </div>
      </div>`,
    onOpen: (root) => {
      // Scroll fix: Lenis (smooth scroll) swallows wheel/touch events, so the panel
      // couldn't scroll. Tell Lenis to ignore this panel and keep events from reaching it.
      const panel = root.closest?.('.modal__panel') || root;
      [root, panel].forEach(n => n && n.setAttribute && n.setAttribute('data-lenis-prevent', ''));
      ['wheel', 'touchmove'].forEach(t => panel.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));

      gsap.from($$('.gfile__shot', root), { y: 40, rotateX: -50, opacity: 0, stagger: .05, delay: .35, duration: .7, ease: 'expo.out' });
      $$('[data-shot]', root).forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.shot;
        openGallery(gallery.map((s, k) => ({ src: s, title: g.title, meta: k === 0 ? 'Cover art' : `Screenshot ${k}` })), i, null, { theme: g.color });
      }));
    }
  });
}

export function animateProjects(el, { reduced }) {
  bindTilt(el);
  if (reduced) return;
  // floating polaroids parallax — each spotlight scrubs against its own article
  $$('.spot', el).forEach(art => $$('[data-speed]', art).forEach(p =>
    gsap.to(p, { yPercent: +p.dataset.speed * 400, ease: 'none', scrollTrigger: { trigger: art, scrub: true } })));

  // the orbit rises out of the floor
  gsap.from('#orbitTrack', { scrollTrigger: { trigger: '#orbit', start: 'top 85%' }, rotateX: 70, y: 160, opacity: 0, duration: 1.6, ease: 'expo.out' });

  // 3D studio: pinned horizontal scroll on wide screens
  const mm = gsap.matchMedia();
  mm.add('(min-width: 900px)', () => {
    const track = $('#studioTrack', el);
    const dist = () => track.scrollWidth - track.parentElement.clientWidth;
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '#studio', start: 'top 8%', end: () => `+=${dist()}`, pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 }
    });
    $$('.frame', track).forEach((f) => gsap.fromTo(f, { rotateY: -28, scale: .86 }, {
      rotateY: 10, scale: 1, ease: 'none',
      scrollTrigger: { trigger: f, containerAnimation: tween, start: 'left 100%', end: 'right 0%', scrub: true }
    }));
  });
}