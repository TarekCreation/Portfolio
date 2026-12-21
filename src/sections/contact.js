import { profile, socials } from '../data/profile.js';
import { gsap } from '../core/motion.js';
import { secHead, $, $$, escapeHtml } from '../core/util.js';
import { icons } from '../core/icons.js';
import { bindMagnetic } from '../core/glass.js';

export function renderContact(el) {
  const links = socials.filter(s => s.url);
  el.innerHTML = `
  <div class="wrap">
    ${secHead({ kicker: 'Contact me', lines: ['Let’s make', { text: 'something', outline: true }, 'people play'] })}
    <div class="contact">
      <div class="contact__links">
        <div class="tiles">
          ${links.map((s, i) => `
            <a class="tile glass" href="${s.url}" target="_blank" rel="noopener" data-magnetic="0.25" style="--i:${i}" data-brand="${s.id}">
              <span class="tile__icon">${icons[s.icon] || icons.external}</span>
              <span class="tile__text"><strong>${s.label}</strong><span>${s.handle}</span></span>
              <span class="tile__go">${icons.external}</span>
            </a>`).join('')}
        </div>
        <div class="contact__meta" data-reveal>
          <a href="mailto:${profile.email}" class="contact__mail">${icons.mail}<span>${profile.email}</span></a>
          <span class="contact__loc">${icons.pin}<span>${profile.location}</span></span>
        </div>
      </div>
      <form class="form glass glass--round" id="contactForm" novalidate data-reveal>
        <div class="form__logo" aria-hidden="true"><img src="${profile.logo}" alt="" /></div>
        <h3>Send a message</h3>
        <label class="field"><input name="name" required autocomplete="name" placeholder=" " /><span>Your name</span></label>
        <label class="field"><input name="email" type="email" required autocomplete="email" placeholder=" " /><span>Email</span></label>
        <label class="field"><textarea name="message" rows="4" required placeholder=" "></textarea><span>What are we building?</span></label>
        <button class="btn btn--solid form__send" type="submit">${icons.send} Send message</button>
        <p class="form__note" id="formNote" role="status"></p>
      </form>
    </div>
  </div>`;

  bindMagnetic(el);
  const form = $('#contactForm', el), note = $('#formNote', el);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const bad = ['name', 'email', 'message'].find(k => !String(d[k] || '').trim()) || (!/^\S+@\S+\.\S+$/.test(d.email) && 'email');
    $$('.field', form).forEach(f => f.classList.toggle('is-bad', f.querySelector(`[name="${bad}"]`) !== null));
    if (bad) { note.textContent = bad === 'email' ? 'Enter a valid email address.' : `Add your ${bad} to send.`; gsap.fromTo(form, { x: -8 }, { x: 0, duration: .5, ease: 'elastic.out(1,.3)' }); return; }
    const body = encodeURIComponent(`${d.message}\n\n— ${d.name} (${d.email})`);
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio enquiry from ' + d.name)}&body=${body}`;
    note.textContent = `Opening your email app… message ready for ${escapeHtml(profile.email)}.`;
    gsap.fromTo('.form__send', { scale: .9 }, { scale: 1, duration: .6, ease: 'elastic.out(1,.4)' });
  });
}

export function animateContact(el, { reduced }) {
  if (reduced) return;
  gsap.from($$('.tile', el), {
    scrollTrigger: { trigger: el.querySelector('.tiles'), start: 'top 85%' },
    z: -400, rotateX: 60, y: 80, opacity: 0, duration: 1.2, stagger: .07, ease: 'expo.out'
  });
}
