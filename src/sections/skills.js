import { skillGroups, skillCloud } from '../data/skills.js';
import { gsap } from '../core/motion.js';
import { secHead, $, $$, reducedMotion } from '../core/util.js';
import { icons } from '../core/icons.js';

export function renderSkills(el) {
  el.innerHTML = `
  <div class="wrap">
    ${secHead({ kicker: 'Skills', lines: ['Tools I', { text: 'build with', outline: true }], text: 'From the first sketch to the itch.io page: design, code, 3D and the story around it.' })}
    <div class="skills">
      <div class="sphere glass glass--round" data-reveal>
        <div class="sphere__stage" id="tagSphere" aria-label="Skill cloud — drag to spin">
          ${skillCloud.map(s => `<span class="sphere__tag" style="--c:${s.color}">${s.label}</span>`).join('')}
        </div>
        <p class="sphere__hint">${icons.drag} Drag to spin</p>
      </div>
      <div class="capsules">
        ${skillGroups.map((g, i) => `
          <article class="capsule glass ${i === 0 ? 'is-open' : ''}" style="--c:${g.color}" data-reveal>
            <button class="capsule__head" aria-expanded="${i === 0}" aria-controls="cap-${g.id}">
              <span class="capsule__orb" aria-hidden="true"></span>
              <span class="capsule__title">${g.title}</span>
              <span class="capsule__count">${g.items.length}</span>
              <span class="capsule__plus" aria-hidden="true"></span>
            </button>
            <div class="capsule__body" id="cap-${g.id}" ${i === 0 ? '' : 'hidden'}>
              <ul role="list">${g.items.map(it => `<li>${it}</li>`).join('')}</ul>
            </div>
          </article>`).join('')}
      </div>
    </div>
  </div>`;

  // capsules: one open at a time, animated height
  const caps = $$('.capsule', el);
  caps.forEach(cap => {
    $('.capsule__head', cap).addEventListener('click', () => {
      const open = !cap.classList.contains('is-open');
      caps.forEach(c => c !== cap && c.classList.contains('is-open') && toggle(c, false));
      toggle(cap, open);
    });
  });
  function toggle(cap, open) {
    const body = $('.capsule__body', cap), head = $('.capsule__head', cap);
    cap.classList.toggle('is-open', open); head.setAttribute('aria-expanded', String(open));
    if (open) {
      body.hidden = false;
      gsap.fromTo(body, { height: 0 }, { height: 'auto', duration: .6, ease: 'expo.out' });
      gsap.fromTo($$('li', body), { y: 16, opacity: 0, scale: .8 }, { y: 0, opacity: 1, scale: 1, stagger: .04, duration: .5, ease: 'back.out(2)' });
    } else gsap.to(body, { height: 0, duration: .4, ease: 'power3.inOut', onComplete: () => { body.hidden = true; body.style.height = ''; } });
  }

  initSphere($('#tagSphere', el));
}

/** DOM tag-sphere: fibonacci distribution, inertia, drag to spin */
function initSphere(stage) {
  const tags = $$('.sphere__tag', stage), n = tags.length;
  const pts = tags.map((_, i) => {
    const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), th = Math.PI * (3 - Math.sqrt(5)) * i;
    return { x: Math.cos(th) * r, y, z: Math.sin(th) * r };
  });
  let vx = 0.004, vy = 0.006, drag = false, lx = 0, ly = 0, R = 0, visible = true;
  const resize = () => { R = Math.min(stage.clientWidth, stage.clientHeight) * 0.42; };
  resize(); window.addEventListener('resize', resize);
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(stage);

  stage.addEventListener('pointerdown', (e) => { drag = true; lx = e.clientX; ly = e.clientY; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    vy = (e.clientX - lx) * 0.0016; vx = -(e.clientY - ly) * 0.0016; lx = e.clientX; ly = e.clientY;
  });
  const up = () => (drag = false);
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);

  const reduced = reducedMotion();
  const frame = () => {
    requestAnimationFrame(frame);
    if (!visible) return;
    if (!drag) { vx += (0.0025 - vx) * 0.02; vy += (0.004 - vy) * 0.02; }
    const ax = reduced ? 0 : vx, ay = reduced ? 0 : vy;
    const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
    pts.forEach((p, i) => {
      let { x, y, z } = p;
      let y1 = y * cx - z * sx, z1 = y * sx + z * cx;  // rotate X
      let x2 = x * cy + z1 * sy, z2 = -x * sy + z1 * cy; // rotate Y
      p.x = x2; p.y = y1; p.z = z2;
      const s = (z2 + 2) / 3;
      const t = tags[i];
      t.style.transform = `translate3d(${x2 * R}px, ${y1 * R}px, 0) translate(-50%, -50%) scale(${0.55 + s * 0.6})`;
      t.style.opacity = (0.25 + s * 0.75).toFixed(2);
      t.style.zIndex = Math.round(s * 100);
      t.style.filter = z2 < -0.3 ? 'blur(1.5px)' : 'none';
    });
  };
  frame();
}
