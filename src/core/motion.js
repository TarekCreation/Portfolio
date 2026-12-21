/**
 * motion.js — smooth scroll (Lenis) + GSAP ScrollTrigger wiring,
 * shared reveal patterns and the page → WebGL scroll bridge.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { $, $$ } from './util.js';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };

export let lenis = null;

export function initSmoothScroll({ reduced }) {
  if (!reduced) {
    lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  // anchor links go through Lenis
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    scrollToEl(target);
    history.replaceState(null, '', id);
  });
}

export function scrollToEl(el) {
  if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
}

/** Bridge: page progress + per-section accent → WebGL scene */
export function bindScene(scene) {
  const bar = $('#scrollProgress');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => { scene?.setScroll(self.progress); if (bar) bar.style.transform = `scaleX(${self.progress})`; }
  });
  const home = document.getElementById('home');
  if (home) ScrollTrigger.create({ trigger: home, start: 'top top', end: 'bottom top', onUpdate: (self) => scene?.setHero(self.progress) });
  const accents = { home: '#3D7BFF', about: '#3D7BFF', skills: '#2BD44A', projects: '#2BD44A', education: '#3D7BFF', certifications: '#F5C451', testimonials: '#C77DFF', contact: '#2BD44A' };
  Object.entries(accents).forEach(([id, c]) => {
    const el = document.getElementById(id);
    if (!el) return;
    ScrollTrigger.create({ trigger: el, start: 'top 55%', end: 'bottom 55%', onToggle: (s) => s.isActive && scene?.setAccent(c) });
  });
}

/** Headline masks + generic [data-reveal] items, staggered per section */
export function initReveals({ reduced }) {
  if (reduced) { document.documentElement.classList.add('reduced'); return; }
  $$('[data-head]').forEach((head) => {
    const lines = $$('.line > span', head);
    gsap.set(lines, { yPercent: 110, rotate: 4 });
    gsap.timeline({ scrollTrigger: { trigger: head, start: 'top 82%' } })
      .from($('.sec-head__kicker', head), { autoAlpha: 0, x: -20, duration: .6, ease: 'power3.out' })
      .to(lines, { yPercent: 0, rotate: 0, duration: 1.1, stagger: .09, ease: 'expo.out' }, '<.1');
  });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 40, filter: 'blur(8px)' }, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: .08, ease: 'expo.out', overwrite: true })
  });
}
