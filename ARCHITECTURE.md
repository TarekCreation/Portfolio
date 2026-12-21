# Architecture

## Folder map

```
tarek-portfolio/
├── index.html                 # shell: loader, WebGL canvas, empty <section>s, shared modal
├── vite.config.js             # relative base, three/gsap split into their own chunks
├── package.json
├── scripts/
│   └── optimize-images.mjs    # sharp → .webp converter for new assets
├── public/assets/             # web-optimised images (≈6 MB total)
│   ├── brand/                 # logo-mark.png (transparent), favicon
│   ├── games/<slug>/          # cover.webp + shot-N.webp per game
│   ├── renders/               # 3D renders
│   ├── certificates/          # all certificates (PDFs rasterised to webp)
│   ├── moments/               # the 5 polaroids
│   └── photos/                # personal / event photos
└── src/
    ├── main.js                # boot sequence (see below)
    ├── data/                  # ← CONTENT. The only folder you need to edit
    │   ├── profile.js         #   name, bio, email, socials, nav items
    │   ├── games.js           #   8 games (+ featured flag)
    │   ├── renders.js
    │   ├── certificates.js    #   certificates + moments
    │   ├── education.js
    │   ├── testimonials.js
    │   └── skills.js
    ├── core/                  # ← ENGINE. Reusable, content-agnostic
    │   ├── scene.js           #   Three.js background
    │   ├── motion.js          #   Lenis + GSAP ScrollTrigger, reveals, scene bridge
    │   ├── glass.js           #   liquid-glass highlight, 3D tilt, magnetic hover
    │   ├── modal.js           #   shared dialog with FLIP open/close + gallery
    │   ├── nav.js             #   navbar, gooey active indicator, mobile sheet
    │   ├── loader.js          #   logo intro + real image preloading
    │   ├── icons.js           #   inline SVG icon set
    │   └── util.js            #   $, $$, secHead(), helpers
    ├── sections/              # ← VIEWS. One module per section
    │   ├── hero.js            #   (self-contained, replaceable)
    │   ├── about.js
    │   ├── skills.js
    │   ├── projects.js        #   spotlight · arcade orbit · 3D studio · game modal
    │   ├── education.js
    │   ├── certifications.js  #   polaroid deck · certificate vault
    │   ├── testimonials.js
    │   ├── contact.js
    │   └── footer.js
    └── styles/
        ├── tokens.css         #   colours (from the logo), type scale, radii, easing
        ├── base.css           #   reset, layout, buttons, loader, background layers
        ├── glass.css          #   .glass system
        ├── nav.css  hero.css  sections.css  projects.css  certs.css  modal.css
```

## Layers

```
            ┌───────────────────────── data/ ─────────────────────────┐
            │  plain JS objects: profile, games, certificates, …      │
            └───────────────┬─────────────────────────────────────────┘
                            │ imported by
            ┌───────────────▼──────────── sections/ ──────────────────┐
            │  renderX(el)   → builds markup from data, wires clicks  │
            │  animateX(el)  → registers scroll animations            │
            └───────┬───────────────┬───────────────┬─────────────────┘
                    │ uses          │ uses          │ uses
         ┌──────────▼───┐  ┌────────▼──────┐  ┌─────▼────────┐
         │ core/modal   │  │ core/motion   │  │ core/glass   │
         │ FLIP dialog  │  │ GSAP + Lenis  │  │ tilt, sheen  │
         └──────┬───────┘  └──────┬────────┘  └──────────────┘
                │ pulse()         │ setScroll() / setHero() / setAccent()
                └────────┬────────┘
                ┌────────▼────────┐
                │  core/scene     │  fixed <canvas>, z-index 0
                │  (Three.js)     │  DOM content floats above at z-index 2
                └─────────────────┘
```

## Boot sequence (`main.js`)
1. **Render.** Every section is rendered from `data/` straight away, so the DOM is complete before any animation starts.
2. **Start the scene.** `createScene()` begins rendering underneath the loader. Glass highlights and the modal are initialised.
3. **Load.** `runLoader()` preloads the logo, the portrait and all game covers, then plays the logo zoom-out. It never blocks for more than 6 seconds.
4. **Animate.** After the loader finishes:
   - the navbar is built
   - Lenis smooth scroll starts
   - the scene is bound to scroll (page progress, hero progress, per-section accent)
   - heading reveals are registered
   - each section's `animateX()` runs
5. **Refresh.** `ScrollTrigger.refresh()` runs on `load` and again after 1.2 s, because images change the page height as they load.

## Key techniques

| Feature | How |
|---|---|
| Liquid glass | `backdrop-filter` blur + saturate. A radial highlight follows `--mx/--my` (set by `glass.js` on pointermove). The rim is a conic-gradient border masked with `mask-composite: exclude`, and `.glass--alive` spins it via an `@property --rim` animation |
| 3D logo | The real logo PNG stacked as about 18 alpha-tested planes. This gives true extrusion with the exact brand shape and no hand-traced geometry. It flies out over the hero's scroll progress |
| Glass solids | `MeshPhysicalMaterial` with transmission, iridescence and clearcoat, reflecting a PMREM `RoomEnvironment`. On mobile, transmission is turned off for performance |
| Arcade orbit | A CSS 3D ring: each card gets `rotateY(i·45°) translateZ(r)`. A rAF loop eases the angle toward its target. Drag sets velocity, release snaps to the nearest card, and auto-advance runs when idle. Depth drives opacity and brightness through `--depth` |
| "Everything opens" | `modal.js` measures the clicked card and the final panel, then tweens translate and scale from one to the other (FLIP), and back again on close |
| Certificate filter | FLIP again: record each card's rect, toggle `hidden`, then animate cards from their old positions to the new ones |
| 3D studio | A GSAP ScrollTrigger pin with horizontal `x` scrub. Each frame rotates through `containerAnimation`. Under 900px it switches to native scroll-snap |
| Performance | Pixel ratio capped at 1.75. The render loop pauses when the tab is hidden. The tag sphere and orbit pause when off-screen. Images are lazy-loaded webp |
| Accessibility | Semantic sections and real `<button>`s. Visible focus, focus returns after modals close, Esc and ← → work, `aria-*` on carousels and tabs, and `prefers-reduced-motion` disables motion |

## Extending
- **New section:**
  1. Add `<section id="x" class="section">` to `index.html`.
  2. Create `sections/x.js` with `renderX` / `animateX`.
  3. Call both in `main.js`.
  4. Optionally add it to `navItems` and to the `accents` map in `motion.js`.
- **New content type in the modal:** call `openModal({ html, origin })` or `openGallery(items, index, origin)` from anywhere.
