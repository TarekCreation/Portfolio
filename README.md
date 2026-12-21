# Tarek Creations — 3D Liquid-Glass Portfolio

Portfolio for **Tarek Darwish (Tarek Creations)**, game developer and 3D artist.
It features a live WebGL background, liquid-glass UI, and scroll-driven 3D motion.
The Projects section showcases 8 itch.io games, led by **Harvest**, which won Game of the Year in the 2025 Games for Change Student Challenge.

## Quick start

Requirements: **Node.js 18+** (20 or 22 recommended).

```bash
npm install        # install dependencies
npm run dev        # dev server → http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

`dist/` is a fully static site. You can upload it to any static host:

| Host | How |
|---|---|
| **Netlify** | Drag the `dist/` folder onto app.netlify.com/drop |
| **Vercel** | `npx vercel` and pick the "Vite" preset |
| **GitHub Pages** | Push `dist/` to a `gh-pages` branch. Asset paths are relative (`base: './'`), so sub-paths work |
| **itch.io** | Zip the *contents* of `dist/` and upload as an HTML project |

> Open the site through a server (`npm run preview` or any host).
> Opening `index.html` by double-click won't work, because ES modules need http(s).

## Before you publish: fill in your details

Everything you need to edit lives in **`src/data/`**. You don't need to touch any layout code.

| File | What to edit |
|---|---|
| `profile.js` | **Email**, social links (lines marked `TODO`), bio, quick facts. Leave a `url` empty (`''`) to hide that link |
| `games.js` | Each game's **itch.io URL**. Slugs were guessed as `tarek-creations.itch.io/<slug>`, so please verify them. Also descriptions, genres and engine |
| `certificates.js` | Certificates (category, title, issuer, date) and the 5 polaroid **moments** |
| `education.js` | Education timeline and self-learning chips |
| `testimonials.js` | Quotes. The current ones come from your certificates; add real quotes from mentors and players |
| `skills.js` | Skill groups and the 3D skill sphere |
| `renders.js` | 3D render titles and their order |

### Adding a new game
1. Optimise the images:
   `npm run optimize-images -- ./raw/my-game public/assets/games/my-game 1200 80`
2. Rename the files to `cover.webp`, `shot-1.webp`, `shot-2.webp`, …
3. Add an entry to `src/data/games.js`. The orbit, index buttons and modal update automatically.

### Replacing the hero
The hero is self-contained in `src/sections/hero.js` and `src/styles/hero.css`.
If you have your own hero, paste your markup into `renderHero()` and your styles into `hero.css`.
Keep `id="home"` on the section, because the navbar and the 3D logo fly-out use it.

## Features
- WebGL backdrop (Three.js) with:
  - iridescent glass solids
  - star field
  - neon grid
  - your logo as a floating 3D mark
- Camera moves with scroll and the pointer, and the light colour changes per section.
- Liquid glass: pointer-tracked specular highlight, animated conic rim, and backdrop blur.
- Every card **opens** from where it sits (FLIP animation). This covers games, certificates, renders and polaroids.
- Projects:
  - Harvest Game-of-the-Year spotlight
  - draggable 3D orbit of all 8 games
  - pinned horizontal 3D studio gallery
- Certifications:
  - polaroid deck that fans open
  - filterable vault of flip cards
- Responsive down to 360px, keyboard accessible (Esc and ← → in modals), and respects `prefers-reduced-motion`.
- If WebGL is unavailable, the page falls back to a CSS gradient background.

## Tech
Vite 5 · Three.js · GSAP (ScrollTrigger) · Lenis smooth scroll · vanilla ES modules.
There is no framework, so the bundle stays small and every section is a plain function.

Fonts load from Google Fonts: **Unbounded** for display and **Instrument Sans** for body text.
