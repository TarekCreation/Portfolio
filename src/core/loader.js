/** loader.js — logo intro + real image preloading progress */
import { gsap } from './motion.js';
import { $ } from './util.js';

export function runLoader(urls = []) {
  return new Promise((resolve) => {
    const el = $('#loader'), bar = $('#loaderBar'), count = $('#loaderCount');
    document.body.classList.add('is-loading');
    let done = 0; const total = Math.max(urls.length, 1);
    const prog = { v: 0 };
    const tick = () => gsap.to(prog, { v: done / total, duration: .4, onUpdate: () => {
      bar.style.transform = `scaleX(${prog.v})`; count.textContent = Math.round(prog.v * 100);
    } });
    gsap.fromTo('.loader__mark img', { clipPath: 'inset(100% -50% -50% -50%)', y: 30, rotateY: -40 }, { clipPath: 'inset(-50% -50% -50% -50%)', y: 0, rotateY: 0, duration: 1.2, ease: 'expo.out' });
    const finish = () => {
      gsap.timeline({ onComplete: () => { el.remove(); document.body.classList.remove('is-loading'); } })
        .to(prog, { v: 1, duration: .3, onUpdate: () => { bar.style.transform = `scaleX(${prog.v})`; count.textContent = Math.round(prog.v * 100); } })
        .to('.loader__mark img', { scale: 18, opacity: 0, duration: 1, ease: 'expo.in' }, '+=.1')
        .to('.loader__bar, .loader__count', { opacity: 0, duration: .3 }, '<')
        .add(resolve, '-=.35')
        .to(el, { opacity: 0, duration: .5 }, '-=.3');
    };
    if (!urls.length) return setTimeout(finish, 600);
    const timeout = setTimeout(finish, 6000); // never block longer than 6s
    let finished = false;
    urls.forEach((u) => {
      const img = new Image();
      img.onload = img.onerror = () => {
        done++; tick();
        if (done === total && !finished) { finished = true; clearTimeout(timeout); setTimeout(finish, 350); }
      };
      img.src = u;
    });
  });
}
