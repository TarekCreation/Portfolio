/**
 * main.js — boot sequence
 * 1. render every section from /data   2. preload key images behind the logo loader
 * 3. start the WebGL scene + smooth scroll   4. attach scroll-driven animations
 */
import './styles/tokens.css';
import './styles/base.css';
import './styles/glass.css';
import './styles/nav.css';
import './styles/hero.css';
import './styles/sections.css';
import './styles/projects.css';
import './styles/certs.css';
import './styles/modal.css';

import { createScene } from './core/scene.js';
import { initSmoothScroll, bindScene, initReveals, ScrollTrigger, gsap } from './core/motion.js';
import { initGlass, bindTilt } from './core/glass.js';
import { initModal } from './core/modal.js';
import { runLoader } from './core/loader.js';
import { renderNav } from './core/nav.js';
import { $, reducedMotion, isTouch } from './core/util.js';

import { renderHero, animateHero } from './sections/hero.js';
import { renderAbout, animateAbout } from './sections/about.js';
import { renderSkills } from './sections/skills.js';
import { renderProjects, animateProjects } from './sections/projects.js';
import { renderEducation, animateEducation } from './sections/education.js';
import { renderCerts, animateCerts } from './sections/certifications.js';
import { renderTestimonials } from './sections/testimonials.js';
import { renderContact, animateContact } from './sections/contact.js';
import { renderFooter } from './sections/footer.js';
import { games } from './data/games.js';
import { profile } from './data/profile.js';

const reduced = reducedMotion();
const opts = { reduced };
const S = (id) => document.getElementById(id);

// 1 · Render
renderHero(S('home'));
renderAbout(S('about'));
renderSkills(S('skills'));
renderProjects(S('projects'));
renderEducation(S('education'));
renderCerts(S('certifications'));
renderTestimonials(S('testimonials'));
renderContact(S('contact'));
renderFooter(S('footer-root'));

// 2 · Background + modal (scene starts rendering under the loader)
let scene = null;
try { scene = createScene(S('bg3d'), opts); }
catch (err) { console.warn('WebGL unavailable — falling back to CSS background.', err); document.body.classList.add('no-webgl'); }
initModal(scene);
initGlass();

// cursor glow follows the pointer
if (!isTouch() && !reduced) {
  const glow = $('#cursorGlow');
  const xTo = gsap.quickTo(glow, 'x', { duration: .6, ease: 'power3' }), yTo = gsap.quickTo(glow, 'y', { duration: .6, ease: 'power3' });
  window.addEventListener('pointermove', (e) => { xTo(e.clientX); yTo(e.clientY); }, { passive: true });
}

// 3 · Loader → start
const preload = [profile.logo, profile.portrait, ...games.map(g => g.cover), games[0].shots[0]];
runLoader(preload).then(() => {
  renderNav();
  initSmoothScroll(opts);
  bindScene(scene);
  initReveals(opts);
  bindTilt(document);
  animateHero(opts);
  animateAbout(S('about'), opts);
  animateProjects(S('projects'), opts);
  animateEducation(S('education'), opts);
  animateCerts(S('certifications'), opts);
  animateContact(S('contact'), opts);
  // images change layout heights as they load → keep triggers accurate
  window.addEventListener('load', () => ScrollTrigger.refresh());
  setTimeout(() => ScrollTrigger.refresh(), 1200);
  if (location.hash) setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 100);
});

// dev helper: warn about placeholder contact info
if (import.meta.env.DEV && profile.email.includes('example.com')) console.info('[portfolio] Update your email and social links in src/data/profile.js');
