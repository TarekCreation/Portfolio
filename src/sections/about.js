import { profile } from '../data/profile.js';
import { gsap } from '../core/motion.js';
import { secHead, $$ } from '../core/util.js';
import { openGallery } from '../core/modal.js';

const strip = [
  { src: 'assets/photos/digi1.webp', title: 'Digitopia 2025', meta: 'Project "Malware Mash"' },
  { src: 'assets/photos/Nasa1-1.webp', title: 'NASA Space Apps', meta: 'Team: Plan-it' },
  { src: 'assets/photos/g4c-stage.webp', title: 'Games for Change Awards', meta: 'Accepting Game of the Year for Harvest' },
  { src: 'assets/photos/g4c-5.webp', title: 'With fellow creators', meta: 'Festival week' },
  { src: 'assets/photos/un-sphere.webp', title: 'At United Nations HQ', meta: 'New York' },
  { src: 'assets/photos/deci-honor.webp', title: 'AWS Cloud Builders League', meta: 'AWS × DECI' },
];

export function renderAbout(el) {
  el.innerHTML = `
  <div class="wrap">
    ${secHead({ kicker: 'About me', lines: ['Play with', { text: 'a purpose', outline: true }] })}
    <div class="about">
      <div class="about__portrait" data-reveal>
        <div class="portrait glass glass--round" data-tilt data-tilt-max="12">
          <img src="${profile.portrait}" alt="Portrait of ${profile.name}" class="portrait__img tilt__layer" style="--z:30px" />
          <div class="portrait__tag glass tilt__layer" style="--z:70px">
            <img src="${profile.logo}" alt="" width="22" height="26" />
            <div><strong>${profile.brand}</strong><span>${profile.location}</span></div>
          </div>
        </div>
        <svg class="orbit-text" viewBox="0 0 300 300" aria-hidden="true">
          <defs><path id="orbitPath" d="M150,150 m-128,0 a128,128 0 1,1 256,0 a128,128 0 1,1 -256,0"/></defs>
          <text><textPath href="#orbitPath">Game developer ✦ 3D artist ✦ Web developer ✦ Storyteller ✦ </textPath></text>
        </svg>
      </div>
      <div class="about__copy">
        ${profile.bio.map(p => `<p data-reveal>${p}</p>`).join('')}
        <div class="facts">
          ${profile.facts.map(f => `<div class="fact glass" data-reveal><span class="fact__v">${f.value}</span><span class="fact__l">${f.label}</span></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="strip" aria-label="Photo highlights">
      ${strip.map((s, i) => `
        <button class="strip__item" data-strip="${i}" style="--i:${i}">
          <img src="${s.src}" alt="${s.title}" loading="lazy" />
          <span class="strip__cap"><strong>${s.title}</strong><span>${s.meta}</span></span>
        </button>`).join('')}
    </div>
  </div>`;

  $$('[data-strip]', el).forEach(b => b.addEventListener('click', () => openGallery(strip, +b.dataset.strip, b)));
}

export function animateAbout(el, { reduced }) {
  if (reduced) return;
  // photo strip unfolds like a fan of cards
  gsap.from($$('.strip__item', el), {
    scrollTrigger: { trigger: el.querySelector('.strip'), start: 'top 85%' },
    rotateY: -75, x: (i) => -i * 60, opacity: 0, transformOrigin: 'left center', duration: 1.3, stagger: .1, ease: 'expo.out'
  });
  gsap.to(el.querySelector('.orbit-text'), { rotate: 360, duration: 40, repeat: -1, ease: 'none' });
  gsap.from($$('.fact__v', el), { scrollTrigger: { trigger: el.querySelector('.facts'), start: 'top 85%' }, scale: .4, duration: 1, stagger: .08, ease: 'back.out(2)' });
}
