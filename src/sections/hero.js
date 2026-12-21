/**
 * hero.js — HERO SECTION (self-contained).
 * ⚠️ If you already have your own hero, replace this file's markup + styles/hero.css
 * with yours. Nothing else in the project depends on it except the #home id.
 */
import { profile } from '../data/profile.js';
import { gsap } from '../core/motion.js';
import { icons } from '../core/icons.js';

export function renderHero(el) {
  el.innerHTML = `
    <div class="hero__inner wrap">
      <a href="#projects" class="hero__badge glass" data-hero>
        <span class="hero__badge-icon">${icons.trophy}</span>
        <span>Harvest — G4C Student Challenge Game of the Year 2025</span>
      </a>
      <h1 class="hero__title" aria-label="${profile.name}">
        <span class="hero__line"><span data-hero-line>Tarek</span></span>
        <span class="hero__line"><span data-hero-line class="hero__outline">Darwish</span></span>
      </h1>
      <p class="hero__roles" data-hero>
        <span class="hero__role-rot" aria-live="polite"><span id="roleText">${profile.roles[0]}</span></span>
        <span class="hero__sep" aria-hidden="true"></span>
        <span>building games with a purpose</span>
      </p>
      <div class="hero__ctas" data-hero>
        <a href="#projects" class="btn btn--solid">${icons.play} Play my games</a>
        <a href="#contact" class="btn btn--volt">Get in touch</a>
      </div>
    </div>
    <a href="#about" class="hero__scroll" aria-label="Scroll to About"><span></span></a>`;
}

export function animateHero() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('[data-hero-line]', { yPercent: 120, rotate: 6, duration: 1.4, stagger: .12 })
    .from('[data-hero]', { y: 30, autoAlpha: 0, duration: 1, stagger: .1 }, '-=1')
    .from('.hero__scroll', { autoAlpha: 0, duration: .8 }, '-=.4');
  // role rotator
  const roles = profile.roles; let i = 0; const t = document.getElementById('roleText');
  setInterval(() => {
    i = (i + 1) % roles.length;
    gsap.to(t, { yPercent: -100, opacity: 0, duration: .4, ease: 'power2.in', onComplete: () => {
      t.textContent = roles[i]; gsap.fromTo(t, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, ease: 'expo.out' });
    } });
  }, 2600);
}
