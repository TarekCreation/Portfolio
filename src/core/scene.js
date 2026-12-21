/**
 * scene.js — the fixed WebGL backdrop.
 * Layers: star/particle field · floating liquid-glass solids with wire shells ·
 * an extruded 3D version of the Tarek Creations logo · a receding neon grid.
 * The camera is driven by scroll progress (setScroll) and pointer (parallax).
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const BRAND = { leaf: 0x2bd44a, volt: 0x3d7bff, bronze: 0xe5a530, ink: 0x050816 };

export function createScene(canvas, { reduced = false } = {}) {
  const isMobile = matchMedia('(max-width: 760px)').matches || navigator.maxTouchPoints > 1;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 1.75));
  renderer.setClearColor(BRAND.ink, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(BRAND.ink, 0.035);

  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 200);
  camera.position.set(0, 0, 12);

  // Environment for glass reflections
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // Lights — colored rim lights in brand colors
  scene.add(new THREE.AmbientLight(0x8899ff, 0.45));
  scene.add(new THREE.HemisphereLight(0x9fb8ff, 0x0b2a12, 0.6));
  const keyL = new THREE.PointLight(BRAND.volt, 60, 40); keyL.position.set(-6, 4, 6); scene.add(keyL);
  const rimL = new THREE.PointLight(BRAND.leaf, 50, 40); rimL.position.set(7, -3, 4); scene.add(rimL);
  const warmL = new THREE.PointLight(BRAND.bronze, 25, 30); warmL.position.set(0, 6, -4); scene.add(warmL);

  /* ---------- Particle field ---------- */
  const COUNT = isMobile ? 900 : 2200;
  const pGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(COUNT * 3), col = new Float32Array(COUNT * 3), seed = new Float32Array(COUNT);
  const palette = [new THREE.Color(BRAND.leaf), new THREE.Color(BRAND.volt), new THREE.Color(0xffffff), new THREE.Color(BRAND.bronze)];
  for (let i = 0; i < COUNT; i++) {
    const r = 8 + Math.random() * 40, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pos.set([r * Math.sin(ph) * Math.cos(th), r * Math.sin(ph) * Math.sin(th) * 0.6, r * Math.cos(ph) - 10], i * 3);
    const c = palette[Math.random() < 0.55 ? 2 : Math.floor(Math.random() * 4)];
    col.set([c.r, c.g, c.b], i * 3); seed[i] = Math.random();
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  pGeo.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const pMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
    uniforms: { uTime: { value: 0 }, uPx: { value: renderer.getPixelRatio() } },
    vertexShader: /* glsl */`
      attribute float seed; varying vec3 vColor; varying float vTw; uniform float uTime; uniform float uPx;
      void main(){
        vColor = color;
        vec3 p = position; p.y += sin(uTime*.3 + seed*20.)*.25;
        vec4 mv = modelViewMatrix * vec4(p,1.);
        vTw = .55 + .45*sin(uTime*(1.+seed*2.) + seed*40.);
        gl_PointSize = (1.2 + seed*2.6) * uPx * (22. / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */`
      varying vec3 vColor; varying float vTw;
      void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard;
        gl_FragColor = vec4(vColor, smoothstep(.5,0.,d)*vTw*.9); }`
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  /* ---------- Floating glass solids ---------- */
  const glassMat = (tint) => new THREE.MeshPhysicalMaterial({
    color: tint, metalness: 0.1, roughness: 0.06,
    transmission: isMobile ? 0 : 0.92, thickness: 2, ior: 1.5,
    attenuationColor: tint, attenuationDistance: 2.5,
    emissive: tint, emissiveIntensity: 0.06,
    iridescence: 1, iridescenceIOR: 1.35, iridescenceThicknessRange: [120, 480],
    clearcoat: 1, clearcoatRoughness: 0.04, specularIntensity: 1,
    envMapIntensity: 2.6, transparent: isMobile, opacity: isMobile ? 0.6 : 1
  });
  const wireMat = (c) => new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: 0.45 });

  const defs = [
    { g: new THREE.IcosahedronGeometry(1.1, 0), p: [-6.5, 2.6, -2], c: 0xbfd4ff, w: BRAND.volt },
    { g: new THREE.TorusKnotGeometry(0.75, 0.24, 140, 18), p: [6.8, -2.4, -3], c: 0xc8ffd4, w: null },
    { g: new THREE.OctahedronGeometry(0.9, 0), p: [5.6, 3.4, -5], c: 0xffe6b8, w: BRAND.bronze },
    { g: new THREE.BoxGeometry(1.2, 1.2, 1.2, 1, 1, 1), p: [-5.2, -3.2, -4], c: 0xd6e2ff, w: BRAND.leaf },
    { g: new THREE.TorusGeometry(0.9, 0.28, 24, 80), p: [-2.5, 5.2, -8], c: 0xbfd4ff, w: null },
    { g: new THREE.DodecahedronGeometry(0.8, 0), p: [2.2, -5.5, -7], c: 0xd0ffda, w: BRAND.volt },
    { g: new THREE.IcosahedronGeometry(0.55, 1), p: [8.5, 1.2, -9], c: 0xffffff, w: BRAND.leaf },
    { g: new THREE.ConeGeometry(0.7, 1.3, 4, 1), p: [-8.8, -0.4, -9], c: 0xffe6b8, w: BRAND.bronze }
  ];
  const floaters = defs.map((d, i) => {
    const group = new THREE.Group();
    const mesh = new THREE.Mesh(d.g, glassMat(d.c));
    group.add(mesh);
    if (d.w) {
      const shell = new THREE.LineSegments(new THREE.EdgesGeometry(d.g), wireMat(d.w));
      shell.scale.setScalar(1.28); group.add(shell); group.userData.shell = shell;
    }
    group.position.set(...d.p);
    group.userData = { ...group.userData, base: new THREE.Vector3(...d.p), speed: 0.15 + Math.random() * 0.3, phase: i * 1.7, spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.4) };
    scene.add(group);
    return group;
  });

  /* ---------- 3D logo: the real brand mark, extruded as stacked alpha layers ---------- */
  const logo = new THREE.Group();
  const logoTex = new THREE.TextureLoader().load('assets/brand/logo-mark.png');
  logoTex.colorSpace = THREE.SRGBColorSpace;
  logoTex.anisotropy = 4;
  const LW = 3.0, LH = LW * (413 / 350), LAYERS = isMobile ? 10 : 18, DEPTH = 0.42;
  const layerGeo = new THREE.PlaneGeometry(LW, LH);
  for (let i = 0; i < LAYERS; i++) {
    const t = i / (LAYERS - 1);                      // 0 = front face, 1 = back
    const front = i === 0 || i === LAYERS - 1;
    const m = new THREE.MeshBasicMaterial({
      map: logoTex, alphaTest: 0.5, side: THREE.DoubleSide,
      color: new THREE.Color().setScalar(front ? 1.15 : 0.32 + 0.18 * Math.sin(t * Math.PI))
    });
    const layer = new THREE.Mesh(layerGeo, m);
    layer.position.z = DEPTH / 2 - t * DEPTH;
    logo.add(layer);
  }
  // soft glow sprite behind the mark
  const glowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 128;
    const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(61,123,255,.55)'); gr.addColorStop(.45, 'rgba(43,212,74,.18)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c);
  })();
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  glow.scale.set(7, 7, 1); glow.position.z = -0.6; logo.add(glow);
  logo.scale.setScalar(isMobile ? 0.72 : 1.05);
  scene.add(logo);
  const logoHome = new THREE.Vector3(isMobile ? 0 : 3.8, isMobile ? 3.1 : 0.2, 0);

  /* ---------- Neon grid floor ---------- */
  const gridMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uA: { value: new THREE.Color(BRAND.volt) }, uB: { value: new THREE.Color(BRAND.leaf) } },
    vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */`
      varying vec2 vUv; varying vec3 vW; uniform float uTime; uniform vec3 uA; uniform vec3 uB;
      float line(float v, float w){ float d = abs(fract(v)-.5); return smoothstep(w, 0., .5-d); }
      void main(){
        vec2 g = vW.xz*.5; g.y += uTime*.25;
        float l = max(line(g.x,.03), line(g.y,.03));
        float fade = smoothstep(42., 4., length(vW.xz)) * smoothstep(-40., -2., vW.z) ;
        vec3 c = mix(uA, uB, smoothstep(-20., 6., vW.x));
        gl_FragColor = vec4(c, l*fade*.35);
      }`
  });
  const grid = new THREE.Mesh(new THREE.PlaneGeometry(120, 120, 1, 1), gridMat);
  grid.rotation.x = -Math.PI / 2; grid.position.y = -6.5;
  scene.add(grid);

  /* ---------- State, input, loop ---------- */
  const state = { scroll: 0, target: 0, mx: 0, my: 0, sx: 0, sy: 0, accent: new THREE.Color(BRAND.volt), accentTarget: new THREE.Color(BRAND.volt), burst: 0, hero: 0, heroTarget: 0 };
  const clock = new THREE.Clock();
  let raf = 0, running = true;

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    pMat.uniforms.uPx.value = renderer.getPixelRatio();
  }
  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    state.mx = (e.clientX / window.innerWidth) * 2 - 1;
    state.my = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });
  document.addEventListener('visibilitychange', () => {
    running = !document.hidden;
    if (running) { clock.getDelta(); loop(); } else cancelAnimationFrame(raf);
  });

  function loop() {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const k = reduced ? 1 : 1 - Math.pow(0.001, dt);       // frame-rate independent smoothing
    state.scroll += (state.target - state.scroll) * k * 0.9;
    state.sx += (state.mx - state.sx) * k * 0.6;
    state.sy += (state.my - state.sy) * k * 0.6;
    state.accent.lerp(state.accentTarget, k * 0.5);
    state.burst *= 0.94;

    const s = state.scroll; // 0 → 1 across the page
    // Camera: drifts down and slowly orbits as you scroll
    const orbit = s * Math.PI * 1.2;
    camera.position.x = Math.sin(orbit) * 2.5 + state.sx * 0.9;
    camera.position.y = -s * 6 - state.sy * 0.6;
    camera.position.z = 12 - Math.sin(s * Math.PI) * 2.5;
    camera.lookAt(0, -s * 6.5, -4);

    // Logo: hero centrepiece, flies back and away after the first screen
    state.hero += (state.heroTarget - state.hero) * k;
    const logoOut = state.hero;                         // 0..1 over the first screen
    logo.visible = logoOut < 0.999;
    logo.rotation.y = Math.sin(t * 0.5) * 0.45 + state.sx * 0.5 + logoOut * 3;
    logo.rotation.x = Math.sin(t * 0.7) * 0.08 - state.sy * 0.25 - logoOut * 0.6;
    logo.position.set(logoHome.x + logoOut * 4, logoHome.y + Math.sin(t * 0.9) * 0.14 + logoOut * 3 - s * 6, logoHome.z - logoOut * 14);

    floaters.forEach((f, i) => {
      const u = f.userData;
      f.position.x = u.base.x + Math.sin(t * u.speed + u.phase) * 0.6;
      f.position.y = u.base.y + Math.cos(t * u.speed * 1.3 + u.phase) * 0.5 - s * 6 * (0.35 + (i % 3) * 0.2);
      const spin = 1 + s * 4 + state.burst * 6;
      f.rotation.x += u.spin.x * dt * spin;
      f.rotation.y += u.spin.y * dt * spin;
      if (u.shell) u.shell.rotation.z -= dt * 0.2;
    });

    particles.rotation.y = t * 0.012 + s * 0.8;
    pMat.uniforms.uTime.value = t;
    gridMat.uniforms.uTime.value = t;
    grid.position.y = -6.5 - s * 6;
    keyL.color.copy(state.accent);
    rimL.intensity = 50 + state.burst * 120;

    renderer.render(scene, camera);
  }
  loop();

  return {
    /** 0..1 page progress */
    setScroll(p) { state.target = p; },
    /** 0..1 progress through the hero (drives the logo fly-out) */
    setHero(p) { state.heroTarget = p; },
    /** tint the key light per section */
    setAccent(hex) { state.accentTarget.set(hex); },
    /** quick energy pulse — used when modals open */
    pulse() { state.burst = 1; },
    dispose() { cancelAnimationFrame(raf); renderer.dispose(); }
  };
}
