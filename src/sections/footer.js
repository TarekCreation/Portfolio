import { profile, navItems, socials } from '../data/profile.js';
import { icons } from '../core/icons.js';

export function renderFooter(el) {
  el.innerHTML = `
  <div class="footer wrap">
    <div class="footer__brand">
      <img src="${profile.logo}" alt="${profile.brand} logo" width="40" height="47" />
      <div><strong>${profile.brand}</strong><span>${profile.roles.join(' · ')}</span></div>
    </div>
    <nav class="footer__nav" aria-label="Footer">${navItems.map(n => `<a href="#${n.id}">${n.label}</a>`).join('')}</nav>
    <div class="footer__social">${socials.filter(s => s.url).map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}">${icons[s.icon]}</a>`).join('')}</div>
    <p class="footer__copy">© ${new Date().getFullYear()} ${profile.fullName}. Built with Three.js, GSAP and a lot of playtesting.</p>
    <a href="#home" class="footer__top" aria-label="Back to top">${icons.arrowR}</a>
  </div>`;
}
