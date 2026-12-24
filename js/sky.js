/* =========================================================================
   LIVING WRITING SKY & AcademicRex — Shared Canvas 2D engine
   Shared across all pages of mariafguzman.com
   ========================================================================= */
(() => {
  'use strict';

  const STATE = window.SITE_STATE || (window.SITE_STATE = {
    currentLang: 'en',
    activeRealm: 'default',
    targetScrollRatio: 0,
    rexNoteIndex: 0
  });

  /* =======================================================================
     2. STATE & DEEPER UNIVERSE OPENING SKY_STOPS INTERPOLATION
     ======================================================================= */
  const goldBalanced = true;
  let scrollRatio = 0;
  
  let lastSawShootingStar = false;
  let rexNoteIndex = 0;
  let rexNoteTimer = null;
  let lastRexNoteOpenAt = 0;
  let rexStargazeTimer = null;
  
  const rootStyle = document.documentElement.style;
  const heroBlock = document.getElementById('hero-block');
  const rexBtn = document.getElementById('rex-btn');
  const rexHead = document.getElementById('rex-head');
  const rexNote = document.getElementById('rex-note');
  const rexNoteText = document.getElementById('rex-note-text');
  const rexNoteClose = document.getElementById('rex-note-close');
  const railDots = document.querySelectorAll('.rail-dot');
  
  const lerp = (a, b, t) => a + (b - a) * t;
  function lerpHex(hexA, hexB, t) {
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
    const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
    const bl = Math.round(lerp(a & 255, b & 255, t));
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
  }
  
  const SKY_STOPS = [
    { p: 0.00, top: '#03060f', bot: '#081228', aura: 0.13, plum: 0.12, rose: 0.02, amber: 0.06, teal: 0.00 },
    { p: 0.22, top: '#060e22', bot: '#0c1b3b', aura: 0.21, plum: 0.15, rose: 0.05, amber: 0.07, teal: 0.02 },
    { p: 0.44, top: '#0a1a3d', bot: '#142a58', aura: 0.32, plum: 0.20, rose: 0.12, amber: 0.08, teal: 0.03 },
    { p: 0.68, top: '#091b31', bot: '#0f2641', aura: 0.24, plum: 0.14, rose: 0.08, amber: 0.10, teal: 0.07 },
    { p: 1.00, top: '#050a16', bot: '#0a1529', aura: 0.14, plum: 0.09, rose: 0.04, amber: 0.05, teal: 0.03 }
  ];
  
  function applyScrollVisuals(p) {
    let low = SKY_STOPS[0];
    let high = SKY_STOPS[SKY_STOPS.length - 1];
    for (let i = 0; i < SKY_STOPS.length - 1; i++) {
      if (p >= SKY_STOPS[i].p && p <= SKY_STOPS[i + 1].p) {
        low = SKY_STOPS[i];
        high = SKY_STOPS[i + 1];
        break;
      }
    }
    const t = Math.min(Math.max((p - low.p) / Math.max(high.p - low.p, 0.0001), 0), 1);
  
    let plum = lerp(low.plum, high.plum, t);
    let rose = lerp(low.rose, high.rose, t);
    let amber = lerp(low.amber, high.amber, t);
    let teal = lerp(low.teal, high.teal, t);
  
    if (STATE.activeRealm === 'research') amber = Math.max(amber, 0.16);
    if (STATE.activeRealm === 'literary') { plum = Math.max(plum, 0.22); rose = Math.max(rose, 0.16); }
    if (STATE.activeRealm === 'digital') teal = Math.max(teal, 0.16);
  
    rootStyle.setProperty('--bg-top', lerpHex(low.top, high.top, t));
    rootStyle.setProperty('--bg-bot', lerpHex(low.bot, high.bot, t));
    rootStyle.setProperty('--aura-center-alpha', lerp(low.aura, high.aura, t).toFixed(3));
    rootStyle.setProperty('--plum-alpha', plum.toFixed(3));
    rootStyle.setProperty('--rose-alpha', rose.toFixed(3));
    rootStyle.setProperty('--amber-alpha', amber.toFixed(3));
    rootStyle.setProperty('--teal-alpha', teal.toFixed(3));
  
    if (heroBlock) {
      const heroOut = Math.min(Math.max(p / 0.34, 0), 1);
      heroBlock.style.transform = `translateY(${(-heroOut * 38).toFixed(1)}px)`;
      heroBlock.style.opacity = (1 - heroOut * 0.65).toFixed(3);
    }
  
    const activeScene = p < 0.24 ? 'hero' : (p < 0.54 ? 'bridge' : 'archive');
    if (railDots.length) railDots.forEach(dot => dot.classList.toggle('active', dot.dataset.scene === activeScene));
  }

  /* =======================================================================
     4. CANVAS 2D — UNIFIED ZERO-GRAVITY PHYSICS FOR ALL SKY OBJECTS
     ======================================================================= */
  const canvas = document.getElementById('sky');
  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SKY_MODE = document.body.dataset.sky || 'default';
  const IS_RESEARCH_SKY = SKY_MODE === 'research';
  const IS_LITERARY_SKY = SKY_MODE === 'literary';
  const IS_CONTACT_SKY = SKY_MODE === 'contact';
  const IS_DIGITAL_SKY = SKY_MODE === 'digital';
  const IS_GAME_SKY = SKY_MODE === 'game';
  const SHOW_RESEARCH_GAMEPAD = true;
  
  const STAR_PALETTE = [
    '#eef4ff', '#eef4ff', '#eef4ff', '#bcd2f5', '#bcd2f5', '#bcd2f5', '#e4ecf9',
    '#ebd08c', '#e8b8cb', '#c7bef5', '#9fd9e0'
  ];
  const PUNCTUATION = ['.', ',', ';', ':', '\u2014', '\u2026', '\u00ab', '\u00bb', '\u00bf', '?', '\u00a1', '!', '\u00b7', '\u2423', '\u00b6', '\u2020', '*'];
  const PUNCTUATION_RESEARCH = ['—', '…', '«', '»', '¿', '¡', '§', '¶', '⁂', '†', '‡', '№', '·', 'p.', 'cf.'];
  const LETTERS_RESEARCH = ['ñ', 'Ñ', 'á', 'é', 'í', 'ó', 'ú', 'ü', 'ª', 'º', 'I', 'V', 'X'];
  const LETTERS = IS_RESEARCH_SKY ? LETTERS_RESEARCH : ['a', 'e', 's', 'r', 'm', 'n', 'l', 'o', 'i', 'c'];
  const ACTIVE_PUNCT = IS_RESEARCH_SKY ? PUNCTUATION_RESEARCH : PUNCTUATION;
  const SPARK_GLYPHS = ['\u2726', '\u00b7', '\u00a7', '\u2014'];
  const SPARK_COLORS = ['#eef4ff', '#ebd08c', '#e8b8cb', '#c7bef5', '#9fd9e0'];
  
  // Balanced Sky Emblems (spread naturally across the sky, dimming behind text)
  const EMBLEM_SEEDS = [
    { type: 'feather', nx: 0.14, ny: 0.21, gold: true,  scale: 1.00, angle: -0.42 },
    { type: 'feather', nx: 0.22, ny: 0.67, gold: false, scale: 0.94, angle:  0.34 },
    { type: 'feather', nx: 0.72, ny: 0.27, gold: false, scale: 0.92, angle:  0.26 },
    { type: 'feather', nx: 0.84, ny: 0.57, gold: true,  scale: 0.98, angle: -0.48 },
    { type: 'gamepad', nx: 0.78, ny: 0.16, gold: true,  scale: 0.94, angle:  0.06 },
    { type: 'gamepad', nx: 0.66, ny: 0.80, gold: true,  scale: 0.92, angle: -0.06 },
    { type: 'gba',     nx: 0.15, ny: 0.82, gold: true,  scale: 0.92, angle: -0.05 },
    { type: 'section', nx: 0.36, ny: 0.17, gold: true,  scale: 1.08, angle:  0.00 },
    { type: 'section', nx: 0.80, ny: 0.75, gold: true,  scale: 1.06, angle:  0.00 }
  ];

  // Research Conservatory custom sky seeds (more naturally spread)
  const EMBLEM_SEEDS_RESEARCH = [
    { type: 'voluta',       nx: 0.14, ny: 0.18, gold: true,  scale: 1.00, angle: -0.08 },
    { type: 'quetzalhead',  nx: 0.84, ny: 0.19, gold: true,  scale: 1.00, angle: -0.04 },
    { type: 'pyramid',      nx: 0.10, ny: 0.37, gold: true,  scale: 0.92, angle:  0.00 },
    { type: 'elote',        nx: 0.82, ny: 0.56, gold: false, scale: 0.96, angle:  0.22 },
    { type: 'volcano',      nx: 0.16, ny: 0.76, gold: true,  scale: 1.02, angle:  0.00 },
    { type: 'cordillera',   nx: 0.85, ny: 0.76, gold: true,  scale: 0.94, angle:  0.00 },
    { type: 'feather',      nx: 0.70, ny: 0.89, gold: true,  scale: 0.86, angle: -0.42 },
    { type: 'gamepad',      nx: 0.88, ny: 0.38, gold: true,  scale: 0.84, angle:  0.06 }
  ];
  const EMBLEM_SEEDS_RESEARCH_MOBILE = [
    { type: 'voluta',       nx: 0.15, ny: 0.14, gold: true,  scale: 0.76, angle: -0.08 },
    { type: 'quetzalhead',  nx: 0.84, ny: 0.18, gold: true,  scale: 0.76, angle: -0.04 },
    { type: 'pyramid',      nx: 0.14, ny: 0.35, gold: true,  scale: 0.72, angle:  0.00 },
    { type: 'gamepad',      nx: 0.86, ny: 0.43, gold: true,  scale: 0.70, angle:  0.06 },
    { type: 'elote',        nx: 0.82, ny: 0.62, gold: false, scale: 0.72, angle:  0.20 },
    { type: 'volcano',      nx: 0.16, ny: 0.74, gold: true,  scale: 0.76, angle:  0.00 },
    { type: 'cordillera',   nx: 0.82, ny: 0.83, gold: true,  scale: 0.72, angle:  0.00 },
    { type: 'feather',      nx: 0.24, ny: 0.90, gold: true,  scale: 0.68, angle: -0.40 }
  ];

  // Literary Wing custom sky seeds (spread across sky, always dimming politely behind text)
  const EMBLEM_SEEDS_LITERARY = [
    { type: 'featherPlume',         nx: 0.14, ny: 0.12, gold: true,  scale: 0.94, angle: -0.35 },
    { type: 'archangelWingsWide',   nx: 0.84, ny: 0.14, gold: false, scale: 0.98, angle:  0.04 },
    { type: 'goldCloud',            nx: 0.22, ny: 0.26, gold: true,  scale: 0.84, angle:  0.00 },
    { type: 'seraphWingsTall',      nx: 0.89, ny: 0.31, gold: true,  scale: 0.92, angle: -0.04 },
    { type: 'featherDown',          nx: 0.10, ny: 0.42, gold: false, scale: 0.88, angle:  0.24 },
    { type: 'twinRings',            nx: 0.79, ny: 0.47, gold: true,  scale: 0.94, angle: -0.10 },
    { type: 'archangelWings',       nx: 0.18, ny: 0.57, gold: true,  scale: 0.90, angle:  0.05 },
    { type: 'goldCloud',            nx: 0.87, ny: 0.63, gold: true,  scale: 0.80, angle:  0.00 },
    { type: 'archangelWingsFolded', nx: 0.11, ny: 0.74, gold: false, scale: 0.88, angle: -0.04 },
    { type: 'featherCurve',         nx: 0.76, ny: 0.78, gold: false, scale: 0.92, angle:  0.38 },
    { type: 'twinRings',            nx: 0.20, ny: 0.88, gold: true,  scale: 0.84, angle:  0.12 },
    { type: 'featherSlender',       nx: 0.86, ny: 0.90, gold: true,  scale: 0.90, angle: -0.42 },
    { type: 'seraphWingsTall',      nx: 0.30, ny: 0.93, gold: true,  scale: 0.78, angle:  0.03 }
  ];
  const EMBLEM_SEEDS_LITERARY_MOBILE = [
    { type: 'featherPlume',         nx: 0.15, ny: 0.13, gold: true,  scale: 0.66, angle: -0.32 },
    { type: 'archangelWingsWide',   nx: 0.84, ny: 0.18, gold: false, scale: 0.70, angle:  0.04 },
    { type: 'goldCloud',            nx: 0.18, ny: 0.35, gold: true,  scale: 0.58, angle:  0.00 },
    { type: 'twinRings',            nx: 0.86, ny: 0.48, gold: true,  scale: 0.68, angle: -0.08 },
    { type: 'seraphWingsTall',      nx: 0.14, ny: 0.64, gold: true,  scale: 0.66, angle: -0.03 },
    { type: 'archangelWingsFolded', nx: 0.84, ny: 0.78, gold: false, scale: 0.62, angle:  0.03 },
    { type: 'featherCurve',         nx: 0.24, ny: 0.90, gold: true,  scale: 0.64, angle:  0.22 }
  ];

  // Contact page custom sky seeds: sealed letters, working typewriter, ink & quill, feathers & vintage mailbox
  const EMBLEM_SEEDS_CONTACT = [
    { type: 'letter',       nx: 0.15, ny: 0.17, gold: true,  scale: 1.02, angle: -0.14 },
    { type: 'typewriter',   nx: 0.82, ny: 0.22, gold: true,  scale: 1.04, angle:  0.02 },
    { type: 'inkQuill',     nx: 0.12, ny: 0.44, gold: true,  scale: 0.98, angle: -0.05 },
    { type: 'letter',       nx: 0.88, ny: 0.46, gold: false, scale: 0.94, angle:  0.16 },
    { type: 'mailbox',      nx: 0.78, ny: 0.70, gold: true,  scale: 1.02, angle: -0.03 },
    { type: 'feather',      nx: 0.18, ny: 0.72, gold: false, scale: 0.96, angle:  0.30 },
    { type: 'letter',       nx: 0.30, ny: 0.86, gold: true,  scale: 0.88, angle: -0.08 },
    { type: 'featherPlume', nx: 0.86, ny: 0.86, gold: true,  scale: 0.92, angle: -0.36 },
    { type: 'typewriter',   nx: 0.14, ny: 0.90, gold: false, scale: 0.84, angle: -0.02 }
  ];
  const EMBLEM_SEEDS_CONTACT_MOBILE = [
    { type: 'letter',       nx: 0.16, ny: 0.15, gold: true,  scale: 0.76, angle: -0.12 },
    { type: 'typewriter',   nx: 0.84, ny: 0.21, gold: true,  scale: 0.78, angle:  0.02 },
    { type: 'inkQuill',     nx: 0.14, ny: 0.48, gold: true,  scale: 0.74, angle: -0.04 },
    { type: 'mailbox',      nx: 0.85, ny: 0.62, gold: true,  scale: 0.78, angle: -0.02 },
    { type: 'feather',      nx: 0.18, ny: 0.80, gold: false, scale: 0.74, angle:  0.28 },
    { type: 'letter',       nx: 0.82, ny: 0.86, gold: true,  scale: 0.72, angle:  0.14 }
  ];

  // Digital Culture Hub custom sky seeds: golden vector Mudkip, gaming chair, colorful RGB keyboard, gamepads, GBA, headphones & mic
  const EMBLEM_SEEDS_DIGITAL = [
    { type: 'gamingChair', nx: 0.11, ny: 0.20, gold: false, scale: 1.04, angle: -0.05 },
    { type: 'gamepad',     nx: 0.86, ny: 0.16, gold: false, scale: 1.00, angle:  0.06 },
    { type: 'mudkip',      nx: 0.10, ny: 0.44, gold: true,  scale: 1.06, angle: -0.05 },
    { type: 'rgbKeyboard', nx: 0.86, ny: 0.48, gold: true,  scale: 1.04, angle: -0.05 },
    { type: 'gba',         nx: 0.14, ny: 0.68, gold: true,  scale: 0.98, angle: -0.04 },
    { type: 'headphones',  nx: 0.15, ny: 0.86, gold: false, scale: 0.96, angle: -0.06 },
    { type: 'mic',         nx: 0.84, ny: 0.76, gold: false, scale: 0.98, angle:  0.05 },
    { type: 'mudkip',      nx: 0.78, ny: 0.90, gold: true,  scale: 0.92, angle:  0.06 }
  ];
  const EMBLEM_SEEDS_DIGITAL_MOBILE = [
    { type: 'gamingChair', nx: 0.15, ny: 0.17, gold: false, scale: 0.78, angle: -0.04 },
    { type: 'mudkip',      nx: 0.84, ny: 0.22, gold: true,  scale: 0.82, angle:  0.05 },
    { type: 'rgbKeyboard', nx: 0.83, ny: 0.54, gold: true,  scale: 0.78, angle: -0.04 },
    { type: 'gba',         nx: 0.16, ny: 0.78, gold: true,  scale: 0.74, angle: -0.05 }
  ];

  // Lighter mobile layout (<= 720px): 4 well-spaced emblems, scaled down
  const EMBLEM_SEEDS_MOBILE = [
    { type: 'feather', nx: 0.18, ny: 0.18, gold: true,  scale: 0.78, angle: -0.42 },
    { type: 'gamepad', nx: 0.82, ny: 0.22, gold: true,  scale: 0.76, angle:  0.06 },
    { type: 'gba',     nx: 0.19, ny: 0.84, gold: true,  scale: 0.76, angle: -0.05 },
    { type: 'section', nx: 0.83, ny: 0.76, gold: true,  scale: 0.82, angle:  0.00 }
  ];
  
  // Small silent 4-point guiding star on mid-left horizon
  const GUIDING_STAR = { nx: 0.13, ny: 0.62 };
  
  let cw = 1280;
  let ch = 800;
  let stars = [];
  let glyphs = [];
  let emblems = [];
  let openBook = { nx: IS_RESEARCH_SKY ? 0.05 : 0.11, ny: IS_RESEARCH_SKY ? 0.59 : 0.46, x: 0, y: 0, vx: 0, vy: 0, rotOffset: 0, vAngle: 0, energy: 0, phase: 1.2 };
  let shootingStars = [];
  let ripples = [];
  let sparks = [];
  let footprints = [];
  let nextAutoMeteor = 12 + Math.random() * 6;
  let nebulaDust = [];
  
  // Cohesive migrating monarch flock moving together from bottom-left to top-right
  const monarchMigration = { progress: 0.18, duration: 52, baseLaneX: 0.56 };
  const monarchFlock = [
    { dx:   0, dy:  -8, phase: 0.0, scale: 0.78 },
    { dx: -36, dy:  16, phase: 1.1, scale: 0.66 },
    { dx:  38, dy:  14, phase: 2.3, scale: 0.70 },
    { dx: -18, dy:  44, phase: 3.4, scale: 0.58 },
    { dx:  26, dy:  48, phase: 4.6, scale: 0.62 }
  ];
  const ptero = { progress: 0.14, duration: 50, wingPhase: 0, dipOffset: 0, dipVel: 0 };
  // Gently drifting falling feathers ONLY for Literary Wing (no wings)
  const fallingFeathers = [
    { progress: 0.08, duration: 26, laneX: 0.18, swayAmp: 34, swayFreq: 0.65, phase: 0.4, scale: 0.82, kind: 'plume',   gold: true  },
    { progress: 0.24, duration: 32, laneX: 0.78, swayAmp: 36, swayFreq: 0.52, phase: 1.7, scale: 0.72, kind: 'slender', gold: false },
    { progress: 0.42, duration: 30, laneX: 0.46, swayAmp: 32, swayFreq: 0.58, phase: 2.8, scale: 0.74, kind: 'curve',   gold: false },
    { progress: 0.58, duration: 33, laneX: 0.28, swayAmp: 34, swayFreq: 0.50, phase: 3.9, scale: 0.68, kind: 'down',    gold: true  },
    { progress: 0.72, duration: 29, laneX: 0.66, swayAmp: 28, swayFreq: 0.70, phase: 4.8, scale: 0.70, kind: 'slender', gold: true  },
    { progress: 0.86, duration: 31, laneX: 0.86, swayAmp: 35, swayFreq: 0.54, phase: 5.6, scale: 0.76, kind: 'plume',   gold: false },
    { progress: 0.96, duration: 27, laneX: 0.36, swayAmp: 26, swayFreq: 0.68, phase: 1.1, scale: 0.66, kind: 'down',    gold: true  }
  ];
  let blackHoleStars = [];
  const bhSurge = { active: false, elapsed: 0, duration: 4.8, bx: 0, by: 0, strength: 0, clicks: 0, panicIdx: 0 };
  let typewriterBoost = 0;
  let typewriterPhase = 0;
  const typewriterFocus = { active: 0, tx: 0, ty: 0, hasTarget: false };
  let nebulaPulse = 0;
  const NEBULA_PALETTES = [
    { name: 'gold',      colors: ['#fff4d6', '#ebd08c', '#f5c78e'], ring: '235, 208, 140' },
    { name: 'rose',      colors: ['#ffe0f2', '#e88ccc', '#b992ff'], ring: '232, 140, 204' },
    { name: 'aurora',    colors: ['#e2fcff', '#70e0ec', '#7cb4ff'], ring: '112, 224, 236' },
    { name: 'amethyst',  colors: ['#ebe6ff', '#a892ff', '#ebd08c'], ring: '168, 146, 255' },
    { name: 'supernova', colors: ['#fff1d6', '#ffba80', '#f08ab2'], ring: '255, 186, 128' }
  ];
  const nebulaBloom = { active: false, elapsed: 0, duration: 3.6, bx: 0, by: 0, strength: 0, paletteIdx: 0, clicks: 0 };
  const volcanoBtnEl = document.getElementById('res-volcano-btn');
  const ARCADE_PALETTES = [
    { ring: '159, 217, 224', colors: ['#9fd9e0', '#ebd08c', '#fff4d6'] },
    { ring: '199, 152, 255', colors: ['#c798ff', '#ff8ad4', '#9fd9e0'] },
    { ring: '255, 162, 134', colors: ['#ffa286', '#ebd08c', '#ff8ad4'] },
    { ring: '235, 208, 140', colors: ['#ebd08c', '#98f5c8', '#9fd9e0'] }
  ];
  const arcadePulse = { active: false, elapsed: 0, duration: 2.8, bx: 0, by: 0, paletteIdx: 0, clicks: 0 };
  let rgbSurge = 0;
  let dogBoost = 0;
  let kartTimer = null;
  let tetrisPieces = [];
  const TETRIS_SHAPES = [
    [[0,0],[1,0],[2,0],[3,0]],
    [[0,0],[1,0],[0,1],[1,1]],
    [[1,0],[0,1],[1,1],[2,1]],
    [[0,0],[0,1],[1,1],[2,1]],
    [[2,0],[0,1],[1,1],[2,1]],
    [[1,0],[2,0],[0,1],[1,1]],
    [[0,0],[1,0],[1,1],[2,1]]
  ];
  const TETRIS_COLORS = ['#9fd9e0', '#ebd08c', '#ff8ad4', '#b992ff', '#98f5c8', '#ffa286'];

  // Hana & Matilda flying stream companions (loaded only on digital.html)
  const flyingDogs = [];
  if (IS_DIGITAL_SKY) {
    const dogDefs = [
      { src: 'assets/digital/matilda-fly.png',  progress: 0.14, duration: 30, laneY: 0.24, ampY: 24, size: 78, dir:  1, phase: 0.4, tilt: -0.06 },
      { src: 'assets/digital/matilda-look.png', progress: 0.78, duration: 35, laneY: 0.44, ampY: 22, size: 70, dir: -1, phase: 1.5, tilt:  0.05 },
      { src: 'assets/digital/hana-face.png',    progress: 0.56, duration: 34, laneY: 0.64, ampY: 22, size: 62, dir: -1, phase: 2.6, tilt:  0.08 },
      { src: 'assets/digital/hana-room.png',    progress: 0.36, duration: 37, laneY: 0.80, ampY: 20, size: 68, dir:  1, phase: 4.0, tilt: -0.06 }
    ];
    dogDefs.forEach(d => {
      const img = new Image();
      img.src = d.src;
      flyingDogs.push({ ...d, img, loaded: false });
      img.onload = () => { flyingDogs[flyingDogs.length - 1] && (d.loaded = true); };
    });
    // Ensure loaded flag updates cleanly on each entry
    flyingDogs.forEach(fd => {
      fd.img.onload = () => { fd.loaded = true; };
      if (fd.img.complete && fd.img.naturalWidth > 0) fd.loaded = true;
    });
  }

  let arcadeRevertTimer = null;

  let sentLetters = [];
  let volcanoErupt = 0;
  let monarchBoost = 0;
  let lastMonarchCenter = { x: -999, y: -999 };
  let lastVolcanoPos = { x: -999, y: -999 };
  let bhRexTimer = null;
  const pointer = { x: -999, y: -999, vx: 0, vy: 0, lastX: -999, lastY: -999, active: false, impulse: 0, wakeCooldown: 0 };
  const skyParallax = { x: 0, y: 0 };
  const constPtr = { x: -999, y: -999, ready: false };
  
  function initSky() {
    const isMobile = cw <= 720;
    const starCount = isMobile ? 52 : 105;
    stars = [];
    for (let i = 0; i < starCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.6 + Math.random() * 2.8;
      const depth = 0.38 + Math.random() * 0.87;
      stars.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        baseSpeed: spd,
        depth: depth,
        r: (0.55 + Math.random() * 0.95) * (0.78 + depth * 0.34),
        kind: (Math.random() < 0.50 ? 'dot' : (Math.random() < 0.48 ? 'orb' : (Math.random() < 0.60 ? 'glint' : 'sixray'))),
        sparkle: Math.random() < 0.14,
        color: STAR_PALETTE[Math.floor(Math.random() * STAR_PALETTE.length)],
        alpha: 0.42 + Math.random() * 0.48,
        phase: Math.random() * Math.PI * 2,
        energy: 0
      });
    }
  
    glyphs = [];
    const gCols = isMobile ? 5 : 10;
    const gRows = isMobile ? 6 : 9;
    let idx = 0;
    for (let r = 0; r < gRows; r++) {
      for (let c = 0; c < gCols; c++) {
        const x = ((c + 0.15 + Math.random() * 0.7) / gCols) * cw;
        const y = ((r + 0.15 + Math.random() * 0.7) / gRows) * ch;
        const isSection = idx % 9 === 0;
        const isLetter = !isSection && idx % 2 === 1;
        const char = isSection
          ? '\u00a7'
          : (isLetter ? LETTERS[idx % LETTERS.length] : PUNCTUATION[idx % ACTIVE_PUNCT.length]);
        glyphs.push({
          char,
          isSection,
          italic: isLetter && idx % 4 === 1,
          anchorX: x,
          anchorY: y,
          x, y,
          vx: 0, vy: 0,
          driftFreqX: 0.16 + Math.random() * 0.16,
          driftFreqY: 0.15 + Math.random() * 0.15,
          baseRot: (Math.random() - 0.5) * 0.42,
          rotOffset: 0,
          vRot: 0,
          size: isSection
            ? Math.round((isMobile ? 14 : 17) + Math.random() * 3)
            : Math.round((isMobile ? 10 : 12) + Math.random() * (isMobile ? 4 : 5)),
          color: isSection ? '#ebd08c' : STAR_PALETTE[Math.floor(Math.random() * STAR_PALETTE.length)],
          alpha: isSection
            ? (isMobile ? 0.42 : 0.56) + Math.random() * 0.18
            : (isMobile ? 0.26 : 0.36) + Math.random() * 0.20,
          phase: Math.random() * Math.PI * 2,
          energy: 0
        });
        idx++;
      }
    }
  
    const activeSeeds = IS_RESEARCH_SKY
      ? (isMobile ? EMBLEM_SEEDS_RESEARCH_MOBILE : EMBLEM_SEEDS_RESEARCH)
      : (IS_LITERARY_SKY
        ? (isMobile ? EMBLEM_SEEDS_LITERARY_MOBILE : EMBLEM_SEEDS_LITERARY)
        : (IS_CONTACT_SKY
          ? (isMobile ? EMBLEM_SEEDS_CONTACT_MOBILE : EMBLEM_SEEDS_CONTACT)
          : (IS_DIGITAL_SKY
            ? (isMobile ? EMBLEM_SEEDS_DIGITAL_MOBILE : EMBLEM_SEEDS_DIGITAL)
            : (isMobile ? EMBLEM_SEEDS_MOBILE : EMBLEM_SEEDS))));
    emblems = activeSeeds.map(s => ({
      ...s,
      baseAngle: s.angle,
      homeX: s.nx * cw,
      homeY: s.ny * ch,
      x: s.nx * cw,
      y: s.ny * ch,
      vx: 0, vy: 0,
      rotOffset: 0,
      vAngle: 0,
      energy: 0,
      driftFreqX: 0.15 + Math.random() * 0.12,
      driftFreqY: 0.14 + Math.random() * 0.12,
      ampX: 16 + Math.random() * 10,
      ampY: 14 + Math.random() * 10,
      phase: Math.random() * Math.PI * 2
    }));
  
    openBook.x = openBook.nx * cw;
    openBook.y = openBook.ny * ch;

    // Orbiting stars & stardust gently absorbed by the bottom black hole on literary.html
    blackHoleStars = [];
    if (IS_LITERARY_SKY) {
      const bhCount = isMobile ? 28 : 48;
      for (let i = 0; i < bhCount; i++) {
        blackHoleStars.push({
          angle: Math.random() * Math.PI * 2,
          radius: 0.20 + Math.random() * 0.95, // normalized fraction of pull radius
          angSpeed: 0.55 + Math.random() * 0.65,
          inwardSpeed: 0.085 + Math.random() * 0.085,
          r: 0.75 + Math.random() * 1.35,
          gold: Math.random() < 0.44,
          tilt: 0.42 + (Math.random() - 0.5) * 0.14
        });
      }
    }

    // Crisp twinkling golden stars drawn over the bottom nebula on research.html
    nebulaDust = [];
    if (IS_RESEARCH_SKY) {
      const dustCount = isMobile ? 20 : 38;
      for (let i = 0; i < dustCount; i++) {
        nebulaDust.push({
          x: Math.random() * cw,
          // Positioned in the lower 58% of the viewport when at the bottom
          yFrac: 0.42 + Math.random() * 0.54,
          r: 0.85 + Math.random() * 1.45,
          isSpark: Math.random() < 0.34,
          phase: Math.random() * Math.PI * 2,
          speed: 0.8 + Math.random() * 1.25,
          driftX: (Math.random() - 0.5) * 10,
          driftY: (Math.random() - 0.5) * 6,
          baseAlpha: 0.42 + Math.random() * 0.45
        });
      }
    }
  }
  
  function spawnShootingStar() {
    const fromLeft = Math.random() < 0.5;
    const startX = fromLeft ? cw * (0.18 + Math.random() * 0.17) : cw * (0.68 + Math.random() * 0.17);
    const startY = ch * (0.08 + Math.random() * 0.14);
    const sweepX = (fromLeft ? 1 : -1) * cw * (0.42 + Math.random() * 0.13);
    const sweepY = ch * (0.34 + Math.random() * 0.16);
  
    shootingStars.push({
      startX, startY,
      endX: startX + sweepX,
      endY: startY + sweepY,
      elapsed: 0,
      duration: 1.3 + Math.random() * 0.3,
      shedTimer: 0
    });
  
    lastSawShootingStar = true;
    if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('star');
    if (rexBtn) {
      rexBtn.classList.add('stargazing');
      clearTimeout(rexStargazeTimer);
      rexStargazeTimer = setTimeout(() => rexBtn.classList.remove('stargazing'), 3400);
      const rect = rexBtn.getBoundingClientRect();
      const origin = getCanvasPoint(rect.left + rect.width * 0.45, rect.top + rect.height * 0.25);
      for (let i = 0; i < 3; i++) {
        sparks.push({
          char: '\u2726',
          color: i % 2 === 0 ? '#ebd08c' : '#e8b8cb',
          x: origin.x + (Math.random() - 0.5) * 14,
          y: origin.y,
          vx: (Math.random() - 0.5) * 32,
          vy: -18 - Math.random() * 24,
          size: 10 + Math.random() * 4,
          life: 1.0,
          decay: 0.72
        });
      }
    }
  
  }
  
  /* Fine-Line Vector Drawers */
  function drawFourPointStar(c, x, y, size, color, alpha) {
    // Organic astronomical glint: delicate tapered diffraction rays + luminous soft core
    c.save();
    c.translate(x, y);
    c.globalAlpha = alpha;
    const g = c.createRadialGradient(0, 0, 0, 0, 0, size * 1.15);
    g.addColorStop(0, '#fffdf7');
    g.addColorStop(0.28, color);
    g.addColorStop(1, 'rgba(235, 208, 140, 0)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(0, 0, size * 1.15, 0, Math.PI * 2);
    c.fill();

    // Ultra-thin diffraction crosshairs
    c.strokeStyle = color;
    c.lineWidth = 0.55;
    c.globalAlpha = alpha * 0.72;
    c.beginPath();
    c.moveTo(-size * 1.1, 0); c.lineTo(size * 1.1, 0);
    c.moveTo(0, -size * 1.1); c.lineTo(0, size * 1.1);
    c.stroke();
    c.restore();
  }

  function drawSixRayStar(c, x, y, size, color, alpha) {
    c.save();
    c.translate(x, y);
    c.globalAlpha = alpha * 0.78;
    c.strokeStyle = color;
    c.lineWidth = 0.5;
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3;
      const len = k === 0 ? size * 1.05 : size * 0.82;
      c.beginPath();
      c.moveTo(-Math.cos(a) * len, -Math.sin(a) * len);
      c.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      c.stroke();
    }
    c.globalAlpha = alpha;
    c.fillStyle = '#fffdf7';
    c.shadowColor = color;
    c.shadowBlur = 7;
    c.beginPath();
    c.arc(0, 0, Math.max(0.85, size * 0.22), 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawOrbStar(c, x, y, r, color, alpha) {
    c.save();
    c.translate(x, y);
    c.globalAlpha = alpha;
    const haloR = r * 3.4;
    const g = c.createRadialGradient(0, 0, 0, 0, 0, haloR);
    g.addColorStop(0, '#fffdf7');
    g.addColorStop(0.32, color);
    g.addColorStop(1, 'rgba(235, 208, 140, 0)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(0, 0, haloR, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  
  function drawFeather(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.shadowColor = stroke;
    c.shadowBlur = 10;
    c.lineCap = 'round';
    c.lineWidth = 1.05;
    c.beginPath(); c.moveTo(-15, 3.8); c.quadraticCurveTo(0, -1, 15, -3.8); c.stroke();
    c.lineWidth = 0.82;
    c.beginPath(); c.moveTo(-10.5, 2.6); c.quadraticCurveTo(-2, -6.2, 15, -3.8); c.quadraticCurveTo(3, 5.0, -10.5, 2.6); c.stroke();
    c.lineWidth = 0.58;
    c.beginPath();
    c.moveTo(-3.8, 0.5); c.lineTo(1, -2.6);
    c.moveTo(2, -0.8); c.lineTo(6.6, -3.3);
    c.moveTo(-1, 0.4); c.lineTo(3.8, 2.4);
    c.stroke();
    c.restore();
  }
  

  function drawFeatherPlume(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.lineWidth = 1.0;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 7;
    c.beginPath();
    c.moveTo(-18, 5);
    c.quadraticCurveTo(0, -3, 19, -5);
    c.stroke();
    c.beginPath();
    c.moveTo(-12, 3);
    c.quadraticCurveTo(-2, -10, 8, -8.5);
    c.lineTo(6.5, -5.5);
    c.lineTo(10, -7.8);
    c.quadraticCurveTo(15, -7.5, 19, -5);
    c.stroke();
    c.beginPath();
    c.moveTo(-10, 3.5);
    c.quadraticCurveTo(2, 5.5, 19, -5);
    c.stroke();
    c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(-4, 0); c.lineTo(-1, -5.5);
    c.moveTo(2, -1.5); c.lineTo(5, -6.5);
    c.moveTo(9, -3.2); c.lineTo(12, -6.2);
    c.moveTo(-2, 0.5); c.lineTo(1, 3.2);
    c.moveTo(5, -0.8); c.lineTo(8, 1.5);
    c.stroke();
    c.restore();
  }

  function drawFeatherSlender(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.lineWidth = 0.95;
    c.lineCap = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 6;
    c.beginPath();
    c.moveTo(-20, 2);
    c.bezierCurveTo(-6, -2, 8, -3, 21, -1);
    c.stroke();
    c.beginPath();
    c.moveTo(-13, 0.5);
    c.bezierCurveTo(-4, -7, 10, -6.5, 21, -1);
    c.bezierCurveTo(11, 3.2, -3, 4.2, -13, 0.5);
    c.stroke();
    c.restore();
  }

  function drawFeatherDown(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.lineWidth = 0.9;
    c.lineCap = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 6;
    c.beginPath();
    c.moveTo(-10, 6);
    c.quadraticCurveTo(0, -1, 11, -5);
    c.stroke();
    c.beginPath();
    c.moveTo(-6, 3);
    c.quadraticCurveTo(-5, -6, 4, -7.5);
    c.quadraticCurveTo(9, -7.5, 11, -5);
    c.quadraticCurveTo(9, 1, 2, 3.5);
    c.quadraticCurveTo(-2, 4.5, -6, 3);
    c.stroke();
    c.restore();
  }

  function drawGoldCloud(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha * 0.88;
    c.strokeStyle = '#ebd08c';
    c.fillStyle = 'rgba(235, 208, 140, 0.08)';
    c.lineWidth = 1.05;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = '#ebd08c';
    c.shadowBlur = 8;
    c.beginPath();
    c.moveTo(-14, 5);
    c.lineTo(14, 5);
    c.arc(14, 0.5, 4.5, Math.PI * 0.5, Math.PI * 1.48, true);
    c.arc(5.5, -2.5, 6.2, Math.PI * 1.85, Math.PI * 1.15, true);
    c.arc(-4.5, -3.5, 7.2, Math.PI * 1.9, Math.PI * 1.12, true);
    c.arc(-13.5, 0.5, 4.5, Math.PI * 1.5, Math.PI * 0.5, true);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }

  function drawTwinRings(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = '#ebd08c';
    c.lineWidth = 1.25;
    c.shadowColor = '#ebd08c';
    c.shadowBlur = 9;
    c.beginPath();
    c.ellipse(-5.5, 0.5, 8.2, 6.2, -0.22, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.ellipse(5.5, -0.5, 8.2, 6.2, 0.22, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = '#fff9ec';
    c.beginPath();
    c.arc(-10.5, -3.2, 1.0, 0, Math.PI * 2);
    c.arc(10.5, -4.2, 1.0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }


  function drawFeatherCurve(c, x, y, angle, scale, stroke, alpha) {
    // Graceful S-curved drifting feather with airy fine barbs
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.lineWidth = 0.95;
    c.lineCap = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 6;
    // S-curved quill shaft
    c.beginPath();
    c.moveTo(-19, 6);
    c.bezierCurveTo(-7, 2, 4, -5, 19, -4);
    c.stroke();
    // Soft curving vane
    c.beginPath();
    c.moveTo(-12, 4);
    c.bezierCurveTo(-5, -6, 6, -9, 19, -4);
    c.bezierCurveTo(10, 2, -2, 6, -12, 4);
    c.stroke();
    c.lineWidth = 0.6;
    c.beginPath();
    c.moveTo(-4, 1); c.lineTo(-1, -4.5);
    c.moveTo(3, -1.5); c.lineTo(6, -6.0);
    c.moveTo(9, -3.0); c.lineTo(12, -5.8);
    c.stroke();
    c.restore();
  }

  function drawArchangelWings(c, x, y, angle, scale, stroke, alpha) {
    // Outstretched soaring feathered archangel wings (layered primaries & covert scallops)
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale * 0.78, scale * 0.78);
    c.globalAlpha = alpha * 0.94;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.08)' : 'rgba(215, 229, 255, 0.08)';
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 7;

    for (let dir of [-1, 1]) {
      c.save();
      c.scale(dir, 1);
      // Outer feathered wing silhouette
      c.lineWidth = 1.05;
      c.beginPath();
      c.moveTo(2, 10);
      c.bezierCurveTo(6, 4, 12, -4, 19, -10);
      c.bezierCurveTo(24, -14, 29, -19, 33, -23);
      c.bezierCurveTo(34, -21, 31, -16, 26, -12);
      c.bezierCurveTo(30, -14, 33, -16, 34, -15);
      c.bezierCurveTo(34, -12, 29, -8, 23, -5);
      c.bezierCurveTo(27, -6, 30, -7, 31, -5.5);
      c.bezierCurveTo(31, -3, 26, 0, 20, 1.5);
      c.bezierCurveTo(24, 1.5, 26.5, 1.5, 27, 3);
      c.bezierCurveTo(26.5, 5.2, 22, 6.5, 16.5, 6.8);
      c.bezierCurveTo(19.5, 7.8, 21.5, 8.5, 21.5, 10);
      c.bezierCurveTo(20.5, 11.6, 16.5, 11.8, 12.5, 10.8);
      c.bezierCurveTo(14.5, 12.2, 15.5, 13, 15, 14.2);
      c.bezierCurveTo(13.5, 15.2, 9.5, 14.2, 6.5, 12.2);
      c.bezierCurveTo(4.5, 12.8, 2.8, 12.2, 2, 10);
      c.closePath();
      c.fill();
      c.stroke();

      // Inner primary feather dividers & covert scallops
      c.lineWidth = 0.72;
      c.beginPath();
      c.moveTo(26, -12); c.bezierCurveTo(21, -9, 16, -5, 12, -1);
      c.moveTo(23, -5);  c.bezierCurveTo(18, -3, 13, 0, 9.5, 3);
      c.moveTo(20, 1.5); c.bezierCurveTo(15, 2.5, 11, 4.5, 7.5, 6.8);
      c.moveTo(16.5, 6.8); c.bezierCurveTo(12.5, 7.2, 9, 8.4, 6, 9.5);
      c.moveTo(4, 8.5);  c.bezierCurveTo(7.5, 5.5, 11, 1, 16.5, -4.5);
      c.bezierCurveTo(19, -7, 21, -9, 22, -11);
      c.stroke();
      c.restore();
    }
    c.restore();
  }

  function drawArchangelWingsFolded(c, x, y, angle, scale, stroke, alpha) {
    // Arched folded/draped feathered archangel wings cascading downward
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale * 0.80, scale * 0.80);
    c.globalAlpha = alpha * 0.94;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.08)' : 'rgba(215, 229, 255, 0.08)';
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 7;

    for (let dir of [-1, 1]) {
      c.save();
      c.scale(dir, 1);
      c.lineWidth = 1.05;
      c.beginPath();
      c.moveTo(2, 2);
      c.bezierCurveTo(3.5, -5, 6.5, -13, 12, -15.5);
      c.bezierCurveTo(16.5, -17, 21, -13.5, 22.5, -7);
      c.bezierCurveTo(23.8, -1, 23.2, 6, 21.5, 12.5);
      c.bezierCurveTo(20.5, 16, 19, 20, 17.5, 24);
      c.bezierCurveTo(16, 23.5, 15, 20.5, 14.8, 17);
      c.bezierCurveTo(13.5, 19.8, 12.2, 21.5, 11, 21);
      c.bezierCurveTo(9.8, 20, 9.6, 16.5, 10, 13.5);
      c.bezierCurveTo(8.5, 15.5, 7.2, 16.5, 6.2, 15.8);
      c.bezierCurveTo(5.2, 14.8, 5.5, 11.5, 6.2, 9);
      c.bezierCurveTo(4.5, 10, 3.2, 10, 2.5, 8.8);
      c.bezierCurveTo(2, 7.5, 2.5, 5, 3.5, 3.5);
      c.bezierCurveTo(2.5, 3.2, 2, 2.8, 2, 2);
      c.closePath();
      c.fill();
      c.stroke();

      // Long cascading feather lines & upper scalloped coverts
      c.lineWidth = 0.72;
      c.beginPath();
      c.moveTo(14.8, 17);  c.bezierCurveTo(15.8, 11, 16.5, 4.5, 16, -1.5);
      c.moveTo(10, 13.5);  c.bezierCurveTo(11.2, 8.5, 12, 3, 11.5, -2);
      c.moveTo(6.2, 9);    c.bezierCurveTo(7.5, 5, 8.2, 1, 8, -2.5);
      c.moveTo(18.8, 12);  c.bezierCurveTo(19.8, 6, 20, -1, 18.8, -6.5);
      c.moveTo(5, -3);
      c.bezierCurveTo(7, -1, 9, -1.5, 10.2, -3.2);
      c.bezierCurveTo(12, -1.5, 14.2, -2, 15.6, -4);
      c.bezierCurveTo(17.5, -2.5, 19.8, -3.5, 21, -6);
      c.moveTo(7.5, -9);
      c.bezierCurveTo(9.8, -7.5, 12.2, -8, 14, -9.8);
      c.bezierCurveTo(16, -8.8, 18.2, -9.5, 19.6, -11.2);
      c.stroke();
      c.restore();
    }
    c.restore();
  }


  function drawSeraphWingsTall(c, x, y, angle, scale, stroke, alpha) {
    // Tall draped angel wings with cascading pointed feathers sweeping slightly out at the tips
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale * 0.68, scale * 0.68);
    c.globalAlpha = alpha * 0.94;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.08)' : 'rgba(215, 229, 255, 0.08)';
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 7;

    for (let dir of [-1, 1]) {
      c.save();
      c.scale(dir, 1);
      c.lineWidth = 1.05;
      c.beginPath();
      c.moveTo(2.5, -8);
      c.bezierCurveTo(6.5, -9.5, 9.5, -13.5, 11, -20);
      c.bezierCurveTo(12.2, -24.5, 15.8, -25.5, 18.8, -22.5);
      c.bezierCurveTo(22, -19, 24.5, -13.5, 26.2, -8);
      c.lineTo(24.2, -9);
      c.bezierCurveTo(26.2, -4.5, 27.6, 0.5, 28.4, 5.5);
      c.lineTo(26.2, 3.5);
      c.bezierCurveTo(27.2, 8.5, 27.2, 13.5, 26.2, 18.2);
      c.lineTo(24.2, 15.2);
      c.bezierCurveTo(24.5, 20.2, 23.2, 24.8, 21.0, 28.8);
      c.lineTo(19.6, 24.8);
      c.bezierCurveTo(19.8, 29.5, 21.2, 33.5, 23.8, 37.2);
      c.bezierCurveTo(19.2, 35.0, 16.4, 31.2, 15.2, 26.8);
      c.bezierCurveTo(14.8, 30.2, 13.8, 33.0, 12.4, 35.2);
      c.bezierCurveTo(11.2, 31.5, 11.2, 27.0, 12.0, 22.8);
      c.bezierCurveTo(10.5, 25.5, 9.0, 27.5, 7.6, 28.8);
      c.bezierCurveTo(7.2, 24.8, 8.0, 20.5, 9.6, 16.8);
      c.bezierCurveTo(7.8, 19.0, 6.2, 20.5, 5.0, 21.2);
      c.bezierCurveTo(5.0, 17.2, 6.2, 13.2, 8.2, 9.8);
      c.bezierCurveTo(6.4, 11.4, 4.8, 12.2, 3.6, 12.4);
      c.bezierCurveTo(4.0, 8.8, 5.2, 5.6, 7.0, 2.8);
      c.bezierCurveTo(5.2, 3.8, 3.6, 3.8, 2.6, 3.0);
      c.bezierCurveTo(3.2, 0.2, 4.2, -2.5, 5.6, -4.8);
      c.bezierCurveTo(3.6, -4.4, 2.2, -5.8, 2.5, -8);
      c.closePath();
      c.fill();
      c.stroke();

      c.lineWidth = 0.7;
      c.beginPath();
      c.moveTo(13, -19); c.bezierCurveTo(15.8, -15, 18.2, -10, 19.6, -4.5);
      c.moveTo(16.5, -20.5); c.bezierCurveTo(19.5, -16, 22, -10.5, 23.4, -4.5);
      c.moveTo(10.5, -12); c.bezierCurveTo(12.5, -7, 14.5, -1.5, 15.6, 4.2);
      c.moveTo(14.2, -10.5); c.bezierCurveTo(16.5, -4.5, 18.2, 2, 19.2, 8.5);
      c.moveTo(18.2, -8.5); c.bezierCurveTo(20.5, -2, 22.0, 4.8, 22.8, 11.5);
      c.moveTo(9.6, 16.8); c.bezierCurveTo(11.8, 11.5, 13.6, 5.5, 14.5, -1);
      c.moveTo(12.0, 22.8); c.bezierCurveTo(14.6, 16.5, 16.5, 9.8, 17.5, 2.5);
      c.moveTo(15.2, 26.8); c.bezierCurveTo(17.8, 20.5, 19.6, 13.2, 20.5, 5.5);
      c.moveTo(19.6, 24.8); c.bezierCurveTo(21.8, 18.8, 23.2, 12.2, 23.6, 5.0);
      c.stroke();
      c.restore();
    }
    c.restore();
  }

  function drawArchangelWingsWide(c, x, y, angle, scale, stroke, alpha) {
    // Broad horizontal outstretched archangel wings fanning gracefully outward
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale * 0.64, scale * 0.64);
    c.globalAlpha = alpha * 0.94;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.09)' : 'rgba(215, 229, 255, 0.09)';
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 7;

    for (let dir of [-1, 1]) {
      c.save();
      c.scale(dir, 1);
      c.lineWidth = 1.05;
      c.beginPath();
      c.moveTo(2, 4);
      c.bezierCurveTo(4.5, -2, 9, -8.5, 15, -12.5);
      c.bezierCurveTo(19, -15, 24, -15.5, 29.5, -13.8);
      c.bezierCurveTo(35.5, -12, 42, -10.5, 48, -8.5);
      c.bezierCurveTo(44, -6.8, 39.5, -5.8, 35, -5.5);
      c.bezierCurveTo(40, -5.0, 44.5, -3.6, 48.5, -1.5);
      c.bezierCurveTo(43.5, -0.8, 38.5, -0.8, 33.5, -1.2);
      c.bezierCurveTo(38.5, 0.5, 42.5, 2.5, 45.5, 5.0);
      c.bezierCurveTo(40.5, 4.6, 35.5, 3.8, 30.8, 2.5);
      c.bezierCurveTo(35.0, 5.2, 38.2, 7.8, 40.2, 10.8);
      c.bezierCurveTo(35.2, 9.6, 30.6, 7.8, 26.5, 5.8);
      c.bezierCurveTo(29.8, 8.8, 32.0, 11.8, 33.0, 14.8);
      c.bezierCurveTo(28.5, 12.8, 24.6, 10.2, 21.4, 7.6);
      c.bezierCurveTo(23.6, 10.6, 24.8, 13.5, 25.0, 16.2);
      c.bezierCurveTo(21.2, 13.8, 18.2, 10.8, 16.0, 7.8);
      c.bezierCurveTo(17.2, 10.8, 17.5, 13.2, 17.0, 15.5);
      c.bezierCurveTo(13.8, 13.0, 11.8, 10.0, 10.6, 7.2);
      c.bezierCurveTo(10.5, 9.8, 9.8, 11.8, 8.6, 13.2);
      c.bezierCurveTo(6.8, 10.8, 5.6, 8.0, 5.0, 5.5);
      c.bezierCurveTo(3.4, 6.4, 2.2, 5.6, 2, 4);
      c.closePath();
      c.fill();
      c.stroke();

      c.lineWidth = 0.72;
      c.beginPath();
      c.moveTo(12, -8.5); c.bezierCurveTo(19, -10.5, 27, -10.2, 35, -8.5);
      c.moveTo(10, -5.0); c.bezierCurveTo(17, -6.8, 25, -6.4, 33.5, -4.8);
      c.moveTo(8, -1.5);  c.bezierCurveTo(14.5, -2.5, 22, -1.8, 30.8, 0.5);
      c.moveTo(26.5, 5.8); c.bezierCurveTo(21.5, 3.5, 16.5, 1.2, 11.5, -0.5);
      c.moveTo(21.4, 7.6); c.bezierCurveTo(17.2, 4.8, 13.5, 2.2, 9.5, 0.5);
      c.moveTo(16.0, 7.8); c.bezierCurveTo(12.8, 5.0, 9.8, 2.8, 7.0, 1.5);
      c.moveTo(14.5, -11.5); c.bezierCurveTo(16.5, -9.0, 19.5, -8.2, 22.5, -9.5);
      c.bezierCurveTo(25.2, -7.8, 28.5, -7.5, 31.5, -8.8);
      c.stroke();
      c.restore();
    }
    c.restore();
  }


  function drawLetter(c, x, y, angle, scale, stroke, alpha) {
    // Delicate vintage sealed envelope / cartita with wax seal dot
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.08)' : 'rgba(199, 190, 245, 0.08)';
    c.lineWidth = 1.05;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 7;
    // Envelope body
    c.beginPath();
    c.roundRect(-13, -8.5, 26, 17, 1.5);
    c.fill();
    c.stroke();
    // Top flap triangle
    c.beginPath();
    c.moveTo(-12.4, -7.8);
    c.lineTo(0, 1.8);
    c.lineTo(12.4, -7.8);
    c.stroke();
    // Subtle lower folds
    c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(-12.2, 7.6); c.lineTo(-4.2, 0.5);
    c.moveTo( 12.2, 7.6); c.lineTo( 4.2, 0.5);
    c.stroke();
    // Tiny wax seal at flap tip
    c.fillStyle = '#ebd08c';
    c.beginPath();
    c.arc(0, 1.8, 1.85, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawTypewriter(c, x, y, angle, scale, stroke, alpha, time = 0) {
    // Vintage typewriter actively typing: moving carriage, sheet rising & floating tiny letters
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.08)' : 'rgba(199, 190, 245, 0.08)';
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 7;

    // Gentle carriage typing sweep (left to right then quick return)
    const cycle = (time * 0.42) % 1;
    const carriageX = cycle < 0.85 ? (-3.2 + (cycle / 0.85) * 6.4) : (3.2 - ((cycle - 0.85) / 0.15) * 6.4);
    const keyTap = Math.sin(time * 16) > 0.35 ? 0.6 : 0;

    // Paper sheet emerging from roller (moves slightly with carriage)
    c.save();
    c.translate(carriageX * 0.45, 0);
    c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(-7.5, -5.5);
    c.lineTo(-7.5, -14.5);
    c.lineTo(7.5, -14.5);
    c.lineTo(7.5, -5.5);
    c.stroke();
    // Typed lines on paper
    c.lineWidth = 0.58;
    c.beginPath();
    c.moveTo(-4.8, -11.8); c.lineTo(4.2, -11.8);
    c.moveTo(-4.8, -9.4);  c.lineTo(2.4 + (cycle * 2.2), -9.4);
    c.stroke();
    // Roller platen cylinder + side knobs
    c.lineWidth = 1.05;
    c.beginPath();
    c.moveTo(-12.5, -5.5); c.lineTo(12.5, -5.5);
    c.moveTo(-14.2, -7.2); c.lineTo(-14.2, -3.8);
    c.moveTo( 14.2, -7.2); c.lineTo( 14.2, -3.8);
    c.stroke();
    c.restore();

    // Main curved vintage body
    c.lineWidth = 1.08;
    c.beginPath();
    c.moveTo(-11.5, -4.5);
    c.lineTo(11.5, -4.5);
    c.lineTo(14.5, 4.5);
    c.lineTo(14.5, 9.5);
    c.lineTo(-14.5, 9.5);
    c.lineTo(-14.5, 4.5);
    c.closePath();
    c.fill();
    c.stroke();

    // Two rows of tiny round typewriter keys + spacebar
    c.fillStyle = stroke;
    for (let k = -3; k <= 3; k++) {
      const dip = (k === Math.floor(Math.sin(time * 9) * 3)) ? keyTap : 0;
      c.beginPath();
      c.arc(k * 3.1, 1.5 + dip, 0.82, 0, Math.PI * 2);
      c.fill();
    }
    for (let k = -2; k <= 2; k++) {
      c.beginPath();
      c.arc(k * 3.4, 4.4, 0.82, 0, Math.PI * 2);
      c.fill();
    }
    c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(-5.5, 7.2); c.lineTo(5.5, 7.2);
    c.stroke();

    // Tiny letters floating upward while typing
    const typedChars = ['a', 'e', 's', '✦'];
    c.font = 'italic 400 7.5px "Cormorant Garamond", Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    for (let i = 0; i < 2; i++) {
      const p = (time * 0.55 + i * 0.5) % 1;
      const ly = -16.5 - p * 12;
      const lx = (i === 0 ? -3.5 : 3.5) + Math.sin(time * 2.2 + i * 2) * 2.4;
      c.globalAlpha = alpha * Math.sin(p * Math.PI) * 0.85;
      c.fillText(typedChars[(Math.floor(time * 0.55) + i) % typedChars.length], lx, ly);
    }
    c.restore();
  }

  function drawInkQuill(c, x, y, angle, scale, stroke, alpha) {
    // Minimal glass inkwell bottle with slender feather quill resting inside
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.09)' : 'rgba(199, 190, 245, 0.09)';
    c.lineWidth = 1.0;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 7;
    // Inkwell bottle
    c.beginPath();
    c.moveTo(-4, 0);
    c.lineTo(4, 0);
    c.lineTo(6.5, 4.5);
    c.lineTo(6.5, 11.5);
    c.quadraticCurveTo(0, 12.6, -6.5, 11.5);
    c.lineTo(-6.5, 4.5);
    c.closePath();
    c.fill();
    c.stroke();
    // Neck collar
    c.beginPath();
    c.moveTo(-3.2, -2.5); c.lineTo(3.2, -2.5);
    c.moveTo(-3.2, -2.5); c.lineTo(-3.2, 0);
    c.moveTo( 3.2, -2.5); c.lineTo( 3.2, 0);
    c.stroke();
    // Rising quill feather from inkwell
    c.beginPath();
    c.moveTo(0.2, 2.5);
    c.quadraticCurveTo(4.5, -7, 13, -15.5);
    c.stroke();
    c.lineWidth = 0.82;
    c.beginPath();
    c.moveTo(2.4, -3.5);
    c.quadraticCurveTo(2.5, -12.5, 13, -15.5);
    c.quadraticCurveTo(10.5, -6.5, 2.4, -3.5);
    c.stroke();
    c.restore();
  }

  function drawMailbox(c, x, y, angle, scale, stroke, alpha, time = 0) {
    // Classic rounded mailbox on slim post with gently bobbing raised mail flag
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.08)' : 'rgba(199, 190, 245, 0.08)';
    c.lineWidth = 1.05;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 7;

    // Post
    c.beginPath();
    c.moveTo(-1, 5); c.lineTo(-1, 15.5);
    c.moveTo( 2.2, 5); c.lineTo( 2.2, 15.5);
    c.stroke();

    // Rounded mailbox body (side profile + arched front door)
    c.beginPath();
    c.moveTo(-12, 5);
    c.lineTo(-12, -3.5);
    c.arc(-6.5, -3.5, 5.5, Math.PI, 0, false);
    c.lineTo(-1, 5);
    c.closePath();
    c.fill();
    c.stroke();

    c.beginPath();
    c.moveTo(-6.5, -9);
    c.lineTo(8.5, -9);
    c.arc(8.5, -3.5, 5.5, -Math.PI * 0.5, 0, false);
    c.lineTo(14, 5);
    c.lineTo(-1, 5);
    c.stroke();

    // Little mail slot on front door
    c.lineWidth = 0.78;
    c.beginPath();
    c.moveTo(-9.2, -2.5); c.lineTo(-3.8, -2.5);
    c.stroke();

    // Raised flag on side (subtle wave)
    const flagTilt = Math.sin(time * 2.2) * 0.12;
    c.save();
    c.translate(4.5, -1.2);
    c.rotate(flagTilt);
    c.strokeStyle = '#ebd08c';
    c.fillStyle = 'rgba(235, 208, 140, 0.35)';
    c.lineWidth = 1.0;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(0, -10.5);
    c.lineTo(4.8, -10.5);
    c.lineTo(4.8, -7.2);
    c.lineTo(0, -7.2);
    c.fill();
    c.stroke();
    c.restore();

    c.restore();
  }

  function drawGamepad(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke;
    c.shadowColor = stroke;
    c.shadowBlur = 10;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.lineWidth = 1.05;
    c.beginPath();
    c.moveTo(-6.5, -5.2); c.lineTo(6.5, -5.2);
    c.bezierCurveTo(11.5, -5.2, 13.4, 0.6, 11.4, 6.0);
    c.bezierCurveTo(10.4, 8.0, 8.2, 7.8, 6.4, 4.6);
    c.quadraticCurveTo(4.6, 2.5, 2.6, 2.5);
    c.lineTo(-2.6, 2.5);
    c.quadraticCurveTo(-4.6, 2.5, -6.4, 4.6);
    c.bezierCurveTo(-8.2, 7.8, -10.4, 8.0, -11.4, 6.0);
    c.bezierCurveTo(-13.4, 0.6, -11.5, -5.2, -6.5, -5.2);
    c.closePath();
    c.stroke();
    c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(-7.2, -1.0); c.lineTo(-3.6, -1.0); c.moveTo(-5.4, -2.8); c.lineTo(-5.4, 0.8); c.stroke();
    c.beginPath();
    c.arc(5.8, -2.2, 0.72, 0, Math.PI * 2);
    c.arc(5.8, 0.4, 0.72, 0, Math.PI * 2);
    c.arc(4.4, -0.9, 0.72, 0, Math.PI * 2);
    c.arc(7.2, -0.9, 0.72, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }
  
  /* Dainty, Proportional Fine-Line Golden Game Boy Advance (~24px x 13px) */
  function drawGBA(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke;
    c.shadowColor = stroke;
    c.shadowBlur = 9;
    c.lineCap = 'round';
    c.lineJoin = 'round';
  
    // Subtle L & R shoulder arcs
    c.lineWidth = 0.78;
    c.beginPath();
    c.moveTo(-9.8, -5.2);
    c.quadraticCurveTo(-7.8, -7.0, -5.4, -5.6);
    c.moveTo(5.4, -5.6);
    c.quadraticCurveTo(7.8, -7.0, 9.8, -5.2);
    c.stroke();
  
    // Compact ergonomic GBA body (half-width ~12, half-height ~6.5)
    c.lineWidth = 0.98;
    c.beginPath();
    c.moveTo(-5.2, -5.6);
    c.quadraticCurveTo(0, -6.5, 5.2, -5.6);
    c.lineTo(9.4, -5.0);
    c.bezierCurveTo(12.6, -4.2, 12.6, 3.0, 9.4, 5.6);
    c.lineTo(4.6, 5.9);
    c.quadraticCurveTo(0, 6.7, -4.6, 5.9);
    c.lineTo(-9.4, 5.6);
    c.bezierCurveTo(-12.6, 3.0, -12.6, -4.2, -9.4, -5.0);
    c.closePath();
    c.stroke();
  
    // Small rounded rectangular screen centered
    c.save();
    c.shadowBlur = 0;
    c.fillStyle = 'rgba(235, 208, 140, 0.08)';
    c.strokeStyle = stroke;
    c.lineWidth = 0.78;
    c.beginPath();
    c.roundRect(-4.6, -3.5, 9.2, 6.8, 1.0);
    c.fill();
    c.stroke();
    c.restore();
  
    // Crisp left D-pad
    c.lineWidth = 0.92;
    c.beginPath();
    c.moveTo(-9.6, -1.1); c.lineTo(-6.2, -1.1);
    c.moveTo(-7.9, -2.8); c.lineTo(-7.9,  0.6);
    c.stroke();
  
    // Tiny Start / Select dots
    c.beginPath();
    c.arc(-7.9, 2.7, 0.52, 0, Math.PI * 2);
    c.arc(-6.4, 3.5, 0.52, 0, Math.PI * 2);
    c.fill();
  
    // Tiny dual diagonal A / B dots on right
    c.beginPath();
    c.arc(7.1, -0.2, 0.75, 0, Math.PI * 2);
    c.arc(9.4, -1.5, 0.75, 0, Math.PI * 2);
    c.fill();
  
    c.restore();
  }
  
  function drawHeadphones(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.10)' : 'rgba(159, 217, 224, 0.10)';
    c.shadowColor = stroke;
    c.shadowBlur = 9;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.lineWidth = 1.15;
    // Headband arch
    c.beginPath();
    c.arc(0, 1, 9.8, Math.PI, 0, false);
    c.stroke();
    // Ear cups
    c.beginPath();
    c.roundRect(-12.2, 0.5, 4.4, 9.2, 2.1);
    c.fill(); c.stroke();
    c.beginPath();
    c.roundRect(7.8, 0.5, 4.4, 9.2, 2.1);
    c.fill(); c.stroke();
    // Delicate boom mic
    c.lineWidth = 0.85;
    c.beginPath();
    c.moveTo(8.5, 8.8);
    c.quadraticCurveTo(4.5, 13.5, -1.5, 11.8);
    c.stroke();
    c.fillStyle = stroke;
    c.beginPath();
    c.arc(-2.0, 11.6, 1.0, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  function drawMic(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.10)' : 'rgba(159, 217, 224, 0.10)';
    c.shadowColor = stroke;
    c.shadowBlur = 9;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.lineWidth = 1.08;
    // Capsule
    c.beginPath();
    c.roundRect(-4.2, -11.5, 8.4, 14.5, 4.2);
    c.fill(); c.stroke();
    // Grille lines
    c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(-2.6, -7.2); c.lineTo(2.6, -7.2);
    c.moveTo(-2.8, -4.4); c.lineTo(2.8, -4.4);
    c.moveTo(-2.6, -1.6); c.lineTo(2.6, -1.6);
    c.stroke();
    // U-mount & stand
    c.lineWidth = 1.05;
    c.beginPath();
    c.arc(0, -1.2, 6.8, 0.15 * Math.PI, 0.85 * Math.PI, false);
    c.moveTo(0, 5.6); c.lineTo(0, 11.5);
    c.moveTo(-4.8, 11.5); c.lineTo(4.8, 11.5);
    c.stroke();
    c.restore();
  }

  function drawGamingChair(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.08)' : 'rgba(159, 217, 224, 0.09)';
    c.shadowColor = stroke;
    c.shadowBlur = 9;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.lineWidth = 1.08;
    // Tall winged gaming backrest
    c.beginPath();
    c.moveTo(-5.5, -14.5);
    c.quadraticCurveTo(0, -16.5, 5.5, -14.5);
    c.lineTo(8.5, -5.0);
    c.lineTo(6.8, 3.5);
    c.lineTo(-6.8, 3.5);
    c.lineTo(-8.5, -5.0);
    c.closePath();
    c.fill();
    c.stroke();
    // Headrest pillow & lumbar pillow
    c.lineWidth = 0.78;
    c.beginPath();
    c.roundRect(-3.6, -12.6, 7.2, 3.0, 1.2);
    c.roundRect(-4.2, -1.5, 8.4, 2.8, 1.1);
    c.stroke();
    // Seat cushion & armrests
    c.lineWidth = 1.05;
    c.beginPath();
    c.roundRect(-8.8, 3.5, 17.6, 3.6, 1.4);
    c.fill(); c.stroke();
    c.beginPath();
    c.moveTo(-10.6, -1.2); c.lineTo(-10.6, 4.8); c.lineTo(-8.8, 4.8);
    c.moveTo( 10.6, -1.2); c.lineTo( 10.6, 4.8); c.lineTo( 8.8, 4.8);
    c.stroke();
    // Gas lift stem & 3-prong wheeled base
    c.beginPath();
    c.moveTo(0, 7.1); c.lineTo(0, 12.6);
    c.moveTo(-9.2, 14.4); c.lineTo(0, 12.2); c.lineTo(9.2, 14.4);
    c.moveTo(0, 12.2); c.lineTo(0, 15.2);
    c.stroke();
    c.restore();
  }

  function drawRgbKeyboard(c, x, y, angle, scale, stroke, alpha, time = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = 'rgba(4, 12, 26, 0.35)';
    c.shadowColor = stroke;
    c.shadowBlur = 9;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.lineWidth = 1.05;
    // Mechanical keyboard frame
    c.beginPath();
    c.roundRect(-16.5, -7.2, 33, 14.4, 2.0);
    c.fill();
    c.stroke();

    // Animated colorful RGB keycaps wave!
    const rgbPalette = ['#9fd9e0', '#ff8ad4', '#ebd08c', '#98f5c8', '#b992ff'];
    const speed = 2.4 + rgbSurge * 2.8;
    for (let row = 0; row < 3; row++) {
      const cols = row === 2 ? 5 : 8;
      for (let col = 0; col < cols; col++) {
        const kx = row === 2
          ? (col === 2 ? -5.0 : (col < 2 ? -13.8 + col * 3.8 : 4.2 + (col - 3) * 3.8))
          : (-14.0 + col * 3.65);
        const kw = (row === 2 && col === 2) ? 8.4 : 2.6;
        const ky = -4.8 + row * 3.8;
        const colorIdx = Math.floor((time * speed + col * 0.55 + row * 0.8)) % rgbPalette.length;
        const colHex = rgbPalette[(colorIdx + rgbPalette.length) % rgbPalette.length];
        c.fillStyle = colHex;
        c.shadowColor = colHex;
        c.shadowBlur = rgbSurge > 0.1 ? 8 : 4;
        c.globalAlpha = Math.min(1, alpha * (rgbSurge > 0.1 ? 1.15 : 0.92));
        c.fillRect(kx, ky, kw, 2.3);
      }
    }
    c.restore();
  }

  function drawMudkip(c, x, y, angle, scale, stroke, alpha) {
    // Minimalist fine-line golden vector Mudkip (head fin, star cheeks, cute eyes & tail fin)
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = stroke;
    c.fillStyle = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.09)' : 'rgba(159, 217, 224, 0.09)';
    c.shadowColor = stroke;
    c.shadowBlur = 9;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.lineWidth = 1.05;

    // Tail fin sweeping up-right
    c.beginPath();
    c.moveTo(6.5, 4.2);
    c.bezierCurveTo(11.5, 2.5, 16.2, -3.5, 15.2, -6.2);
    c.bezierCurveTo(13.2, -7.2, 8.2, -2.8, 6.2, 1.4);
    c.fill(); c.stroke();
    c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(8.5, 1.5); c.quadraticCurveTo(11.5, -1.2, 14.5, -4.5);
    c.stroke();

    // Tall rounded top head fin
    c.lineWidth = 1.05;
    c.beginPath();
    c.moveTo(-2.6, -5.2);
    c.bezierCurveTo(-4.0, -11.8, -3.2, -16.8, -0.4, -17.0);
    c.bezierCurveTo(2.4, -17.2, 3.0, -11.5, 2.2, -5.2);
    c.fill(); c.stroke();
    c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(-1.1, -6.2); c.lineTo(-1.3, -15.6);
    c.moveTo(0.8, -6.2);  c.lineTo(0.7, -15.6);
    c.stroke();

    // Round Mudkip head & little body/paws
    c.lineWidth = 1.08;
    c.beginPath();
    c.ellipse(0, 0.2, 7.6, 6.2, 0, 0, Math.PI * 2);
    c.fill(); c.stroke();

    // Little front & back paws
    c.beginPath();
    c.moveTo(-4.8, 5.8); c.lineTo(-4.4, 9.8); c.quadraticCurveTo(-2.8, 10.6, -1.8, 9.4); c.lineTo(-1.6, 6.4);
    c.moveTo( 1.2, 6.4); c.lineTo( 1.4, 10.4); c.quadraticCurveTo( 3.2, 11.2,  4.4, 9.8); c.lineTo( 4.6, 5.8);
    c.stroke();

    // Iconic 3-pointed star cheek gills (left & right)
    c.beginPath();
    c.moveTo(-6.8, -1.5); c.lineTo(-11.4, -2.6); c.lineTo(-9.2, 0.4); c.lineTo(-11.8, 2.6); c.lineTo(-8.4, 2.8); c.lineTo(-8.6, 5.2); c.lineTo(-5.8, 3.6);
    c.moveTo( 6.8, -1.5); c.lineTo( 11.4, -2.6); c.lineTo( 9.2, 0.4); c.lineTo( 11.8, 2.6); c.lineTo( 8.4, 2.8); c.lineTo( 8.6, 5.2); c.lineTo( 5.8, 3.6);
    c.fill(); c.stroke();

    // Cute eyes & tiny smile line
    c.fillStyle = stroke;
    c.beginPath();
    c.ellipse(-2.6, -0.4, 0.9, 1.35, 0, 0, Math.PI * 2);
    c.ellipse( 2.2, -0.4, 0.9, 1.35, 0, 0, Math.PI * 2);
    c.fill();
    c.lineWidth = 0.72;
    c.beginPath();
    c.moveTo(-4.2, 2.6); c.quadraticCurveTo(-0.2, 3.8, 3.8, 2.6);
    c.stroke();
    c.restore();
  }

  function drawSingleScroll(c, ox, oy, rot, s, fillColor) {
    c.save();
    c.translate(ox, oy);
    c.rotate(rot);
    c.scale(s, s);
    // Authentic codex speech-scroll ribbon (vírgula de la palabra):
    // tapered stem rising into a curled spiral hook with delicate outer edge bumps
    c.beginPath();
    c.moveTo(0, 12);
    c.bezierCurveTo(-1.5, 5, -3.5, 0, -6.5, -4.5);
    c.bezierCurveTo(-9.5, -9, -6.5, -14.5, -1.5, -14);
    c.bezierCurveTo(3.2, -13.5, 4.5, -8.5, 1.5, -6.2);
    c.bezierCurveTo(-0.5, -4.8, -2.5, -6.5, -1.8, -8.4);
    c.bezierCurveTo(-1.2, -9.8, 0.2, -9.6, 0.1, -8.5);
    c.bezierCurveTo(0.8, -8.8, 1.0, -10.8, -1.2, -11.4);
    c.bezierCurveTo(-4.0, -12.0, -5.8, -8.8, -3.8, -5.8);
    c.bezierCurveTo(-0.8, -1.2, 2.2, 4.2, 3.6, 11.4);
    c.quadraticCurveTo(1.8, 12.6, 0, 12);
    c.closePath();
    c.fillStyle = fillColor;
    c.fill();
    c.stroke();

    // Subtle outer codex ticks (small tufts along the crest)
    c.lineWidth = 0.85;
    c.beginPath();
    c.moveTo(-6.2, -11.8); c.lineTo(-7.6, -13.2);
    c.moveTo(-2.6, -14.0); c.lineTo(-2.8, -15.8);
    c.moveTo(1.8, -12.4);  c.lineTo(3.1, -13.8);
    c.stroke();
    c.restore();
  }

  function drawVoluta(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.strokeStyle = stroke;
    c.lineWidth = 1.05;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.globalAlpha = alpha;
    const fillColor = stroke === '#ebd08c' ? 'rgba(235, 208, 140, 0.16)' : 'rgba(199, 190, 245, 0.14)';
    // Grouped cluster of 3 codex speech-scrolls (inspired by classic manuscript clusters)
    drawSingleScroll(c, -12,  5, -1.05, 0.72, fillColor);
    drawSingleScroll(c,   1,  0, -0.22, 1.02, fillColor);
    drawSingleScroll(c,  13,  4,  0.18, 0.82, fillColor);
    c.restore();
  }

  // Original minimal geometric stepped temple (Calli-inspired, fine 1px lines)
  function drawCalli(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.strokeStyle = stroke;
    c.lineWidth = 1.05;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.globalAlpha = alpha;
    // Stepped base platform
    c.beginPath();
    c.moveTo(-13, 10); c.lineTo(13, 10);
    c.moveTo(-10, 6);  c.lineTo(10, 6);
    c.moveTo(-10, 6);  c.lineTo(-10, 10);
    c.moveTo(10, 6);   c.lineTo(10, 10);
    // Outer wall & doorway
    c.rect(-8, -4, 16, 10);
    c.moveTo(-3, 6); c.lineTo(-3, 0); c.lineTo(3, 0); c.lineTo(3, 6);
    // Sloped trapezoidal roof
    c.moveTo(-10.5, -4); c.lineTo(-7.5, -10); c.lineTo(7.5, -10); c.lineTo(10.5, -4); c.closePath();
    c.stroke();
    // Roof ornament line
    c.lineWidth = 0.75;
    c.beginPath();
    c.moveTo(-5, -7); c.lineTo(5, -7);
    c.stroke();
    c.restore();
  }

  // Original minimal crossed bands & center eye (Ollin / movement-inspired, fine 1px lines)
  function drawOllin(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.strokeStyle = stroke;
    c.fillStyle = stroke;
    c.lineWidth = 1.0;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.globalAlpha = alpha;
    // Crossed diagonal ribbons
    c.beginPath();
    c.moveTo(-11, -10); c.quadraticCurveTo(0, -1, 11, 10);
    c.moveTo(-7, -12);  c.quadraticCurveTo(3, -3, 13, 7);
    c.moveTo(11, -10);  c.quadraticCurveTo(0, -1, -11, 10);
    c.moveTo(7, -12);   c.quadraticCurveTo(-3, -3, -13, 7);
    c.stroke();
    // Center medallion ring & dot
    c.beginPath();
    c.arc(0, 0, 3.6, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(0, 0, 1.1, 0, Math.PI * 2);
    c.fill();
    c.restore();
  }

  // 1) Minimalist Quetzalcóatl head in profile (Aztec/Mexica stone-carving style, fine 1px lines)
  function drawQuetzalHead(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.strokeStyle = stroke;
    c.fillStyle = stroke;
    c.lineWidth = 1.1;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.globalAlpha = alpha;
    // Upper jaw / snout
    c.beginPath();
    c.moveTo(4, -5);
    c.lineTo(-9, -4);
    c.quadraticCurveTo(-13, -3.5, -13, -0.5);
    c.lineTo(-10.5, 0.2);
    c.lineTo(-3, 0);
    // Fang
    c.moveTo(-9, 0); c.lineTo(-8.2, 3.2); c.lineTo(-7, 0);
    // Lower jaw
    c.moveTo(-2.5, 3.5);
    c.lineTo(-10.5, 3.5);
    c.lineTo(-11.5, 5.2);
    c.quadraticCurveTo(-6, 6.8, 3, 5.5);
    c.stroke();
    // Brow ridge & eye
    c.beginPath();
    c.moveTo(-5, -5.8);
    c.quadraticCurveTo(-1, -8.2, 3.5, -5.8);
    c.stroke();
    c.beginPath();
    c.arc(-0.5, -3.2, 1.4, 0, Math.PI * 2);
    c.stroke();
    c.beginPath();
    c.arc(-0.5, -3.2, 0.5, 0, Math.PI * 2);
    c.fill();
    // Crown of 5 swept quetzal plumes (fanning back)
    c.lineWidth = 0.95;
    c.beginPath();
    c.moveTo(3.5, -5.5); c.quadraticCurveTo(8, -11, 13.5, -10.5);
    c.moveTo(4.2, -3.2); c.quadraticCurveTo(10, -7.2, 15.5, -5.8);
    c.moveTo(4.5, -0.6); c.quadraticCurveTo(10.5, -2.5, 16, -0.4);
    c.moveTo(4.2,  2.0); c.quadraticCurveTo(10,  1.8, 14.8,  4.2);
    c.moveTo(3.4,  4.4); c.quadraticCurveTo(8.5,  5.6, 12.2,  8.2);
    // Plume collar arc
    c.moveTo(3.2, -6.2); c.quadraticCurveTo(5.8, 0, 3.2, 5.8);
    c.stroke();
    // Tiny bifurcated tongue / speech scroll
    c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(-11.5, 1.8);
    c.lineTo(-15.8, 2.0);
    c.lineTo(-17.4, 0.6);
    c.moveTo(-15.8, 2.0);
    c.lineTo(-17.2, 3.5);
    c.stroke();
    c.restore();
  }

  // 2) Minimalist Mesoamerican stepped pyramid (Teotihuacán / Tajín style, fine 1px lines)
  function drawPyramid(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.strokeStyle = stroke;
    c.lineWidth = 1.05;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.globalAlpha = alpha;
    // 3 stepped tiers
    c.beginPath();
    c.moveTo(-16, 10); c.lineTo(16, 10);
    c.moveTo(-15, 10); c.lineTo(-12.5, 4); c.lineTo(12.5, 4); c.lineTo(15, 10);
    c.moveTo(-11.5, 4); c.lineTo(-9, -2); c.lineTo(9, -2); c.lineTo(11.5, 4);
    c.moveTo(-8, -2); c.lineTo(-5.8, -7.5); c.lineTo(5.8, -7.5); c.lineTo(8, -2);
    // Small sanctuary temple on top
    c.moveTo(-4, -7.5); c.lineTo(-4, -11.5); c.lineTo(4, -11.5); c.lineTo(4, -7.5);
    c.stroke();
    // Central staircase
    c.lineWidth = 0.85;
    c.beginPath();
    c.moveTo(-2.6, 10); c.lineTo(-1.4, -7.5);
    c.moveTo( 2.6, 10); c.lineTo( 1.4, -7.5);
    c.moveTo(-2.2, 7); c.lineTo(2.2, 7);
    c.moveTo(-1.9, 4); c.lineTo(1.9, 4);
    c.moveTo(-1.7, 1); c.lineTo(1.7, 1);
    c.moveTo(-1.5, -2); c.lineTo(1.5, -2);
    c.moveTo(-1.4, -5); c.lineTo(1.4, -5);
    c.stroke();
    c.restore();
  }

  // 3) Minimalist elotito / corn cob with soft husk leaves (fine 1px lines)
  function drawElote(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.strokeStyle = stroke;
    c.lineWidth = 1.05;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.globalAlpha = alpha;
    // Cob outline
    c.beginPath();
    c.ellipse(0, -1.5, 4.4, 9.5, 0, 0, Math.PI * 2);
    c.stroke();
    // Subtle criss-cross kernel grid
    c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(-3.6, -5.5); c.lineTo(3.6, -5.5);
    c.moveTo(-4.2, -1.5); c.lineTo(4.2, -1.5);
    c.moveTo(-3.8,  2.5); c.lineTo(3.8,  2.5);
    c.moveTo(-1.6, -9.8); c.lineTo(-1.6, 6.2);
    c.moveTo( 1.6, -9.8); c.lineTo( 1.6, 6.2);
    c.stroke();
    // Open husk leaves cradling the base
    c.lineWidth = 1.0;
    c.beginPath();
    c.moveTo(0, 8.2);
    c.quadraticCurveTo(-7.5, 6.5, -8.8, -1.0);
    c.quadraticCurveTo(-5.5, 3.0, -3.2, 6.8);
    c.moveTo(0, 8.2);
    c.quadraticCurveTo( 7.5, 6.5,  8.8, -1.0);
    c.quadraticCurveTo( 5.5, 3.0,  3.2, 6.8);
    // Tiny stem
    c.moveTo(0, 8.2); c.lineTo(0, 11.2);
    c.stroke();
    c.restore();
  }

  function drawMonarch(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.strokeStyle = stroke;
    c.fillStyle = stroke;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.globalAlpha = alpha;

    // Slender butterfly body + head
    c.beginPath();
    c.ellipse(0, 1.5, 1.35, 7.2, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(0, -6.2, 1.4, 0, Math.PI * 2);
    c.fill();

    // Gently curved antennae
    c.lineWidth = 0.85;
    c.beginPath();
    c.moveTo(-0.5, -7.2);
    c.quadraticCurveTo(-3.2, -11.5, -6.0, -11.8);
    c.moveTo(0.5, -7.2);
    c.quadraticCurveTo(3.2, -11.5, 6.0, -11.8);
    c.stroke();

    // Draw mirrored left & right wings
    [-1, 1].forEach(dir => {
      c.save();
      c.scale(dir, 1);

      // Upper forewing (broad angled monarch silhouette)
      c.lineWidth = 1.25;
      c.beginPath();
      c.moveTo(1.1, -3.6);
      c.bezierCurveTo(6.5, -9.8, 15.5, -13.2, 19.6, -11.2);
      c.bezierCurveTo(21.4, -10.2, 19.8, -5.8, 17.6, -2.0);
      c.bezierCurveTo(15.6, 1.4, 12.2, 2.8, 7.5, 2.0);
      c.quadraticCurveTo(3.6, 1.4, 1.1, -0.4);
      c.closePath();
      c.stroke();

      // Lower hindwing (classic rounded monarch wing)
      c.beginPath();
      c.moveTo(1.1, 0.2);
      c.bezierCurveTo(6.8, 1.2, 13.0, 2.8, 14.0, 7.0);
      c.bezierCurveTo(14.8, 10.6, 10.8, 13.6, 6.6, 12.8);
      c.bezierCurveTo(2.8, 12.0, 1.6, 8.6, 1.1, 5.4);
      c.closePath();
      c.stroke();

      // Iconic radiating monarch cell veins
      c.lineWidth = 0.68;
      c.beginPath();
      // Forewing central veins
      c.moveTo(1.5, -2.8); c.quadraticCurveTo(8.5, -7.0, 16.2, -9.2);
      c.moveTo(1.5, -2.0); c.quadraticCurveTo(8.8, -4.4, 16.0, -4.6);
      c.moveTo(1.5, -1.2); c.quadraticCurveTo(7.4, -1.6, 13.4, -0.6);
      c.moveTo(1.5, -0.6); c.lineTo(10.0, 1.6);
      // Forewing sub-marginal band curve
      c.moveTo(15.6, -9.6); c.quadraticCurveTo(14.2, -4.6, 11.4, 1.4);
      // Hindwing central veins
      c.moveTo(1.4, 1.6); c.quadraticCurveTo(6.8, 3.0, 11.6, 5.6);
      c.moveTo(1.4, 2.8); c.quadraticCurveTo(6.2, 5.6, 9.8, 9.6);
      c.moveTo(1.4, 4.0); c.quadraticCurveTo(4.4, 7.8, 5.8, 11.6);
      // Hindwing inner margin curve
      c.moveTo(11.4, 4.4); c.quadraticCurveTo(10.8, 8.6, 6.2, 10.8);
      c.stroke();

      // Tiny white/gold monarch border spots
      c.beginPath();
      [[18.2, -9.8], [17.4, -7.0], [16.2, -4.2], [14.6, -1.8],
       [12.6, 6.6], [11.6, 9.4], [9.2, 11.4], [6.2, 11.8]].forEach(([px, py]) => {
        c.moveTo(px + 0.6, py);
        c.arc(px, py, 0.58, 0, Math.PI * 2);
      });
      c.fill();

      c.restore();
    });

    c.restore();
  }

  function drawVolcano(c, x, y, angle, scale, stroke, alpha, time = 0, eruptLevel = 0) {
    c.save();
    const tremorX = eruptLevel > 0.05 ? Math.sin(time * 48) * eruptLevel * 1.15 : 0;
    const tremorY = eruptLevel > 0.05 ? Math.cos(time * 42) * eruptLevel * 0.75 : 0;
    c.translate(x + tremorX, y + tremorY);
    c.rotate(angle);
    const eruptScale = scale * (1 + Math.min(eruptLevel, 1.5) * 0.09);
    c.scale(eruptScale, eruptScale);
    c.strokeStyle = stroke;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.globalAlpha = alpha;

    // 1. Warm crater glow (flares brightly during eruption!)
    const glowPulse = 0.72 + Math.sin(time * 2.1) * 0.28 + eruptLevel * 0.9;
    const glowR = 12 + eruptLevel * 11;
    const grad = c.createRadialGradient(0, -8.5, 1, 0, -8.5, glowR);
    grad.addColorStop(0, `rgba(255, 194, 122, ${Math.min(0.95, 0.34 * glowPulse).toFixed(3)})`);
    grad.addColorStop(0.50, `rgba(235, 208, 140, ${Math.min(0.65, 0.16 * glowPulse).toFixed(3)})`);
    grad.addColorStop(1, 'rgba(235, 208, 140, 0)');
    c.fillStyle = grad;
    c.beginPath();
    c.arc(0, -8.5, glowR, 0, Math.PI * 2);
    c.fill();

    // 2. Concave stratovolcano slopes & distinct open crater rim
    c.lineWidth = 1.15;
    c.beginPath();
    c.moveTo(-22, 11);
    c.quadraticCurveTo(-10, 4, -5.2, -7.2);
    c.quadraticCurveTo(0, -5.6, 5.2, -7.2);
    c.quadraticCurveTo(10, 4, 22, 11);
    c.stroke();

    // Back lip of crater
    c.lineWidth = 0.85;
    c.beginPath();
    c.moveTo(-5.2, -7.2);
    c.quadraticCurveTo(0, -8.8, 5.2, -7.2);
    c.stroke();

    // Base ridge texture lines
    c.lineWidth = 0.75;
    c.globalAlpha = alpha * 0.65;
    c.beginPath();
    c.moveTo(-14, 11); c.quadraticCurveTo(-8, 6.5, -5.5, 2);
    c.moveTo( 14, 11); c.quadraticCurveTo( 8, 6.5,  5.5, 2);
    c.moveTo(-23, 11); c.lineTo(23, 11);
    c.stroke();

    // 3. Fine delicate lava trickle down upper slopes
    c.globalAlpha = alpha * (0.78 + Math.sin(time * 2.6) * 0.18);
    c.strokeStyle = '#e8b8cb';
    c.lineWidth = 0.95;
    c.beginPath();
    c.moveTo(-2.6, -6.5);
    c.quadraticCurveTo(-3.4, -2.5, -5.2, 0.8);
    c.moveTo( 2.2, -6.5);
    c.quadraticCurveTo( 3.2, -2.0,  4.4, 2.2);
    c.moveTo( 0.0, -6.2);
    c.quadraticCurveTo( 0.6, -3.5, -0.4, -1.2);
    c.stroke();

    // 4. Rising fine-line smoke plume curls
    const drift1 = Math.sin(time * 1.1) * 1.8;
    const drift2 = Math.cos(time * 0.95 + 1.2) * 2.4;
    c.strokeStyle = stroke;
    c.lineWidth = 0.78;
    c.globalAlpha = alpha * 0.58;
    c.beginPath();
    c.moveTo(-2.0, -9.2);
    c.bezierCurveTo(-5 + drift1, -14, -1 + drift2, -18, -6 + drift2, -23);
    c.moveTo( 1.6, -9.2);
    c.bezierCurveTo( 5 + drift1, -13,  2 + drift2, -17,  7 + drift2, -22);
    c.stroke();

    // 5. Drifting tiny eruption embers floating upward from crater
    c.fillStyle = '#ebd08c';
    for (let i = 0; i < 4; i++) {
      const p = (time * 0.42 + i * 0.25) % 1;
      const ex = (i % 2 === 0 ? -1 : 1) * (1.8 + p * 6.5) + Math.sin(time * 2 + i * 2.1) * 1.6;
      const ey = -9.5 - p * 16.5;
      const ea = (1 - p) * 0.85 * alpha;
      c.globalAlpha = Math.max(0, ea);
      c.beginPath();
      c.arc(ex, ey, 0.85 + (1 - p) * 0.45, 0, Math.PI * 2);
      c.fill();
    }

    c.restore();
  }

  function drawCordillera(c, x, y, angle, scale, stroke, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.strokeStyle = stroke;
    c.lineWidth = 1.05;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.globalAlpha = alpha;
    // Layered mountain range silhouette (Sierra Madre / Andes)
    c.beginPath();
    c.moveTo(-34, 8);
    c.lineTo(-24, -1);
    c.lineTo(-17, 4);
    c.lineTo(-7, -9);
    c.lineTo(1, -2);
    c.lineTo(8, -11);
    c.lineTo(18, 2);
    c.lineTo(25, -3);
    c.lineTo(34, 8);
    c.stroke();
    // Subtle ridge highlights on main peaks
    c.lineWidth = 0.72;
    c.beginPath();
    c.moveTo(-7, -9); c.lineTo(-5, -1); c.lineTo(-1, 5);
    c.moveTo(8, -11); c.lineTo(10, -2); c.lineTo(14, 5);
    c.stroke();
    // Faint horizon base line
    c.globalAlpha = alpha * 0.45;
    c.beginPath();
    c.moveTo(-36, 10);
    c.lineTo(36, 10);
    c.stroke();
    c.restore();
  }

  function drawOpenBook(c, x, y, angle, scale, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = '#ebd08c';
    c.shadowColor = 'rgba(235, 208, 140, 0.6)';
    c.shadowBlur = 12;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.lineWidth = 1.1;
    c.beginPath();
    c.moveTo(0, 5.5);
    c.quadraticCurveTo(-5.5, 3, -11.5, 4.5);
    c.lineTo(-11.5, -5.5);
    c.quadraticCurveTo(-5.5, -7, 0, -4);
    c.quadraticCurveTo(5.5, -7, 11.5, -5.5);
    c.lineTo(11.5, 4.5);
    c.quadraticCurveTo(5.5, 3, 0, 5.5);
    c.stroke();
    c.beginPath(); c.moveTo(0, -4); c.lineTo(0, 5.5); c.stroke();
    c.lineWidth = 0.65;
    c.beginPath();
    c.moveTo(-8.2, -1.8); c.lineTo(-3.2, -1.2);
    c.moveTo(-8.2,  1.0); c.lineTo(-3.2,  1.4);
    c.moveTo( 3.2, -1.2); c.lineTo( 8.2, -1.8);
    c.moveTo( 3.2,  1.4); c.lineTo( 8.2,  1.0);
    c.stroke();
    c.restore();
  }
  
  function drawPterodactyl(c, x, y, flap, alpha) {
    c.save();
    c.translate(x, y);
    c.globalAlpha = alpha;
    c.strokeStyle = '#ebd08c';
    c.shadowColor = 'rgba(235, 208, 140, 0.55)';
    c.shadowBlur = 9;
    c.lineCap = 'round';
    c.lineWidth = 1.05;
    const wingY = Math.sin(flap) * 4.6;
    c.beginPath();
    c.moveTo(-14, -1 + wingY);
    c.quadraticCurveTo(-6, -4 + wingY * 0.45, 0, 0);
    c.quadraticCurveTo(6, -3 + wingY * 0.35, 14, -1.5 + wingY * 0.7);
    c.stroke();
    c.lineWidth = 0.72;
    c.beginPath();
    c.moveTo(-14, -1 + wingY);
    c.quadraticCurveTo(-4, 2.2, 0, 1.4);
    c.quadraticCurveTo(5, 2.0, 14, -1.5 + wingY * 0.7);
    c.stroke();
    c.restore();
  }

  function drawMigratingMonarch(c, x, y, angle, flap, scale, alpha) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.scale(scale, scale);
    c.globalAlpha = alpha;
    c.strokeStyle = '#ebd08c';
    c.fillStyle = 'rgba(235, 208, 140, 0.14)';
    c.shadowColor = 'rgba(235, 208, 140, 0.30)';
    c.shadowBlur = 5;
    c.lineCap = 'round';
    c.lineJoin = 'round';

    const flapScale = 0.35 + 0.65 * Math.abs(Math.sin(flap));

    // Body + head + curved antennae
    c.lineWidth = 1.0;
    c.beginPath();
    c.ellipse(0, 1.0, 1.1, 6.2, 0, 0, Math.PI * 2);
    c.fillStyle = '#ebd08c';
    c.fill();
    c.lineWidth = 0.75;
    c.beginPath();
    c.moveTo(-0.4, -5.2); c.quadraticCurveTo(-3.2, -9.6, -5.6, -10.2);
    c.moveTo( 0.4, -5.2); c.quadraticCurveTo( 3.2, -9.6,  5.6, -10.2);
    c.stroke();

    // Left & right monarch wings (characteristic forewing + rounded hindwing + veins)
    [-1, 1].forEach(dir => {
      c.save();
      c.scale(dir * flapScale, 1);
      c.fillStyle = 'rgba(235, 208, 140, 0.12)';

      // Forewing
      c.lineWidth = 1.15;
      c.beginPath();
      c.moveTo(1.0, -2.8);
      c.bezierCurveTo(6.2, -8.8, 14.8, -11.8, 18.2, -9.6);
      c.bezierCurveTo(19.6, -8.4, 17.8, -4.4, 15.6, -1.2);
      c.bezierCurveTo(13.4, 1.6, 9.6, 2.4, 5.2, 1.4);
      c.quadraticCurveTo(2.4, 0.8, 1.0, -0.4);
      c.closePath();
      c.fill();
      c.stroke();

      // Hindwing
      c.lineWidth = 1.0;
      c.beginPath();
      c.moveTo(1.0, 0.2);
      c.bezierCurveTo(6.2, 1.2, 11.8, 2.8, 12.6, 6.6);
      c.bezierCurveTo(13.2, 9.8, 9.6, 12.4, 5.6, 11.4);
      c.bezierCurveTo(2.4, 10.6, 1.5, 7.6, 1.0, 4.8);
      c.closePath();
      c.fill();
      c.stroke();

      // Radiating monarch cell veins
      c.lineWidth = 0.65;
      c.beginPath();
      c.moveTo(1.4, -2.0); c.quadraticCurveTo(7.8, -6.0, 14.8, -7.8);
      c.moveTo(1.4, -1.2); c.quadraticCurveTo(8.0, -3.4, 14.2, -3.4);
      c.moveTo(1.4, -0.5); c.lineTo(9.8, 1.2);
      c.moveTo(1.3,  1.6); c.quadraticCurveTo(6.4, 3.0, 10.4, 5.4);
      c.moveTo(1.3,  2.8); c.quadraticCurveTo(5.6, 5.6,  8.4, 9.2);
      c.stroke();

      c.restore();
    });

    c.restore();
  }
  
  function drawFootprint(c, fp) {
    c.save();
    c.translate(fp.x, fp.y);
    c.globalAlpha = Math.max(0, fp.life * 0.9);
    c.strokeStyle = '#ebd08c';
    c.lineWidth = 0.95;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(0, 1.8); c.lineTo(-3.0, -2.0);
    c.moveTo(0, 1.8); c.lineTo(0, -2.8);
    c.moveTo(0, 1.8); c.lineTo(3.0, -2.0);
    c.stroke();
    c.restore();
  }
  
  function getCanvasPoint(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const sx = rect.width ? (cw / rect.width) : 1;
    const sy = rect.height ? (ch / rect.height) : 1;
    return { x: (clientX - rect.left) * sx, y: (clientY - rect.top) * sy };
  }
  
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    cw = Math.round(rect.width) || window.innerWidth || document.documentElement.clientWidth || 1280;
    ch = Math.round(rect.height) || window.innerHeight || document.documentElement.clientHeight || 800;
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initSky();
  }
  
  /* Pointer Move & Gentle Stardust Wake */
  window.addEventListener('pointermove', e => {
    const pt = getCanvasPoint(e.clientX, e.clientY);
    if (pointer.active) {
      pointer.vx = (pt.x - pointer.lastX) * 0.7;
      pointer.vy = (pt.y - pointer.lastY) * 0.7;
      const speed = Math.hypot(pointer.vx, pointer.vy);
      if (speed > 10 && pointer.wakeCooldown <= 0) {
        pointer.wakeCooldown = 0.09;
        sparks.push({
          char: Math.random() < 0.5 ? '\u00b7' : SPARK_GLYPHS[Math.floor(Math.random() * SPARK_GLYPHS.length)],
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
          x: pt.x + (Math.random() - 0.5) * 10,
          y: pt.y + (Math.random() - 0.5) * 10,
          vx: pointer.vx * 0.22 + (Math.random() - 0.5) * 12,
          vy: pointer.vy * 0.22 + (Math.random() - 0.5) * 12,
          size: 10 + Math.random() * 4,
          life: 0.9,
          decay: 0.85
        });
      }
    }
    pointer.lastX = pt.x;
    pointer.lastY = pt.y;
    pointer.x = pt.x;
    pointer.y = pt.y;
    pointer.active = true;
  
    if (rexBtn && rexHead && !rexBtn.classList.contains('stargazing')) {
      const rect = rexBtn.getBoundingClientRect();
      const lean = Math.max(-10, Math.min(12, Math.atan2(e.clientY - (rect.top + 18), e.clientX - (rect.left + 28)) * 5.2));
      rexHead.style.transform = `rotate(${lean.toFixed(1)}deg)`;
    }
  }, { passive: true });
  
  window.addEventListener('touchstart', e => {
    if (e.touches[0]) {
      const pt = getCanvasPoint(e.touches[0].clientX, e.touches[0].clientY);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;
      pointer.impulse = 1.4;
    }
  }, { passive: true });
  
  window.addEventListener('touchmove', e => {
    if (e.touches[0]) {
      const pt = getCanvasPoint(e.touches[0].clientX, e.touches[0].clientY);
      pointer.x = pt.x;
      pointer.y = pt.y;
      pointer.active = true;
    }
  }, { passive: true });
  
  /* Click-to-spawn estrellitas + unified radial impulse on stars, glyphs & emblems */
  window.addEventListener('pointerdown', e => {
    if (e.target.closest('button, a, input, textarea, select, .arena-frame, .mode-tabs, .dino-strip, .hall-panel, .modal-backdrop, .modal-card, .rex-widget, .rex-note, .progress-rail, nav, .realm')) {
      return;
    }
    const pt = getCanvasPoint(e.clientX, e.clientY);

    // Index: click guiding star to launch a shooting star on demand
    const gsX = GUIDING_STAR.nx * cw;
    const gsY = (GUIDING_STAR.ny * ch) - scrollRatio * 42;
    if (Math.hypot(pt.x - gsX, pt.y - gsY) < 34) {
      spawnShootingStar();
    }

    // Research: click volcano fallback (in addition to #res-volcano-btn)
    if (IS_RESEARCH_SKY && Math.hypot(pt.x - lastVolcanoPos.x, pt.y - lastVolcanoPos.y) < 78) {
      if (window.SITE_SKY && window.SITE_SKY.triggerVolcanoEruption) {
        window.SITE_SKY.triggerVolcanoEruption();
      }
    }

    // Research: click bottom-right golden nebula to trigger a stardust constellation pulse
    if (IS_RESEARCH_SKY && scrollRatio > 0.62) {
      const nebEl = document.querySelector('.research-nebula');
      if (nebEl) {
        const nr = nebEl.getBoundingClientRect();
        if (e.clientX >= nr.left && e.clientX <= nr.right && e.clientY >= nr.top && e.clientY <= nr.bottom) {
          if (window.SITE_SKY && window.SITE_SKY.triggerResearchNebulaPulse) {
            window.SITE_SKY.triggerResearchNebulaPulse(pt.x, pt.y);
          }
        }
      }
    }

    // Research: click monarch flock to accelerate with golden trail
    if (IS_RESEARCH_SKY && Math.hypot(pt.x - lastMonarchCenter.x, pt.y - lastMonarchCenter.y) < 88) {
      monarchBoost = 1.4;
      if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('monarch');
    }


    ripples.push({ x: pt.x, y: pt.y, r: 6, maxR: 175, life: 1.0 });
  
    const pushR = 175;
    stars.forEach(s => {
      const dx = s.x - pt.x, dy = s.y - pt.y, d = Math.hypot(dx, dy);
      if (d < pushR && d > 1) {
        const f = (1 - d / pushR) * 18;
        s.vx += (dx / d) * f;
        s.vy += (dy / d) * f;
        s.energy = 0.85;
      }
    });
    glyphs.forEach(g => {
      const dx = g.x - pt.x, dy = g.y - pt.y, d = Math.hypot(dx, dy);
      if (d < pushR && d > 1) {
        const f = (1 - d / pushR) * 4.2;
        g.vx += (dx / d) * f;
        g.vy += (dy / d) * f;
        g.vRot += (Math.random() - 0.5) * 0.08;
        g.energy = 0.9;
      }
    });
    emblems.forEach(em => {
      const dx = em.x - pt.x, dy = em.y - pt.y, d = Math.hypot(dx, dy);
      if (d < pushR && d > 1) {
        const f = (1 - d / pushR) * 4.2;
        em.vx += (dx / d) * f;
        em.vy += (dy / d) * f;
        em.vAngle += (Math.random() - 0.5) * 0.08;
        em.energy = 0.9;
      }
    });
    const bdx = openBook.x - pt.x, bdy = openBook.y - pt.y, bd = Math.hypot(bdx, bdy);
    if (bd < pushR && bd > 1) {
      const f = (1 - bd / pushR) * 3.8;
      openBook.vx += (bdx / bd) * f;
      openBook.vy += (bdy / bd) * f;
      openBook.vAngle += (Math.random() - 0.5) * 0.06;
      openBook.energy = 0.85;
    }
  
    for (let i = 0; i < 8; i++) {
      const a = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
      const spd = 22 + Math.random() * 42;
      sparks.push({
        char: SPARK_GLYPHS[i % SPARK_GLYPHS.length],
        color: SPARK_COLORS[i % SPARK_COLORS.length],
        x: pt.x, y: pt.y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        size: 11 + Math.random() * 5,
        life: 1.0,
        decay: 0.52 + Math.random() * 0.24
      });
    }
  });
  
  window.addEventListener('pointerleave', () => {
    pointer.active = false;
    if (rexBtn && rexHead && !rexBtn.classList.contains('stargazing')) rexHead.style.transform = '';
  });
  
  /* =======================================================================
     5. MAIN ANIMATION LOOP
     ======================================================================= */
  let lastTime = performance.now();
  let t = 0;
  
  /* Smooth dimming helper: lowers opacity/glow when sky items pass behind titles or subtitles */
  const TEXT_ZONE_SELECTOR = '.hero-title, .hero-subtitle, .hero-tagline, .hero-cta, #bridge-statement, .realm-title, .realm-subtitle, .realm-cta-wrap, .realm-meta, .res-eyebrow, .res-title, .res-subtitle, .res-subnav, .sec-heading, .sec-subheading, .about-prose, .interests-list, .interests-list li, .cv-year, .cv-entry, .cv-note, .pub-list li, .contact-form, .direct-emails, .site-footer, .lit-wing-eyebrow, .lit-author-title, .lit-identity, .lit-lead, .lit-kicker, .book-title, .book-meta, .book-synopsis, .book-availability, .lit-section-intro, .saga-step, .lit-work-block, .lit-excerpt, .ian-spotlight, .dig-title, .dig-tagline, .dig-lead, .dig-manifesto, .dig-subnav, .dig-media-card, .dig-scene-slide, .dig-char-card, .dig-obsession-card, .dig-project-card, .dig-experiment-card, .dig-research-note, .dig-hero-cutout, .dig-comm-cutout, .dig-vtuber-figure, .dig-obs-row, .dig-project-row, .dig-reel-card, .dig-credits';
  let textZones = [];
  let cachedZoneEls = null;
  let lastZoneRefresh = -999;

  function refreshTextZones(force = false) {
    const nowMs = performance.now();
    if (!force && nowMs - lastZoneRefresh < 160) return;
    lastZoneRefresh = nowMs;
    if (!cachedZoneEls) cachedZoneEls = Array.from(document.querySelectorAll(TEXT_ZONE_SELECTOR));
    const out = [];
    for (let i = 0; i < cachedZoneEls.length; i++) {
      const r = cachedZoneEls[i].getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.bottom < -40 || r.top > ch + 40) continue;
      out.push(r);
    }
    textZones = out;
  }
  window.addEventListener('scroll', () => { lastZoneRefresh = -999; }, { passive: true });
  window.addEventListener('resize', () => { cachedZoneEls = null; lastZoneRefresh = -999; }, { passive: true });

  function textDimFactor(x, y, pad = 22, minFactor = 0.22) {
    let f = 1.0;
    for (let i = 0; i < textZones.length; i++) {
      const r = textZones[i];
      if (x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad) {
        // Compute distance inside the outer pad margin for a smooth fade edge
        const dx = Math.min(x - (r.left - pad), (r.right + pad) - x);
        const dy = Math.min(y - (r.top - pad), (r.bottom + pad) - y);
        const d = Math.min(dx, dy);
        const t = Math.min(Math.max(d / pad, 0), 1);
        const local = 1.0 - t * (1.0 - minFactor);
        if (local < f) f = local;
      }
    }
    return f;
  }

  function tick(now) {
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (!prefersReduced) t += dt;
    if (typewriterBoost > 0) {
      typewriterPhase += dt * (2.6 * typewriterBoost);
      typewriterBoost = Math.max(0, typewriterBoost - dt * 0.9);
    }
    if (volcanoErupt > 0) volcanoErupt = Math.max(0, volcanoErupt - dt * 0.55);
    if (monarchBoost > 0) monarchBoost = Math.max(0, monarchBoost - dt * 0.55);
    if (typewriterFocus.active > 0) typewriterFocus.active = Math.max(0, typewriterFocus.active - dt);
    if (nebulaPulse > 0) nebulaPulse = Math.max(0, nebulaPulse - dt * 0.45);
    if (rgbSurge > 0) rgbSurge = Math.max(0, rgbSurge - dt * 0.75);
    if (dogBoost > 0) dogBoost = Math.max(0, dogBoost - dt * 0.55);
    if (pointer.wakeCooldown > 0) pointer.wakeCooldown -= dt;
  
    scrollRatio = lerp(scrollRatio, STATE.targetScrollRatio, Math.min(1, dt * 8));
    applyScrollVisuals(scrollRatio);
  
    ctx.clearRect(0, 0, cw, ch);
    refreshTextZones();
  
    /* 1. Expanding Nebula Click Ripples */
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += dt * 165;
      rp.life = Math.max(0, 1 - rp.r / rp.maxR);
      if (rp.life <= 0) ripples.splice(i, 1);
      else {
        ctx.save();
        ctx.strokeStyle = `rgba(199, 190, 245, ${(rp.life * 0.28).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }
  
    const nearCandidates = [];
    const isMobileFrame = cw <= 720;
    const interactRadius = isMobileFrame ? 115 : (STATE.activeRealm === 'digital' ? 180 : 145);
    const constellationR = interactRadius + 34;
    if (pointer.active) {
      if (!constPtr.ready) {
        constPtr.x = pointer.x;
        constPtr.y = pointer.y;
        constPtr.ready = true;
      } else {
        const cEase = Math.min(1, dt * 3.8);
        constPtr.x += (pointer.x - constPtr.x) * cEase;
        constPtr.y += (pointer.y - constPtr.y) * cEase;
      }
    } else {
      constPtr.ready = false;
    }
    const springK = STATE.activeRealm === 'digital' ? 0.020 : 0.016;
    const damping = STATE.activeRealm === 'digital' ? 0.885 : 0.905;
  
    /* 1b. Crisp Twinkling Chromatic Stars & Supernova Shockwaves over Bottom Nebula (research.html) */
    if (IS_RESEARCH_SKY && nebulaBloom.active) {
      nebulaBloom.elapsed += dt;
      if (nebulaBloom.elapsed >= nebulaBloom.duration) {
        nebulaBloom.active = false;
        nebulaBloom.strength = 0;
        const nebBox = document.getElementById('research-nebula');
        if (nebBox) nebBox.classList.remove('is-blooming');
      } else {
        const u = nebulaBloom.elapsed / nebulaBloom.duration;
        const rampIn = Math.min(u / 0.14, 1);
        const rampOut = u > 0.65 ? Math.max(0, 1 - (u - 0.65) / 0.35) : 1;
        nebulaBloom.strength = rampIn * rampOut;
      }
    } else {
      nebulaBloom.strength = 0;
    }

    const activeNebPal = NEBULA_PALETTES[nebulaBloom.paletteIdx % NEBULA_PALETTES.length];
    if (IS_RESEARCH_SKY && nebulaBloom.active) {
      const u = nebulaBloom.elapsed / nebulaBloom.duration;
      const maxDiag = Math.hypot(cw, ch) * 1.05;
      // Two sweeping luminous supernova wave rings expanding across the viewport
      [0, 0.18].forEach((offset, idx) => {
        const w = u - offset;
        if (w <= 0 || w >= 0.88) return;
        const easeW = 1 - Math.pow(1 - w / 0.88, 2.2);
        const rad = 32 + easeW * maxDiag;
        const ringAlpha = Math.sin((w / 0.88) * Math.PI) * (idx === 0 ? 0.56 : 0.34);
        ctx.save();
        ctx.strokeStyle = `rgba(${activeNebPal.ring}, ${ringAlpha.toFixed(3)})`;
        ctx.lineWidth = idx === 0 ? 1.8 : 1.0;
        ctx.shadowColor = activeNebPal.colors[1];
        ctx.shadowBlur = 16;
        ctx.beginPath();
        ctx.arc(nebulaBloom.bx, nebulaBloom.by, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Soft expanding core halo burst
      const coreR = 90 + Math.sin(u * Math.PI) * (isMobileFrame ? 170 : 280);
      const cg = ctx.createRadialGradient(nebulaBloom.bx, nebulaBloom.by, 4, nebulaBloom.bx, nebulaBloom.by, coreR);
      cg.addColorStop(0, `rgba(${activeNebPal.ring}, ${(nebulaBloom.strength * 0.28).toFixed(3)})`);
      cg.addColorStop(0.5, `rgba(${activeNebPal.ring}, ${(nebulaBloom.strength * 0.10).toFixed(3)})`);
      cg.addColorStop(1, `rgba(${activeNebPal.ring}, 0)`);
      ctx.save();
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(nebulaBloom.bx, nebulaBloom.by, coreR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (IS_RESEARCH_SKY && nebulaDust.length) {
      const bottomReveal = Math.min(Math.max((scrollRatio - 0.58) / 0.28, 0), 1);
      if (bottomReveal > 0.02) {
        for (let i = 0; i < nebulaDust.length; i++) {
          const d = nebulaDust[i];
          const dx = d.x + Math.sin(t * 0.24 + d.phase) * d.driftX;
          const dy = d.yFrac * ch + Math.cos(t * 0.20 + d.phase) * d.driftY;
          const wave = Math.pow(0.5 + 0.5 * Math.sin(t * d.speed + d.phase), 2.1);
          const da = Math.min(1, d.baseAlpha * (0.24 + 0.95 * wave + nebulaPulse * 0.65) * bottomReveal * textDimFactor(dx, dy, 18, 0.28));
          if (da <= 0.015) continue;
          const c0 = activeNebPal.colors[0];
          const c1 = activeNebPal.colors[i % 2 === 0 ? 1 : 2];
          if (d.isSpark) {
            drawFourPointStar(ctx, dx, dy, d.r * (2.4 + wave * 1.7 + nebulaBloom.strength * 1.4), c0, da);
          } else {
            ctx.save();
            ctx.globalAlpha = da;
            ctx.fillStyle = wave > 0.68 ? c0 : c1;
            ctx.shadowColor = c1;
            ctx.shadowBlur = 5 + wave * 7 + nebulaBloom.strength * 8;
            ctx.beginPath();
            ctx.arc(dx, dy, d.r * (0.9 + wave * 0.38 + nebulaBloom.strength * 0.35), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }
    }

    /* 1c. Gravitational Star Absorption & Interactive Vortex Surge (literary.html only) */
    if (IS_LITERARY_SKY && bhSurge.active) {
      bhSurge.elapsed += dt;
      if (bhSurge.elapsed >= bhSurge.duration) {
        bhSurge.active = false;
        bhSurge.strength = 0;
        const bhBox = document.getElementById('literary-blackhole');
        if (bhBox) bhBox.classList.remove('is-surging');
      } else {
        const u = bhSurge.elapsed / bhSurge.duration;
        // Fast ramp-up, strong sustained gravitational hold, smooth elastic release
        const rampIn = Math.min(u / 0.12, 1);
        const rampOut = u > 0.72 ? Math.max(0, 1 - (u - 0.72) / 0.28) : 1;
        bhSurge.strength = rampIn * rampOut;
      }
    } else {
      bhSurge.strength = 0;
    }

    if (IS_LITERARY_SKY && blackHoleStars.length) {
      const bhEl = document.getElementById('literary-blackhole');
      if (bhEl) {
        const bhTarget = bhEl.querySelector('.lit-bh-img') || bhEl;
        const bhRect = bhTarget.getBoundingClientRect();
        const bhPt = getCanvasPoint(bhRect.left + bhRect.width * 0.5, bhRect.top + bhRect.height * 0.5);
        bhSurge.bx = bhPt.x;
        bhSurge.by = bhPt.y;
        if (bhRect.bottom > -40 && bhRect.top < ch + 80) {
          const bx = bhSurge.bx;
          const by = bhSurge.by;
          const maxPullR = Math.max(bhRect.width * (0.58 + bhSurge.strength * 0.28), isMobileFrame ? 175 : 270);
          const horizonR = bhRect.width * 0.135;

          // Subtle luminous gravitational wave ring during surge
          if (bhSurge.strength > 0.04) {
            const wavePhase = (bhSurge.elapsed * 1.15) % 1;
            const waveR = horizonR + (1 - wavePhase) * maxPullR * 1.15;
            ctx.save();
            ctx.strokeStyle = `rgba(176, 208, 255, ${(bhSurge.strength * Math.sin(wavePhase * Math.PI) * 0.34).toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.ellipse(bx, by, waveR, waveR * 0.44, -0.28, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          }

          const surgeMult = 1 + bhSurge.strength * 2.8;
          for (let i = 0; i < blackHoleStars.length; i++) {
            const p = blackHoleStars[i];
            if (!prefersReduced) {
              // Angular velocity accelerates near the event horizon (Keplerian swirl!)
              const speedBoost = (1 + (1 - p.radius) * 2.4) * surgeMult;
              p.angle += p.angSpeed * speedBoost * dt;
              p.radius -= p.inwardSpeed * (0.75 + (1 - p.radius) * 1.45) * surgeMult * dt;
              if (p.radius <= 0.16) {
                p.radius = 0.88 + Math.random() * 0.28;
                p.angle = Math.random() * Math.PI * 2;
              }
            }
            const rPx = horizonR + p.radius * (maxPullR - horizonR);
            // Tilted orbital ellipse matching the black hole accretion disk angle (~ -18 deg)
            const ox = Math.cos(p.angle) * rPx;
            const oy = Math.sin(p.angle) * rPx * p.tilt;
            const tiltRad = -0.28;
            const px = bx + ox * Math.cos(tiltRad) - oy * Math.sin(tiltRad);
            const py = by + ox * Math.sin(tiltRad) + oy * Math.cos(tiltRad);

            // Fade smoothly in at outer edge and vanish right as star crosses the event horizon
            const outerFade = Math.min(Math.max((1.12 - p.radius) / 0.25, 0), 1);
            const innerFade = Math.min(Math.max((p.radius - 0.16) / 0.12, 0), 1);
            const dim = textDimFactor(px, py, 20, 0.22);
            const pa = 0.82 * outerFade * innerFade * dim;
            if (pa <= 0.02) continue;

            // Slight luminous streak tangent to orbit as star falls inward
            const prevAng = p.angle - (0.06 + (1 - p.radius) * 0.14);
            const prevR = rPx + 4;
            const pox = Math.cos(prevAng) * prevR;
            const poy = Math.sin(prevAng) * prevR * p.tilt;
            const ppx = bx + pox * Math.cos(tiltRad) - poy * Math.sin(tiltRad);
            const ppy = by + pox * Math.sin(tiltRad) + poy * Math.cos(tiltRad);

            const col = p.gold ? '#ebd08c' : '#cde0ff';
            ctx.save();
            ctx.globalAlpha = pa * 0.65;
            ctx.strokeStyle = col;
            ctx.lineWidth = Math.max(0.55, p.r * 0.65);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(ppx, ppy);
            ctx.lineTo(px, py);
            ctx.stroke();

            ctx.globalAlpha = pa;
            ctx.fillStyle = p.gold ? '#fff4d6' : '#eef5ff';
            ctx.shadowColor = col;
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.arc(px, py, p.r * (0.65 + innerFade * 0.45), 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }
    }

    /* 2. Zero-Gravity Multi-Tone Stars (~105) with Inertial Layered Mouse Parallax */
    if (!prefersReduced && !isMobileFrame) {
      const targetPx = pointer.active ? ((pointer.x / Math.max(cw, 1)) - 0.5) * -28 : 0;
      const targetPy = pointer.active ? ((pointer.y / Math.max(ch, 1)) - 0.5) * -22 : 0;
      const ease = Math.min(1, dt * 3.4);
      skyParallax.x += (targetPx - skyParallax.x) * ease;
      skyParallax.y += (targetPy - skyParallax.y) * ease;
    } else {
      skyParallax.x *= 0.9;
      skyParallax.y *= 0.9;
    }

    const starInteractR = interactRadius * 1.18;
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const depth = s.depth || 0.75;
      const rx = s.x + skyParallax.x * depth;
      const ry = s.y + skyParallax.y * depth;

      if (pointer.active) {
        const dx = rx - pointer.x;
        const dy = ry - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < starInteractR && dist > 0.5) {
          const proximity = 1 - dist / starInteractR;
          const force = proximity * 38 * depth * (1 + pointer.impulse * 0.45);
          s.vx += (dx / dist) * force * dt + pointer.vx * 0.035 * proximity * depth;
          s.vy += (dy / dist) * force * dt + pointer.vy * 0.035 * proximity * depth;
          s.energy = Math.min(1, s.energy + proximity * 0.42);
        }
        const cd = constPtr.ready ? Math.hypot(rx - constPtr.x, ry - constPtr.y) : dist;
        if (cd < constellationR) nearCandidates.push({ node: { x: rx, y: ry }, dist: cd });
      }
  
      if (!prefersReduced) {
        if (IS_RESEARCH_SKY && nebulaBloom.strength > 0.01) {
          const ndx = s.x - nebulaBloom.bx;
          const ndy = s.y - nebulaBloom.by;
          const ndist = Math.hypot(ndx, ndy);
          const waveR = 32 + (1 - Math.pow(1 - Math.min(nebulaBloom.elapsed / (nebulaBloom.duration * 0.88), 1), 2.2)) * Math.hypot(cw, ch) * 1.05;
          if (Math.abs(ndist - waveR) < 110 && ndist > 4) {
            const band = 1 - Math.abs(ndist - waveR) / 110;
            s.vx += (ndx / ndist) * band * 120 * dt;
            s.vy += (ndy / ndist) * band * 120 * dt;
            s.energy = Math.min(1, s.energy + band * 0.72);
          }
        }
        if (IS_LITERARY_SKY && bhSurge.strength > 0.01) {
          const bdx = bhSurge.bx - s.x;
          const bdy = bhSurge.by - s.y;
          const bdist = Math.hypot(bdx, bdy);
          const pullR = Math.max(cw, ch) * 0.92;
          if (bdist < pullR && bdist > 10) {
            const prox = 1 - bdist / pullR;
            const pull = (140 + prox * 360) * bhSurge.strength * dt;
            const swirl = (75 + prox * 190) * bhSurge.strength * dt;
            const nx = bdx / bdist, ny = bdy / bdist;
            s.vx += nx * pull - ny * swirl;
            s.vy += ny * pull + nx * swirl;
            s.energy = Math.min(1, s.energy + prox * 0.35 * bhSurge.strength);
          } else if (bdist <= 26) {
            // Sucked past event horizon: respawn at outer edge of sky
            const edge = Math.floor(Math.random() * 4);
            if (edge === 0) { s.x = Math.random() * cw; s.y = -12; }
            else if (edge === 1) { s.x = cw + 12; s.y = Math.random() * ch; }
            else if (edge === 2) { s.x = Math.random() * cw; s.y = ch + 12; }
            else { s.x = -12; s.y = Math.random() * ch; }
            s.vx *= 0.2; s.vy *= 0.2;
          }
        }
        s.vx *= 0.988;
        s.vy *= 0.988;
        const spd = Math.hypot(s.vx, s.vy);
        if (spd < s.baseSpeed * 0.7) {
          s.vx += Math.cos(t * 0.22 + s.phase) * 0.08;
          s.vy += Math.sin(t * 0.19 + s.phase) * 0.08;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.energy *= 0.955;
        if (s.x < -28) s.x = cw + 28;
        if (s.x > cw + 28) s.x = -28;
        if (s.y < -28) s.y = ch + 28;
        if (s.y > ch + 28) s.y = -28;
      }

      const drawX = s.x + skyParallax.x * depth;
      const drawY = s.y + skyParallax.y * depth;
      const heroBoost = scrollRatio < 0.26 ? (1 + (1 - scrollRatio / 0.26) * 0.28) : 1;
      let a = (s.alpha * (0.72 + Math.sin(t * 1.15 + s.phase) * 0.28) + s.energy * 0.45) * heroBoost;
      a *= textDimFactor(drawX, drawY, 16, s.sparkle ? 0.38 : 0.54);
      a = Math.min(a, 1);
      const starColor = s.energy > 0.18
        ? (IS_RESEARCH_SKY && nebulaBloom.paletteIdx > 0 ? activeNebPal.colors[1] : '#f5dfa2')
        : s.color;
  
      const kind = s.kind || 'dot';
      const boostR = s.r * (1 + s.energy * 0.38);
      if (kind === 'glint') {
        drawFourPointStar(ctx, drawX, drawY, boostR * 2.5, starColor, Math.min(1, a * 0.96));
      } else if (kind === 'sixray') {
        drawSixRayStar(ctx, drawX, drawY, boostR * 2.6, starColor, Math.min(1, a * 0.95));
      } else if (kind === 'orb') {
        drawOrbStar(ctx, drawX, drawY, boostR * 1.15, starColor, Math.min(1, a * 0.95));
      } else {
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = starColor;
        if ((scrollRatio < 0.26 && s.r > 1.1) || s.energy > 0.10) {
          ctx.shadowColor = s.energy > 0.10 ? '#ebd08c' : s.color;
          ctx.shadowBlur = s.energy > 0.10 ? (9 + s.energy * 11) : 5;
        }
        ctx.beginPath();
        ctx.arc(drawX, drawY, boostR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  
    /* 3. Zero-Gravity Velvety Spring-Parting Literary Glyphs (~90) */
    for (let i = 0; i < glyphs.length; i++) {
      const g = glyphs[i];
      const tx = g.anchorX + Math.sin(t * g.driftFreqX + g.phase) * 28 + Math.cos(t * 0.13 + g.phase * 1.7) * 10;
      const ty = g.anchorY + Math.cos(t * g.driftFreqY + g.phase) * 28 + Math.sin(t * 0.12 + g.phase * 1.5) * 10;
  
      if (pointer.active) {
        const dx = g.x - pointer.x;
        const dy = g.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < interactRadius && dist > 0.1) {
          const force = (1 - dist / interactRadius) * (STATE.activeRealm === 'digital' ? 2.1 : 1.45) * (1 + pointer.impulse);
          g.vx += (dx / dist) * force;
          g.vy += (dy / dist) * force;
          g.vRot += (Math.sin(g.phase) >= 0 ? 1 : -1) * (1 - dist / interactRadius) * 0.008;
          g.energy = Math.min(1, g.energy + (1 - dist / interactRadius) * 0.4);
        }
        if (dist < constellationR) nearCandidates.push({ node: g, dist });
      }
  
      let gBhScale = 1;
      let gBhAlpha = 1;
      if (!prefersReduced) {
        if (IS_LITERARY_SKY && bhSurge.strength > 0.01) {
          const bdx = bhSurge.bx - g.x;
          const bdy = bhSurge.by - g.y;
          const bdist = Math.hypot(bdx, bdy);
          const pullR = Math.max(cw, ch) * 0.96;
          if (bdist < pullR && bdist > 6) {
            const prox = 1 - bdist / pullR;
            const nx = bdx / bdist, ny = bdy / bdist;
            const pull = (0.75 + prox * 2.55) * bhSurge.strength;
            const swirl = (0.45 + prox * 1.45) * bhSurge.strength;
            g.vx += nx * pull - ny * swirl;
            g.vy += ny * pull + nx * swirl;
            g.vRot += (0.04 + prox * 0.14) * bhSurge.strength;
            g.energy = Math.min(1, g.energy + prox * 0.35 * bhSurge.strength);
          }
          if (bdist < 175) {
            const near = Math.max(0, bdist / 175);
            gBhScale = 0.28 + near * 0.72;
            gBhAlpha = Math.max(0.08, near);
          }
        }
        const effSpring = (IS_LITERARY_SKY && bhSurge.strength > 0.05) ? springK * (1 - bhSurge.strength * 0.82) : springK;
        g.vx = (g.vx + (tx - g.x) * effSpring) * damping;
        g.vy = (g.vy + (ty - g.y) * effSpring) * damping;
        g.x += g.vx;
        g.y += g.vy;
        g.rotOffset = (g.rotOffset + g.vRot) * 0.96;
        g.vRot *= 0.94;
        g.energy *= 0.96;
      }
  
      const rot = g.baseRot + Math.sin(t * 0.22 + g.phase) * 0.24 + g.rotOffset;
      let a = g.alpha * (0.76 + Math.sin(t * 0.8 + g.phase) * 0.24) + g.energy * 0.26;
      const typingNow = IS_CONTACT_SKY && document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA');
      const gDim = textDimFactor(g.x, g.y, isMobileFrame ? 36 : 28, typingNow ? 0.04 : (g.isSection ? 0.05 : 0.10));
      a *= gDim * (isMobileFrame ? 0.72 : 0.88);
      a = Math.min(a, 0.96);
  
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(rot);
      if (gBhScale < 0.99) ctx.scale(gBhScale, gBhScale);
      ctx.font = `${g.italic ? 'italic ' : ''}400 ${g.size}px "Cormorant Garamond", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = a * gBhAlpha;
      ctx.fillStyle = g.color;
      if ((g.energy > 0.2 || g.isSection) && gDim > 0.55) {
        ctx.shadowColor = g.color;
        ctx.shadowBlur = 9 * gDim;
      }
      ctx.fillText(g.char, 0, 0);
      ctx.restore();
    }
  
    /* 4. Balanced 4-Quadrant Sky Emblems — IDENTICAL Physics & Constellation Eligibility */
    emblems.forEach(e => {
      const isFocusedTypewriter = IS_CONTACT_SKY && e.type === 'typewriter' && e.gold && typewriterFocus.active > 0 && typewriterFocus.hasTarget;
      const tx = isFocusedTypewriter
        ? typewriterFocus.tx
        : e.homeX + Math.sin(t * e.driftFreqX + e.phase) * e.ampX;
      const ty = isFocusedTypewriter
        ? typewriterFocus.ty
        : e.homeY + Math.cos(t * e.driftFreqY + e.phase) * e.ampY;
  
      const isGroundedVolcano = (IS_RESEARCH_SKY && e.type === 'volcano') || isFocusedTypewriter;
      if (pointer.active && !isGroundedVolcano) {
        const dx = e.x - pointer.x;
        const dy = e.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < interactRadius && dist > 0.1) {
          const force = (1 - dist / interactRadius) * (STATE.activeRealm === 'digital' ? 2.1 : 1.45) * (1 + pointer.impulse);
          e.vx += (dx / dist) * force;
          e.vy += (dy / dist) * force;
          e.vAngle += (Math.sin(e.phase) >= 0 ? 1 : -1) * (1 - dist / interactRadius) * 0.008;
          e.energy = Math.min(1, e.energy + (1 - dist / interactRadius) * 0.4);
        }
        if (dist < constellationR) nearCandidates.push({ node: e, dist });
      }
  
      let eBhScale = 1;
      let eBhAlpha = 1;
      if (!prefersReduced) {
        if (isFocusedTypewriter) {
          // Smooth direct glide right beside the active field (no downward dip or spring bounce)
          const glide = Math.min(1, dt * 4.5);
          e.x += (tx - e.x) * glide;
          e.y += (ty - e.y) * glide;
          e.vx = 0;
          e.vy = 0;
          e.rotOffset *= 0.9;
          e.vAngle = 0;
          e.energy = Math.min(1, e.energy + dt * 1.5);
        } else {
          if (IS_LITERARY_SKY && bhSurge.strength > 0.01) {
            const bdx = bhSurge.bx - e.x;
            const bdy = bhSurge.by - e.y;
            const bdist = Math.hypot(bdx, bdy);
            const pullR = Math.max(cw, ch) * 0.98;
            if (bdist < pullR && bdist > 8) {
              const prox = 1 - bdist / pullR;
              const nx = bdx / bdist, ny = bdy / bdist;
              const pull = (0.85 + prox * 2.65) * bhSurge.strength;
              const swirl = (0.50 + prox * 1.55) * bhSurge.strength;
              e.vx += nx * pull - ny * swirl;
              e.vy += ny * pull + nx * swirl;
              e.vAngle += (0.045 + prox * 0.14) * bhSurge.strength;
              e.energy = Math.min(1, e.energy + prox * 0.4 * bhSurge.strength);
            }
            if (bdist < 185) {
              const near = Math.max(0, bdist / 185);
              eBhScale = 0.26 + near * 0.74;
              eBhAlpha = Math.max(0.08, near);
            }
          }
          const effSpring = (IS_LITERARY_SKY && bhSurge.strength > 0.05) ? springK * (1 - bhSurge.strength * 0.84) : springK;
          e.vx = (e.vx + (tx - e.x) * effSpring) * damping;
          e.vy = (e.vy + (ty - e.y) * effSpring) * damping;
          e.x += e.vx;
          e.y += e.vy;
          e.rotOffset = (e.rotOffset + e.vAngle) * 0.96;
          e.vAngle *= 0.94;
          e.energy *= 0.96;
        }
      }
  
      const matched =
        (STATE.activeRealm === 'literary' && (e.type === 'feather' || e.type === 'section')) ||
        (STATE.activeRealm === 'digital' && (e.type === 'gamepad' || e.type === 'gba'));
  
      let eDim = isFocusedTypewriter ? 0.96 : textDimFactor(e.x, e.y, isMobileFrame ? 44 : 38, isMobileFrame ? 0.05 : 0.08);
      if (isFocusedTypewriter && isMobileFrame) {
        const activeInp = document.activeElement;
        if (activeInp && (activeInp.tagName === 'INPUT' || activeInp.tagName === 'TEXTAREA')) {
          const ar = activeInp.getBoundingClientRect();
          if (e.x >= ar.left + 8 && e.x <= ar.right - 8 && e.y >= ar.top + 6 && e.y <= ar.bottom - 6) {
            eDim = 0.34;
          }
        }
      }
      const mobileIconQuiet = isFocusedTypewriter ? 0.95 : (isMobileFrame ? 0.62 : 0.78);
      const alpha = Math.min((e.gold ? (goldBalanced ? 0.78 : 0.46) : (goldBalanced ? 0.64 : 0.38)) + (matched ? 0.18 : 0) + e.energy * 0.16 + (isFocusedTypewriter ? 0.16 : 0), 0.96) * eDim * mobileIconQuiet * eBhAlpha;
      const stroke = e.gold ? '#ebd08c' : (IS_LITERARY_SKY ? '#d7e5ff' : (IS_DIGITAL_SKY ? '#9fd9e0' : '#c7bef5'));
      const twBoostScale = isFocusedTypewriter ? (isMobileFrame ? 1.24 : 1.42) : 1.0;
      const sc = e.scale * twBoostScale * (matched ? (e.type === 'gba' || e.type === 'gamepad' ? 1.12 + Math.sin(t * 3.8) * 0.04 : 1.1) : 1.0) * eBhScale;
      const angle = e.baseAngle + Math.sin(t * 0.42 + e.phase) * 0.08 + e.rotOffset;
  
      if (e.type === 'feather') drawFeather(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'featherPlume') drawFeatherPlume(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'featherSlender') drawFeatherSlender(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'featherDown') drawFeatherDown(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'goldCloud') drawGoldCloud(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'twinRings') drawTwinRings(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'featherCurve') drawFeatherCurve(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'archangelWings') drawArchangelWings(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'archangelWingsFolded') drawArchangelWingsFolded(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'seraphWingsTall') drawSeraphWingsTall(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'archangelWingsWide') drawArchangelWingsWide(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'letter') drawLetter(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'typewriter') drawTypewriter(ctx, e.x, e.y, angle, sc, stroke, alpha, t + typewriterPhase);
      else if (e.type === 'inkQuill') drawInkQuill(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'mailbox') drawMailbox(ctx, e.x, e.y, angle, sc, stroke, alpha, t);
      else if (e.type === 'gamepad') drawGamepad(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'gba') drawGBA(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'voluta') drawVoluta(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'calli') drawCalli(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'quetzalhead') drawQuetzalHead(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'pyramid') drawPyramid(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'elote') drawElote(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'monarch') drawMonarch(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'volcano') {
        lastVolcanoPos.x = e.x;
        lastVolcanoPos.y = e.y;
        if (volcanoBtnEl) {
          volcanoBtnEl.style.left = `${e.x.toFixed(1)}px`;
          volcanoBtnEl.style.top = `${e.y.toFixed(1)}px`;
        }
        const vAlpha = Math.min(0.98, alpha + volcanoErupt * 0.28);
        drawVolcano(ctx, e.x, e.y, angle, sc, stroke, vAlpha, t + volcanoErupt * 2.4, volcanoErupt);
      }
      else if (e.type === 'mudkip') drawMudkip(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'gamingChair') drawGamingChair(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'rgbKeyboard') drawRgbKeyboard(ctx, e.x, e.y, angle, sc, stroke, alpha, t);
      else if (e.type === 'headphones') drawHeadphones(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'mic') drawMic(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'cordillera') drawCordillera(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'book') drawOpenBook(ctx, e.x, e.y, angle, sc * 0.72, alpha);
      else {
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.rotate(e.rotOffset);
        ctx.font = `400 ${Math.round(22 * sc)}px "Cormorant Garamond", Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = stroke;
        ctx.shadowColor = stroke;
        ctx.shadowBlur = 10;
        ctx.globalAlpha = alpha;
        ctx.fillText('\u00a7', 0, 0);
        ctx.restore();
      }
    });
  
    /* 5. INTERMEDIATE Constellations (desktop: 10/12/115px, mobile: 6/5/95px) */
    if (nearCandidates.length > 1) {
      nearCandidates.sort((a, b) => a.dist - b.dist);
      const poolCap = isMobileFrame ? 6 : 10;
      const maxLines = isMobileFrame ? 5 : 12;
      const maxDist = isMobileFrame ? 116 : 142;
      const pool = nearCandidates.slice(0, poolCap);
      const deg = new Array(pool.length).fill(0);
      let totalDrawn = 0;
  
      ctx.save();
      ctx.lineWidth = 0.72;
      const connectedNodes = new Set();
      for (let i = 0; i < pool.length && totalDrawn < maxLines; i++) {
        for (let j = i + 1; j < pool.length && totalDrawn < maxLines; j++) {
          if (deg[i] >= 2 || deg[j] >= 2) continue;
          const aN = pool[i].node;
          const bN = pool[j].node;
          const d = Math.hypot(aN.x - bN.x, aN.y - bN.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.36;
            const grad = ctx.createLinearGradient(aN.x, aN.y, bN.x, bN.y);
            if (totalDrawn % 2 === 0) {
              grad.addColorStop(0, `rgba(235, 208, 140, ${(alpha * 1.15).toFixed(3)})`);
              grad.addColorStop(1, `rgba(199, 214, 246, ${(alpha * 0.75).toFixed(3)})`);
            } else {
              grad.addColorStop(0, `rgba(218, 204, 245, ${(alpha * 0.95).toFixed(3)})`);
              grad.addColorStop(1, `rgba(235, 208, 140, ${(alpha * 1.1).toFixed(3)})`);
            }
            ctx.strokeStyle = grad;
            ctx.beginPath();
            ctx.moveTo(aN.x, aN.y);
            ctx.lineTo(bN.x, bN.y);
            ctx.stroke();
            connectedNodes.add(aN);
            connectedNodes.add(bN);
            deg[i]++;
            deg[j]++;
            totalDrawn++;
          }
        }
      }
      // Subtle luminous pinpoints on connected constellation nodes
      connectedNodes.forEach(n => {
        ctx.fillStyle = 'rgba(245, 223, 162, 0.55)';
        ctx.shadowColor = '#ebd08c';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.35, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }
  
    /* 6. Small Silent Guiding Star (mid-left horizon) */
    const gStarY = (GUIDING_STAR.ny * ch) - scrollRatio * 42;
    const gPulse = 0.85 + Math.sin(t * 1.4) * 0.15;
    const gStarX = GUIDING_STAR.nx * cw;
    const gStarDim = textDimFactor(gStarX, gStarY, 24, 0.20);
    drawFourPointStar(ctx, gStarX, gStarY, (isMobileFrame ? 4.8 : 6) * gPulse, '#ebd08c', (goldBalanced ? 0.82 : 0.48) * gPulse * gStarDim);
  
    /* 7. Single Open Golden Book near Research Conservatory (scroll > 0.52, unified physics) */
    const bookReveal = Math.min(Math.max((scrollRatio - 0.52) / 0.14, 0), 1);
    if (bookReveal > 0.01 && !IS_LITERARY_SKY && !IS_CONTACT_SKY && !IS_DIGITAL_SKY && !IS_GAME_SKY) {
      const btx = openBook.nx * cw + Math.sin(t * 0.24 + openBook.phase) * 14;
      const bty = openBook.ny * ch + Math.cos(t * 0.20 + openBook.phase) * 12;
      if (pointer.active) {
        const dx = openBook.x - pointer.x;
        const dy = openBook.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < interactRadius && dist > 0.1) {
          const force = (1 - dist / interactRadius) * 1.4 * (1 + pointer.impulse);
          openBook.vx += (dx / dist) * force;
          openBook.vy += (dy / dist) * force;
          openBook.vAngle += (1 - dist / interactRadius) * 0.006;
          openBook.energy = Math.min(1, openBook.energy + (1 - dist / interactRadius) * 0.4);
        }
      }
      if (!prefersReduced) {
        openBook.vx = (openBook.vx + (btx - openBook.x) * springK) * damping;
        openBook.vy = (openBook.vy + (bty - openBook.y) * springK) * damping;
        openBook.x += openBook.vx;
        openBook.y += openBook.vy;
        openBook.rotOffset = (openBook.rotOffset + openBook.vAngle) * 0.96;
        openBook.vAngle *= 0.94;
        openBook.energy *= 0.96;
      }
      const isRes = STATE.activeRealm === 'research';
      drawOpenBook(
        ctx,
        openBook.x,
        openBook.y,
        -0.06 + Math.sin(t * 0.35) * 0.05 + openBook.rotOffset,
        (isRes ? 1.18 : 1.04) * (isMobileFrame ? 0.8 : 1.0),
        Math.min(((goldBalanced ? 0.86 : 0.52) + (isRes ? 0.16 : 0) + openBook.energy * 0.16), 0.98) * bookReveal * textDimFactor(openBook.x, openBook.y, 28, 0.18)
      );
    }
  
    /* 8. Research sky: cohesive migrating monarch flock (bottom-left to top-right); index & contact: classic pterodactyl */
    if (IS_RESEARCH_SKY) {
      if (!prefersReduced) {
        monarchMigration.progress += (dt / monarchMigration.duration) * (1 + monarchBoost * 4.2);
        if (monarchMigration.progress > 1.18) {
          monarchMigration.progress = -0.18;
          monarchMigration.baseLaneX = 0.24 + Math.random() * 0.50;
        }
      }
      const p = monarchMigration.progress;
      // Shared flock center gliding gently upward & slightly diagonally
      const cx = cw * monarchMigration.baseLaneX + (p - 0.5) * (isMobileFrame ? 90 : 180) + Math.sin(t * 0.45) * 18;
      const cy = (1.14 - p * 1.28) * ch;
      lastMonarchCenter.x = cx;
      lastMonarchCenter.y = cy;
      if (monarchBoost > 0.1 && Math.random() < 0.42) {
        sparks.push({
          char: '·',
          color: '#ebd08c',
          x: cx + (Math.random() - 0.5) * 48,
          y: cy + (Math.random() - 0.5) * 32,
          vx: (Math.random() - 0.5) * 16,
          vy: 12 + Math.random() * 14,
          size: 11 + Math.random() * 4,
          life: 0.9,
          decay: 1.05
        });
      }

      const activeFlock = isMobileFrame ? monarchFlock.slice(0, 3) : monarchFlock;
      for (let i = 0; i < activeFlock.length; i++) {
        const m = activeFlock[i];
        const mx = cx + m.dx * (isMobileFrame ? 0.72 : 1.0) + Math.sin(t * 0.95 + m.phase) * 7;
        const my = cy + m.dy * (isMobileFrame ? 0.72 : 1.0) + Math.cos(t * 0.85 + m.phase) * 6;
        const flap = t * 6.0 + m.phase;
        const glideAngle = Math.sin(t * 0.95 + m.phase) * 0.12 + 0.18;
        const dim = textDimFactor(mx, my, 52, 0.06);
        const mAlpha = (goldBalanced ? 0.48 : 0.34) * dim;
        if (mAlpha > 0.015) {
          drawMigratingMonarch(ctx, mx, my, glideAngle, flap, m.scale * (isMobileFrame ? 0.74 : 1.0), mAlpha);
        }
      }

    } else if (IS_LITERARY_SKY) {
      const activeFalling = isMobileFrame ? fallingFeathers.slice(0, 4) : fallingFeathers;
      for (let i = 0; i < activeFalling.length; i++) {
        const ff = activeFalling[i];
        if (!prefersReduced) {
          ff.progress += dt / ff.duration;
          if (ff.progress > 1.16) {
            ff.progress = -0.14 - Math.random() * 0.22;
            ff.laneX = 0.10 + Math.random() * 0.80;
          }
        }
        if (ff.progress < -0.08 || ff.progress > 1.08) continue;
        const fx = cw * ff.laneX + Math.sin(t * ff.swayFreq + ff.phase) * (isMobileFrame ? ff.swayAmp * 0.65 : ff.swayAmp);
        const fy = ff.progress * ch;
        const swayTilt = Math.cos(t * ff.swayFreq + ff.phase) * (ff.kind.startsWith('wings') ? 0.14 : 0.34);
        const edgeFade = Math.min(Math.max((ff.progress + 0.06) / 0.14, 0), 1) * Math.min(Math.max((1.06 - ff.progress) / 0.14, 0), 1);
        const dim = textDimFactor(fx, fy, 44, 0.05);
        const fAlpha = (isMobileFrame ? 0.34 : 0.46) * edgeFade * dim;
        if (fAlpha > 0.015) {
          const fStroke = ff.gold ? '#ebd08c' : '#d7e5ff';
          const fScale = ff.scale * (isMobileFrame ? 0.76 : 0.96);
          if (ff.kind === 'plume') drawFeatherPlume(ctx, fx, fy, swayTilt, fScale, fStroke, fAlpha);
          else if (ff.kind === 'curve') drawFeatherCurve(ctx, fx, fy, swayTilt - 0.2, fScale, fStroke, fAlpha);
          else if (ff.kind === 'down') drawFeatherDown(ctx, fx, fy, swayTilt + 0.1, fScale, fStroke, fAlpha);
          else if (ff.kind === 'wingsOpen') drawArchangelWings(ctx, fx, fy, swayTilt, fScale, fStroke, fAlpha * 0.92);
          else if (ff.kind === 'wingsFold') drawArchangelWingsFolded(ctx, fx, fy, swayTilt, fScale, fStroke, fAlpha * 0.92);
          else if (ff.kind === 'wingsWide') drawArchangelWingsWide(ctx, fx, fy, swayTilt, fScale, fStroke, fAlpha * 0.92);
          else drawFeatherSlender(ctx, fx, fy, swayTilt + 0.15, fScale, fStroke, fAlpha);
        }
      }
    } else if (IS_DIGITAL_SKY) {
      // Option 1: Pixelated Arcade Glitch shockwave expanding across the sky
      if (arcadePulse.active) {
        arcadePulse.elapsed += dt;
        if (arcadePulse.elapsed >= arcadePulse.duration) {
          arcadePulse.active = false;
        } else {
          const u = arcadePulse.elapsed / arcadePulse.duration;
          const apal = ARCADE_PALETTES[arcadePulse.paletteIdx % ARCADE_PALETTES.length];
          const maxDiag = Math.hypot(cw, ch) * 1.02;
          [0, 0.16].forEach((off, idx) => {
            const w = u - off;
            if (w <= 0 || w >= 0.85) return;
            const easeW = 1 - Math.pow(1 - w / 0.85, 2.0);
            const r = 28 + easeW * maxDiag;
            const a = Math.sin((w / 0.85) * Math.PI) * (idx === 0 ? 0.58 : 0.34);
            ctx.save();
            ctx.strokeStyle = `rgba(${apal.ring}, ${a.toFixed(3)})`;
            ctx.lineWidth = idx === 0 ? 1.8 : 1.0;
            ctx.setLineDash([8, 6]);
            ctx.shadowColor = apal.colors[0];
            ctx.shadowBlur = 14;
            ctx.beginPath();
            ctx.arc(arcadePulse.bx, arcadePulse.by, r, 0, Math.PI * 2);
            ctx.stroke();
            ctx.restore();
          });
        }
      }

      // Falling colorful Tetris tetrominoes raining down when the Ringed Planet is clicked!
      for (let i = tetrisPieces.length - 1; i >= 0; i--) {
        const tp = tetrisPieces[i];
        tp.y += tp.vy * dt;
        tp.x += tp.vx * dt;
        tp.rot += tp.vrot * dt;
        tp.life -= dt * tp.decay;
        if (tp.life <= 0 || tp.y > ch + 70) {
          tetrisPieces.splice(i, 1);
          continue;
        }
        const tDim = textDimFactor(tp.x, tp.y, 26, 0.16);
        const ta = Math.min(0.88, tp.life) * tDim;
        if (ta > 0.02) {
          ctx.save();
          ctx.translate(tp.x, tp.y);
          ctx.rotate(tp.rot);
          ctx.globalAlpha = ta;
          ctx.strokeStyle = tp.color;
          ctx.fillStyle = tp.color;
          ctx.shadowColor = tp.color;
          ctx.shadowBlur = 8;
          ctx.lineWidth = 1.0;
          const sz = tp.cell;
          tp.cells.forEach(([cx0, cy0]) => {
            const bx = (cx0 - 1) * sz;
            const by = (cy0 - 0.5) * sz;
            ctx.globalAlpha = ta * 0.24;
            ctx.fillRect(bx, by, sz - 1.5, sz - 1.5);
            ctx.globalAlpha = ta;
            ctx.strokeRect(bx, by, sz - 1.5, sz - 1.5);
          });
          ctx.restore();
        }
      }

      // Flying Hana & Matilda gliding cheerfully across the Digital Culture Hub sky!
      const activeDogs = isMobileFrame ? flyingDogs.slice(0, 3) : flyingDogs;
      for (let i = 0; i < activeDogs.length; i++) {
        const fd = activeDogs[i];
        if (!prefersReduced) {
          fd.progress += (dt / fd.duration) * (1 + dogBoost * 2.2);
          if (fd.progress > 1.14) {
            fd.progress = -0.14;
            fd.laneY = 0.22 + Math.random() * 0.62;
          }
        }
        if (!fd.loaded || fd.progress < -0.10 || fd.progress > 1.10) continue;
        const dx = fd.dir === 1 ? fd.progress * cw : (1 - fd.progress) * cw;
        const dy = fd.laneY * ch + Math.sin(t * 0.95 + fd.phase) * (isMobileFrame ? fd.ampY * 0.6 : fd.ampY);
        const edgeFade = Math.min(Math.max((fd.progress + 0.08) / 0.14, 0), 1) * Math.min(Math.max((1.08 - fd.progress) / 0.14, 0), 1);
        const dim = textDimFactor(dx, dy, 48, 0.14);
        const dAlpha = (isMobileFrame ? 0.62 : 0.78) * edgeFade * dim;
        if (dAlpha > 0.02) {
          const drawSize = fd.size * (isMobileFrame ? 0.74 : 1.0);
          const ratio = fd.img.naturalHeight / Math.max(fd.img.naturalWidth, 1);
          const dw = drawSize;
          const dh = drawSize * ratio;
          ctx.save();
          ctx.translate(dx, dy);
          ctx.rotate(fd.tilt + Math.sin(t * 1.15 + fd.phase) * 0.07);
          ctx.globalAlpha = dAlpha;
          ctx.shadowColor = 'rgba(159, 217, 224, 0.35)';
          ctx.shadowBlur = 10;
          ctx.drawImage(fd.img, -dw * 0.5, -dh * 0.5, dw, dh);
          ctx.restore();
        }
      }
    } else if (!IS_CONTACT_SKY && !IS_GAME_SKY) {
      const pteroReveal = Math.min(Math.max((scrollRatio - 0.22) / 0.14, 0), 1);
      if (!prefersReduced) {
        ptero.progress += dt / ptero.duration;
        if (ptero.progress > 1.08) { ptero.progress = -0.08; ptero.duration = 46 + Math.random() * 10; }
        ptero.wingPhase += dt * ((Math.PI * 2) / 5.2);
      }
      ptero.dipVel += (0 - ptero.dipOffset) * 4.6 * dt;
      ptero.dipVel *= 0.88;
      ptero.dipOffset += ptero.dipVel * dt;
      if (pteroReveal > 0.01) {
        const px = ptero.progress * cw;
        const py = ch * 0.72 + Math.sin(t * 0.36) * 9 + ptero.dipOffset;
        const pAlpha = (goldBalanced ? 0.68 : 0.4) * pteroReveal * textDimFactor(px, py, 24, 0.24);
        if (isMobileFrame) {
          ctx.save();
          ctx.translate(px, py);
          ctx.scale(0.8, 0.8);
          drawPterodactyl(ctx, 0, 0, ptero.wingPhase, pAlpha);
          ctx.restore();
        } else {
          drawPterodactyl(ctx, px, py, ptero.wingPhase, pAlpha);
        }
      }
    }
  
    /* 9. Multi-Tone Shooting Stars Array */
    if (!prefersReduced) {
      nextAutoMeteor -= dt;
      if (nextAutoMeteor <= 0) {
        spawnShootingStar();
        nextAutoMeteor = 26 + Math.random() * 22;
      }
    }
  
    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const m = shootingStars[i];
      m.elapsed += dt;
      const u = m.elapsed / m.duration;
      if (u >= 1) { shootingStars.splice(i, 1); continue; }
      const ease = 1 - Math.pow(1 - u, 1.9);
      const hx = lerp(m.startX, m.endX, ease);
      const hy = lerp(m.startY, m.endY, ease);
      const tu = Math.max(0, ease - 0.3);
      const tx = lerp(m.startX, m.endX, tu);
      const ty = lerp(m.startY, m.endY, tu);
      const env = Math.sin(u * Math.PI);
  
      m.shedTimer -= dt;
      if (m.shedTimer <= 0) {
        m.shedTimer = 0.08;
        sparks.push({
          char: '\u00b7',
          color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
          x: hx + (Math.random() - 0.5) * 6,
          y: hy + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 16,
          vy: (Math.random() - 0.5) * 16,
          size: 10 + Math.random() * 4,
          life: 0.9,
          decay: 0.95
        });
      }
  
      ctx.save();
      const grad = ctx.createLinearGradient(hx, hy, tx, ty);
      grad.addColorStop(0.0, `rgba(255, 252, 245, ${(env * 0.98).toFixed(3)})`);
      grad.addColorStop(0.22, `rgba(235, 208, 140, ${(env * 0.85).toFixed(3)})`);
      grad.addColorStop(0.55, `rgba(232, 184, 203, ${(env * 0.48).toFixed(3)})`);
      grad.addColorStop(0.82, `rgba(188, 210, 245, ${(env * 0.24).toFixed(3)})`);
      grad.addColorStop(1.0, 'rgba(188, 210, 245, 0)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(tx, ty);
      ctx.stroke();
  
      ctx.fillStyle = `rgba(255, 252, 245, ${env.toFixed(3)})`;
      ctx.shadowColor = 'rgba(235, 208, 140, 0.95)';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(hx, hy, 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  
    /* 10. Footprints & Weightless Sparks */
    for (let i = footprints.length - 1; i >= 0; i--) {
      footprints[i].life -= dt * 0.42;
      if (footprints[i].life <= 0) footprints.splice(i, 1);
      else drawFootprint(ctx, footprints[i]);
    }
  
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.vx *= 0.96;
      sp.vy *= 0.96;
      sp.life -= dt * sp.decay;
      if (sp.life <= 0) sparks.splice(i, 1);
      else {
        ctx.save();
        ctx.font = `italic 400 ${sp.size}px "Cormorant Garamond", Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = sp.color;
        ctx.shadowColor = sp.color;
        ctx.shadowBlur = 8;
        ctx.globalAlpha = Math.max(0, sp.life);
        ctx.fillText(sp.char, sp.x, sp.y);
        ctx.restore();
      }
    }
  
    for (let i = sentLetters.length - 1; i >= 0; i--) {
      const sl = sentLetters[i];
      sl.elapsed += dt;
      const u = sl.elapsed / sl.duration;
      if (u >= 1) { sentLetters.splice(i, 1); continue; }
      const ease = u * u * (3 - 2 * u);
      const sx = lerp(sl.startX, sl.endX, ease) + Math.sin(u * Math.PI * 2) * 18;
      const sy = lerp(sl.startY, sl.endY, ease);
      const sAngle = -0.22 + Math.sin(u * Math.PI * 2) * 0.14;
      const sAlpha = Math.sin(u * Math.PI);
      if (Math.random() < 0.55) {
        sparks.push({
          char: Math.random() < 0.5 ? '✦' : '·',
          color: '#ebd08c',
          x: sx, y: sy + 6,
          vx: (Math.random() - 0.5) * 18,
          vy: 12 + Math.random() * 16,
          size: 10 + Math.random() * 4,
          life: 0.85,
          decay: 1.15
        });
      }
      drawLetter(ctx, sx, sy, sAngle, 1.08 - u * 0.28, '#ebd08c', sAlpha);
    }

    pointer.impulse *= 0.88;
    pointer.vx *= 0.85;
    pointer.vy *= 0.85;
    if (!prefersReduced) requestAnimationFrame(tick);
  }

  /* =======================================================================
     6. AcademicRex CELEBRATION & MARGINALIA NOTES
     ======================================================================= */
  if (rexBtn) rexBtn.addEventListener('click', e => {
    e.stopPropagation();
    if (IS_DIGITAL_SKY) {
      rexBtn.classList.remove('is-driving');
      void rexBtn.offsetWidth;
      rexBtn.classList.add('is-driving');
      clearTimeout(kartTimer);
      kartTimer = setTimeout(() => rexBtn.classList.remove('is-driving'), 7250);
      if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('kart');
    } else {
      rexBtn.classList.remove('trotting');
      void rexBtn.offsetWidth;
      rexBtn.classList.add('trotting');
      if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('rex');
    }
    ptero.dipVel = 26;
  
    const rect = rexBtn.getBoundingClientRect();
    const origin = getCanvasPoint(rect.left + rect.width * 0.3, rect.top + rect.height * 0.3);
    for (let i = 0; i < 12; i++) {
      const ang = Math.PI + (Math.random() - 0.5) * 2.2;
      const spd = 40 + Math.random() * 62;
      sparks.push({
        char: SPARK_GLYPHS[i % SPARK_GLYPHS.length],
        color: SPARK_COLORS[i % SPARK_COLORS.length],
        x: origin.x, y: origin.y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 12 + Math.random() * 6,
        life: 1.0,
        decay: 0.45 + Math.random() * 0.25
      });
    }
  
    if (!IS_LITERARY_SKY) {
      const foot = getCanvasPoint(rect.left + rect.width * 0.5, rect.bottom - 5);
      for (let s = 0; s < 3; s++) {
        footprints.push({ x: foot.x - s * 12, y: foot.y + (s % 2 === 0 ? 0 : 3), life: 1.0 });
      }
    } else {
      // Gentle upward takeoff shimmer under Rex's wings as he flies
      const wingOrigin = getCanvasPoint(rect.left + rect.width * 0.55, rect.top + rect.height * 0.45);
      for (let s = 0; s < 6; s++) {
        sparks.push({
          char: s % 2 === 0 ? '✦' : '·',
          color: s % 2 === 0 ? '#ebd08c' : '#d7e5ff',
          x: wingOrigin.x + (Math.random() - 0.5) * 18,
          y: wingOrigin.y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 28,
          vy: 18 + Math.random() * 28,
          size: 10 + Math.random() * 5,
          life: 1.0,
          decay: 0.42 + Math.random() * 0.2
        });
      }
    }
  
    if (lastSawShootingStar) {
      rexNoteIndex = 0;
      lastSawShootingStar = false;
    } else {
      rexNoteIndex = (rexNoteIndex + 1) % window.SITE_COPY[STATE.currentLang].rexNotes.length;
    }
  
    delete rexNote.dataset.bhPanic;
    delete rexNote.dataset.nebulaNote;
    rexBtn.classList.remove('bh-resisting');
    rexNoteText.textContent = window.SITE_COPY[STATE.currentLang].rexNotes[rexNoteIndex];
    rexNote.classList.add('open');
        lastRexNoteOpenAt = performance.now();
    rexBtn.setAttribute('aria-expanded', 'true');
    clearTimeout(rexNoteTimer);
    rexNoteTimer = setTimeout(() => {
      rexNote.classList.remove('open');
      rexBtn.setAttribute('aria-expanded', 'false');
    }, 7000);
  });
  
  if (rexNoteClose && rexNote) rexNoteClose.addEventListener('click', e => {
    e.stopPropagation();
    rexNote.classList.remove('open');
    if (rexBtn) rexBtn.setAttribute('aria-expanded', 'false');
  });
  
  document.addEventListener('click', e => {
    if (performance.now() - lastRexNoteOpenAt < 450) return;
    if (rexNote && rexBtn && rexNote.classList.contains('open') && !rexNote.contains(e.target) && !rexBtn.contains(e.target) && !e.target.closest('#literary-blackhole, #research-nebula, #res-neb-trigger, #res-volcano-btn, #dig-planet-btn, #dig-rex-ref')) {
      rexNote.classList.remove('open');
      rexBtn.setAttribute('aria-expanded', 'false');
    }
  });


  /* Inject sleek PLAY / JUGAR arcade pill beside AcademicRex on all pages */
  const rexWidgetEl = document.getElementById('rex-widget');
  if (rexWidgetEl && !document.getElementById('rex-play-pill') && document.body.dataset.sky !== 'game') {
    const pill = document.createElement('a');
    pill.href = 'game.html';
    pill.id = 'rex-play-pill';
    pill.className = 'rex-play-pill';
    const syncPillLang = () => {
      let l = document.documentElement.lang;
      try { if (localStorage.getItem('mfg_lang') === 'es') l = 'es'; } catch {}
      const isEs = l === 'es';
      pill.textContent = isEs ? '✦ JUGAR' : '✦ PLAY';
      pill.setAttribute('aria-label', isEs ? 'Jugar Academic Rex Arcade' : 'Play Academic Rex Arcade');
    };
    syncPillLang();
    rexWidgetEl.insertBefore(pill, rexWidgetEl.firstChild);
    const pillObs = new MutationObserver(syncPillLang);
    pillObs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 180));

  window.SITE_SKY = {
    resizeCanvas,
    applyScrollVisuals,
    start() {
      resizeCanvas();
      scrollRatio = STATE.targetScrollRatio;
      applyScrollVisuals(scrollRatio);
      requestAnimationFrame(tick);
    },
    triggerBlackHoleSurge() {
      if (!IS_LITERARY_SKY) return;
      const bhEl = document.getElementById('literary-blackhole');
      if (bhEl) {
        const bhTarget = bhEl.querySelector('.lit-bh-img') || bhEl;
        const r = bhTarget.getBoundingClientRect();
        const bhPt = getCanvasPoint(r.left + r.width * 0.5, r.top + r.height * 0.5);
        bhSurge.bx = bhPt.x;
        bhSurge.by = bhPt.y;
        bhEl.classList.remove('is-surging');
        void bhEl.offsetWidth;
        bhEl.classList.add('is-surging');
      }
      bhSurge.active = true;
      bhSurge.elapsed = 0;
      bhSurge.clicks++;
      if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('blackhole');

      // Burst of starlight sparks drawn inward around the event horizon
      for (let i = 0; i < 16; i++) {
        const ang = (Math.PI * 2 * i) / 16 + Math.random() * 0.25;
        const dist = 110 + Math.random() * 90;
        const sx = bhSurge.bx + Math.cos(ang) * dist;
        const sy = bhSurge.by + Math.sin(ang) * dist * 0.55;
        sparks.push({
          char: i % 2 === 0 ? '✦' : '·',
          color: i % 3 === 0 ? '#ebd08c' : '#cde0ff',
          x: sx, y: sy,
          vx: -Math.cos(ang) * (58 + Math.random() * 35) - Math.sin(ang) * 28,
          vy: -Math.sin(ang) * (36 + Math.random() * 22) + Math.cos(ang) * 24,
          size: 10 + Math.random() * 5,
          life: 1.0,
          decay: 0.42 + Math.random() * 0.22
        });
      }

      // AcademicRex resists the black hole and cries for help!
      if (rexBtn && rexNote && rexNoteText) {
        rexBtn.classList.remove('trotting');
        rexBtn.classList.remove('bh-resisting');
        void rexBtn.offsetWidth;
        rexBtn.classList.add('bh-resisting');

        // Little panicked wing sparks around Rex
        const rr = rexBtn.getBoundingClientRect();
        const ro = getCanvasPoint(rr.left + rr.width * 0.5, rr.top + rr.height * 0.45);
        for (let i = 0; i < 8; i++) {
          sparks.push({
            char: i % 2 === 0 ? '✦' : '!',
            color: i % 2 === 0 ? '#ebd08c' : '#e8f0ff',
            x: ro.x + (Math.random() - 0.5) * 18,
            y: ro.y + (Math.random() - 0.5) * 14,
            vx: -25 - Math.random() * 38,
            vy: (Math.random() - 0.5) * 32,
            size: 10 + Math.random() * 4,
            life: 1.0,
            decay: 0.52 + Math.random() * 0.2
          });
        }

        const lang = STATE.currentLang || 'en';
        const panicList = (window.SITE_COPY && window.SITE_COPY[lang] && window.SITE_COPY[lang].rexPanicNotes)
          || (lang === 'es'
            ? ['¡Ayudaaa! ¡Me está jalando el hoyo negro!']
            : ['Heeelp! The black hole is pulling me in!']);
        bhSurge.panicIdx = (bhSurge.clicks - 1) % panicList.length;
        rexNoteText.textContent = panicList[bhSurge.panicIdx];
        rexNote.dataset.bhPanic = '1';
        rexNote.classList.add('open');
        lastRexNoteOpenAt = performance.now();
        rexBtn.setAttribute('aria-expanded', 'true');

        clearTimeout(bhRexTimer);
        bhRexTimer = setTimeout(() => {
          rexBtn.classList.remove('bh-resisting');
        }, 4850);

        clearTimeout(rexNoteTimer);
        rexNoteTimer = setTimeout(() => {
          rexNote.classList.remove('open');
          delete rexNote.dataset.bhPanic;
    delete rexNote.dataset.nebulaNote;
          rexBtn.setAttribute('aria-expanded', 'false');
        }, 5800);
      }
    },
    syncRexNoteLang() {
      if (rexNote && rexNote.classList.contains('open')) {
        if (rexNote.dataset.bhPanic === '1' && window.SITE_COPY[STATE.currentLang].rexPanicNotes) {
          const pl = window.SITE_COPY[STATE.currentLang].rexPanicNotes;
          rexNoteText.textContent = pl[bhSurge.panicIdx % pl.length];
        } else {
          rexNoteText.textContent = window.SITE_COPY[STATE.currentLang].rexNotes[rexNoteIndex];
        }
      }
    },
    boostTypewriter(targetEl) {
      typewriterBoost = Math.min(2.6, typewriterBoost + 1.05);
      typewriterFocus.active = 4.2;
      if (targetEl && targetEl.getBoundingClientRect) {
        const isMob = cw <= 720;
        const emailEl = document.getElementById('contact-email');
        const msgEl = document.getElementById('contact-message');
        const r = targetEl.getBoundingClientRect();
        if (isMob && emailEl && msgEl) {
          // Sit cleanly in the open empty gap between TU CORREO and MENSAJE!
          const er = emailEl.getBoundingClientRect();
          const mr = msgEl.getBoundingClientRect();
          const gapY = (er.bottom + mr.top) * 0.5 - 6;
          typewriterFocus.tx = Math.min(cw - 44, r.right - 22);
          typewriterFocus.ty = Math.max(78, Math.min(ch - 180, gapY));
        } else {
          typewriterFocus.tx = isMob
            ? Math.min(cw - 44, r.right - 22)
            : Math.min(cw - 68, r.right + 62);
          typewriterFocus.ty = isMob
            ? Math.max(78, Math.min(ch - 200, r.top - 34))
            : Math.max(96, Math.min(ch - 110, r.top + 26));
        }
        typewriterFocus.hasTarget = true;
      }
    },
    triggerVolcanoEruption() {
      if (!IS_RESEARCH_SKY) return;
      volcanoErupt = 2.6;
      if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('volcano');
      const vx = lastVolcanoPos.x > 0 ? lastVolcanoPos.x : cw * 0.16;
      const vy = lastVolcanoPos.y > 0 ? lastVolcanoPos.y : ch * 0.76;
      ripples.push({ x: vx, y: vy - 10, r: 8, maxR: 155, life: 1.0 });
      for (let i = 0; i < 34; i++) {
        const ang = -Math.PI * 0.5 + (Math.random() - 0.5) * 1.35;
        const spd = 55 + Math.random() * 115;
        sparks.push({
          char: i % 3 === 0 ? '✦' : '·',
          color: i % 3 === 0 ? '#fff4d6' : (i % 3 === 1 ? '#ebd08c' : '#f2a49c'),
          x: vx + (Math.random() - 0.5) * 10,
          y: vy - 12,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 12 + Math.random() * 7,
          life: 1.0,
          decay: 0.36 + Math.random() * 0.22
        });
      }
      if (rexBtn && rexNote && rexNoteText) {
        rexBtn.classList.remove('trotting');
        void rexBtn.offsetWidth;
        rexBtn.classList.add('trotting');
        const lang = STATE.currentLang || 'en';
        rexNoteText.textContent = lang === 'es'
          ? '¡Erupción dorada! Ese volcán tiene toda la energía de Veracruz y Puebla.'
          : 'Golden eruption! That volcano carries all the energy of Veracruz and Puebla.';
        rexNote.classList.add('open');
        lastRexNoteOpenAt = performance.now();
        rexBtn.setAttribute('aria-expanded', 'true');
        clearTimeout(rexNoteTimer);
        rexNoteTimer = setTimeout(() => {
          rexNote.classList.remove('open');
          rexBtn.setAttribute('aria-expanded', 'false');
        }, 5200);
      }
    },
    triggerResearchNebulaPulse(ox, oy) {
      if (!IS_RESEARCH_SKY) return;
      nebulaBloom.clicks++;
      nebulaBloom.paletteIdx = nebulaBloom.clicks % NEBULA_PALETTES.length;
      nebulaBloom.active = true;
      nebulaBloom.elapsed = 0;
      nebulaPulse = 2.0;
      monarchBoost = Math.max(monarchBoost, 1.45);

      const pal = NEBULA_PALETTES[nebulaBloom.paletteIdx];
      const nebBox = document.getElementById('research-nebula');
      if (nebBox) {
        nebBox.setAttribute('data-palette', String(nebulaBloom.paletteIdx));
        nebBox.classList.remove('is-blooming');
        void nebBox.offsetWidth;
        nebBox.classList.add('is-blooming');
        const nr = nebBox.getBoundingClientRect();
        const nPt = getCanvasPoint(nr.left + nr.width * 0.62, nr.top + nr.height * 0.56);
        nebulaBloom.bx = ox || nPt.x;
        nebulaBloom.by = oy || nPt.y;
      } else {
        nebulaBloom.bx = ox || cw * 0.74;
        nebulaBloom.by = oy || ch * 0.76;
      }

      if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('nebula');

      // Dramatic supernova burst of chromatic stars & stardust
      for (let i = 0; i < 38; i++) {
        const ang = (Math.PI * 2 * i) / 38 + (Math.random() - 0.5) * 0.18;
        const spd = 65 + Math.random() * 145;
        sparks.push({
          char: i % 2 === 0 ? '✦' : '·',
          color: pal.colors[i % pal.colors.length],
          x: nebulaBloom.bx + (Math.random() - 0.5) * 18,
          y: nebulaBloom.by + (Math.random() - 0.5) * 18,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 12 + Math.random() * 7,
          life: 1.0,
          decay: 0.30 + Math.random() * 0.18
        });
      }

      if (rexBtn && rexNote && rexNoteText) {
        rexBtn.classList.remove('trotting');
        void rexBtn.offsetWidth;
        rexBtn.classList.add('trotting');
        const lang = STATE.currentLang || 'en';
        const linesEs = [
          '¡Supernova en el conservatorio! Cada clic cambia los colores de la nebulosa.',
          '¡Guau! Mira cómo se expande la nebulosa por todo el cielo.',
          '¡Cuidado con la onda cósmica! Casi salen volando mis notas de investigación.'
        ];
        const linesEn = [
          'Supernova in the conservatory! Every click shifts the nebula into a new palette.',
          'Whoa! Watch the nebula bloom across the entire night sky.',
          'Watch out for the cosmic wave! My research notes almost floated away.'
        ];
        const arr = lang === 'es' ? linesEs : linesEn;
        rexNoteText.textContent = arr[(nebulaBloom.clicks - 1) % arr.length];
        rexNote.dataset.nebulaNote = '1';
        rexNote.classList.add('open');
        lastRexNoteOpenAt = performance.now();
        rexBtn.setAttribute('aria-expanded', 'true');
        clearTimeout(rexNoteTimer);
        rexNoteTimer = setTimeout(() => {
          rexNote.classList.remove('open');
          delete rexNote.dataset.nebulaNote;
          rexBtn.setAttribute('aria-expanded', 'false');
        }, 5600);
      }
    },
    triggerDigitalArcadePulse(ox, oy) {
      if (!IS_DIGITAL_SKY) return;
      arcadePulse.clicks++;
      arcadePulse.paletteIdx = 1 + ((arcadePulse.clicks - 1) % 3);
      arcadePulse.active = true;
      arcadePulse.elapsed = 0;
      arcadePulse.bx = ox || cw * 0.5;
      arcadePulse.by = oy || ch * 0.72;
      rgbSurge = 3.2;
      dogBoost = 2.6;
      document.body.setAttribute('data-arcade', String(arcadePulse.paletteIdx));
      if (window.DIGITAL_PLANET && window.DIGITAL_PLANET.pulse) {
        window.DIGITAL_PLANET.pulse(arcadePulse.paletteIdx);
      }
      // Automatically return the Digital Culture Hub & planet smoothly to normal after 6.8s
      clearTimeout(arcadeRevertTimer);
      arcadeRevertTimer = setTimeout(() => {
        document.body.setAttribute('data-arcade', '0');
        if (window.DIGITAL_PLANET && window.DIGITAL_PLANET.setPalette) {
          window.DIGITAL_PLANET.setPalette(0);
        }
      }, 6800);
      if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('arcade');

      const apal = ARCADE_PALETTES[arcadePulse.paletteIdx];
      const pixelGlyphs = ['▪', '✦', '◆', '·'];
      for (let i = 0; i < 36; i++) {
        const ang = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.16;
        const spd = 70 + Math.random() * 145;
        sparks.push({
          char: pixelGlyphs[i % pixelGlyphs.length],
          color: apal.colors[i % apal.colors.length],
          x: arcadePulse.bx, y: arcadePulse.by,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 11 + Math.random() * 6,
          life: 1.0,
          decay: 0.34 + Math.random() * 0.2
        });
      }

      // Spawn colorful falling Tetris blocks across the entire sky!
      const pieceCount = cw <= 720 ? 16 : 28;
      for (let i = 0; i < pieceCount; i++) {
        const shape = TETRIS_SHAPES[Math.floor(Math.random() * TETRIS_SHAPES.length)];
        tetrisPieces.push({
          cells: shape,
          color: TETRIS_COLORS[i % TETRIS_COLORS.length],
          x: 24 + Math.random() * Math.max(cw - 48, 100),
          y: -25 - Math.random() * 240,
          vx: (Math.random() - 0.5) * 18,
          vy: 58 + Math.random() * 64,
          rot: (Math.floor(Math.random() * 4) * Math.PI) / 2,
          vrot: (Math.random() - 0.5) * 0.45,
          cell: cw <= 720 ? 9 : 11,
          life: 1.45 + Math.random() * 0.7,
          decay: 0.16 + Math.random() * 0.06
        });
      }

      // Also launch AcademicRex in his larger, slower racing kart!
      if (rexBtn) {
        rexBtn.classList.remove('is-driving');
        void rexBtn.offsetWidth;
        rexBtn.classList.add('is-driving');
        clearTimeout(kartTimer);
        kartTimer = setTimeout(() => rexBtn.classList.remove('is-driving'), 7250);
      }
      if (rexBtn && rexNote && rexNoteText) {
        const lang = STATE.currentLang || 'en';
        const linesEs = [
          '¡Modo Arcade activado! ¡Cambio de paleta cósmica y vuelta en carrito!',
          '¡RGB al máximo! Hana, Matilda y yo nos vamos de paseo por el stream.',
          '¡Level Up! Vuelve a picar el portal para otro tema gamer nocturno.'
        ];
        const linesEn = [
          'Arcade Mode engaged! Cosmic palette shift and kart lap incoming!',
          'RGB maxed out! Hana, Matilda, and I are cruising across the stream sky.',
          'Level Up! Click the portal again for another nocturnal gamer palette.'
        ];
        const arr = lang === 'es' ? linesEs : linesEn;
        rexNoteText.textContent = arr[(arcadePulse.clicks - 1) % arr.length];
        rexNote.classList.add('open');
        lastRexNoteOpenAt = performance.now();
        rexBtn.setAttribute('aria-expanded', 'true');
        clearTimeout(rexNoteTimer);
        rexNoteTimer = setTimeout(() => {
          rexNote.classList.remove('open');
          rexBtn.setAttribute('aria-expanded', 'false');
        }, 5400);
      }
    },
    launchSentLetter() {
      if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('mail');
      sentLetters.push({
        startX: cw * 0.5,
        startY: ch * 0.72,
        endX: cw * 0.86,
        endY: -40,
        elapsed: 0,
        duration: 1.65
      });
    },
    closeRexNote() {
      if (rexNote) {
        rexNote.classList.remove('open');
        delete rexNote.dataset.bhPanic;
    delete rexNote.dataset.nebulaNote;
        if (rexBtn) rexBtn.setAttribute('aria-expanded', 'false');
      }
    }
  };
})();
