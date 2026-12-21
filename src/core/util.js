export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = () => matchMedia('(hover: none)').matches;

/** Section heading markup: lines animate in as masks. `outline` lines get stroked text. */
export function secHead({ kicker, lines, text = '' }) {
  return `
  <div class="sec-head" data-head>
    <span class="sec-head__kicker">${kicker}</span>
    <h2>${lines.map(l => `<span class="line"><span class="${l.outline ? 'outline' : ''}">${l.text ?? l}</span></span>`).join('')}</h2>
    ${text ? `<p data-reveal>${text}</p>` : ''}
  </div>`;
}

export const escapeHtml = (s = '') => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
