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
  
    const heroOut = Math.min(Math.max(p / 0.34, 0), 1);
    heroBlock.style.transform = `translateY(${(-heroOut * 38).toFixed(1)}px)`;
    heroBlock.style.opacity = (1 - heroOut * 0.65).toFixed(3);
  
    const activeScene = p < 0.24 ? 'hero' : (p < 0.54 ? 'bridge' : 'archive');
    if (railDots.length) railDots.forEach(dot => dot.classList.toggle('active', dot.dataset.scene === activeScene));
  }

  /* =======================================================================
     4. CANVAS 2D — UNIFIED ZERO-GRAVITY PHYSICS FOR ALL SKY OBJECTS
     ======================================================================= */
  const canvas = document.getElementById('sky');
  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  
  const STAR_PALETTE = [
    '#eef4ff', '#eef4ff', '#eef4ff', '#bcd2f5', '#bcd2f5', '#bcd2f5', '#e4ecf9',
    '#ebd08c', '#e8b8cb', '#c7bef5', '#9fd9e0'
  ];
  const PUNCTUATION = ['.', ',', ';', ':', '\u2014', '\u2026', '\u00ab', '\u00bb', '\u00bf', '?', '\u00a1', '!', '\u00b7', '\u2423', '\u00b6', '\u2020', '*'];
  const LETTERS = ['a', 'e', 's', 'r', 'm', 'n', 'l', 'o', 'i', 'c'];
  const SPARK_GLYPHS = ['\u2726', '\u00b7', '\u00a7', '\u2014'];
  const SPARK_COLORS = ['#eef4ff', '#ebd08c', '#e8b8cb', '#c7bef5', '#9fd9e0'];
  
  // Balanced 4-Quadrant Sky Emblems (with dainty scaled-down GBA)
  const EMBLEM_SEEDS = [
    { type: 'feather', nx: 0.12, ny: 0.22, gold: true,  scale: 1.00, angle: -0.42 },
    { type: 'feather', nx: 0.14, ny: 0.68, gold: false, scale: 0.94, angle:  0.34 },
    { type: 'feather', nx: 0.74, ny: 0.28, gold: false, scale: 0.92, angle:  0.26 },
    { type: 'feather', nx: 0.87, ny: 0.58, gold: true,  scale: 0.98, angle: -0.48 },
    { type: 'gamepad', nx: 0.78, ny: 0.16, gold: true,  scale: 0.94, angle:  0.06 },
    { type: 'gamepad', nx: 0.68, ny: 0.80, gold: true,  scale: 0.92, angle: -0.06 },
    { type: 'gba',     nx: 0.12, ny: 0.82, gold: true,  scale: 0.92, angle: -0.05 },
    { type: 'section', nx: 0.34, ny: 0.16, gold: true,  scale: 1.08, angle:  0.00 },
    { type: 'section', nx: 0.84, ny: 0.76, gold: true,  scale: 1.06, angle:  0.00 }
  ];

  // Lighter mobile layout (<= 720px): 4 well-spaced emblems near edges, scaled down
  const EMBLEM_SEEDS_MOBILE = [
    { type: 'feather', nx: 0.14, ny: 0.18, gold: true,  scale: 0.78, angle: -0.42 },
    { type: 'gamepad', nx: 0.85, ny: 0.22, gold: true,  scale: 0.76, angle:  0.06 },
    { type: 'gba',     nx: 0.15, ny: 0.84, gold: true,  scale: 0.76, angle: -0.05 },
    { type: 'section', nx: 0.86, ny: 0.76, gold: true,  scale: 0.82, angle:  0.00 }
  ];
  
  // Small silent 4-point guiding star on mid-left horizon
  const GUIDING_STAR = { nx: 0.13, ny: 0.62 };
  
  let cw = 1280;
  let ch = 800;
  let stars = [];
  let glyphs = [];
  let emblems = [];
  let openBook = { nx: 0.11, ny: 0.46, x: 0, y: 0, vx: 0, vy: 0, rotOffset: 0, vAngle: 0, energy: 0, phase: 1.2 };
  let shootingStars = [];
  let ripples = [];
  let sparks = [];
  let footprints = [];
  let nextAutoMeteor = 12 + Math.random() * 6;
  
  const ptero = { progress: 0.14, duration: 50, wingPhase: 0, dipOffset: 0, dipVel: 0 };
  const pointer = { x: -999, y: -999, vx: 0, vy: 0, lastX: -999, lastY: -999, active: false, impulse: 0, wakeCooldown: 0 };
  
  function initSky() {
    const isMobile = cw <= 720;
    const starCount = isMobile ? 52 : 105;
    stars = [];
    for (let i = 0; i < starCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.6 + Math.random() * 2.8;
      stars.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        baseSpeed: spd,
        r: 0.65 + Math.random() * 1.25,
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
          : (isLetter ? LETTERS[idx % LETTERS.length] : PUNCTUATION[idx % PUNCTUATION.length]);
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
  
    const activeSeeds = isMobile ? EMBLEM_SEEDS_MOBILE : EMBLEM_SEEDS;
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
  
  /* Fine-Line Vector Drawers */
  function drawFourPointStar(c, x, y, size, color, alpha) {
    c.save();
    c.translate(x, y);
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.fillStyle = '#eef4ff';
    c.shadowColor = color;
    c.shadowBlur = 11;
    c.lineWidth = 0.85;
    c.beginPath();
    c.moveTo(0, -size);
    c.quadraticCurveTo(size * 0.14, -size * 0.14, size, 0);
    c.quadraticCurveTo(size * 0.14, size * 0.14, 0, size);
    c.quadraticCurveTo(-size * 0.14, size * 0.14, -size, 0);
    c.quadraticCurveTo(-size * 0.14, -size * 0.14, 0, -size);
    c.closePath();
    c.stroke();
    c.beginPath();
    c.arc(0, 0, Math.max(0.9, size * 0.12), 0, Math.PI * 2);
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
    return { x: clientX - rect.left, y: clientY - rect.top };
  }
  
  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth || document.documentElement.clientWidth || 1280;
    ch = window.innerHeight || document.documentElement.clientHeight || 800;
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
  
    if (!rexBtn.classList.contains('stargazing')) {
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
    if (e.target.closest('button, a, .modal-backdrop, .modal-card, .rex-widget, .rex-note, .progress-rail, nav, .realm')) {
      return;
    }
    const pt = getCanvasPoint(e.clientX, e.clientY);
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
    if (!rexBtn.classList.contains('stargazing')) rexHead.style.transform = '';
  });
  
  /* =======================================================================
     5. MAIN ANIMATION LOOP
     ======================================================================= */
  let lastTime = performance.now();
  let t = 0;
  
  /* Smooth dimming helper: lowers opacity/glow when sky items pass behind titles or subtitles */
  const TEXT_ZONE_SELECTOR = '.hero-title, .hero-subtitle, .hero-tagline, .hero-cta, #bridge-statement, .realm-title, .realm-subtitle, .realm-cta-wrap, .realm-meta';
  let textZones = [];

  function refreshTextZones() {
    const els = document.querySelectorAll(TEXT_ZONE_SELECTOR);
    const out = [];
    for (let i = 0; i < els.length; i++) {
      const r = els[i].getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.bottom < -40 || r.top > ch + 40) continue;
      out.push(r);
    }
    textZones = out;
  }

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
    const constellationR = interactRadius + 15;
    const springK = STATE.activeRealm === 'digital' ? 0.020 : 0.016;
    const damping = STATE.activeRealm === 'digital' ? 0.885 : 0.905;
  
    /* 2. Zero-Gravity Multi-Tone Stars (~105) */
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      if (pointer.active) {
        const dx = s.x - pointer.x;
        const dy = s.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < interactRadius && dist > 0.5) {
          const force = (1 - dist / interactRadius) * 26 * (1 + pointer.impulse * 0.4);
          s.vx += (dx / dist) * force * dt;
          s.vy += (dy / dist) * force * dt;
          s.energy = Math.min(1, s.energy + (1 - dist / interactRadius) * 0.35);
        }
        if (dist < constellationR) nearCandidates.push({ node: s, dist });
      }
  
      if (!prefersReduced) {
        s.vx *= 0.992;
        s.vy *= 0.992;
        const spd = Math.hypot(s.vx, s.vy);
        if (spd < s.baseSpeed * 0.7) {
          s.vx += Math.cos(t * 0.22 + s.phase) * 0.08;
          s.vy += Math.sin(t * 0.19 + s.phase) * 0.08;
        }
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.energy *= 0.96;
        if (s.x < -12) s.x = cw + 12;
        if (s.x > cw + 12) s.x = -12;
        if (s.y < -12) s.y = ch + 12;
        if (s.y > ch + 12) s.y = -12;
      }
  
      const heroBoost = scrollRatio < 0.26 ? (1 + (1 - scrollRatio / 0.26) * 0.28) : 1;
      let a = (s.alpha * (0.72 + Math.sin(t * 1.15 + s.phase) * 0.28) + s.energy * 0.2) * heroBoost;
      a *= textDimFactor(s.x, s.y, 16, s.sparkle ? 0.36 : 0.52);
      a = Math.min(a, 0.98);
  
      if (s.sparkle) {
        drawFourPointStar(ctx, s.x, s.y, s.r * 3.1, s.color, a * 0.92);
      } else {
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = s.color;
        if (scrollRatio < 0.26 && s.r > 1.2) {
          ctx.shadowColor = s.color;
          ctx.shadowBlur = 5;
        }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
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
  
      if (!prefersReduced) {
        g.vx = (g.vx + (tx - g.x) * springK) * damping;
        g.vy = (g.vy + (ty - g.y) * springK) * damping;
        g.x += g.vx;
        g.y += g.vy;
        g.rotOffset = (g.rotOffset + g.vRot) * 0.96;
        g.vRot *= 0.94;
        g.energy *= 0.96;
      }
  
      const rot = g.baseRot + Math.sin(t * 0.22 + g.phase) * 0.24 + g.rotOffset;
      let a = g.alpha * (0.76 + Math.sin(t * 0.8 + g.phase) * 0.24) + g.energy * 0.26;
      const gDim = textDimFactor(g.x, g.y, 18, g.isSection ? 0.24 : 0.32);
      a *= gDim;
      a = Math.min(a, 0.96);
  
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(rot);
      ctx.font = `${g.italic ? 'italic ' : ''}400 ${g.size}px "Cormorant Garamond", Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.globalAlpha = a;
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
      const tx = e.homeX + Math.sin(t * e.driftFreqX + e.phase) * e.ampX;
      const ty = e.homeY + Math.cos(t * e.driftFreqY + e.phase) * e.ampY;
  
      if (pointer.active) {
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
  
      if (!prefersReduced) {
        e.vx = (e.vx + (tx - e.x) * springK) * damping;
        e.vy = (e.vy + (ty - e.y) * springK) * damping;
        e.x += e.vx;
        e.y += e.vy;
        e.rotOffset = (e.rotOffset + e.vAngle) * 0.96;
        e.vAngle *= 0.94;
        e.energy *= 0.96;
      }
  
      const matched =
        (STATE.activeRealm === 'literary' && (e.type === 'feather' || e.type === 'section')) ||
        (STATE.activeRealm === 'digital' && (e.type === 'gamepad' || e.type === 'gba'));
  
      const eDim = textDimFactor(e.x, e.y, 26, 0.20);
      const alpha = Math.min((e.gold ? (goldBalanced ? 0.84 : 0.48) : (goldBalanced ? 0.68 : 0.40)) + (matched ? 0.22 : 0) + e.energy * 0.18, 0.96) * eDim;
      const stroke = e.gold ? '#ebd08c' : '#c7bef5';
      const sc = e.scale * (matched ? (e.type === 'gba' || e.type === 'gamepad' ? 1.12 + Math.sin(t * 3.8) * 0.04 : 1.1) : 1.0);
      const angle = e.baseAngle + Math.sin(t * 0.42 + e.phase) * 0.08 + e.rotOffset;
  
      if (e.type === 'feather') drawFeather(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'gamepad') drawGamepad(ctx, e.x, e.y, angle, sc, stroke, alpha);
      else if (e.type === 'gba') drawGBA(ctx, e.x, e.y, angle, sc, stroke, alpha);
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
      const maxDist = isMobileFrame ? 95 : 115;
      const pool = nearCandidates.slice(0, poolCap);
      const deg = new Array(pool.length).fill(0);
      let totalDrawn = 0;
  
      ctx.save();
      ctx.lineWidth = 0.65;
      for (let i = 0; i < pool.length && totalDrawn < maxLines; i++) {
        for (let j = i + 1; j < pool.length && totalDrawn < maxLines; j++) {
          if (deg[i] >= 2 || deg[j] >= 2) continue;
          const aN = pool[i].node;
          const bN = pool[j].node;
          const d = Math.hypot(aN.x - bN.x, aN.y - bN.y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.30;
            const mod = totalDrawn % 3;
            ctx.strokeStyle = mod === 0
              ? `rgba(188, 210, 245, ${alpha.toFixed(3)})`
              : (mod === 1
                ? `rgba(199, 190, 245, ${alpha.toFixed(3)})`
                : `rgba(235, 208, 140, ${alpha.toFixed(3)})`);
            ctx.beginPath();
            ctx.moveTo(aN.x, aN.y);
            ctx.lineTo(bN.x, bN.y);
            ctx.stroke();
            deg[i]++;
            deg[j]++;
            totalDrawn++;
          }
        }
      }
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
    if (bookReveal > 0.01) {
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
  
    /* 8. Slow-Gliding Golden Pterodactyl (scroll > 0.22) */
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
  
    pointer.impulse *= 0.88;
    pointer.vx *= 0.85;
    pointer.vy *= 0.85;
    if (!prefersReduced) requestAnimationFrame(tick);
  }

  /* =======================================================================
     6. AcademicRex CELEBRATION & MARGINALIA NOTES
     ======================================================================= */
  rexBtn.addEventListener('click', e => {
    e.stopPropagation();
    rexBtn.classList.remove('trotting');
    void rexBtn.offsetWidth;
    rexBtn.classList.add('trotting');
  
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
  
    const foot = getCanvasPoint(rect.left + rect.width * 0.5, rect.bottom - 5);
    for (let s = 0; s < 3; s++) {
      footprints.push({ x: foot.x - s * 12, y: foot.y + (s % 2 === 0 ? 0 : 3), life: 1.0 });
    }
  
    if (lastSawShootingStar) {
      rexNoteIndex = 0;
      lastSawShootingStar = false;
    } else {
      rexNoteIndex = (rexNoteIndex + 1) % window.SITE_COPY[STATE.currentLang].rexNotes.length;
    }
  
    rexNoteText.textContent = window.SITE_COPY[STATE.currentLang].rexNotes[rexNoteIndex];
    rexNote.classList.add('open');
    rexBtn.setAttribute('aria-expanded', 'true');
    clearTimeout(rexNoteTimer);
    rexNoteTimer = setTimeout(() => {
      rexNote.classList.remove('open');
      rexBtn.setAttribute('aria-expanded', 'false');
    }, 7000);
  });
  
  rexNoteClose.addEventListener('click', e => {
    e.stopPropagation();
    rexNote.classList.remove('open');
    rexBtn.setAttribute('aria-expanded', 'false');
  });
  
  document.addEventListener('click', e => {
    if (rexNote.classList.contains('open') && !rexNote.contains(e.target) && !rexBtn.contains(e.target)) {
      rexNote.classList.remove('open');
      rexBtn.setAttribute('aria-expanded', 'false');
    }
  });

  window.addEventListener('resize', resizeCanvas);

  window.SITE_SKY = {
    resizeCanvas,
    applyScrollVisuals,
    start() {
      resizeCanvas();
      scrollRatio = STATE.targetScrollRatio;
      applyScrollVisuals(scrollRatio);
      requestAnimationFrame(tick);
    },
    syncRexNoteLang() {
      if (rexNote && rexNote.classList.contains('open')) {
        rexNoteText.textContent = window.SITE_COPY[STATE.currentLang].rexNotes[rexNoteIndex];
      }
    },
    closeRexNote() {
      if (rexNote) {
        rexNote.classList.remove('open');
        if (rexBtn) rexBtn.setAttribute('aria-expanded', 'false');
      }
    }
  };
})();
