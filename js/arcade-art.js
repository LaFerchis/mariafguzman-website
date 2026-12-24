/* =========================================================================
   ACADEMIC REX ARCADE — Pro Vector Art & 3 Distinct Game Worlds (v60)
   - Fixed dinos: Narraptor tiny hands, Glosatops clean triceratops body & flat
     mortarboard (no conical hat!), Bibliosaurus longer graceful tail
   - 3 Distinct Worlds:
     * Mode 01: Orizaba Sunset / Cosmic Night + Papel Picado
     * Mode 02: Deep Outer Space (Ringed Planet, Cratered Moon, Nebulae, Warp)
     * Mode 03: Mexican Dirt/Barrio Street with Real Mario-Kart 64 Curves,
       Potholes (Baches), Colored Houses, Nopales & Papel Picado!
   - Dino Spaceships for Mode 02, Drift/Steer Karts for Mode 03
   - Authentic Mexican Items (NO beer!): Agüita de Coco en bolsita + Ajolote
     Cósmico ally + Cobija San Marcos, Huevos San Juana, Huarache, Molcajete, etc.
   ========================================================================= */
(() => {
  'use strict';

  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) {
      const rad = Math.min(typeof r === 'number' ? r : 0, Math.abs(w) / 2, Math.abs(h) / 2);
      this.moveTo(x + rad, y);
      this.arcTo(x + w, y, x + w, y + h, rad);
      this.arcTo(x + w, y + h, x, y + h, rad);
      this.arcTo(x, y + h, x, y, rad);
      this.arcTo(x, y, x + w, y, rad);
      this.closePath();
      return this;
    };
  }

  const DINO_IDS = ['rex', 'ptero', 'biblio', 'glosa', 'narraptor'];

  /* -----------------------------------------------------------------------
     v67 CRISP ILLUSTRATED SPRITES & FUMAROLA HELPER
     ----------------------------------------------------------------------- */
  const SPRITES = {};
  function loadSprite(key, url) {
    const img = new Image();
    img.src = url;
    SPRITES[key] = { img, loaded: false };
    img.onload = () => { SPRITES[key].loaded = true; };
  }
  loadSprite('tren', 'assets/arcade/tren-chipi-shipi.png?v=78');
  loadSprite('familia', 'assets/arcade/familia-orizaba.png?v=78');

  // Reusable animated volcanic fumarola plume (for Pico de Orizaba & Popocatépetl!)
  function drawFumarola(c, x, y, time, opts = {}) {
    const {
      scale = 1,
      driftX = 36,
      riseY = 64,
      count = 7,
      tint = 'rgba(255, 250, 244, ',
      speed = 0.24,
      warmGlow = false
    } = opts;
    c.save();
    for (let i = 0; i < count; i++) {
      const u = (time * speed + i / count) % 1;
      const px = x + u * driftX * scale + Math.sin(time * 1.4 + i * 1.3) * (4 + u * 8) * scale;
      const py = y - Math.pow(u, 0.85) * riseY * scale;
      const rad = (5 + u * 22) * scale;
      const alpha = Math.sin(u * Math.PI) * (warmGlow ? 0.56 : 0.44);
      const g = c.createRadialGradient(px, py, rad * 0.15, px, py, rad);
      if (warmGlow && u < 0.35) {
        g.addColorStop(0, `rgba(255, 196, 110, ${(alpha * 0.9).toFixed(3)})`);
        g.addColorStop(0.55, `${tint}${(alpha * 0.85).toFixed(3)})`);
        g.addColorStop(1, `${tint}0)`);
      } else {
        g.addColorStop(0, `${tint}${alpha.toFixed(3)})`);
        g.addColorStop(0.65, `${tint}${(alpha * 0.55).toFixed(3)})`);
        g.addColorStop(1, `${tint}0)`);
      }
      c.fillStyle = g;
      c.beginPath();
      c.arc(px, py, rad, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }


  const DINO_PAL = {
    rex:       { body: '#34d399', light: '#6ee7b7', dark: '#059669', belly: '#fef3c7', cap: '#1e293b', capTrim: '#ffd87a', tassel: '#ff7eb6', kart: '#10b981', ship: '#10b981' },
    ptero:     { body: '#cbd5e1', light: '#f1f5f9', dark: '#64748b', wing: '#818cf8', wingDark: '#4f46e5', beak: '#fbbf24', cap: '#1e293b', capTrim: '#ffd87a', tassel: '#ff7eb6', kart: '#6366f1', ship: '#6366f1' },
    biblio:    { body: '#38bdf8', light: '#7dd3fc', dark: '#0284c7', belly: '#e0f2fe', spot: '#a7f3d0', cap: '#1e293b', capTrim: '#ffd87a', tassel: '#ff7eb6', kart: '#0ea5e9', ship: '#0ea5e9' },
    glosa:     { body: '#fb7185', light: '#fda4af', dark: '#e11d48', belly: '#ffe4e6', frill: '#fda4af', frillRim: '#ffd87a', cap: '#1e293b', capTrim: '#ffd87a', tassel: '#67e8f9', kart: '#f43f5e', ship: '#f43f5e' },
    narraptor: { body: '#fb923c', light: '#fdba74', dark: '#c2410c', belly: '#fffbeb', stripe: '#9a3412', cap: '#1e293b', capTrim: '#ffd87a', tassel: '#ff7eb6', kart: '#f97316', ship: '#f97316' }
  };

  /* -----------------------------------------------------------------------
     1. MATCHING SVG ICONS FOR ALL 5 DINOSAURS (Flat Academic Mortarboard!)
     ----------------------------------------------------------------------- */
  function dinoSvg(id) {
    const p = DINO_PAL[id] || DINO_PAL.rex;
    // Crisp flat academic graduation mortarboard (flat top board + skullcap + hanging gold/pink tassel)
    const cap = `<g>
      <rect x="-4.4" y="0.2" width="8.8" height="3.2" rx="1.1" fill="${p.cap}" stroke="${p.capTrim}" stroke-width="0.7"/>
      <polygon points="-8.2,0.3 0,-2.0 8.2,0.3 0,2.2" fill="${p.cap}" stroke="${p.capTrim}" stroke-width="1.0"/>
      <circle cx="0" cy="0.1" r="1.0" fill="${p.capTrim}"/>
      <path d="M0,0.1 L7.4,0.6 L8.0,5.2" stroke="${p.tassel}" stroke-width="1.2" fill="none"/>
      <circle cx="8.0" cy="5.5" r="1.1" fill="${p.tassel}"/>
    </g>`;

    if (id === 'rex') {
      return `<svg viewBox="0 0 76 58" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M7 34 Q17 34 25 28 Q32 24 40 25 Q44 17 52 16 Q62 16 63 22 Q63 26 54 27 L47 28 Q48 37 41 40 L25 40 Q16 40 7 34 Z" fill="${p.body}" stroke="${p.light}" stroke-width="1.6"/>
        <path d="M28 38 Q38 39 43 33" stroke="${p.belly}" stroke-width="3.2"/>
        <path d="M45 31 L51 33 M44 33 L49 35" stroke="${p.light}" stroke-width="1.7"/>
        <path d="M30 40 L28 50 L33 50 M40 40 L41 50 L46 50" stroke="${p.light}" stroke-width="2.2"/>
        <circle cx="54" cy="20.5" r="2.2" fill="#0f172a"/><circle cx="54.7" cy="19.8" r="0.8" fill="#fff"/>
        <g transform="translate(52,13.5) rotate(6)">${cap}</g>
      </svg>`;
    }
    if (id === 'ptero') {
      return `<svg viewBox="0 0 76 58" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M38 29 L28 12 L13 17 L26 28 Z" fill="${p.wingDark}" stroke="${p.wing}" stroke-width="1.4"/>
        <path d="M48 26 L69 28 L49 32 Z" fill="${p.beak}" stroke="#fffbeb" stroke-width="1.2"/>
        <path d="M24 34 Q35 27 49 27 Q53 30 49 33 Q36 37 24 34 Z" fill="${p.body}" stroke="${p.light}" stroke-width="1.5"/>
        <path d="M40 31 L23 16 L7 25 Q19 30 22 36 Q30 34 36 35 Z" fill="${p.wing}" stroke="#c7d2fe" stroke-width="1.5"/>
        <circle cx="48.5" cy="29" r="2.6" fill="#0f172a" stroke="#67e8f9" stroke-width="1.2"/><circle cx="49.2" cy="28.3" r="0.8" fill="#fff"/>
        <g transform="translate(47,22.5)">${cap}</g>
      </svg>`;
    }
    if (id === 'biblio') {
      // Longer graceful sweeping sauropod tail!
      return `<svg viewBox="0 0 78 58" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 40 Q12 45 23 40 Q30 37 33 32 Q39 26 48 30 Q52 20 55 12 Q59 8 65 11 Q68 14 63 16 L58 17 Q55 26 52 38 Q47 42 32 41 Q18 46 2 40 Z" fill="${p.body}" stroke="${p.light}" stroke-width="1.6"/>
        <circle cx="38" cy="33" r="2.2" fill="${p.spot}" opacity="0.85"/><circle cx="45" cy="34" r="1.7" fill="${p.spot}" opacity="0.85"/>
        <path d="M33 41 L32 51 L36 51 M39 41 L39 51 M46 40 L46 51 M50 38 L51 51 L54 51" stroke="${p.light}" stroke-width="2.1"/>
        <circle cx="61.5" cy="12.2" r="1.8" fill="#0f172a"/><circle cx="62" cy="11.6" r="0.7" fill="#fff"/>
        <g transform="translate(60,7.8) rotate(5)">${cap}</g>
      </svg>`;
    }
    if (id === 'glosa') {
      // Clean well-proportioned Triceratops body + connected head/frill + flat mortarboard!
      return `<svg viewBox="0 0 76 58" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path d="M8 40 Q15 39 20 33 Q28 24 41 26 Q46 27 48 31 L46 42 L24 42 Q16 42 8 40 Z" fill="${p.body}" stroke="${p.light}" stroke-width="1.6"/>
        <path d="M26 40 Q36 41 43 38" stroke="${p.belly}" stroke-width="2.8"/>
        <path d="M44 33 C40 24 42 17 48 18 C52 19 54 24 52 30 Z" fill="${p.frill}" stroke="${p.frillRim}" stroke-width="1.6"/>
        <path d="M47 27 Q54 27 60 31 L65 35 Q64 39 58 39 L46 39 Z" fill="${p.body}" stroke="${p.light}" stroke-width="1.5"/>
        <path d="M51 26 Q58 21 64 19 M53 28 Q59 24 64 23 M60 32 L65 28" stroke="#fffbeb" stroke-width="2.0"/>
        <path d="M26 42 L25 51 L29 51 M33 42 L33 51 M42 41 L42 51 M47 40 L48 51 L52 51" stroke="${p.light}" stroke-width="2.1"/>
        <circle cx="54.5" cy="32.2" r="1.9" fill="#0f172a"/><circle cx="55.1" cy="31.6" r="0.7" fill="#fff"/>
        <g transform="translate(47.5,16.0) rotate(-6)">${cap}</g>
      </svg>`;
    }
    // Narraptor — WITH cute tiny velociraptor hands/arms + 2 curved sickle claws!
    return `<svg viewBox="0 0 76 58" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 28 L28 29 Q36 26 43 28 Q47 22 51 19 L65 20.5 Q66 24 57 25 L47 32 Q40 35 27 34 Z" fill="${p.body}" stroke="${p.light}" stroke-width="1.6"/>
      <path d="M30 30 L34 33 M36 29 L40 32" stroke="${p.stripe}" stroke-width="1.4"/>
      <path d="M45 31 L50 35 L53 34 M47 30 L52 33 L54 32" stroke="${p.light}" stroke-width="1.8"/>
      <path d="M32 34 L33 48 L37 48 M38 34 L44 48 L48 48" stroke="${p.light}" stroke-width="2.1"/>
      <path d="M37 48 Q40.5 42.5 43.5 45.5 M48 48 Q51.5 42.5 54.5 45.5" stroke="#fffbeb" stroke-width="1.9"/>
      <circle cx="56" cy="21.6" r="1.8" fill="#0f172a"/><circle cx="56.6" cy="21" r="0.7" fill="#fff"/>
      <g transform="translate(55,16.0) rotate(5)">${cap}</g>
    </svg>`;
  }

  /* -----------------------------------------------------------------------
     2. HIGH-CRAFT CANVAS DINOSAUR RENDERER (Flat Cap + All Fixes!)
     ----------------------------------------------------------------------- */
  function drawCap(c, x, y, rot, p) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    // Skullcap base (dark academic cap with gold rim)
    c.fillStyle = p.cap;
    c.strokeStyle = p.capTrim;
    c.lineWidth = 0.85;
    c.beginPath();
    c.roundRect(-5.0, 0.2, 10.0, 3.6, 1.2);
    c.fill(); c.stroke();
    // Flat horizontal academic mortarboard top (never conical!)
    c.fillStyle = p.cap;
    c.strokeStyle = p.capTrim;
    c.lineWidth = 1.1;
    c.beginPath();
    c.moveTo(-9.2, 0.4); c.lineTo(0, -2.2); c.lineTo(9.2, 0.4); c.lineTo(0, 2.4); c.closePath();
    c.fill(); c.stroke();
    // Gold center button + hanging tassel
    c.fillStyle = p.capTrim;
    c.beginPath(); c.arc(0, 0.1, 1.1, 0, Math.PI * 2); c.fill();
    c.strokeStyle = p.tassel; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(0, 0.1); c.lineTo(8.5, 0.7); c.lineTo(9.2, 6.0); c.stroke();
    c.fillStyle = p.tassel;
    c.beginPath(); c.arc(9.2, 6.4, 1.3, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawDino(c, id, x, y, opts = {}) {
    const {
      scale = 1, duck = false, legPhase = 0, blink = false,
      hasShield = false, tigerAura = false, gliding = false,
      magnetOn = false, combo = 1, alpha = 1, facing = 1
    } = opts;
    if (blink) return;
    const p = DINO_PAL[id] || DINO_PAL.rex;

    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y);
    c.scale(scale * facing * (duck ? 1.08 : 1), scale * (duck ? 0.68 : 1));

    // Visible Ability Auras!
    if (magnetOn && id === 'biblio') {
      const pulse = 34 + Math.sin(legPhase * 0.5) * 4;
      c.save();
      c.strokeStyle = 'rgba(125, 211, 252, 0.48)';
      c.lineWidth = 1.6;
      c.setLineDash([6, 6]);
      c.beginPath(); c.arc(4, -20, pulse, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
      c.restore();
    }
    if (tigerAura) {
      const grad = c.createRadialGradient(0, -18, 6, 0, -18, 38);
      grad.addColorStop(0, 'rgba(251, 146, 60, 0.44)');
      grad.addColorStop(0.65, 'rgba(255, 216, 122, 0.28)');
      grad.addColorStop(1, 'rgba(255, 216, 122, 0)');
      c.fillStyle = grad;
      c.beginPath(); c.arc(0, -18, 38, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fb923c'; c.lineWidth = 2.2;
      c.setLineDash([7, 5]);
      c.beginPath(); c.ellipse(0, -18, 31, 25, 0, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
    }
    if (hasShield) {
      c.save();
      c.fillStyle = 'rgba(94, 234, 212, 0.14)';
      c.strokeStyle = '#5eead4';
      c.lineWidth = 1.8;
      c.shadowColor = '#5eead4'; c.shadowBlur = 10;
      c.beginPath(); c.ellipse(2, -19, 30, 25, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.restore();
    }
    if (combo >= 2 && id === 'rex') {
      c.save();
      c.strokeStyle = 'rgba(255, 216, 122, 0.65)';
      c.lineWidth = 1.5;
      c.beginPath(); c.arc(0, -18, 28, 0, Math.PI * 2); c.stroke();
      c.restore();
    }
    if (gliding && id === 'ptero') {
      c.save();
      c.strokeStyle = 'rgba(129, 140, 248, 0.78)';
      c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(-24, -22); c.lineTo(-42, -20);
      c.moveTo(-20, -14); c.lineTo(-36, -12);
      c.stroke();
      c.restore();
    }

    const sw = Math.sin(legPhase) * 5.2;
    const wag = Math.sin(legPhase * 0.6) * 2.2;
    c.lineCap = 'round'; c.lineJoin = 'round';

    if (id === 'rex') {
      c.strokeStyle = p.dark; c.lineWidth = 4.2;
      c.beginPath(); c.moveTo(-4, -12); c.lineTo(-7 - sw, -1); c.lineTo(-2 - sw, -1); c.stroke();
      c.fillStyle = p.body; c.strokeStyle = p.light; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-27, -18 + wag);
      c.quadraticCurveTo(-14, -16, -6, -21);
      c.quadraticCurveTo(2, -25, 6, -32);
      c.quadraticCurveTo(14, -36, 23, -31);
      c.quadraticCurveTo(26, -26, 20, -24);
      c.lineTo(13, -24);
      c.quadraticCurveTo(14, -14, 7, -11);
      c.lineTo(-10, -11);
      c.quadraticCurveTo(-19, -11, -27, -18 + wag);
      c.closePath();
      c.fill(); c.stroke();
      c.strokeStyle = p.belly; c.lineWidth = 3.2;
      c.beginPath(); c.moveTo(-6, -13); c.quadraticCurveTo(4, -12, 10, -19); c.stroke();
      c.strokeStyle = p.light; c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(11, -20); c.lineTo(17, -18); c.moveTo(10, -18); c.lineTo(15, -16); c.stroke();
      c.strokeStyle = p.light; c.lineWidth = 4.2;
      c.beginPath(); c.moveTo(4, -12); c.lineTo(5 + sw, -1); c.lineTo(10 + sw, -1); c.stroke();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(15.5, -29.5, 2.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(16.2, -30.2, 0.85, 0, Math.PI * 2); c.fill();
      drawCap(c, 13.0, -35.5, 0.06, p);
    } else if (id === 'ptero') {
      const fl = gliding ? -7 : Math.sin(legPhase * 0.8) * 7.5;
      c.fillStyle = p.wingDark; c.strokeStyle = p.wing; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(2, -18); c.lineTo(-9, -36 + fl * 0.7); c.lineTo(-24, -29 + fl * 0.7); c.lineTo(-10, -18); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = p.beak; c.strokeStyle = '#fffbeb'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(12, -23); c.lineTo(31, -21); c.lineTo(13, -17); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = p.body; c.strokeStyle = p.light; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-19, -15); c.quadraticCurveTo(-5, -23, 13, -24);
      c.quadraticCurveTo(17, -20, 13, -16); c.quadraticCurveTo(-2, -12, -19, -15);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = p.wing; c.strokeStyle = '#c7d2fe'; c.lineWidth = 1.5;
      c.beginPath();
      c.moveTo(6, -18); c.lineTo(-10, -34 + fl); c.lineTo(-28, -23 + fl);
      c.quadraticCurveTo(-16, -18 + fl * 0.4, -12, -13); c.quadraticCurveTo(-4, -15, 6, -18);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(11.5, -20.5, 2.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(12.2, -21.2, 0.8, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#67e8f9'; c.lineWidth = 1.3;
      c.beginPath(); c.arc(11.5, -20.5, 3.3, 0, Math.PI * 2); c.stroke();
      drawCap(c, 10, -27.5, -0.04, p);
    } else if (id === 'biblio') {
      // Longer graceful tail!
      c.strokeStyle = p.dark; c.lineWidth = 3.8;
      c.beginPath();
      c.moveTo(-10, -12); c.lineTo(-11 - sw * 0.6, -1);
      c.moveTo(6, -12);   c.lineTo(7 - sw * 0.6, -1);
      c.stroke();
      c.fillStyle = p.body; c.strokeStyle = p.light; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-42, -12 + wag * 1.1);
      c.quadraticCurveTo(-29, -5 + wag * 0.6, -17, -11);
      c.quadraticCurveTo(-11, -14, -8, -21);
      c.quadraticCurveTo(1, -27, 10, -22);
      c.quadraticCurveTo(14, -33, 17, -40);
      c.quadraticCurveTo(21, -44, 27, -41);
      c.quadraticCurveTo(29, -37, 23, -36);
      c.quadraticCurveTo(19, -26, 16, -14);
      c.quadraticCurveTo(7, -10, -11, -11);
      c.quadraticCurveTo(-26, -3 + wag * 0.5, -42, -12 + wag * 1.1);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = p.spot;
      c.beginPath(); c.arc(-2, -19, 2.6, 0, Math.PI * 2); c.arc(5, -17, 2.0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = p.light; c.lineWidth = 3.8;
      c.beginPath();
      c.moveTo(-6, -11); c.lineTo(-5 + sw * 0.6, -1);
      c.moveTo(11, -12); c.lineTo(12 + sw * 0.6, -1);
      c.stroke();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(22.5, -40, 2.0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(23.1, -40.6, 0.75, 0, Math.PI * 2); c.fill();
      drawCap(c, 21, -45.5, 0.05, p);
    } else if (id === 'glosa') {
      // Clean Triceratops body + connected frill + flat mortarboard!
      c.strokeStyle = p.dark; c.lineWidth = 3.8;
      c.beginPath(); c.moveTo(-12, -10); c.lineTo(-13 - sw * 0.5, -1); c.moveTo(5, -10); c.lineTo(6 - sw * 0.5, -1); c.stroke();
      c.fillStyle = p.body; c.strokeStyle = p.light; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-29, -12 + wag * 0.6);
      c.quadraticCurveTo(-18, -14, -12, -21);
      c.quadraticCurveTo(-2, -26, 8, -22);
      c.lineTo(12, -10); c.lineTo(-14, -10);
      c.quadraticCurveTo(-22, -10, -29, -12 + wag * 0.6);
      c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = p.belly; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(-10, -12); c.quadraticCurveTo(0, -11, 7, -13); c.stroke();
      // Connected rose-pink frill with gold trim
      c.fillStyle = p.frill; c.strokeStyle = p.frillRim; c.lineWidth = 1.6;
      c.beginPath(); c.ellipse(9, -24, 7.2, 9.8, -0.18, 0, Math.PI * 2); c.fill(); c.stroke();
      // Connected snout & 3 ivory horns
      c.fillStyle = p.body; c.strokeStyle = p.light; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(11, -24); c.quadraticCurveTo(18, -24, 24, -19); c.lineTo(28, -15); c.quadraticCurveTo(27, -11, 21, -11); c.lineTo(10, -11); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#fffbeb'; c.lineWidth = 2.1;
      c.beginPath(); c.moveTo(14, -25); c.lineTo(26, -32); c.moveTo(16, -22); c.lineTo(25, -27); c.moveTo(23, -18); c.lineTo(29, -23); c.stroke();
      c.strokeStyle = p.light; c.lineWidth = 3.8;
      c.beginPath(); c.moveTo(-8, -10); c.lineTo(-7 + sw * 0.5, -1); c.moveTo(9, -10); c.lineTo(10 + sw * 0.5, -1); c.stroke();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(18.0, -18.8, 2.0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(18.6, -19.4, 0.75, 0, Math.PI * 2); c.fill();
      drawCap(c, 8.5, -35.5, -0.06, p);
    } else {
      // Narraptor — WITH cute tiny velociraptor hands + 2 curved sickle claws!
      c.strokeStyle = p.dark; c.lineWidth = 3.6;
      c.beginPath(); c.moveTo(-2, -13); c.lineTo(-3 - sw, -2); c.stroke();
      c.strokeStyle = '#fffbeb'; c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(-1 - sw, -2); c.quadraticCurveTo(2 - sw, -7, 5 - sw, -4.5); c.stroke();

      c.fillStyle = p.body; c.strokeStyle = p.light; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(-31, -20 + wag);
      c.lineTo(-4, -19);
      c.quadraticCurveTo(4, -21, 9, -29);
      c.lineTo(24, -28);
      c.quadraticCurveTo(27, -24, 19, -23);
      c.lineTo(13, -23);
      c.lineTo(8, -13);
      c.lineTo(-8, -13);
      c.closePath(); c.fill(); c.stroke();
      // Cute tiny velociraptor hands/arms!
      c.strokeStyle = p.light; c.lineWidth = 2.0;
      c.beginPath();
      c.moveTo(9, -19); c.lineTo(14.5, -15.5); c.lineTo(17.5, -16.5);
      c.moveTo(11, -20.5); c.lineTo(16, -17.5); c.lineTo(18.5, -18.5);
      c.stroke();
      // Back stripes
      c.strokeStyle = p.stripe; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-10, -19); c.lineTo(-7, -15); c.moveTo(-3, -19); c.lineTo(0, -15); c.stroke();
      // Front leg + 2nd ivory sickle claw
      c.strokeStyle = p.light; c.lineWidth = 3.6;
      c.beginPath(); c.moveTo(4, -13); c.lineTo(8 + sw, -2); c.stroke();
      c.strokeStyle = '#fffbeb'; c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(10 + sw, -2); c.quadraticCurveTo(13 + sw, -7, 16 + sw, -4.5); c.stroke();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(16.5, -26.5, 2.0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(17.1, -27.1, 0.75, 0, Math.PI * 2); c.fill();
      drawCap(c, 15.5, -32.2, 0.06, p);
    }

    c.restore();
  }

  /* -----------------------------------------------------------------------
     3. DINO SPACESHIP (Mode 02 Shooter — Dino piloting inside glass dome!)
     ----------------------------------------------------------------------- */
  function drawDinoShip(c, dinoId, x, y, time, opts = {}) {
    const { blink = false, hasShield = false, tigerAura = false, tilt = 0 } = opts;
    if (blink) return;
    const p = DINO_PAL[dinoId] || DINO_PAL.rex;
    c.save();
    c.translate(x, y);
    c.rotate(tilt);

    if (tigerAura) {
      const grad = c.createRadialGradient(0, -8, 10, 0, -8, 46);
      grad.addColorStop(0, 'rgba(251,146,60,0.48)'); grad.addColorStop(1, 'rgba(251,146,60,0)');
      c.fillStyle = grad; c.beginPath(); c.arc(0, -8, 46, 0, Math.PI * 2); c.fill();
    }

    // Twin plasma thrusters beneath ship!
    const fl = 9 + Math.sin(time * 28) * 4;
    [-12, 12].forEach(tx => {
      c.fillStyle = '#38bdf8';
      c.beginPath(); c.moveTo(tx - 5, 11); c.lineTo(tx, 11 + fl); c.lineTo(tx + 5, 11); c.closePath(); c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.moveTo(tx - 2.4, 11); c.lineTo(tx, 11 + fl * 0.6); c.lineTo(tx + 2.4, 11); c.closePath(); c.fill();
    });

    // Twin front wing blasters
    c.fillStyle = '#e2e8f0'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.2;
    c.fillRect(-23, -18, 4, 15); c.fillRect(19, -18, 4, 15);
    c.fillStyle = '#67e8f9';
    c.beginPath(); c.arc(-21, -19, 2.4, 0, Math.PI * 2); c.arc(21, -19, 2.4, 0, Math.PI * 2); c.fill();

    // Swept spaceship wings & fuselage in dino color
    c.fillStyle = p.dark; c.strokeStyle = '#e2e8f0'; c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(0, -28); c.lineTo(14, -10); c.lineTo(32, 6); c.lineTo(26, 12);
    c.lineTo(12, 9); c.lineTo(-12, 9); c.lineTo(-26, 12); c.lineTo(-32, 6); c.lineTo(-14, -10);
    c.closePath(); c.fill(); c.stroke();

    c.fillStyle = p.ship;
    c.beginPath();
    c.moveTo(0, -26); c.lineTo(12, -4); c.lineTo(10, 9); c.lineTo(-10, 9); c.lineTo(-12, -4);
    c.closePath(); c.fill();

    // Pilot Dino sitting right inside the cockpit!
    drawDino(c, dinoId, -2, -2, { scale: 0.56, legPhase: 0 });

    // Glowing glass cockpit dome over the dino
    const dome = c.createRadialGradient(-4, -18, 2, 0, -10, 18);
    dome.addColorStop(0, 'rgba(255,255,255,0.52)');
    dome.addColorStop(0.55, 'rgba(125,211,252,0.22)');
    dome.addColorStop(1, 'rgba(56,189,248,0.08)');
    c.fillStyle = dome; c.strokeStyle = '#bae6fd'; c.lineWidth = 1.3;
    c.beginPath(); c.ellipse(0, -10, 15, 16, 0, Math.PI, Math.PI * 2); c.closePath(); c.fill(); c.stroke();

    if (hasShield) {
      c.strokeStyle = '#5eead4'; c.fillStyle = 'rgba(94,234,212,0.12)'; c.lineWidth = 1.8;
      c.beginPath(); c.arc(0, -6, 38, 0, Math.PI * 2); c.fill(); c.stroke();
    }
    c.restore();
  }

  /* -----------------------------------------------------------------------
     4. AXOLOTL ALLY (Ajolote Cósmico mexicano!)
     ----------------------------------------------------------------------- */
  function drawAxolotl(c, x, y, time, scale = 1) {
    c.save();
    c.translate(x, y + Math.sin(time * 6) * 4);
    c.scale(scale, scale);
    c.lineCap = 'round'; c.lineJoin = 'round';
    // Translucent tail fin
    c.fillStyle = 'rgba(244, 114, 182, 0.65)'; c.strokeStyle = '#fbcfe8'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(-6, 0); c.quadraticCurveTo(-20, -7, -26, 0 + Math.sin(time * 10) * 3); c.quadraticCurveTo(-18, 7, -6, 3); c.closePath(); c.fill(); c.stroke();
    // Cute pink body & head
    c.fillStyle = '#f9a8d4'; c.strokeStyle = '#fdf2f8'; c.lineWidth = 1.4;
    c.beginPath(); c.ellipse(2, 1, 13, 9.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    // Fluffy external gills (3 on each side!)
    c.strokeStyle = '#ec4899'; c.lineWidth = 2.6;
    [[-6, -5, -13, -10], [-7, 0, -15, -1], [-6, 5, -12, 9],
     [8, -6, 15, -11], [10, -1, 17, -2], [9, 4, 15, 8]].forEach(([x1, y1, x2, y2]) => {
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    });
    // Happy eyes & smile
    c.fillStyle = '#0f172a';
    c.beginPath(); c.arc(1.5, -1, 1.8, 0, Math.PI * 2); c.arc(8.5, -1, 1.8, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff';
    c.beginPath(); c.arc(2.0, -1.5, 0.6, 0, Math.PI * 2); c.arc(9.0, -1.5, 0.6, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#9d174d'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(5, 2, 3, 0.1 * Math.PI, 0.9 * Math.PI); c.stroke();
    c.restore();
  }

  /* -----------------------------------------------------------------------
     5. PRO MARIO-KART 64 STYLE KART RACER (Steer, Drift Sparks, Turbo!)
     ----------------------------------------------------------------------- */
  function drawKartRacer(c, x, y, scale, opts = {}) {
    const {
      kind = 'dino', dinoId = 'rex', img = null, imgLoaded = false,
      label = '', ghost = false, spin = 0, turbo = false, tigerAura = false,
      hasShield = false, wheelPhase = 0, steer = 0, drift = 0, driftCharge = 0
    } = opts;
    const p = DINO_PAL[dinoId] || DINO_PAL.rex;
    const bodyCol = kind === 'hana' ? '#f472b6' : (kind === 'matilda' ? '#2dd4bf' : p.kart);

    c.save();
    c.translate(x, y);
    if (spin > 0) c.rotate(spin * 14);
    else c.rotate(steer * 0.16 + drift * 0.24);
    c.scale(scale, scale);
    if (ghost) c.globalAlpha = 0.68;

    if (tigerAura) {
      const g = c.createRadialGradient(0, -16, 6, 0, -16, 48);
      g.addColorStop(0, 'rgba(251,146,60,0.50)'); g.addColorStop(1, 'rgba(251,146,60,0)');
      c.fillStyle = g; c.beginPath(); c.arc(0, -16, 48, 0, Math.PI * 2); c.fill();
    }

    // Drift sparks under rear tires (Blue -> Orange Mini-Turbo!)
    if (Math.abs(drift) > 0.1) {
      const spCol = driftCharge >= 1.0 ? '#fb923c' : '#38bdf8';
      c.save();
      c.fillStyle = spCol; c.shadowColor = spCol; c.shadowBlur = 10;
      [-26, 26].forEach(wx => {
        for (let k = 0; k < 4; k++) {
          const sx = wx - drift * (6 + k * 5) + Math.sin(wheelPhase * 20 + k) * 3;
          const sy = 10 - k * 2.5 + Math.cos(wheelPhase * 24 + k) * 2;
          c.beginPath(); c.arc(sx, sy, 2.8 - k * 0.4, 0, Math.PI * 2); c.fill();
        }
      });
      c.restore();
    }

    if (turbo) {
      c.fillStyle = '#ffd166';
      c.beginPath(); c.moveTo(-14, 8); c.lineTo(0, 26 + Math.sin(wheelPhase * 18) * 6); c.lineTo(14, 8); c.closePath(); c.fill();
      c.fillStyle = '#ff5a36';
      c.beginPath(); c.moveTo(-8, 8); c.lineTo(0, 18); c.lineTo(8, 8); c.closePath(); c.fill();
    }

    // Ground shadow
    c.fillStyle = 'rgba(0, 0, 0, 0.48)';
    c.beginPath(); c.ellipse(0, 12, 31, 7.5, 0, 0, Math.PI * 2); c.fill();

    // Driver seated inside kart
    if (kind === 'dino') {
      drawDino(c, dinoId, steer * 3, -5, { scale: 0.72, legPhase: 0, alpha: 1 });
    } else if (img && imgLoaded) {
      c.save();
      c.beginPath(); c.arc(0, -23, 18, 0, Math.PI * 2); c.clip();
      c.fillStyle = 'rgba(15, 23, 42, 0.7)'; c.fillRect(-18, -41, 36, 36);
      c.drawImage(img, -18, -41, 36, 36);
      c.restore();
      c.strokeStyle = bodyCol; c.lineWidth = 2.2;
      c.beginPath(); c.arc(0, -23, 18, 0, Math.PI * 2); c.stroke();
    } else {
      c.fillStyle = bodyCol; c.beginPath(); c.arc(0, -22, 14, 0, Math.PI * 2); c.fill();
    }

    // Sleek Mario-Kart rear chassis
    c.fillStyle = ghost ? 'rgba(148, 163, 184, 0.56)' : bodyCol;
    c.strokeStyle = ghost ? '#e2e8f0' : '#fffbeb';
    c.lineWidth = 1.6;
    c.beginPath(); c.roundRect(-25, -8, 50, 18, 7); c.fill(); c.stroke();

    // Spoiler + dual chrome exhaust pipes
    c.fillStyle = '#0f172a'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(-21, -14, 42, 5, 2); c.fill(); c.stroke();
    c.fillStyle = '#cbd5e1';
    c.fillRect(-12, 4, 6, 6); c.fillRect(6, 4, 6, 6);
    c.fillStyle = '#ff4d6d';
    c.fillRect(-20, -4, 6, 4); c.fillRect(14, -4, 6, 4);

    // Rear rubber tires bouncing subtly over dirt road!
    const bump = Math.sin(wheelPhase * 12) * 1.0;
    c.fillStyle = '#0f172a'; c.strokeStyle = '#94a3b8'; c.lineWidth = 1.5;
    c.beginPath(); c.roundRect(-31, -5 + bump, 10, 18, 3); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(21, -5 - bump, 10, 18, 3); c.fill(); c.stroke();

    if (hasShield) {
      c.strokeStyle = '#5eead4'; c.fillStyle = 'rgba(94,234,212,0.14)'; c.lineWidth = 1.8;
      c.beginPath(); c.arc(0, -12, 35, 0, Math.PI * 2); c.fill(); c.stroke();
    }

    // Crisp floating name badge above rival / ghost
    if (label) {
      c.globalAlpha = 1;
      c.font = '700 10px "Plus Jakarta Sans", sans-serif';
      const tw = c.measureText(label).width + 14;
      c.fillStyle = ghost ? 'rgba(15, 23, 42, 0.88)' : 'rgba(4, 10, 24, 0.86)';
      c.strokeStyle = ghost ? '#62e6f0' : '#ffd87a';
      c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(-tw * 0.5, -58, tw, 17, 8.5); c.fill(); c.stroke();
      c.fillStyle = ghost ? '#e0f2fe' : '#fff8eb';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(label, 0, -49.5);
    }

    c.restore();
  }

  /* -----------------------------------------------------------------------
     6. THREE COMPLETELY DISTINCT WORLDS (Mode 1, Mode 2 Space, Mode 3 Mexico!)
     ----------------------------------------------------------------------- */
  const SKY_THEMES = [
    { nameEn: 'Orizaba Sunset', nameEs: 'Atardecer en Orizaba', top: '#181442', mid: '#56295d', bot: '#c9655c', hillA: '#2a1842', hillB: '#1a1236', line: '#ffd87a', papel: true,  sun: 'sunset' },
    { nameEn: 'Cosmic Night',   nameEs: 'Noche Cósmica',        top: '#040819', mid: '#0d1b3f', bot: '#1b2c5c', hillA: '#0d1836', hillB: '#081026', line: '#ebd08c', papel: false, sun: 'moon' },
    { nameEn: 'Festival Dawn',  nameEs: 'Amanecer Festival',    top: '#1a1240', mid: '#3a246b', bot: '#246b7d', hillA: '#1d1b4a', hillB: '#121836', line: '#62e6f0', papel: true,  sun: 'dawn' }
  ];

  const BG_STARS = Array.from({ length: 65 }, () => ({
    nx: Math.random(), ny: Math.random(),
    r: 0.7 + Math.random() * 1.6, p: Math.random() * Math.PI * 2,
    spd: 0.35 + Math.random() * 0.9,
    c: ['#ffffff', '#ffd87a', '#9fd9e0', '#f9a8d4', '#c4b5fd'][Math.floor(Math.random() * 5)]
  }));

  function drawPapelPicado(c, W, time, scrollX, yTop = 40) {
    const colors = ['#ec4899', '#06b6d4', '#f59e0b', '#10b981', '#a855f7', '#fb7185'];
    const segW = 46;
    const offset = -((scrollX * 0.25) % segW);
    c.save();
    c.strokeStyle = 'rgba(255, 248, 235, 0.38)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(0, yTop); c.quadraticCurveTo(W * 0.5, yTop + 16, W, yTop); c.stroke();
    for (let x = offset - segW; x < W + segW; x += segW) {
      const u = Math.max(0, Math.min(1, x / Math.max(W, 1)));
      const sag = yTop + Math.sin(u * Math.PI) * 14;
      const sway = Math.sin(time * 3 + x * 0.04) * 2.5;
      const col = colors[Math.abs(Math.floor((x - offset) / segW)) % colors.length];
      c.save(); c.translate(x, sag); c.rotate(sway * 0.03);
      c.fillStyle = col; c.globalAlpha = 0.82;
      c.beginPath();
      c.moveTo(0, 0); c.lineTo(36, 0); c.lineTo(36, 22);
      c.lineTo(27, 17); c.lineTo(18, 23); c.lineTo(9, 17); c.lineTo(0, 22);
      c.closePath(); c.fill();
      c.fillStyle = 'rgba(4, 8, 22, 0.55)';
      c.beginPath(); c.arc(18, 9.5, 3.6, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    c.restore();
  }

  /* -----------------------------------------------------------------------
     v70 ILLUSTRATED COSMIC HELPERS (100% Original Crisp Canvas 2D Vectors!)
     - Inspired by classic storybook planets: banded gas giants, multi-ringed
       Saturns, continent Earth-likes, violet twin-ring exoplanets, cratered
       moons, spiral galaxies, asteroid clusters & bright comets.
     ----------------------------------------------------------------------- */
  function drawSpiralGalaxy(c, x, y, rx, ry, rot, time, tint = 'violet', alpha = 0.65) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.globalAlpha = alpha;
    // Soft outer halo
    const hg = c.createRadialGradient(0, 0, 2, 0, 0, rx * 1.15);
    if (tint === 'gold') {
      hg.addColorStop(0, 'rgba(255, 240, 190, 0.52)');
      hg.addColorStop(0.45, 'rgba(236, 72, 153, 0.22)');
      hg.addColorStop(1, 'rgba(30, 27, 75, 0)');
    } else {
      hg.addColorStop(0, 'rgba(224, 242, 254, 0.48)');
      hg.addColorStop(0.45, 'rgba(139, 92, 246, 0.24)');
      hg.addColorStop(1, 'rgba(15, 23, 42, 0)');
    }
    c.fillStyle = hg;
    c.beginPath(); c.ellipse(0, 0, rx * 1.15, ry * 1.45, 0, 0, Math.PI * 2); c.fill();

    // Tilted logarithmic spiral arms
    c.save();
    c.scale(1, ry / Math.max(1, rx));
    for (let arm = 0; arm < 2; arm++) {
      const baseA = arm * Math.PI + time * 0.12;
      c.strokeStyle = tint === 'gold'
        ? (arm === 0 ? 'rgba(253, 224, 71, 0.55)' : 'rgba(244, 114, 182, 0.45)')
        : (arm === 0 ? 'rgba(125, 211, 252, 0.52)' : 'rgba(196, 181, 253, 0.46)');
      c.lineWidth = 2.6;
      c.beginPath();
      for (let s = 0; s <= 26; s++) {
        const u = s / 26;
        const rr = u * rx * 0.96;
        const a = baseA + u * 4.4;
        const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
        if (s === 0) c.moveTo(px, py); else c.lineTo(px, py);
      }
      c.stroke();

      // Delicate star dust dots trailing each arm
      for (let d = 1; d <= 10; d++) {
        const u = d / 10;
        const rr = u * rx * 0.98;
        const a = baseA + u * 4.4 + ((d % 2) ? 0.18 : -0.18);
        c.fillStyle = d % 2 === 0 ? '#fffbeb' : '#a5f3fc';
        c.beginPath(); c.arc(Math.cos(a) * rr, Math.sin(a) * rr, 1.3 + (1 - u), 0, Math.PI * 2); c.fill();
      }
    }
    // Luminous galactic nucleus
    const core = c.createRadialGradient(0, 0, 1, 0, 0, rx * 0.24);
    core.addColorStop(0, '#ffffff');
    core.addColorStop(0.45, tint === 'gold' ? '#fde68a' : '#e0f2fe');
    core.addColorStop(1, 'rgba(167, 139, 250, 0)');
    c.fillStyle = core; c.beginPath(); c.arc(0, 0, rx * 0.24, 0, Math.PI * 2); c.fill();
    c.restore();
    c.restore();
  }

  function drawIllustratedPlanet(c, kind, x, y, r, time, alpha = 1) {
    c.save();
    c.translate(x, y);
    c.globalAlpha = alpha;

    // Helper for back/front Saturn ring arcs
    function drawRingHalf(rx, ry, tilt, front, col1, col2, lw1, lw2) {
      c.save();
      c.rotate(tilt);
      const a0 = front ? 0 : Math.PI;
      const a1 = front ? Math.PI : Math.PI * 2;
      c.strokeStyle = col1; c.lineWidth = lw1;
      c.beginPath(); c.ellipse(0, 0, rx, ry, 0, a0, a1); c.stroke();
      c.strokeStyle = col2; c.lineWidth = lw2;
      c.beginPath(); c.ellipse(0, 0, rx * 0.80, ry * 0.80, 0, a0, a1); c.stroke();
      c.restore();
    }

    // Soft atmospheric rim glow
    const atmCols = {
      amber_gas: 'rgba(251, 146, 60, 0.28)',
      rose_saturn: 'rgba(251, 113, 133, 0.26)',
      earth_like: 'rgba(56, 189, 248, 0.34)',
      violet_ringed: 'rgba(192, 132, 252, 0.30)',
      crater_moon: 'rgba(226, 232, 240, 0.24)'
    };
    const ag = c.createRadialGradient(0, 0, r * 0.72, 0, 0, r * 1.48);
    ag.addColorStop(0, atmCols[kind] || 'rgba(148, 163, 184, 0.2)');
    ag.addColorStop(1, 'rgba(15, 23, 42, 0)');
    c.fillStyle = ag; c.beginPath(); c.arc(0, 0, r * 1.48, 0, Math.PI * 2); c.fill();

    // Back ring halves for ringed planets
    if (kind === 'rose_saturn') {
      drawRingHalf(r * 2.02, r * 0.50, -0.32, false, 'rgba(253, 186, 164, 0.65)', 'rgba(254, 240, 138, 0.52)', Math.max(3, r * 0.16), Math.max(2, r * 0.10));
    } else if (kind === 'violet_ringed') {
      drawRingHalf(r * 1.88, r * 0.44, 0.38, false, 'rgba(103, 232, 249, 0.55)', 'rgba(232, 121, 249, 0.45)', Math.max(2, r * 0.10), Math.max(1.5, r * 0.08));
      drawRingHalf(r * 1.72, r * 0.38, -0.44, false, 'rgba(253, 224, 71, 0.46)', 'rgba(167, 139, 250, 0.35)', Math.max(1.8, r * 0.08), Math.max(1.2, r * 0.05));
    }

    // Planet sphere base clipped for surface details!
    c.save();
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.clip();

    if (kind === 'amber_gas') {
      const sg = c.createLinearGradient(-r, -r, r, r);
      sg.addColorStop(0, '#fcd34d'); sg.addColorStop(0.38, '#ea580c'); sg.addColorStop(0.75, '#9a3412'); sg.addColorStop(1, '#431407');
      c.fillStyle = sg; c.fillRect(-r, -r, r * 2, r * 2);
      // Wavy gas-giant cloud bands
      const bands = [
        { y: -0.60, h: 0.22, col: 'rgba(254, 215, 170, 0.55)' },
        { y: -0.28, h: 0.18, col: 'rgba(180, 83, 9, 0.52)' },
        { y:  0.04, h: 0.24, col: 'rgba(253, 186, 116, 0.50)' },
        { y:  0.34, h: 0.19, col: 'rgba(154, 52, 18, 0.56)' },
        { y:  0.62, h: 0.20, col: 'rgba(251, 146, 60, 0.42)' }
      ];
      bands.forEach((b, idx) => {
        const shift = Math.sin(time * 0.4 + idx) * r * 0.06;
        c.fillStyle = b.col;
        c.beginPath();
        c.moveTo(-r - 4, b.y * r);
        c.bezierCurveTo(-r * 0.35 + shift, (b.y - 0.12) * r, r * 0.35 + shift, (b.y + 0.12) * r, r + 4, (b.y - 0.04) * r);
        c.lineTo(r + 4, (b.y + b.h) * r);
        c.bezierCurveTo(r * 0.35 + shift, (b.y + b.h + 0.10) * r, -r * 0.35 + shift, (b.y + b.h - 0.10) * r, -r - 4, (b.y + b.h) * r);
        c.closePath(); c.fill();
      });
      // Great swirling storm oval
      c.fillStyle = 'rgba(220, 38, 38, 0.55)'; c.strokeStyle = 'rgba(254, 243, 199, 0.55)'; c.lineWidth = Math.max(1, r * 0.04);
      c.beginPath(); c.ellipse(-r * 0.22, r * 0.16, r * 0.24, r * 0.12, -0.1, 0, Math.PI * 2); c.fill(); c.stroke();
    } else if (kind === 'rose_saturn') {
      const sg = c.createLinearGradient(-r, -r, r, r);
      sg.addColorStop(0, '#fecdd3'); sg.addColorStop(0.45, '#fb7185'); sg.addColorStop(0.8, '#be123c'); sg.addColorStop(1, '#4c0519');
      c.fillStyle = sg; c.fillRect(-r, -r, r * 2, r * 2);
      c.rotate(-0.22);
      [-0.55, -0.22, 0.08, 0.38, 0.64].forEach((by, idx) => {
        c.fillStyle = idx % 2 === 0 ? 'rgba(255, 237, 213, 0.45)' : 'rgba(136, 19, 55, 0.35)';
        c.fillRect(-r * 1.3, by * r, r * 2.6, r * 0.16);
      });
      // Subtle ring shadow arc across planet
      c.strokeStyle = 'rgba(30, 10, 28, 0.32)'; c.lineWidth = Math.max(2, r * 0.10);
      c.beginPath(); c.moveTo(-r * 1.2, r * 0.10); c.quadraticCurveTo(0, r * 0.26, r * 1.2, r * 0.05); c.stroke();
      c.rotate(0.22);
    } else if (kind === 'earth_like') {
      const og = c.createRadialGradient(-r * 0.32, -r * 0.34, r * 0.1, 0, 0, r * 1.1);
      og.addColorStop(0, '#38bdf8'); og.addColorStop(0.55, '#0284c7'); og.addColorStop(1, '#082f49');
      c.fillStyle = og; c.fillRect(-r, -r, r * 2, r * 2);
      // Organic stylized continents (emerald-olive)
      c.fillStyle = '#4ade80';
      c.beginPath(); c.ellipse(-r * 0.36, -r * 0.18, r * 0.36, r * 0.24, -0.45, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#22c55e';
      c.beginPath(); c.ellipse(-r * 0.22, r * 0.32, r * 0.22, r * 0.30, 0.25, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#84cc16';
      c.beginPath(); c.ellipse(r * 0.44, -r * 0.05, r * 0.28, r * 0.24, 0.5, 0, Math.PI * 2); c.fill();
      // Subtle white polar cap & drifting translucent cloud ribbons
      c.fillStyle = 'rgba(248, 250, 252, 0.72)';
      c.beginPath(); c.ellipse(0, -r * 0.88, r * 0.52, r * 0.18, 0, 0, Math.PI * 2); c.fill();
      const cw = Math.sin(time * 0.35) * r * 0.10;
      c.fillStyle = 'rgba(255, 255, 255, 0.55)';
      c.beginPath(); c.roundRect(-r * 0.65 + cw, -r * 0.42, r * 0.70, r * 0.13, r * 0.08); c.fill();
      c.beginPath(); c.roundRect(r * 0.05 - cw, r * 0.22, r * 0.68, r * 0.13, r * 0.08); c.fill();
    } else if (kind === 'violet_ringed') {
      const vg = c.createLinearGradient(-r, -r, r, r);
      vg.addColorStop(0, '#f0abfc'); vg.addColorStop(0.45, '#9333ea'); vg.addColorStop(1, '#2e1065');
      c.fillStyle = vg; c.fillRect(-r, -r, r * 2, r * 2);
      [-0.5, -0.15, 0.22, 0.52].forEach((by, idx) => {
        c.fillStyle = idx % 2 === 0 ? 'rgba(103, 232, 249, 0.34)' : 'rgba(253, 224, 71, 0.28)';
        c.beginPath();
        c.moveTo(-r - 2, by * r);
        c.quadraticCurveTo(0, (by + (idx % 2 ? -0.16 : 0.16)) * r, r + 2, by * r);
        c.lineTo(r + 2, (by + 0.14) * r);
        c.quadraticCurveTo(0, (by + 0.14 + (idx % 2 ? -0.16 : 0.16)) * r, -r - 2, (by + 0.14) * r);
        c.closePath(); c.fill();
      });
    } else {
      // Cratered silver-slate moon!
      const mg = c.createRadialGradient(-r * 0.32, -r * 0.34, r * 0.1, 0, 0, r * 1.15);
      mg.addColorStop(0, '#f8fafc'); mg.addColorStop(0.55, '#94a3b8'); mg.addColorStop(1, '#1e293b');
      c.fillStyle = mg; c.fillRect(-r, -r, r * 2, r * 2);
      const craters = [
        [-0.36, -0.24, 0.20], [0.22, 0.26, 0.25], [0.24, -0.38, 0.14],
        [-0.18, 0.42, 0.12], [-0.52, 0.16, 0.11], [0.46, -0.04, 0.10]
      ];
      craters.forEach(([cx, cy, cr]) => {
        c.fillStyle = 'rgba(30, 41, 59, 0.42)';
        c.beginPath(); c.arc(cx * r, cy * r, cr * r, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(248, 250, 252, 0.35)'; c.lineWidth = Math.max(0.8, r * 0.03);
        c.beginPath(); c.arc(cx * r, cy * r, cr * r * 0.92, Math.PI * 0.1, Math.PI * 0.9); c.stroke();
      });
    }

    // Crisp crescent 3D terminator shadow & subtle specular rim on every planet!
    const sh = c.createRadialGradient(-r * 0.42, -r * 0.42, r * 0.18, r * 0.15, r * 0.15, r * 1.25);
    sh.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
    sh.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
    sh.addColorStop(1, 'rgba(2, 6, 23, 0.68)');
    c.fillStyle = sh; c.fillRect(-r, -r, r * 2, r * 2);
    c.restore();

    // Subtle crisp outline rim
    c.strokeStyle = 'rgba(255, 255, 255, 0.22)'; c.lineWidth = 1.0;
    c.beginPath(); c.arc(0, 0, r, 0, Math.PI * 2); c.stroke();

    // Front ring halves for ringed planets
    if (kind === 'rose_saturn') {
      drawRingHalf(r * 2.02, r * 0.50, -0.32, true, 'rgba(255, 237, 213, 0.85)', 'rgba(253, 186, 164, 0.68)', Math.max(3, r * 0.16), Math.max(2, r * 0.10));
    } else if (kind === 'violet_ringed') {
      drawRingHalf(r * 1.88, r * 0.44, 0.38, true, 'rgba(165, 243, 252, 0.78)', 'rgba(240, 171, 252, 0.65)', Math.max(2, r * 0.10), Math.max(1.5, r * 0.08));
      drawRingHalf(r * 1.72, r * 0.38, -0.44, true, 'rgba(254, 240, 138, 0.72)', 'rgba(196, 181, 253, 0.55)', Math.max(1.8, r * 0.08), Math.max(1.2, r * 0.05));
      // Tiny orbiting moonlet
      const ma = time * 1.1;
      const mx = Math.cos(ma) * r * 1.55, my = Math.sin(ma) * r * 0.42;
      c.fillStyle = '#fef08a';
      c.beginPath(); c.arc(mx, my, Math.max(2.5, r * 0.13), 0, Math.PI * 2); c.fill();
    }

    c.restore();
  }

  function drawCosmicComet(c, x, y, len, angle, alpha = 0.9) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.globalAlpha = alpha;
    const tg = c.createLinearGradient(0, 0, -len, 0);
    tg.addColorStop(0, 'rgba(255, 251, 235, 0.95)');
    tg.addColorStop(0.25, 'rgba(103, 232, 249, 0.58)');
    tg.addColorStop(0.65, 'rgba(168, 85, 247, 0.25)');
    tg.addColorStop(1, 'rgba(15, 23, 42, 0)');
    c.fillStyle = tg;
    c.beginPath(); c.moveTo(4, -5); c.lineTo(-len, -1); c.lineTo(-len, 1); c.lineTo(4, 5); c.closePath(); c.fill();
    c.fillStyle = '#fffbeb';
    c.shadowColor = '#67e8f9'; c.shadowBlur = 12;
    c.beginPath(); c.arc(0, 0, 3.8, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  // MODE 01 BACKDROP: Polished Multi-Layer Orizaba Horizon (NO misaligned train!)
  function drawHorizonBackdrop(c, W, H, themeIdx, time, scrollX = 0) {
    const th = SKY_THEMES[themeIdx % SKY_THEMES.length];
    const baseLine = H * 0.78;
    const g = c.createLinearGradient(0, 0, 0, baseLine + 16);
    g.addColorStop(0, th.top); g.addColorStop(0.55, th.mid); g.addColorStop(1, th.bot);
    c.fillStyle = g; c.fillRect(0, 0, W, baseLine + 16);

    // Subtle twinkling stars
    for (const st of BG_STARS) {
      if (st.ny > 0.62) continue;
      const tw = 0.35 + 0.65 * Math.sin(time * 2.0 + st.p);
      c.globalAlpha = (th.sun === 'sunset' ? 0.45 : 0.88) * tw;
      c.fillStyle = st.c; c.beginPath(); c.arc(st.nx * W, st.ny * H, st.r, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;

    // Luminous Sun / Crescent Moon with soft atmospheric rays!
    const cx = W * 0.79, cy = H * 0.24;
    if (th.sun === 'moon') {
      c.save();
      const mh = c.createRadialGradient(cx, cy, 8, cx, cy, 78);
      mh.addColorStop(0, 'rgba(255, 243, 209, 0.38)'); mh.addColorStop(1, 'rgba(255, 243, 209, 0)');
      c.fillStyle = mh; c.beginPath(); c.arc(cx, cy, 78, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fff3d1'; c.shadowColor = '#ffd87a'; c.shadowBlur = 24;
      c.beginPath(); c.arc(cx, cy, 24, 0, Math.PI * 2); c.fill();
      c.shadowBlur = 0; c.fillStyle = th.top;
      c.beginPath(); c.arc(cx + 9, cy - 5, 21, 0, Math.PI * 2); c.fill();
      c.restore();
    } else {
      c.save();
      const sg = c.createRadialGradient(cx, cy + 16, 8, cx, cy + 16, 98);
      sg.addColorStop(0, th.sun === 'sunset' ? '#fff7d6' : '#cffafe');
      sg.addColorStop(0.28, th.sun === 'sunset' ? '#fde047' : '#a5f3fc');
      sg.addColorStop(0.60, th.sun === 'sunset' ? 'rgba(251,146,60,0.34)' : 'rgba(192,132,252,0.30)');
      sg.addColorStop(1, 'rgba(251,146,60,0)');
      c.fillStyle = sg; c.beginPath(); c.arc(cx, cy + 16, 98, 0, Math.PI * 2); c.fill();
      // Subtle stylized diagonal sunbeams
      c.globalAlpha = 0.08;
      c.fillStyle = th.sun === 'sunset' ? '#fef08a' : '#a5f3fc';
      for (let r = 0; r < 3; r++) {
        c.beginPath();
        c.moveTo(cx - 10 + r * 14, cy + 10);
        c.lineTo(cx - 110 + r * 65, baseLine);
        c.lineTo(cx - 65 + r * 65, baseLine);
        c.closePath(); c.fill();
      }
      c.restore();
    }

    // Soft layered clouds drifting slowly across the sky
    const cloudCol = th.sun === 'sunset' ? 'rgba(255, 212, 185, 0.22)' : (th.sun === 'dawn' ? 'rgba(196, 181, 253, 0.20)' : 'rgba(148, 163, 184, 0.14)');
    c.fillStyle = cloudCol;
    for (let i = 0; i < 4; i++) {
      const clx = ((W + 200) - (((time * (10 + i * 2.5) + scrollX * 0.03) + i * 260) % (W + 300)));
      const cly = H * (0.16 + (i % 2) * 0.11);
      c.beginPath();
      c.ellipse(clx, cly, 44, 10, 0, 0, Math.PI * 2);
      c.ellipse(clx + 26, cly - 5, 28, 9, 0, 0, Math.PI * 2);
      c.ellipse(clx - 24, cly + 1, 26, 7.5, 0, 0, Math.PI * 2);
      c.fill();
    }

    // Layer 1: Far distant Sierra Madre haze
    c.save();
    c.fillStyle = th.hillA;
    c.globalAlpha = 0.62;
    c.beginPath(); c.moveTo(0, baseLine);
    for (let x = 0; x <= W + 40; x += 40) {
      c.lineTo(x, baseLine - 46 - Math.sin((x + scrollX * 0.04) * 0.008) * 28 - Math.cos((x + scrollX * 0.04) * 0.017) * 14);
    }
    c.lineTo(W, baseLine); c.closePath(); c.fill();
    c.restore();

    // Layer 2: Proportional Pico de Orizaba (Citlaltépetl) w/ fumarola (v78 mobile-safe!)
    const pSlow = (scrollX * 0.06) % (W + 340);
    const peakX = W * 0.64 - pSlow * 0.22;
    const peakH = Math.min(148, H * 0.30, W * 0.34);
    const peakY = baseLine - peakH;
    const halfW = peakH * 1.48;
    const topW  = Math.max(7, peakH * 0.095);
    const snH   = peakH * 0.35;
    const snW   = halfW * 0.37;
    c.save();
    c.fillStyle = th.hillA;
    c.beginPath();
    c.moveTo(peakX - halfW, baseLine);
    c.quadraticCurveTo(peakX - halfW * 0.42, peakY + peakH * 0.54, peakX - topW, peakY);
    c.lineTo(peakX + topW, peakY);
    c.quadraticCurveTo(peakX + halfW * 0.42, peakY + peakH * 0.54, peakX + halfW, baseLine);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(10, 8, 28, 0.34)';
    c.beginPath();
    c.moveTo(peakX + topW * 0.15, peakY); c.lineTo(peakX + topW, peakY);
    c.quadraticCurveTo(peakX + halfW * 0.42, peakY + peakH * 0.54, peakX + halfW, baseLine);
    c.lineTo(peakX + halfW * 0.16, baseLine);
    c.quadraticCurveTo(peakX + halfW * 0.08, peakY + peakH * 0.50, peakX + topW * 0.15, peakY);
    c.closePath(); c.fill();
    c.fillStyle = th.sun === 'moon' ? 'rgba(226, 232, 240, 0.80)' : 'rgba(255, 248, 240, 0.90)';
    c.beginPath();
    c.moveTo(peakX - topW, peakY);
    c.lineTo(peakX + topW, peakY);
    c.quadraticCurveTo(peakX + snW * 0.62, peakY + snH * 0.60, peakX + snW, peakY + snH);
    c.lineTo(peakX + snW * 0.62, peakY + snH * 0.78);
    c.lineTo(peakX + snW * 0.30, peakY + snH * 1.04);
    c.lineTo(peakX,              peakY + snH * 0.76);
    c.lineTo(peakX - snW * 0.30, peakY + snH * 1.02);
    c.lineTo(peakX - snW * 0.62, peakY + snH * 0.78);
    c.lineTo(peakX - snW,        peakY + snH);
    c.quadraticCurveTo(peakX - snW * 0.62, peakY + snH * 0.60, peakX - topW, peakY);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(15, 23, 42, 0.22)';
    c.beginPath();
    c.moveTo(peakX + topW * 0.15, peakY); c.lineTo(peakX + topW, peakY);
    c.quadraticCurveTo(peakX + snW * 0.62, peakY + snH * 0.60, peakX + snW, peakY + snH);
    c.lineTo(peakX + snW * 0.30, peakY + snH * 0.72);
    c.closePath(); c.fill();
    drawFumarola(c, peakX, peakY - 1, time, { scale: Math.max(0.45, peakH / 195), driftX: -46 * (peakH / 145), riseY: 44 * (peakH / 145), count: 7, speed: 0.22 });
    c.restore();

    // Layer 3: Midground lush rolling Veracruz hills + soft Palacio de Hierro dome silhouette in distance!
    c.save();
    c.fillStyle = th.hillB;
    c.beginPath(); c.moveTo(0, baseLine);
    for (let x = 0; x <= W + 40; x += 40) {
      c.lineTo(x, baseLine - 20 - Math.sin((x + scrollX * 0.14) * 0.011) * 18 - Math.cos((x + scrollX * 0.14) * 0.025) * 6);
    }
    c.lineTo(W, baseLine); c.closePath(); c.fill();

    // Subtle distant colonial skyline silhouettes (cypress trees + Palacio dome) scrolling slowly on horizon
    const silOffset = -((scrollX * 0.16) % 340);
    c.fillStyle = 'rgba(14, 10, 32, 0.48)';
    for (let sx = silOffset; sx < W + 340; sx += 340) {
      // Distant Palacio de Hierro cupola silhouette
      c.fillRect(sx + 80, baseLine - 34, 48, 34);
      c.fillRect(sx + 94, baseLine - 46, 20, 12);
      c.beginPath(); c.arc(sx + 104, baseLine - 46, 10, Math.PI, 0); c.fill();
      c.fillRect(sx + 103, baseLine - 62, 2, 10);
      // Warm distant lit arch windows
      c.fillStyle = 'rgba(255, 224, 130, 0.42)';
      [sx + 86, sx + 96, sx + 112, sx + 122].forEach(wx => c.fillRect(wx, baseLine - 26, 3.5, 6));
      c.fillStyle = 'rgba(14, 10, 32, 0.48)';
      // Gentle pine trees flanking horizon
      [sx + 30, sx + 48, sx + 220, sx + 245, sx + 290].forEach((tx, idx) => {
        const thh = 20 + (idx % 3) * 8;
        c.beginPath(); c.moveTo(tx, baseLine - thh - 8); c.lineTo(tx - 9, baseLine); c.lineTo(tx + 9, baseLine); c.closePath(); c.fill();
      });
    }
    c.restore();

    // Layer 4: Textured Horizon Runway Floor (speed dashes + subtle stone edge!)
    const flG = c.createLinearGradient(0, baseLine, 0, H);
    flG.addColorStop(0, th.hillB);
    flG.addColorStop(0.28, '#140f2d');
    flG.addColorStop(1, '#070614');
    c.fillStyle = flG; c.fillRect(0, baseLine, W, H - baseLine);

    const dashOff = -((scrollX * 1.0) % 64);
    c.fillStyle = th.line;
    c.globalAlpha = 0.24;
    for (let dx = dashOff; dx < W + 64; dx += 64) {
      c.fillRect(dx, baseLine + 14, 24, 2.5);
    }
    c.globalAlpha = 0.14;
    for (let dx = -((scrollX * 0.65) % 90); dx < W + 90; dx += 90) {
      c.fillRect(dx + 14, baseLine + 32, 16, 2);
      c.fillRect(dx + 58, baseLine + 52, 10, 1.8);
    }
    c.globalAlpha = 1;

    // Gentle floating golden firefly motes
    for (let m = 0; m < 10; m++) {
      const mx = ((W + 40) - (((time * 18 + scrollX * 0.12) + m * 107) % (W + 80)));
      const my = baseLine - 22 - (m * 29) % Math.max(40, H * 0.34) + Math.sin(time * 2.4 + m) * 10;
      c.fillStyle = '#fde68a';
      c.globalAlpha = 0.25 + 0.45 * Math.sin(time * 3.8 + m);
      c.beginPath(); c.arc(mx, my, 1.7, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;

    if (th.papel) drawPapelPicado(c, W, time, scrollX, 42);
    return th;
  }

  // MODE 02 BACKDROP: DEEP ILLUSTRATED OUTER SPACE (Purely Decorative Parallax Planets!)
  function drawSpaceBackdrop(c, W, H, time) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#020411'); g.addColorStop(0.45, '#090e2b'); g.addColorStop(1, '#180d33');
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    // Sweeping diagonal cosmic nebula ribbons (storybook universe vibe!)
    c.save();
    c.globalAlpha = 0.18;
    const ribG = c.createLinearGradient(0, 0, W, H);
    ribG.addColorStop(0, '#6366f1'); ribG.addColorStop(0.5, '#ec4899'); ribG.addColorStop(1, '#06b6d4');
    c.fillStyle = ribG;
    c.beginPath();
    c.moveTo(-20, H * 0.18);
    c.bezierCurveTo(W * 0.28, H * 0.05, W * 0.65, H * 0.50, W + 20, H * 0.30);
    c.lineTo(W + 20, H * 0.48);
    c.bezierCurveTo(W * 0.60, H * 0.68, W * 0.25, H * 0.24, -20, H * 0.36);
    c.closePath(); c.fill();
    c.restore();

    const n1 = c.createRadialGradient(W * 0.22, H * 0.28, 12, W * 0.22, H * 0.28, W * 0.40);
    n1.addColorStop(0, 'rgba(139, 92, 246, 0.24)'); n1.addColorStop(0.55, 'rgba(56, 189, 248, 0.10)'); n1.addColorStop(1, 'transparent');
    c.fillStyle = n1; c.fillRect(0, 0, W, H);

    const n2 = c.createRadialGradient(W * 0.78, H * 0.68, 10, W * 0.78, H * 0.68, W * 0.36);
    n2.addColorStop(0, 'rgba(236, 72, 153, 0.18)'); n2.addColorStop(0.55, 'rgba(250, 204, 21, 0.06)'); n2.addColorStop(1, 'transparent');
    c.fillStyle = n2; c.fillRect(0, 0, W, H);

    // Distant Spiral Galaxies drifting slowly
    drawSpiralGalaxy(c, W * 0.28, ((H * 0.18 + time * 1.4) % (H + 100)) - 50, 44, 18, -0.35, time, 'violet', 0.52);
    drawSpiralGalaxy(c, W * 0.74, ((H * 0.54 + time * 1.1) % (H + 100)) - 50, 38, 15, 0.42, time, 'gold', 0.44);

    // Vertically scrolling warp stars + sparkling 4-point diamond stars
    for (let i = 0; i < BG_STARS.length; i++) {
      const st = BG_STARS[i];
      const sy = ((st.ny * H) + time * 46 * st.spd) % H;
      const sx = st.nx * W;
      c.globalAlpha = 0.45 + 0.55 * Math.sin(time * 3 + st.p);
      c.fillStyle = st.c;
      if (i % 10 === 0) {
        const sr = st.r * 2.1;
        c.beginPath();
        c.moveTo(sx, sy - sr); c.lineTo(sx + sr * 0.3, sy - sr * 0.3); c.lineTo(sx + sr, sy);
        c.lineTo(sx + sr * 0.3, sy + sr * 0.3); c.lineTo(sx, sy + sr); c.lineTo(sx - sr * 0.3, sy + sr * 0.3);
        c.lineTo(sx - sr, sy); c.lineTo(sx - sr * 0.3, sy - sr * 0.3); c.closePath(); c.fill();
      } else {
        c.fillRect(sx, sy, st.r * 1.1, st.r * (1.2 + st.spd * 2.4));
      }
    }
    c.globalAlpha = 1;

    // 5 Richly Illustrated DECORATIVE Parallax Planets (intentionally soft ~0.62 alpha behind bright red enemies!)
    drawIllustratedPlanet(c, 'rose_saturn',   W * 0.16, ((H * 0.28 + time * 6.0) % (H + 180)) - 90, 34, time, 0.64);
    drawIllustratedPlanet(c, 'earth_like',    W * 0.85, ((H * 0.24 + time * 4.5) % (H + 180)) - 90, 30, time, 0.62);
    drawIllustratedPlanet(c, 'amber_gas',     W * 0.72, ((H * 0.74 + time * 3.8) % (H + 180)) - 90, 26, time, 0.56);
    drawIllustratedPlanet(c, 'violet_ringed', W * 0.20, ((H * 0.82 + time * 4.8) % (H + 180)) - 90, 22, time, 0.58);
    drawIllustratedPlanet(c, 'crater_moon',   W * 0.52, ((H * 0.14 + time * 2.6) % (H + 150)) - 75, 19, time, 0.52);

    // Gentle distant comet streak
    const ct = time % 6.2;
    if (ct < 1.5) {
      const u = ct / 1.5;
      drawCosmicComet(c, W * (0.06 + u * 0.88), H * (0.10 + u * 0.36), 72, 0.38, Math.sin(u * Math.PI) * 0.78);
    }

    // Soft distant decorative asteroid specks
    c.fillStyle = 'rgba(148, 163, 184, 0.28)';
    for (let a = 0; a < 9; a++) {
      const ax = (a * 117 + W * 0.1) % W;
      const ay = ((a * 79 + time * (16 + (a % 3) * 6)) % (H + 40)) - 20;
      c.beginPath(); c.ellipse(ax, ay, 4 + (a % 3), 2.8 + (a % 2), a * 0.6 + time * 0.4, 0, Math.PI * 2); c.fill();
    }
  }

  // MODE 03 BACKDROP: MEXICAN BARRIO / DIRT STREET WITH CURVED SKY, HILLS & HOUSES
  function drawMexicoSkyAndHills(c, W, H, horizonY, curveOffset, time, scrollDist) {
    // Warm Mexican golden-hour sky!
    const g = c.createLinearGradient(0, 0, 0, horizonY + 10);
    g.addColorStop(0, '#1e3a8a'); g.addColorStop(0.45, '#be185d'); g.addColorStop(0.82, '#f97316'); g.addColorStop(1, '#fde047');
    c.fillStyle = g; c.fillRect(0, 0, W, horizonY + 12);

    // Warm sun over the horizon shifting opposite to curves!
    const sunX = W * 0.52 - curveOffset * 90;
    const sg = c.createRadialGradient(sunX, horizonY - 26, 6, sunX, horizonY - 26, 75);
    sg.addColorStop(0, '#fffbeb'); sg.addColorStop(0.4, 'rgba(253,224,71,0.55)'); sg.addColorStop(1, 'rgba(251,146,60,0)');
    c.fillStyle = sg; c.beginPath(); c.arc(sunX, horizonY - 26, 75, 0, Math.PI * 2); c.fill();

    // Distant Mexican sierras / hills shifting horizontally with road curvature
    c.fillStyle = '#4c1d45';
    c.beginPath(); c.moveTo(0, horizonY + 4);
    for (let x = 0; x <= W + 40; x += 40) {
      const h = 24 + Math.sin((x + curveOffset * 140) * 0.014) * 18 + Math.cos((x + curveOffset * 80) * 0.028) * 9;
      c.lineTo(x, horizonY - h);
    }
    c.lineTo(W, horizonY + 4); c.closePath(); c.fill();

    // Warm terracotta earth / roadside terrain below horizon
    const tg = c.createLinearGradient(0, horizonY, 0, H);
    tg.addColorStop(0, '#7c3f24'); tg.addColorStop(0.4, '#9a5430'); tg.addColorStop(1, '#5c311c');
    c.fillStyle = tg; c.fillRect(0, horizonY, W, H - horizonY);

    // Festive Mexican Papel Picado fluttering overhead!
    drawPapelPicado(c, W, time, scrollDist * 0.35, 36);
  }

  function drawRoadsideProp(c, kind, x, y, sc) {
    if (sc < 0.08) return;
    c.save(); c.translate(x, y); c.scale(sc, sc);
    if (kind === 'nopal') {
      // Classic Mexican Nopal cactus with tunas!
      c.fillStyle = '#15803d'; c.strokeStyle = '#86efac'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(0, -18, 9, 18, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(-12, -26, 6, 11, -0.45, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.ellipse(12, -24, 6, 11, 0.45, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#f43f5e';
      c.beginPath(); c.arc(-14, -36, 3, 0, Math.PI * 2); c.arc(14, -34, 3, 0, Math.PI * 2); c.fill();
    } else {
      // Colorful Mexican Barrio House (rosa mexicano, azul añil, ocre, turquesa)!
      const cols = ['#db2777', '#2563eb', '#d97706', '#0d9488'];
      const col = cols[Math.abs(Math.floor(kind.charCodeAt(5) || 0)) % cols.length];
      c.fillStyle = col; c.strokeStyle = '#fffbeb'; c.lineWidth = 1.5;
      c.fillRect(-26, -42, 52, 42); c.strokeRect(-26, -42, 52, 42);
      // Warm glowing door & window
      c.fillStyle = '#451a03'; c.fillRect(-7, -22, 14, 22);
      c.fillStyle = '#fef08a'; c.fillRect(-20, -34, 10, 10); c.fillRect(10, -34, 10, 10);
      // Roof trim
      c.fillStyle = '#9a3412'; c.fillRect(-28, -46, 56, 5);
    }
    c.restore();
  }

  /* -----------------------------------------------------------------------
     7. BLACK HOLE VORTEX (Mode 01)
     ----------------------------------------------------------------------- */
  function drawBlackHole(c, cx, cy, time, bhImg, bhLoaded, pulse = 0) {
    c.save();
    c.translate(cx, cy);
    const sc = 1 + pulse * 0.14;
    c.scale(sc, sc);
    c.strokeStyle = `rgba(196, 181, 253, ${(0.24 + pulse * 0.35).toFixed(2)})`;
    c.lineWidth = 1.4;
    const rWave = 68 + ((time * 42) % 36);
    c.beginPath(); c.arc(0, 0, rWave, 0, Math.PI * 2); c.stroke();
    if (bhLoaded && bhImg) {
      c.rotate(-time * 0.72);
      c.drawImage(bhImg, -106, -106, 212, 212);
    } else {
      const g = c.createRadialGradient(0, 0, 20, 0, 0, 98);
      g.addColorStop(0, '#02040b'); g.addColorStop(0.38, 'rgba(139, 92, 246, 0.56)');
      g.addColorStop(0.70, 'rgba(235, 208, 140, 0.30)'); g.addColorStop(1, 'rgba(235, 208, 140, 0)');
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, 98, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#02040c'; c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  /* -----------------------------------------------------------------------
     8. CRYSTAL-CLEAR OBSTACLES, FECHA LÍMITE, REPORTE & BACHES!
     ----------------------------------------------------------------------- */
  function drawObstacle(c, kind, x, y, time, opts = {}) {
    const { scale = 1, stretchX = 1, stretchY = 1, rot = 0, alpha = 1, lang = 'es', dangerBase = false, hostile = false, charging = false } = opts;
    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y);
    c.rotate(rot);
    c.scale(scale * stretchX, scale * stretchY);
    c.lineCap = 'round'; c.lineJoin = 'round';

    // Clear visual DANGER indicator underneath ground obstacles in Mode 01!
    if (dangerBase) {
      const dg = c.createRadialGradient(0, -2, 2, 0, -2, 34);
      dg.addColorStop(0, 'rgba(251, 113, 133, 0.52)');
      dg.addColorStop(1, 'rgba(251, 113, 133, 0)');
      c.fillStyle = dg;
      c.beginPath(); c.ellipse(0, -2, 34, 9, 0, 0, Math.PI * 2); c.fill();
    }

    // Clear visual HOSTILE THREAT aura for attacking enemies in Mode 02!
    if (hostile) {
      const hr = charging ? 34 : 28;
      const hg = c.createRadialGradient(0, -20, 6, 0, -20, hr);
      hg.addColorStop(0, charging ? 'rgba(255, 56, 92, 0.58)' : 'rgba(244, 63, 94, 0.28)');
      hg.addColorStop(1, 'rgba(244, 63, 94, 0)');
      c.fillStyle = hg;
      c.beginPath(); c.arc(0, -20, hr, 0, Math.PI * 2); c.fill();
      if (charging) {
        c.strokeStyle = '#ff2a55'; c.lineWidth = 2.0;
        c.beginPath(); c.arc(0, -20, 26 + Math.sin(time * 30) * 3, 0, Math.PI * 2); c.stroke();
      }
    }

    if (kind === 'books') {
      const stack = [
        { y: -15, w: 54, h: 15, fill: '#9f1239', rim: '#fda4af', txt: 'TESIS' },
        { y: -29, w: 48, h: 14, fill: '#1d4ed8', rim: '#93c5fd', txt: 'APA 7' },
        { y: -42, w: 42, h: 13, fill: '#047857', rim: '#6ee7b7', txt: 'MLA' }
      ];
      stack.forEach(b => {
        c.fillStyle = b.fill; c.strokeStyle = b.rim; c.lineWidth = 1.4;
        c.beginPath(); c.roundRect(-b.w * 0.5, b.y, b.w, b.h, 3); c.fill(); c.stroke();
        c.fillStyle = '#fef9ef'; c.fillRect(b.w * 0.5 - 8, b.y + 2, 6, b.h - 4);
        c.fillStyle = '#fff8eb'; c.font = '700 8.5px "Plus Jakarta Sans", sans-serif';
        c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(b.txt, -4, b.y + b.h * 0.5 + 0.5);
      });
    } else if (kind === 'quetzal') {
      const w = Math.sin(time * 7.5) * 4.5;
      c.strokeStyle = '#059669'; c.lineWidth = 11;
      c.beginPath();
      c.moveTo(26, -8); c.bezierCurveTo(16, -26 + w, 4, -24 + w, -4, -10 - w);
      c.bezierCurveTo(-12, -2 - w, -20, -10, -22, -21); c.stroke();
      c.strokeStyle = '#ffd87a'; c.lineWidth = 2.0; c.setLineDash([3, 6]); c.stroke(); c.setLineDash([]);
      const plumes = [[-14, -36], [-8, -33], [-4, -28], [-6, -22]];
      plumes.forEach(([px, py], i) => {
        c.strokeStyle = i % 2 === 0 ? '#2dd4bf' : '#ffd87a'; c.lineWidth = 3.0;
        c.beginPath(); c.moveTo(-20, -23); c.quadraticCurveTo(px - 2, py - 2, px, py); c.stroke();
      });
      c.fillStyle = '#10b981'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(-18, -28); c.lineTo(-34, -27); c.quadraticCurveTo(-38, -24, -34, -20);
      c.lineTo(-22, -19); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(-32, -20); c.lineTo(-30, -15); c.lineTo(-28, -20); c.fill();
      c.fillStyle = '#ffd166'; c.beginPath(); c.arc(-26, -24.5, 2.3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#0f172a'; c.beginPath(); c.arc(-26.5, -24.5, 1.0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fb7185'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-35, -22); c.lineTo(-42, -22); c.lineTo(-45, -25); c.moveTo(-42, -22); c.lineTo(-45, -19); c.stroke();
    } else if (kind === 'pyramid') {
      const tiers = [
        { y: -11, w: 60, h: 11, col: '#78523d' }, { y: -21, w: 46, h: 10, col: '#8d6249' },
        { y: -30, w: 34, h: 9,  col: '#a47558' }, { y: -38, w: 22, h: 8,  col: '#b88666' }
      ];
      tiers.forEach(tr => {
        c.fillStyle = tr.col; c.strokeStyle = '#ebd08c'; c.lineWidth = 1.2;
        c.beginPath(); c.roundRect(-tr.w * 0.5, tr.y, tr.w, tr.h, 1.5); c.fill(); c.stroke();
      });
      c.fillStyle = '#c89b74'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.2;
      c.fillRect(-7, -47, 14, 9); c.strokeRect(-7, -47, 14, 9);
      c.fillStyle = '#1e1b2e'; c.fillRect(-3, -44, 6, 6);
      c.fillStyle = '#e6c298'; c.strokeStyle = '#5c3c29'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(-8, 0); c.lineTo(-4.5, -38); c.lineTo(4.5, -38); c.lineTo(8, 0); c.closePath(); c.fill(); c.stroke();
    } else if (kind === 'volcano') {
      c.fillStyle = '#31234a'; c.strokeStyle = '#d6a47c'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(-30, 0); c.quadraticCurveTo(-15, -14, -9, -36);
      c.lineTo(9, -36); c.quadraticCurveTo(15, -14, 30, 0); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ff5a36'; c.beginPath(); c.ellipse(0, -36, 9, 3.2, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-5, -35); c.quadraticCurveTo(-8, -22, -4, -14); c.lineTo(0, -24); c.lineTo(4, -16); c.quadraticCurveTo(7, -25, 5, -35); c.closePath(); c.fill();
      c.fillStyle = '#ffd166'; c.beginPath(); c.arc(Math.sin(time * 9) * 8, -44 - ((time * 26) % 14), 2.8, 0, Math.PI * 2); c.fill();
    } else if (kind === 'duedate') {
      // FECHA LÍMITE (ES) / DUE DATE (EN)!
      const shake = Math.sin(time * 36) * 1.8;
      c.translate(shake, 0);
      c.fillStyle = '#fb7185'; c.strokeStyle = '#fffbeb'; c.lineWidth = 1.2;
      c.beginPath(); c.arc(-13, -36, 6, Math.PI * 0.8, Math.PI * 2.1); c.fill(); c.stroke();
      c.beginPath(); c.arc( 13, -36, 6, Math.PI * 0.9, Math.PI * 2.2); c.fill(); c.stroke();
      c.fillStyle = '#be123c'; c.strokeStyle = '#fda4af'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, -22, 16, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fffbeb'; c.beginPath(); c.arc(0, -22, 12.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#be123c'; c.font = '700 8px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('11:59', 0, -21.5);
      const bw = lang === 'es' ? 62 : 48;
      c.fillStyle = '#9f1239'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.1;
      c.beginPath(); c.roundRect(-bw * 0.5, -10, bw, 11, 4); c.fill(); c.stroke();
      c.fillStyle = '#fff'; c.font = '700 6.8px "Plus Jakarta Sans", sans-serif';
      c.fillText(lang === 'es' ? 'FECHA LÍMITE' : 'DUE DATE', 0, -4.5);
    } else if (kind === 'exam5') {
      c.fillStyle = '#fffdf7'; c.strokeStyle = '#fb7185'; c.lineWidth = 1.5;
      c.beginPath(); c.roundRect(-19, -43, 38, 43, 3); c.fill(); c.stroke();
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 1;
      for (let ly = -33; ly <= -10; ly += 6) { c.beginPath(); c.moveTo(-13, ly); c.lineTo(13, ly); c.stroke(); }
      c.strokeStyle = '#e11d48'; c.lineWidth = 1.9;
      c.beginPath(); c.ellipse(0, -25, 13, 10, -0.1, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#e11d48'; c.font = '800 13px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('5.0', 0, -24.5);
      c.fillStyle = '#be123c'; c.font = '800 6.5px "Plus Jakarta Sans", sans-serif';
      c.fillText(lang === 'es' ? 'REPROBADO' : 'FAILED', 0, -7);
    } else if (kind === 'speech') {
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(0, -2); c.lineTo(0, -18); c.moveTo(-10, -2); c.lineTo(10, -2); c.stroke();
      c.fillStyle = '#94a3b8'; c.strokeStyle = '#f8fafc'; c.lineWidth = 1.4;
      c.beginPath(); c.roundRect(-9, -39, 18, 22, 9); c.fill(); c.stroke();
      c.fillStyle = '#38bdf8'; c.beginPath(); c.arc(14, -34, 3, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#9f1239'; c.strokeStyle = '#fda4af'; c.lineWidth = 1;
      c.beginPath(); c.roundRect(-26, -11, 52, 11, 4); c.fill(); c.stroke();
      c.fillStyle = '#fff'; c.font = '700 6.5px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(lang === 'es' ? 'EXPOSICIÓN' : 'SPEECH!', 0, -5.5);
    } else if (kind === 'popquiz') {
      // Unmistakable white Exam Sheet with folded corner, A/B/C checkboxes, red "?!" & "¡SORPRESA!" banner!
      const bob = Math.sin(time * 8) * 0.04;
      c.rotate(bob);
      // White quiz sheet with folded top-right dog-ear
      c.fillStyle = '#fffdf7'; c.strokeStyle = '#a855f7'; c.lineWidth = 1.7;
      c.beginPath();
      c.moveTo(-20, -45); c.lineTo(11, -45); c.lineTo(20, -36);
      c.lineTo(20, -2); c.lineTo(-20, -2); c.closePath();
      c.fill(); c.stroke();
      // Folded corner triangle
      c.fillStyle = '#e9d5ff'; c.strokeStyle = '#a855f7'; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(11, -45); c.lineTo(11, -36); c.lineTo(20, -36); c.closePath(); c.fill(); c.stroke();
      // Top purple exam header bar
      c.fillStyle = '#7e22ce';
      c.fillRect(-19, -44, 29, 9.5);
      c.fillStyle = '#fef08a'; c.font = '800 5.6px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(lang === 'es' ? 'EXAMEN' : 'QUIZ', -4.5, -39.2);
      // Multiple-choice checkboxes & quiz lines (A, B, C)
      c.strokeStyle = '#64748b'; c.lineWidth = 1.0;
      [-31, -24, -17].forEach((ly, idx) => {
        c.strokeRect(-15, ly, 4.5, 4.5);
        c.beginPath(); c.moveTo(-8, ly + 2.2); c.lineTo(5, ly + 2.2); c.stroke();
        if (idx === 1) {
          c.strokeStyle = '#e11d48'; c.lineWidth = 1.3;
          c.beginPath(); c.moveTo(-14.5, ly + 0.5); c.lineTo(-11, ly + 4); c.moveTo(-11, ly + 0.5); c.lineTo(-14.5, ly + 4); c.stroke();
          c.strokeStyle = '#64748b'; c.lineWidth = 1.0;
        }
      });
      // Big bold red surprise "?!" stamp on right side of sheet
      c.fillStyle = '#e11d48'; c.font = '900 14px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('?!', 12.5, -22);
      // Bottom vivid banner pill so it reads immediately
      const pw = lang === 'es' ? 54 : 50;
      c.fillStyle = '#7e22ce'; c.strokeStyle = '#facc15'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(-pw * 0.5, -10.5, pw, 11.5, 4); c.fill(); c.stroke();
      c.fillStyle = '#fef08a'; c.font = '800 6.4px "Plus Jakarta Sans", sans-serif';
      c.fillText(lang === 'es' ? '¡SORPRESA!' : 'POP QUIZ!', 0, -4.6);
    } else if (kind === 'reporte') {
      // Official Mexican school discipline REPORTE sheet with red stamp & angry clip!
      c.fillStyle = '#fff7ed'; c.strokeStyle = '#dc2626'; c.lineWidth = 1.6;
      c.beginPath(); c.roundRect(-20, -42, 40, 42, 3); c.fill(); c.stroke();
      // Top red header bar
      c.fillStyle = '#dc2626'; c.fillRect(-19, -41, 38, 11);
      c.fillStyle = '#ffffff'; c.font = '800 6.6px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(lang === 'es' ? 'REPORTE' : 'REPORT', 0, -35.5);
      // Warning triangle + conduct lines
      c.fillStyle = '#dc2626';
      c.beginPath(); c.moveTo(0, -26); c.lineTo(-8, -14); c.lineTo(8, -14); c.closePath(); c.fill();
      c.fillStyle = '#fff'; c.font = '800 8px sans-serif'; c.fillText('!', 0, -17.5);
      c.fillStyle = '#991b1b'; c.font = '700 5.6px "Plus Jakarta Sans", sans-serif';
      c.fillText(lang === 'es' ? 'CONDUCTA' : 'DETENTION', 0, -6);
    } else if (kind === 'expulsion') {
      c.fillStyle = '#7f1d1d'; c.strokeStyle = '#fb7185'; c.lineWidth = 2;
      c.beginPath(); c.roundRect(-28, -32, 56, 28, 5); c.fill(); c.stroke();
      c.strokeStyle = '#ffd87a'; c.lineWidth = 1.1; c.strokeRect(-24, -28, 48, 20);
      c.fillStyle = '#fff'; c.font = '800 8px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(lang === 'es' ? '¡EXPULSIÓN!' : 'EXPELLED!', 0, -18);
    } else if (kind === 'tope') {
      c.fillStyle = '#64748b'; c.strokeStyle = '#e2e8f0'; c.lineWidth = 1.5;
      c.beginPath(); c.roundRect(-36, -13, 72, 13, 6); c.fill(); c.stroke();
      c.fillStyle = '#facc15';
      for (let tx = -26; tx <= 20; tx += 14) c.fillRect(tx, -12, 7, 11);
      c.fillStyle = '#fff'; c.font = '800 7px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center';
      c.fillText('TOPE', 0, -16);
    } else if (kind === 'gaming_tv') {
      // Retro CRT Gaming Monitor / Arcade Screen obstacle!
      c.fillStyle = '#1e293b'; c.strokeStyle = '#62e6f0'; c.lineWidth = 1.7;
      c.beginPath(); c.roundRect(-22, -40, 44, 34, 5); c.fill(); c.stroke();
      c.fillStyle = '#0f172a';
      c.beginPath(); c.roundRect(-17, -35, 34, 22, 3); c.fill();
      // Glowing pixel hearts & GG screen
      c.fillStyle = '#38bdf8'; c.font = '800 8px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('LVL+', 0, -24);
      // Monitor stand
      c.fillStyle = '#475569'; c.fillRect(-7, -6, 14, 6);
    } else if (kind === 'university') {
      // University Classical Columned Tower / Campus Hall!
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#d97706'; c.lineWidth = 1.4;
      c.fillRect(-20, -30, 40, 30); c.strokeRect(-20, -30, 40, 30);
      // Classical triangular pediment roof
      c.fillStyle = '#b45309'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-25, -30); c.lineTo(0, -48); c.lineTo(25, -30); c.closePath(); c.fill(); c.stroke();
      // Columns & arched door
      c.fillStyle = '#78350f';
      [-12, -4, 4, 12].forEach(cx => c.fillRect(cx - 1.5, -28, 3, 22));
      c.fillStyle = '#0f172a'; c.fillRect(-5, -14, 10, 14);
    } else if (kind === 'mayan_pyramid') {
      // Tall Stepped Mayan / El Castillo Pyramid with teal trim!
      const tiers = [
        { y: -10, w: 48, h: 10, col: '#0f766e' },
        { y: -20, w: 38, h: 10, col: '#0d9488' },
        { y: -30, w: 28, h: 10, col: '#14b8a6' },
        { y: -40, w: 18, h: 10, col: '#2dd4bf' }
      ];
      tiers.forEach(tr => {
        c.fillStyle = tr.col; c.strokeStyle = '#fef08a'; c.lineWidth = 1.1;
        c.beginPath(); c.roundRect(-tr.w * 0.5, tr.y, tr.w, tr.h, 1.5); c.fill(); c.stroke();
      });
      c.fillStyle = '#fef08a'; c.fillRect(-5, -47, 10, 7);
    } else if (kind === 'bache') {
      // Classic deep Mexican street pothole (BACHE) with jagged asphalt rim & dark water!
      c.fillStyle = '#475569'; c.strokeStyle = '#d6a47c'; c.lineWidth = 1.8;
      c.beginPath();
      c.ellipse(0, -3, 30, 11, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#0f172a';
      c.beginPath(); c.ellipse(0, -2, 23, 8, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(56, 189, 248, 0.32)';
      c.beginPath(); c.ellipse(-4, -2, 13, 4, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fef08a'; c.font = '800 6.6px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center';
      c.fillText('BACHE', 0, -16);
    } else if (kind === 'chipi_shipi') {
      // TREN CHIPI SHIPI as a real aligned ground obstacle in Fuga del Horizonte!
      // Drives RIGHT -> LEFT (facing = -1) straight toward the player dino on groundY!
      drawOrizabaVector(c, 'tren_chipi', 0, -1, time, { scale: 0.78, facing: -1 });
      // Crisp small warning label above roof
      c.fillStyle = 'rgba(127, 29, 29, 0.88)'; c.strokeStyle = '#fda4af'; c.lineWidth = 1.0;
      c.beginPath(); c.roundRect(-24, -44, 48, 12, 6); c.fill(); c.stroke();
      c.fillStyle = '#fff8eb'; c.font = '800 6.2px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('CHIPI SHIPI', 0, -38);
    }

    c.restore();
  }

  /* -----------------------------------------------------------------------
     9. COLLECTIBLES & AUTHENTIC MEXICAN ITEMS (NO BEER! + COCO + AJOLOTE!)
     ----------------------------------------------------------------------- */
  function drawStar(c, x, y, time, scale = 1, alpha = 1) {
    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y + Math.sin(time * 5 + x * 0.04) * 3);
    c.scale(scale, scale);
    c.shadowColor = '#ffd87a'; c.shadowBlur = 12;
    c.fillStyle = '#ffd87a'; c.strokeStyle = '#fffbeb'; c.lineWidth = 1.2;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.5 + (Math.PI * i) / 5;
      const r = i % 2 === 0 ? 11 : 4.8;
      if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(-2.5, -2.5, 2, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawPinata(c, x, y, time, scale = 1) {
    c.save();
    c.translate(x, y + Math.sin(time * 4.5) * 4);
    c.rotate(Math.sin(time * 3.2) * 0.14);
    c.scale(scale, scale);
    c.shadowColor = '#ec4899'; c.shadowBlur = 14;
    const coneCols = ['#ec4899', '#06b6d4', '#facc15', '#10b981', '#a855f7'];
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI * 0.5 + (Math.PI * 2 * i) / 5;
      c.save(); c.rotate(a);
      c.fillStyle = coneCols[i];
      c.beginPath(); c.moveTo(-5, -8); c.lineTo(0, -21); c.lineTo(5, -8); c.closePath(); c.fill();
      c.strokeStyle = '#fffbeb'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(0, -21); c.lineTo(-2, -25); c.moveTo(0, -21); c.lineTo(2, -25); c.stroke();
      c.restore();
    }
    c.fillStyle = '#f43f5e'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(0, 0, 10.5, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#fffbeb'; c.font = '800 12px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('?', 0, 0.5);
    c.restore();
  }

  function drawMexItem(c, itemId, x, y, scale = 1, rot = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.scale(scale, scale);
    c.lineCap = 'round'; c.lineJoin = 'round';

    if (itemId === 'cobija') {
      // Folded Mexican Tiger Blanket (black/silver monochrome San Marcos vibe!)
      c.fillStyle = '#18181b'; c.strokeStyle = '#e5e7eb'; c.lineWidth = 1.6;
      c.beginPath(); c.roundRect(-17, -12, 34, 24, 5); c.fill(); c.stroke();
      // Folded blanket edge seam
      c.strokeStyle = '#9ca3af'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(-17, 6); c.quadraticCurveTo(0, 9, 17, 6); c.stroke();
      // Classic monochrome tiger stripes & silhouette
      c.strokeStyle = '#f3f4f6'; c.lineWidth = 1.6;
      [[-12, -7, -6, -4], [-11, -1, -5, 1], [-10, 4, -4, 4],
       [6, -7, 12, -5], [5, -1, 11, 1], [4, 4, 10, 4]].forEach(([x1, y1, x2, y2]) => {
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      });
      // Center fierce tiger face
      c.fillStyle = '#e5e7eb';
      c.beginPath(); c.ellipse(0, -1, 5.5, 5.0, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#09090b';
      c.beginPath(); c.arc(-2, -2, 1.0, 0, Math.PI * 2); c.arc(2, -2, 1.0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(-1.2, 0.5); c.lineTo(1.2, 0.5); c.lineTo(0, 2); c.closePath(); c.fill();
    } else if (itemId === 'elote') {
      c.strokeStyle = '#fde68a'; c.lineWidth = 3.2;
      c.beginPath(); c.moveTo(0, 6); c.lineTo(0, 17); c.stroke();
      c.fillStyle = '#facc15'; c.strokeStyle = '#fffbeb'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(0, -3, 8, 12.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#ffffff'; c.beginPath(); c.ellipse(0, -5, 6.4, 8.8, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ef4444';
      [[-2, -9], [2, -6], [-1, -2], [3, -1], [-3, -5]].forEach(([dx, dy]) => {
        c.beginPath(); c.arc(dx, dy, 1.2, 0, Math.PI * 2); c.fill();
      });
    } else if (itemId === 'huarache') {
      c.fillStyle = '#b45309'; c.strokeStyle = '#fde68a'; c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(0, 0, 16, 8, -0.15, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#f59e0b'; c.lineWidth = 2.2;
      c.beginPath();
      c.moveTo(-8, -5); c.lineTo(5, 5); c.moveTo(-3, -6); c.lineTo(10, 4);
      c.moveTo(-8, 5);  c.lineTo(5, -5); c.moveTo(-2, 6); c.lineTo(10, -4); c.stroke();
    } else if (itemId === 'molcajete') {
      c.fillStyle = '#334155'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-15, -4); c.quadraticCurveTo(-13, 10, 0, 10); c.quadraticCurveTo(13, 10, 15, -4); c.closePath(); c.fill(); c.stroke();
      c.fillRect(-11, 8, 4, 5); c.fillRect(7, 8, 4, 5);
      c.fillStyle = '#22c55e'; c.beginPath(); c.ellipse(0, -4, 13, 4.8, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#64748b'; c.lineWidth = 4; c.beginPath(); c.moveTo(4, -5); c.lineTo(12, -13); c.stroke();
    } else if (itemId === 'sanjuan') {
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#b45309'; c.lineWidth = 1.5;
      c.beginPath(); c.roundRect(-17, -11, 34, 23, 3); c.fill(); c.stroke();
      c.fillStyle = '#dc2626'; c.fillRect(-16, -3, 32, 10);
      c.fillStyle = '#ffffff'; c.font = '800 5.6px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('SAN JUANA', 0, 2.2);
      c.fillStyle = '#fffbeb';
      [-8, 0, 8].forEach(ex => { c.beginPath(); c.ellipse(ex, -8.5, 3.3, 4.2, 0, 0, Math.PI * 2); c.fill(); });
    } else if (itemId === 'bolsa') {
      c.strokeStyle = '#ef4444'; c.lineWidth = 2.4;
      c.beginPath(); c.arc(0, -10, 6.2, Math.PI, 0); c.stroke();
      c.fillStyle = '#dc2626'; c.strokeStyle = '#fecaca'; c.lineWidth = 1.5;
      c.beginPath(); c.roundRect(-13, -10, 26, 22, 3); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-6, -10); c.lineTo(-6, 12); c.moveTo(6, -10); c.lineTo(6, 12); c.moveTo(-13, 0); c.lineTo(13, 0); c.stroke();
    } else if (itemId === 'balero') {
      c.strokeStyle = '#fde68a'; c.lineWidth = 2.8;
      c.beginPath(); c.moveTo(0, 6); c.lineTo(0, 16); c.stroke();
      c.fillStyle = '#ef4444'; c.beginPath(); c.roundRect(-9, -12, 18, 6, 3); c.fill();
      c.fillStyle = '#facc15'; c.fillRect(-9, -6, 18, 6);
      c.fillStyle = '#06b6d4'; c.beginPath(); c.roundRect(-9, 0, 18, 6, 3); c.fill();
      c.strokeStyle = '#fffbeb'; c.lineWidth = 1.1; c.strokeRect(-9, -12, 18, 18);
    } else if (itemId === 'tortillas') {
      // Warm stack of golden corn tortillas + one rolled on front!
      for (let i = 4; i >= 0; i--) {
        c.fillStyle = i % 2 === 0 ? '#e5c17d' : '#d8ae62';
        c.strokeStyle = '#a16207'; c.lineWidth = 1.0;
        c.beginPath(); c.ellipse(-2, 7 - i * 3.0, 14, 5.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      }
      // Comal char speckles on top tortilla
      c.fillStyle = '#78350f';
      [[-7, -5], [-1, -4], [4, -6], [-4, -3]].forEach(([sx, sy]) => {
        c.beginPath(); c.arc(sx, sy, 0.9, 0, Math.PI * 2); c.fill();
      });
      // Rolled tortilla in front
      c.fillStyle = '#f0cc82'; c.strokeStyle = '#b45309'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(-2, 1, 18, 9, 4.5); c.fill(); c.stroke();
      c.fillStyle = '#ca8a04';
      c.beginPath(); c.ellipse(1.5, 5.5, 3, 4, 0, 0, Math.PI * 2); c.fill();
    } else if (itemId === 'tamal_jarocho') {
      // Tamal Jarocho wrapped in green banana leaf (hoja verde de plátano)!
      c.fillStyle = '#4d7c0f'; c.strokeStyle = '#a3e635'; c.lineWidth = 1.4;
      c.beginPath(); c.roundRect(-16, -9, 32, 18, 3); c.fill(); c.stroke();
      c.fillStyle = '#365314';
      c.beginPath(); c.moveTo(-16, -9); c.lineTo(16, -1); c.lineTo(16, 4); c.lineTo(-16, -4); c.closePath(); c.fill();
      // Leaf ribs & twine tie
      c.strokeStyle = 'rgba(217,249,157,0.55)'; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(-14, -4); c.lineTo(14, -4); c.moveTo(-14, 3); c.lineTo(14, 3); c.stroke();
      c.strokeStyle = '#fde68a'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(0, -10); c.lineTo(0, 10); c.stroke();
    } else if (itemId === 'tamal_amarillo') {
      // Tamal en hoja de maíz amarilla (mole, frijol o dulce)!
      c.fillStyle = '#eab308'; c.strokeStyle = '#fef08a'; c.lineWidth = 1.4;
      c.beginPath(); c.roundRect(-15, -8, 30, 16, 4); c.fill(); c.stroke();
      c.strokeStyle = '#ca8a04'; c.lineWidth = 1.0;
      [-10, -4, 2, 8].forEach(lx => { c.beginPath(); c.moveTo(lx, -7); c.lineTo(lx, 7); c.stroke(); });
      // Folded husk ends
      c.fillStyle = '#facc15';
      c.beginPath(); c.moveTo(-15, -8); c.lineTo(-19, -4); c.lineTo(-19, 4); c.lineTo(-15, 8); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(15, -8); c.lineTo(19, -4); c.lineTo(19, 4); c.lineTo(15, 8); c.closePath(); c.fill();
    } else if (itemId === 'loteria') {
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#b45309'; c.lineWidth = 1.5;
      c.beginPath(); c.roundRect(-11, -15, 22, 30, 2.5); c.fill(); c.stroke();
      c.fillStyle = '#1e3a8a'; c.fillRect(-8.5, -12, 17, 19);
      drawStar(c, 0, -2.5, 0, 0.55, 1);
      c.fillStyle = '#9f1239'; c.font = '800 4.6px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center';
      c.fillText('LA ESTRELLA', 0, 12.2);
    } else if (itemId === 'coco') {
      // AGÜITA DE COCO EN BOLSITA con popote de colores!
      // Colorful straw sticking out
      c.strokeStyle = '#ec4899'; c.lineWidth = 2.6;
      c.beginPath(); c.moveTo(2, -2); c.lineTo(7, -18); c.lineTo(12, -19); c.stroke();
      c.strokeStyle = '#fde047'; c.lineWidth = 1.2; c.setLineDash([2, 2]); c.stroke(); c.setLineDash([]);
      // Clear knotted plastic bag filled with milky-fresh coconut water!
      c.fillStyle = 'rgba(224, 242, 254, 0.72)'; c.strokeStyle = '#e0f2fe'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(-4, -10); c.lineTo(4, -10); c.quadraticCurveTo(13, -4, 12, 8);
      c.quadraticCurveTo(11, 15, 0, 15); c.quadraticCurveTo(-11, 15, -12, 8);
      c.quadraticCurveTo(-13, -4, -4, -10); c.closePath(); c.fill(); c.stroke();
      // Bag knot & little green lime / white coconut slices inside
      c.fillStyle = '#ffffff';
      c.beginPath(); c.ellipse(-4, 6, 4.5, 2.8, 0.3, 0, Math.PI * 2); c.ellipse(5, 8, 4.2, 2.6, -0.2, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#38bdf8'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-4, -10); c.lineTo(4, -10); c.stroke();
    } else if (itemId === 'pambazo') {
      drawOrizabaVector(c, 'pambazo', 0, 11, 0, { scale: 0.72, centered: true });
    } else if (itemId === 'gordita') {
      drawOrizabaVector(c, 'gordita', 0, 11, 0, { scale: 0.72, centered: true });
    } else if (itemId === 'garnacha') {
      drawOrizabaVector(c, 'garnacha', 0, 11, 0, { scale: 0.72, centered: true });
    } else if (itemId === 'chileatole') {
      drawOrizabaVector(c, 'chileatole', 0, 11, 0, { scale: 0.72, centered: true });
    } else if (itemId === 'jinicuil') {
      drawOrizabaVector(c, 'jinicuil', 0, 11, 0, { scale: 0.72, centered: true });
    } else if (itemId === 'coctel') {
      drawOrizabaVector(c, 'coctel', 0, 12, 0, { scale: 0.68, centered: true });
    } else {
      // AJOLOTE CÓSMICO!
      drawAxolotl(c, 0, 0, 0, 0.85);
    }
    c.restore();
  }


  /* -----------------------------------------------------------------------
     10. ORIZABA & MEXICAN ORIGINAL VECTORS + v67 ILLUSTRATED SPRITES
     ----------------------------------------------------------------------- */
  function drawOrizabaVector(c, kind, x, y, time = 0, opts = {}) {
    const { scale = 1, dangerBase = false, facing = 1 } = opts;
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.lineCap = 'round';
    c.lineJoin = 'round';

    if (dangerBase) {
      const dg = c.createRadialGradient(0, -2, 2, 0, -2, 28);
      dg.addColorStop(0, 'rgba(255, 59, 92, 0.55)');
      dg.addColorStop(1, 'rgba(255, 59, 92, 0)');
      c.fillStyle = dg;
      c.beginPath(); c.ellipse(0, -2, 26, 7, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(255, 118, 148, 0.82)'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-19, -1); c.lineTo(19, -1); c.stroke();
    }

    if (kind === 'pambazo') {
      // PAMBAZO ORIZABEÑO AUTÉNTICO — ¡Pachón, redondo, lleno de harina mate (SIN X), fina línea de frijol y quesito!
      c.fillStyle = '#9a4f2b'; c.strokeStyle = '#d98a5b'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(0, -4, 24, 6.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#d8a974'; c.strokeStyle = '#7c4a21'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(0, -9, 19, 6.8, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#3b1e16';
      c.beginPath(); c.ellipse(0, -13.2, 18.2, 3.2, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fffdf7';
      [[-10, -13.2], [-4, -12.4], [2, -13.5], [8, -12.6], [13, -13.3]].forEach(([qx, qy]) => {
        c.beginPath(); c.arc(qx, qy, 1.5, 0, Math.PI * 2); c.fill();
      });
      const topG = c.createRadialGradient(-3, -27, 2, 0, -20, 22);
      topG.addColorStop(0, '#ffffff'); topG.addColorStop(0.55, '#f5eadb');
      topG.addColorStop(0.86, '#ddb484'); topG.addColorStop(1, '#b8814a');
      c.fillStyle = topG; c.strokeStyle = '#8c5a2b'; c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(-19.5, -14.5);
      c.bezierCurveTo(-20.5, -31, -11, -37.5, 0, -37.5);
      c.bezierCurveTo(11, -37.5, 20.5, -31, 19.5, -14.5);
      c.quadraticCurveTo(0, -11.5, -19.5, -14.5);
      c.closePath(); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255, 255, 255, 0.72)';
      c.beginPath(); c.ellipse(0, -27.5, 13.5, 7.2, -0.08, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255, 255, 255, 0.90)';
      [[-8, -28], [-2, -31], [4, -29], [9, -25], [-5, -24], [1, -26], [6, -23], [-10, -22]].forEach(([fx, fy]) => {
        c.beginPath(); c.arc(fx, fy, 1.15, 0, Math.PI * 2); c.fill();
      });
    } else if (kind === 'gordita') {
      c.fillStyle = '#c8a57a'; c.strokeStyle = '#8b6a44'; c.lineWidth = 1.0;
      c.beginPath(); c.moveTo(-22, -4); c.lineTo(-17, -21); c.lineTo(22, -19); c.lineTo(18, -3); c.closePath(); c.fill(); c.stroke();
      const mg = c.createRadialGradient(0, -14, 3, 0, -14, 19);
      mg.addColorStop(0, '#a37b3b'); mg.addColorStop(0.65, '#cfa04c'); mg.addColorStop(1, '#8c6124');
      c.fillStyle = mg; c.strokeStyle = '#6b4717'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(0, -14, 18.5, 11.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#b91c1c';
      c.beginPath(); c.ellipse(-1, -15, 11.5, 6.2, -0.15, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255, 252, 245, 0.92)';
      c.beginPath(); c.ellipse(-2, -16, 7.2, 3.8, 0.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fffbeb';
      [[-4, -17], [0, -16], [4, -15], [1, -18], [-2, -14], [5, -17], [-6, -15]].forEach(([qx, qy]) => {
        c.beginPath(); c.arc(qx, qy, 1.45, 0, Math.PI * 2); c.fill();
      });
    } else if (kind === 'garnacha') {
      c.fillStyle = '#f9a8d4'; c.strokeStyle = '#db2777'; c.lineWidth = 1.0;
      c.beginPath(); c.moveTo(0, -2); c.lineTo(-22, -13); c.lineTo(0, -25); c.lineTo(22, -13); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#eab308'; c.strokeStyle = '#a16207'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(0, -13.5, 18, 10.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#dc2626';
      c.beginPath(); c.ellipse(0, -13.8, 14.5, 7.8, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#78350f'; c.lineWidth = 1.4;
      [[-9, -15, 6, -12], [-7, -11, 9, -15], [-5, -17, 7, -13], [-10, -13, 3, -17], [-2, -10, 10, -13]].forEach(([x1, y1, x2, y2]) => {
        c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.5 - 2, x2, y2); c.stroke();
      });
      c.strokeStyle = '#b45309'; c.lineWidth = 1.0;
      [[-6, -14, 5, -16], [-3, -12, 8, -14]].forEach(([x1, y1, x2, y2]) => {
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
      });
      c.fillStyle = '#ffffff';
      [[-5, -15], [2, -13], [6, -16], [-1, -17], [4, -11]].forEach(([ox, oy]) => {
        c.fillRect(ox, oy, 2.1, 1.8);
      });
    } else if (kind === 'picadita') {
      c.fillStyle = '#f3d28f'; c.strokeStyle = '#92400e'; c.lineWidth = 1.4;
      c.beginPath(); c.ellipse(0, -13, 19, 11, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#b45309'; c.lineWidth = 1.3;
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        c.beginPath(); c.arc(Math.cos(a) * 16.5, -13 + Math.sin(a) * 9.2, 2.2, 0, Math.PI * 2); c.stroke();
      }
      c.fillStyle = '#dc2626';
      c.beginPath(); c.ellipse(0, -13.5, 13.5, 7.2, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fffbeb';
      [[-6, -14], [-1, -16], [4, -13], [1, -11], [-3, -12], [6, -15]].forEach(([qx, qy]) => {
        c.beginPath(); c.arc(qx, qy, 1.7, 0, Math.PI * 2); c.fill();
      });
    } else if (kind === 'chileatole') {
      c.strokeStyle = 'rgba(255, 252, 235, 0.58)'; c.lineWidth = 1.6;
      const wv = Math.sin(time * 4) * 2;
      c.beginPath();
      c.moveTo(-6, -32); c.quadraticCurveTo(-9 + wv, -38, -5, -43);
      c.moveTo(4, -33);  c.quadraticCurveTo(7 - wv, -39, 3, -44);
      c.stroke();
      c.strokeStyle = '#9a4f2b'; c.lineWidth = 3.2;
      c.beginPath(); c.arc(14, -16, 6.2, -Math.PI * 0.45, Math.PI * 0.45); c.stroke();
      c.fillStyle = '#a85128'; c.strokeStyle = '#5c2810'; c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(-15, -24); c.quadraticCurveTo(-17, -4, 0, -3);
      c.quadraticCurveTo(17, -4, 15, -24); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#fde68a';
      [-9, -3, 3, 9].forEach(dx => { c.beginPath(); c.arc(dx, -12, 1.5, 0, Math.PI * 2); c.fill(); });
      c.fillStyle = '#65a30d'; c.strokeStyle = '#bef264'; c.lineWidth = 1.1;
      c.beginPath(); c.ellipse(0, -24, 14.5, 5.2, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fde047';
      [[-5, -24], [0, -25], [5, -23.5], [-2, -22.5], [3, -25.5]].forEach(([cx, cy]) => {
        c.beginPath(); c.arc(cx, cy, 1.6, 0, Math.PI * 2); c.fill();
      });
      c.fillStyle = '#16a34a'; c.strokeStyle = '#dcfce7'; c.lineWidth = 1.1;
      c.beginPath(); c.arc(15, -4, 6.5, 0, Math.PI, false); c.closePath(); c.fill(); c.stroke();
    } else if (kind === 'jinicuil') {
      c.fillStyle = '#4d7c0f'; c.strokeStyle = '#1a2e05'; c.lineWidth = 1.3;
      c.beginPath();
      c.moveTo(-21, -7); c.quadraticCurveTo(-6, -29, 20, -27);
      c.quadraticCurveTo(14, -7, -21, -7); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#84cc16';
      c.beginPath();
      c.moveTo(-16, -9); c.quadraticCurveTo(-2, -22, 16, -24);
      c.quadraticCurveTo(10, -10, -16, -9); c.closePath(); c.fill();
      [[-9, -12], [-2, -15], [5, -18], [11, -21]].forEach(([px, py]) => {
        c.fillStyle = '#ffffff'; c.strokeStyle = '#d9f99d'; c.lineWidth = 1.0;
        c.beginPath(); c.ellipse(px, py, 4.3, 3.3, -0.35, 0, Math.PI * 2); c.fill(); c.stroke();
      });
    } else if (kind === 'coctel') {
      c.fillStyle = 'rgba(224, 242, 254, 0.85)'; c.strokeStyle = '#7dd3fc'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(0, -3, 10, 3, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillRect(-2.5, -11, 5, 8);
      c.fillStyle = 'rgba(224, 242, 254, 0.42)';
      c.beginPath();
      c.moveTo(-13, -29); c.quadraticCurveTo(-14, -12, 0, -11);
      c.quadraticCurveTo(14, -12, 13, -29); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#dc2626';
      c.beginPath();
      c.moveTo(-11, -26); c.quadraticCurveTo(-11, -13.5, 0, -13);
      c.quadraticCurveTo(11, -13.5, 11, -26); c.closePath(); c.fill();
      c.strokeStyle = '#fb923c'; c.lineWidth = 3.8;
      c.beginPath(); c.arc(9, -29, 5.5, -Math.PI * 0.9, Math.PI * 0.35); c.stroke();
      c.strokeStyle = '#fecdd3'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(-4, -22, 4, 0.2, Math.PI * 1.4); c.stroke();
      c.fillStyle = '#84cc16'; c.strokeStyle = '#15803d'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(-9, -30, 5.5, 3.2, -0.5, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fde68a'; c.strokeStyle = '#b45309'; c.lineWidth = 1.0;
      c.fillRect(10, -10, 10, 7); c.strokeRect(10, -10, 10, 7);
    } else if (kind === 'concha') {
      c.fillStyle = '#d99b52'; c.strokeStyle = '#78350f'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(0, -14, 19, 13.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#f9a8d4';
      c.beginPath(); c.ellipse(0, -15.5, 17, 11.2, 0, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#be185d'; c.lineWidth = 1.4;
      c.beginPath();
      c.moveTo(-13, -12); c.quadraticCurveTo(-2, -23, 13, -14);
      c.moveTo(-10, -7);  c.quadraticCurveTo(1, -17, 14, -9);
      c.moveTo(-4, -24);  c.lineTo(2, -16);
      c.stroke();
    } else if (kind === 'puerquito') {
      c.fillStyle = '#92400e'; c.strokeStyle = '#fde68a'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(1, -16, 15, 11, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(-17, -18, 7, 6, 2); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(-9, -24); c.lineTo(-12, -31); c.lineTo(-4, -26); c.closePath(); c.fill(); c.stroke();
      c.fillRect(-9, -7, 5, 6); c.fillRect(5, -7, 5, 6);
      c.fillStyle = '#fef3c7'; c.beginPath(); c.arc(-9, -18, 1.3, 0, Math.PI * 2); c.fill();
    } else if (kind === 'pan_muerto') {
      c.fillStyle = '#d97706'; c.strokeStyle = '#fef3c7'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(0, -14, 18, 13, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#fde68a'; c.lineWidth = 3.2;
      c.beginPath(); c.moveTo(-13, -14); c.lineTo(13, -14); c.moveTo(0, -25); c.lineTo(0, -3); c.stroke();
      c.fillStyle = '#f59e0b'; c.strokeStyle = '#fef3c7'; c.lineWidth = 1.2;
      c.beginPath(); c.arc(0, -14, 4.5, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#ffffff';
      [[-8, -19], [7, -20], [-9, -9], [8, -8]].forEach(([sx, sy]) => {
        c.beginPath(); c.arc(sx, sy, 1.1, 0, Math.PI * 2); c.fill();
      });
    } else if (kind === 'calaverita') {
      c.fillStyle = '#fffbeb'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(0, -21, 13, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(-8, -12, 16, 10, 3); c.fill(); c.stroke();
      c.fillStyle = '#06b6d4'; c.beginPath(); c.arc(-5, -21, 3.6, 0, Math.PI * 2); c.arc(5, -21, 3.6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ec4899'; c.beginPath(); c.arc(-5, -21, 1.6, 0, Math.PI * 2); c.arc(5, -21, 1.6, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#f59e0b'; c.beginPath(); c.arc(0, -29, 2.8, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#7c3aed'; c.beginPath(); c.moveTo(0, -17); c.lineTo(-2, -14); c.lineTo(2, -14); c.closePath(); c.fill();
      c.strokeStyle = '#475569'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(-5, -7); c.lineTo(5, -7); c.moveTo(-2, -10); c.lineTo(-2, -4); c.moveTo(2, -10); c.lineTo(2, -4); c.stroke();
    } else if (kind === 'palacio_hierro') {
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#166534'; c.lineWidth = 1.3;
      c.fillRect(-24, -28, 48, 28); c.strokeRect(-24, -28, 48, 28);
      c.fillStyle = '#dcfce7'; c.fillRect(-10, -35, 20, 35); c.strokeRect(-10, -35, 20, 35);
      c.fillStyle = '#15803d';
      c.beginPath(); c.arc(0, -35, 9, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#ffd87a'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(0, -44); c.lineTo(0, -50); c.stroke();
      c.fillStyle = '#1e3a8a';
      [-18, -12, 12, 18].forEach(ax => {
        c.beginPath(); c.roundRect(ax - 2.4, -23, 4.8, 9, [3, 3, 0, 0]); c.fill();
        c.beginPath(); c.roundRect(ax - 2.4, -11, 4.8, 9, [3, 3, 0, 0]); c.fill();
      });
      c.fillStyle = '#14532d';
      c.beginPath(); c.roundRect(-5, -14, 10, 14, [5, 5, 0, 0]); c.fill();
      c.fillStyle = '#ffd87a'; c.beginPath(); c.arc(0, -28, 3.2, 0, Math.PI * 2); c.fill();
    } else if (kind === 'casa_abuelo') {
      // LA CASA DEL ABUELO con Pico de Orizaba + fumarola atrás
      c.fillStyle = '#64748b';
      c.beginPath(); c.moveTo(-26, -24); c.lineTo(-4, -49); c.lineTo(18, -24); c.closePath(); c.fill();
      c.fillStyle = '#f8fafc';
      c.beginPath(); c.moveTo(-4, -49); c.lineTo(-11, -39); c.lineTo(-6, -40); c.lineTo(-3, -37); c.lineTo(3, -39); c.closePath(); c.fill();
      drawFumarola(c, -4, -49, time, { scale: 0.28, driftX: 20, riseY: 22, count: 4, speed: 0.35 });
      c.fillStyle = '#f8fafc'; c.strokeStyle = '#991b1b'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(-12, -26); c.lineTo(-3, -35); c.lineTo(6, -26); c.closePath(); c.fill(); c.stroke();
      c.fillRect(-10, -26, 16, 12);
      c.fillStyle = '#b91c1c';
      c.fillRect(10, -34, 12, 34);
      c.fillRect(10, -37, 3, 4); c.fillRect(14.5, -37, 3, 4); c.fillRect(19, -37, 3, 4);
      c.fillStyle = '#ffffff'; c.fillRect(-22, -24, 34, 24);
      c.fillStyle = '#dc2626';
      c.fillRect(-22, -24, 5, 24); c.fillRect(-6, -24, 7, 24); c.fillRect(8, -24, 5, 24);
      c.strokeStyle = '#f8fafc'; c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(-23, -22); c.lineTo(-5, -28); c.lineTo(13, -22); c.stroke();
      c.fillStyle = '#1e293b';
      c.fillRect(-16, -20, 9, 12); c.fillRect(1.5, -20, 6, 12);
      c.fillStyle = '#b91c1c'; c.fillRect(-24, -6, 48, 6);
      c.strokeStyle = '#0f172a'; c.lineWidth = 1.0;
      for (let fx = -22; fx <= 22; fx += 4) { c.beginPath(); c.moveTo(fx, -6); c.lineTo(fx, -14); c.stroke(); }
      c.fillStyle = '#15803d';
      c.fillRect(-3.5, -18, 3, 12); c.fillRect(-13, -15, 2.5, 9);
    } else if (kind === 'tren_chipi') {
      // EL TREN CHIPI SHIPI — Rojo y crema, SIEMPRE mirando hacia adelante (facing=1 -> derecha!)
      c.save();
      if (facing < 0) c.scale(-1, 1);
      const sp = SPRITES.tren;
      if (sp && sp.loaded) {
        const w = 104, h = w * (sp.img.naturalHeight / Math.max(1, sp.img.naturalWidth));
        const bob = Math.sin(time * 12) * 0.9;
        c.drawImage(sp.img, -w * 0.5, -h + 2 + bob, w, h);
        // Extra cute live steam puffs from the front chimney!
        drawFumarola(c, w * 0.36, -h + 8, time, { scale: 0.25, driftX: -26, riseY: 20, count: 4, speed: 0.55 });
      } else {
        // Fallback red & cream tourist train facing RIGHT
        c.fillStyle = '#dc2626'; c.strokeStyle = '#fef3c7'; c.lineWidth = 1.3;
        c.beginPath(); c.roundRect(-24, -22, 26, 16, 3); c.fill(); c.stroke();
        c.beginPath(); c.roundRect(2, -18, 22, 12, 3); c.fill(); c.stroke();
        c.fillStyle = '#fef3c7'; c.fillRect(15, -28, 5, 11);
        c.fillStyle = '#1e293b';
        [-16, -6, 8, 18].forEach(wx => { c.beginPath(); c.arc(wx, -5, 4.2, 0, Math.PI * 2); c.fill(); });
      }
      c.restore();
    } else if (kind === 'bici_tamalera') {
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-4, -22); c.lineTo(-4, -40); c.stroke();
      const uCols = ['#ef4444', '#facc15', '#06b6d4', '#10b981'];
      for (let i = 0; i < 4; i++) {
        c.fillStyle = uCols[i];
        c.beginPath(); c.moveTo(-4, -42); c.lineTo(-22 + i * 9, -35); c.lineTo(-13 + i * 9, -35); c.closePath(); c.fill();
      }
      c.fillStyle = '#cbd5e1'; c.strokeStyle = '#475569'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(-14, -28, 16, 17, 2); c.fill(); c.stroke();
      c.fillStyle = '#94a3b8'; c.fillRect(-15, -30, 18, 3);
      c.strokeStyle = '#ea580c'; c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(-14, -10); c.lineTo(14, -10); c.lineTo(10, -20); c.moveTo(4, -10); c.lineTo(2, -19); c.stroke();
      c.strokeStyle = '#fef3c7'; c.lineWidth = 1.6;
      [-12, 14].forEach(wx => { c.beginPath(); c.arc(wx, -7, 6.2, 0, Math.PI * 2); c.stroke(); });
    } else if (kind === 'puesto_chileatole') {
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-18, -16); c.lineTo(-18, -36); c.moveTo(18, -16); c.lineTo(18, -36); c.stroke();
      for (let i = 0; i < 6; i++) {
        c.fillStyle = i % 2 === 0 ? '#dc2626' : '#fffbeb';
        c.fillRect(-21 + i * 7, -41, 7, 7);
      }
      c.fillStyle = '#9a4f2b'; c.strokeStyle = '#fde68a'; c.lineWidth = 1.0;
      [-9, 3].forEach(px => {
        c.beginPath(); c.arc(px, -21, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#65a30d'; c.beginPath(); c.ellipse(px, -25, 4.5, 1.8, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#9a4f2b';
      });
      c.fillStyle = '#f59e0b'; c.strokeStyle = '#fffbeb'; c.lineWidth = 1.2;
      c.fillRect(-19, -18, 38, 12); c.strokeRect(-19, -18, 38, 12);
      c.fillStyle = '#16a34a'; c.fillRect(-18, -12, 36, 5);
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.8;
      [-12, 12].forEach(wx => { c.beginPath(); c.arc(wx, -5, 4.5, 0, Math.PI * 2); c.stroke(); });
    } else if (kind === 'cri_kri' || kind === 'estatua_cri_kri') {
      // ESTATUA DE CRI-KRÍ (monumento estático en bronce/piedra — sin animación ni música)
      drawCriKriStatue(c, 0, 0, 0.92);
    } else {
      c.strokeStyle = 'rgba(255,248,235,0.65)'; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(-4, -27); c.quadraticCurveTo(-7, -33, -3, -38); c.moveTo(3, -27); c.quadraticCurveTo(6, -33, 2, -38); c.stroke();
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#92400e'; c.lineWidth = 1.3;
      c.beginPath(); c.ellipse(0, -4, 16, 4.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.roundRect(-11, -22, 22, 17, [2, 2, 9, 9]); c.fill(); c.stroke();
      c.strokeStyle = '#fef3c7'; c.lineWidth = 2.6;
      c.beginPath(); c.arc(11, -14, 4.5, -Math.PI * 0.45, Math.PI * 0.45); c.stroke();
      c.fillStyle = '#451a03'; c.beginPath(); c.ellipse(0, -21, 9.5, 3.2, 0, 0, Math.PI * 2); c.fill();
    }

    c.restore();
  }

  /* -----------------------------------------------------------------------
     11. MODE 03 SUPER COSMIC BACKDROP (Corredor Orbital!)
     ----------------------------------------------------------------------- */
  function drawOrbitalCosmicBackdrop(c, W, H, time) {
    const g = c.createRadialGradient(W * 0.5, H * 0.54, 40, W * 0.5, H * 0.54, Math.max(W, H) * 0.84);
    g.addColorStop(0, '#1c1045'); g.addColorStop(0.42, '#080e2b'); g.addColorStop(1, '#02040d');
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    // Sweeping cosmic nebula ribbons framing the giant Black Hole
    c.save();
    c.globalAlpha = 0.22;
    const ribG = c.createLinearGradient(0, H * 0.2, W, H * 0.8);
    ribG.addColorStop(0, '#7c3aed'); ribG.addColorStop(0.45, '#06b6d4'); ribG.addColorStop(1, '#ec4899');
    c.fillStyle = ribG;
    c.beginPath();
    c.moveTo(0, H * 0.72);
    c.bezierCurveTo(W * 0.26, H * 0.90, W * 0.72, H * 0.14, W, H * 0.30);
    c.lineTo(W, H * 0.12);
    c.bezierCurveTo(W * 0.68, H * -0.02, W * 0.22, H * 0.72, 0, H * 0.54);
    c.closePath(); c.fill();
    c.restore();

    const neb = [
      { x: W * (0.14 + Math.sin(time * 0.22) * 0.03), y: H * 0.24, r: W * 0.36, c1: 'rgba(139, 92, 246, 0.26)', c2: 'rgba(56, 189, 248, 0.09)' },
      { x: W * (0.86 + Math.cos(time * 0.20) * 0.03), y: H * 0.74, r: W * 0.36, c1: 'rgba(236, 72, 153, 0.22)', c2: 'rgba(250, 204, 21, 0.08)' },
      { x: W * 0.82, y: H * (0.20 + Math.sin(time * 0.28) * 0.02), r: W * 0.30, c1: 'rgba(45, 212, 191, 0.18)', c2: 'rgba(99, 102, 241, 0.07)' }
    ];
    neb.forEach(n => {
      const ng = c.createRadialGradient(n.x, n.y, 10, n.x, n.y, n.r);
      ng.addColorStop(0, n.c1); ng.addColorStop(0.55, n.c2); ng.addColorStop(1, 'transparent');
      c.fillStyle = ng; c.fillRect(0, 0, W, H);
    });

    // Distant rotating stars & 4-point diamond sparkles
    for (let i = 0; i < BG_STARS.length; i++) {
      const st = BG_STARS[i];
      const ang = (st.nx * Math.PI * 2) + time * 0.034 * st.spd;
      const dist = (0.22 + st.ny * 0.56) * Math.max(W, H);
      const sx = W * 0.5 + Math.cos(ang) * dist;
      const sy = H * 0.54 + Math.sin(ang) * dist * 0.76;
      if (sx < -10 || sx > W + 10 || sy < -10 || sy > H + 10) continue;
      c.globalAlpha = 0.44 + 0.56 * Math.sin(time * 2.8 + st.p);
      c.fillStyle = st.c;
      if (i % 7 === 0) {
        const r = st.r * 2.4;
        c.beginPath();
        c.moveTo(sx, sy - r); c.lineTo(sx + r * 0.3, sy - r * 0.3); c.lineTo(sx + r, sy);
        c.lineTo(sx + r * 0.3, sy + r * 0.3); c.lineTo(sx, sy + r); c.lineTo(sx - r * 0.3, sy + r * 0.3);
        c.lineTo(sx - r, sy); c.lineTo(sx - r * 0.3, sy - r * 0.3); c.closePath(); c.fill();
      } else {
        c.beginPath(); c.arc(sx, sy, st.r, 0, Math.PI * 2); c.fill();
      }
    }
    c.globalAlpha = 1;

    // Spiral galaxies tucked gracefully around the deep outer corners
    drawSpiralGalaxy(c, W * 0.22, H * 0.78, 46, 18, 0.38, time, 'violet', 0.68);
    drawSpiralGalaxy(c, W * 0.80, H * 0.16, 40, 16, -0.34, time, 'gold', 0.62);

    // Richly Illustrated Planets framing the universe (keeping center clear for the giant Black Hole!)
    const isMob = W < 560;
    const pScale = isMob ? 0.66 : 1.0;
    drawIllustratedPlanet(c, 'rose_saturn',   W * 0.11, H * 0.22 + Math.sin(time * 0.6) * 5, 29 * pScale, time, 0.88);
    drawIllustratedPlanet(c, 'earth_like',    W * 0.90, H * 0.34 + Math.cos(time * 0.5) * 6, 28 * pScale, time, 0.86);
    drawIllustratedPlanet(c, 'amber_gas',     W * 0.88, H * 0.76 + Math.sin(time * 0.45) * 5, 32 * pScale, time, 0.84);
    drawIllustratedPlanet(c, 'violet_ringed', W * 0.09, H * 0.60 + Math.cos(time * 0.55) * 5, 21 * pScale, time, 0.86);
    drawIllustratedPlanet(c, 'crater_moon',   W * 0.29, H * 0.14 + Math.sin(time * 0.7) * 4, 15 * pScale, time, 0.80);

    // Subtle distant asteroid belt arc dots
    c.fillStyle = 'rgba(203, 213, 225, 0.38)';
    for (let a = 0; a < 10; a++) {
      const ang = -0.35 + a * 0.16 + time * 0.08;
      const ax = W * 0.5 + Math.cos(ang) * Math.min(W * 0.45, 360);
      const ay = H * 0.54 + Math.sin(ang) * Math.min(H * 0.44, 240);
      c.beginPath(); c.ellipse(ax, ay, 3.2 + (a % 2), 2.1, ang, 0, Math.PI * 2); c.fill();
    }

    // Periodic sparkling shooting comet across upper cosmos
    const cometCycle = time % 5.2;
    if (cometCycle < 1.45) {
      const u = cometCycle / 1.45;
      drawCosmicComet(c, W * (0.05 + u * 0.90), H * (0.08 + u * 0.28), 86, 0.30, Math.sin(u * Math.PI) * 0.92);
    }
  }

  /* -----------------------------------------------------------------------
     12. MODE 04 CHOLULA + POPOCATÉPETL PLAZA (Rompe la Piñata — v67!)
     - Exclusive Puebla backdrop (Santuario de los Remedios + Popo w/ fumarolas!)
     - Axolotl physically pulling the piñata rope on a pulley!
     - Full traditional piñata lyrics sung by the 4 cheering dinos!
     - Crisp Bailarina Veracruzana + Grillito Jarocho sprites!
     ----------------------------------------------------------------------- */
  const PINATA_LYRICS_ES = [
    '¡Dale, dale, dale,',
    'no pierdas el tino,',
    'porque si lo pierdes,',
    'pierdes el camino!',
    'Ya le diste una,',
    'ya le diste dos,',
    'ya le diste tres...',
    '¡y tu tiempo se acabó!'
  ];
  const PINATA_LYRICS_EN = [
    'Dale, dale, dale,',
    'don’t lose your aim,',
    'because if you lose it,',
    'you’ll lose the way!',
    'You hit it once,',
    'you hit it twice,',
    'you hit it three times...',
    'and your time is up!'
  ];

  function drawAxolotlRopePuller(c, x, y, time, pullAmt = 0, scale = 1, mood = 'idle') {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);

    // Expressive body pose by mood!
    const bounce = mood === 'defeat'
      ? Math.abs(Math.sin(time * 9)) * 7
      : (mood === 'hit' ? Math.sin(time * 36) * 2.5 : (mood === 'warn' ? 3 : Math.sin(time * 3.5) * 1.5));
    const lean = mood === 'pull' ? (0.28 + pullAmt * 0.14) : (mood === 'warn' ? -0.14 : (mood === 'hit' ? 0.16 : pullAmt * 0.18));
    c.translate(0, -bounce);
    c.rotate(lean);

    // Cute animated tail
    const tailWag = mood === 'pull' ? Math.sin(time * 16) * 6 : (mood === 'defeat' ? Math.sin(time * 12) * 5 : Math.sin(time * 5) * 3);
    c.fillStyle = '#f9a8d4'; c.strokeStyle = '#db2777'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(8, -8); c.quadraticCurveTo(24, -12, 27, -22 + tailWag); c.quadraticCurveTo(18, -2, 6, -1); c.closePath(); c.fill(); c.stroke();

    // Little feet planted firmly (or hopping on defeat)
    c.fillStyle = '#fbcfe8'; c.strokeStyle = '#db2777'; c.lineWidth = 1.3;
    c.beginPath(); c.ellipse(-6, -2, 5.2, 3, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(6, -2, 5.2, 3, 0, 0, Math.PI * 2); c.fill(); c.stroke();

    // Body + festive red bandana
    c.beginPath(); c.ellipse(0, -14, 12.5, 13, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#ef4444';
    c.beginPath(); c.moveTo(-10.5, -22); c.lineTo(10.5, -22); c.lineTo(0, -13); c.closePath(); c.fill();

    // Frilly gills (perk up when startled/pulling!)
    const gillPerk = mood === 'hit' ? -5 : (mood === 'pull' ? -2 : 0);
    c.strokeStyle = mood === 'pull' ? '#f43f5e' : '#ec4899'; c.lineWidth = 3.2; c.lineCap = 'round';
    [[-11, -34, -22, -40 + gillPerk], [-12, -30, -23, -30 + gillPerk * 0.5], [-11, -26, -20, -23],
     [11, -34, 22, -40 + gillPerk],   [12, -30, 23, -30 + gillPerk * 0.5],   [11, -26, 20, -23]].forEach(([x1, y1, x2, y2]) => {
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    });

    // Head
    c.fillStyle = '#fbcfe8'; c.strokeStyle = '#db2777'; c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(0, -31, 14.5, 11.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();

    // Rosy flushed cheeks (extra rosy when pulling hard!)
    c.fillStyle = mood === 'pull' ? 'rgba(225, 29, 72, 0.58)' : 'rgba(244, 63, 94, 0.34)';
    c.beginPath(); c.ellipse(-8.8, -28.5, 2.8, 1.8, 0, 0, Math.PI * 2); c.ellipse(8.8, -28.5, 2.8, 1.8, 0, 0, Math.PI * 2); c.fill();

    // 5 DISTINCT ANIMATED FACIAL EXPRESSIONS!
    c.strokeStyle = '#0f172a'; c.fillStyle = '#0f172a'; c.lineWidth = 1.8;
    if (mood === 'pull') {
      // Tight squeezed > < effort eyes + wide laughing/straining grin + sweat drops!
      c.beginPath();
      c.moveTo(-8, -34); c.lineTo(-4, -32); c.lineTo(-8, -30);
      c.moveTo(8, -34);  c.lineTo(4, -32);  c.lineTo(8, -30);
      c.stroke();
      // Open straining D-grin
      c.fillStyle = '#be185d';
      c.beginPath(); c.roundRect(-5, -28.5, 10, 5.2, [1, 1, 4, 4]); c.fill();
      c.fillStyle = '#ffffff'; c.fillRect(-3.8, -28.2, 7.6, 1.8);
      // Flying cyan sweat drops!
      const sw = (time * 32) % 10;
      c.fillStyle = '#38bdf8';
      c.beginPath(); c.arc(14 + sw * 0.4, -39 + sw * 0.5, 2.3, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.arc(-14 - sw * 0.3, -38 + sw * 0.4, 1.8, 0, Math.PI * 2); c.fill();
    } else if (mood === 'warn') {
      // Mischievous cheeky crouched anticipation face! Wide sparkling eyes + puckered "o"
      c.beginPath(); c.arc(-5, -32, 2.5, 0, Math.PI * 2); c.arc(5, -32, 2.5, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(-5.6, -32.9, 1.0, 0, Math.PI * 2); c.arc(4.4, -32.9, 1.0, 0, Math.PI * 2); c.fill();
      // Raised mischievous eyebrows
      c.strokeStyle = '#9d174d'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-8, -36.5); c.lineTo(-3, -35.5); c.moveTo(8, -37.2); c.lineTo(3, -35.5); c.stroke();
      c.fillStyle = '#be185d';
      c.beginPath(); c.ellipse(0, -27.5, 2.8, 2.4, 0, 0, Math.PI * 2); c.fill();
    } else if (mood === 'hit') {
      // Startled shocked O_O eyes + tiny shock sparks!
      c.fillStyle = '#ffffff'; c.strokeStyle = '#0f172a'; c.lineWidth = 1.4;
      c.beginPath(); c.arc(-5.2, -32, 3.2, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.arc(5.2, -32, 3.2, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#0f172a';
      c.beginPath(); c.arc(-5.2, -32, 1.2, 0, Math.PI * 2); c.arc(5.2, -32, 1.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#be185d';
      c.beginPath(); c.ellipse(0, -27.2, 2.4, 3.2, 0, 0, Math.PI * 2); c.fill();
      // Shock ticks near head
      c.strokeStyle = '#fde047'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(-16, -42); c.lineTo(-11, -39); c.moveTo(16, -42); c.lineTo(11, -39); c.stroke();
    } else if (mood === 'defeat') {
      // Cheerful celebratory ^ ^ eyes when player wins!
      c.strokeStyle = '#0f172a'; c.lineWidth = 2.0;
      c.beginPath(); c.arc(-5.2, -31.5, 2.8, Math.PI, 0); c.stroke();
      c.beginPath(); c.arc(5.2, -31.5, 2.8, Math.PI, 0); c.stroke();
      c.fillStyle = '#be185d';
      c.beginPath(); c.arc(0, -28, 4.4, 0, Math.PI); c.fill();
    } else {
      // Idle playful sly grin glancing toward the piñata!
      c.beginPath(); c.arc(-6, -32, 2.1, 0, Math.PI * 2); c.arc(4, -32, 2.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffffff';
      c.beginPath(); c.arc(-6.6, -32.8, 0.85, 0, Math.PI * 2); c.arc(3.4, -32.8, 0.85, 0, Math.PI * 2); c.fill();
      // Playful smirk
      c.strokeStyle = '#be185d'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-3.5, -28.2); c.quadraticCurveTo(1, -25.8, 5, -29.2); c.stroke();
    }

    // Arms holding the rope (or raised cheering on defeat!)
    const handY = mood === 'defeat' ? -30 : (-20 + pullAmt * 11);
    const handX = mood === 'defeat' ? -15 : (-15 + pullAmt * 4);
    c.strokeStyle = '#fbcfe8'; c.lineWidth = 4.6; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(-6, -18); c.lineTo(handX, handY);
    c.moveTo(4, -18);  c.lineTo(mood === 'defeat' ? 14 : (handX + 4), mood === 'defeat' ? -30 : (handY + 2));
    c.stroke();
    c.strokeStyle = '#db2777'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(handX, handY, 3.2, 0, Math.PI * 2); c.stroke();

    // Crisp expressive speech pill above Axolotl!
    const callouts = {
      pull:   { txt: '¡JALÓN!', col: '#fb7185' },
      warn:   { txt: '¡JEJE...!', col: '#facc15' },
      hit:    { txt: '¡AY!', col: '#67e8f9' },
      defeat: { txt: '¡BRAVO!', col: '#34d399' }
    };
    if (callouts[mood]) {
      const co = callouts[mood];
      c.font = '800 9.5px "Plus Jakarta Sans", sans-serif';
      const tw = c.measureText(co.txt).width + 12;
      c.fillStyle = 'rgba(8, 12, 26, 0.88)'; c.strokeStyle = co.col; c.lineWidth = 1.3;
      c.beginPath(); c.roundRect(-tw * 0.5, -58, tw, 17, 8.5); c.fill(); c.stroke();
      c.fillStyle = co.col; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(co.txt, 0, -49.5);
    }

    c.restore();
    return { handX: x + handX * scale, handY: y + (handY - bounce) * scale };
  }

  // Pure Canvas 2D Monument Statue: "CRI-KRÍ" (static, respectful bronze plaza sculpture)
  function drawCriKriStatue(c, x, y, scale = 1) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.lineCap = 'round';
    c.lineJoin = 'round';

    // Soft ground contact shadow
    c.fillStyle = 'rgba(15, 8, 6, 0.36)';
    c.beginPath(); c.ellipse(0, 1, 24, 5.5, 0, 0, Math.PI * 2); c.fill();

    // Carved stone stepped pedestal (limestone/cantera with warm sunset highlight)
    c.fillStyle = '#57534e'; c.strokeStyle = '#d6d3d1'; c.lineWidth = 1.0;
    c.beginPath(); c.roundRect(-22, -7, 44, 7, 2); c.fill(); c.stroke();

    const pedG = c.createLinearGradient(-17, -34, 17, -7);
    pedG.addColorStop(0, '#a8a29e'); pedG.addColorStop(0.55, '#78716c'); pedG.addColorStop(1, '#44403c');
    c.fillStyle = pedG; c.strokeStyle = 'rgba(235, 208, 140, 0.55)'; c.lineWidth = 1.1;
    c.fillRect(-16, -33, 32, 26); c.strokeRect(-16, -33, 32, 26);

    // Top cornice slab
    c.fillStyle = '#d6d3d1'; c.strokeStyle = '#57534e'; c.lineWidth = 1.0;
    c.beginPath(); c.roundRect(-20, -37, 40, 5.5, 1.5); c.fill(); c.stroke();

    // Brass monument plaque engraved "CRI-KRÍ"
    c.fillStyle = '#3f2e17'; c.strokeStyle = '#ebd08c'; c.lineWidth = 1.1;
    c.beginPath(); c.roundRect(-14, -27, 28, 13, 2); c.fill(); c.stroke();
    c.fillStyle = '#fef3c7';
    c.font = '700 5.6px "Plus Jakarta Sans", sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('CRI-KRÍ', 0, -20.5);

    // Bronze / verdigris patina sculpture — static stylized cricket silhouette on a small base
    const bDark = '#3e3529', bMid = '#6b573b', bPat = '#5c7566', bHi = '#c7a46c';
    c.fillStyle = bDark;
    c.beginPath(); c.ellipse(0, -39, 13, 3.2, 0, 0, Math.PI * 2); c.fill();

    // Sculpted curved legs & tail wing resting still
    c.strokeStyle = bDark; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(-4, -46); c.lineTo(-9, -40); c.lineTo(-12, -39); c.stroke();
    c.beginPath(); c.moveTo(4, -46);  c.lineTo(8, -40);  c.lineTo(12, -39); c.stroke();

    // Winged sculpted torso (verdigris-bronze gradient)
    const bodyG = c.createLinearGradient(-9, -62, 9, -42);
    bodyG.addColorStop(0, bHi); bodyG.addColorStop(0.45, bMid); bodyG.addColorStop(1, bPat);
    c.fillStyle = bodyG; c.strokeStyle = bDark; c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(-1, -52, 8.5, 11.5, 0.14, 0, Math.PI * 2); c.fill(); c.stroke();
    // Folded sculpted wing ridge behind torso
    c.fillStyle = bPat;
    c.beginPath(); c.moveTo(-6, -59); c.quadraticCurveTo(-15, -51, -11, -41); c.quadraticCurveTo(-5, -45, -4, -55); c.closePath(); c.fill(); c.stroke();

    // Sculpted serene round head facing slightly right
    const headG = c.createRadialGradient(-1, -72, 2, 2, -68, 12);
    headG.addColorStop(0, bHi); headG.addColorStop(0.65, bMid); headG.addColorStop(1, bDark);
    c.fillStyle = headG; c.strokeStyle = bDark; c.lineWidth = 1.2;
    c.beginPath(); c.arc(1.5, -69, 9.2, 0, Math.PI * 2); c.fill(); c.stroke();

    // Subtle sculpted bronze eyes (calm, static monument look)
    c.fillStyle = bDark;
    c.beginPath(); c.ellipse(4.5, -70.5, 1.4, 2.0, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(8.2, -70.5, 1.1, 1.8, 0, 0, Math.PI * 2); c.fill();

    // Graceful bronze antennae sweeping gently upward (still!)
    c.strokeStyle = bMid; c.lineWidth = 1.9;
    c.beginPath(); c.moveTo(-1, -77); c.quadraticCurveTo(-6, -86, -2, -91); c.stroke();
    c.beginPath(); c.moveTo(4, -77);  c.quadraticCurveTo(8, -86, 12, -88); c.stroke();
    c.fillStyle = bHi;
    c.beginPath(); c.arc(-2, -91, 1.7, 0, Math.PI * 2); c.arc(12, -88, 1.7, 0, Math.PI * 2); c.fill();

    // Tiny sculpted violin resting still horizontally against chest (no playing, no notes!)
    c.save(); c.translate(6, -54); c.rotate(-0.42);
    c.fillStyle = bMid; c.strokeStyle = bDark; c.lineWidth = 1.0;
    c.beginPath(); c.ellipse(0, 0, 7.2, 3.8, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.strokeStyle = bHi; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(6, 0); c.lineTo(13, 0); c.stroke();
    c.restore();

    // Gentle sunlit bronze rim sheen on left edge
    c.strokeStyle = 'rgba(255, 240, 200, 0.35)'; c.lineWidth = 1.0;
    c.beginPath(); c.arc(1.5, -69, 8.6, Math.PI * 0.9, Math.PI * 1.45); c.stroke();
    c.restore();
  }

  // Helper: Draw a fluffy bougainvillea shrub inside a terracotta pot (pure Canvas 2D)
  function drawBougainvilleaPot(c, x, y, scale = 1) {
    c.save(); c.translate(x, y); c.scale(scale, scale);
    // Terracotta pot
    c.fillStyle = '#9a431d'; c.strokeStyle = '#5c230c'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(-11, -16); c.lineTo(-8, 0); c.lineTo(8, 0); c.lineTo(11, -16); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#b45324';
    c.beginPath(); c.roundRect(-13, -20, 26, 5, 2); c.fill(); c.stroke();
    // Foliage cluster
    c.fillStyle = '#166534';
    [[-8, -24, 9], [0, -30, 10], [8, -24, 8.5], [-3, -21, 8], [5, -22, 8]].forEach(([fx, fy, fr]) => {
      c.beginPath(); c.arc(fx, fy, fr, 0, Math.PI * 2); c.fill();
    });
    // Pink/magenta bougainvillea blooms
    const bCols = ['#ec4899', '#f472b6', '#db2777', '#fda4af'];
    [[-10, -27], [-4, -34], [3, -36], [10, -28], [0, -25], [8, -22], [-6, -21], [2, -29]].forEach(([bx, by], i) => {
      c.fillStyle = bCols[i % bCols.length];
      c.beginPath(); c.arc(bx, by, 3.2 + (i % 2) * 0.9, 0, Math.PI * 2); c.fill();
    });
    c.restore();
  }

  // Helper: Draw a potted nopal cactus with red tunas (pure Canvas 2D)
  function drawPottedNopal(c, x, y, scale = 1) {
    c.save(); c.translate(x, y); c.scale(scale, scale);
    c.fillStyle = '#9a431d'; c.strokeStyle = '#5c230c'; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(-10, -14); c.lineTo(-7, 0); c.lineTo(7, 0); c.lineTo(10, -14); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#b45324';
    c.beginPath(); c.roundRect(-12, -18, 24, 4.5, 2); c.fill(); c.stroke();
    // Prickly pear pads
    c.fillStyle = '#15803d'; c.strokeStyle = '#86efac'; c.lineWidth = 1.0;
    c.beginPath(); c.ellipse(0, -28, 7.5, 12, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(-10, -35, 5, 8.5, -0.45, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(10, -34, 5, 8.5, 0.45, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#f43f5e';
    c.beginPath(); c.arc(-12, -43, 2.3, 0, Math.PI * 2); c.arc(12, -42, 2.3, 0, Math.PI * 2); c.arc(0, -40, 2.2, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawPinataPlazaBackdrop(c, W, H, time, selectedDino, cheerPulse = 0, lang = 'es', pullLift = 0, axoMood = 'idle') {
    const isMob = W < 560;
    const horizY = H * 0.69;

    // 1. Rich Editorial Mexican Golden-Hour Sunset Sky (matches site cohesive vector aesthetic!)
    const skyG = c.createLinearGradient(0, 0, 0, horizY + 12);
    skyG.addColorStop(0.00, '#181a4b');
    skyG.addColorStop(0.28, '#4a2968');
    skyG.addColorStop(0.58, '#b84f60');
    skyG.addColorStop(0.82, '#ed9f5b');
    skyG.addColorStop(1.00, '#fde5a2');
    c.fillStyle = skyG; c.fillRect(0, 0, W, horizY + 16);

    // Subtle twilight stars near top of sky
    for (let i = 0; i < BG_STARS.length; i++) {
      const st = BG_STARS[i];
      if (st.ny > 0.34) continue;
      const tw = 0.35 + 0.65 * Math.sin(time * 2.1 + st.p);
      c.globalAlpha = (1 - st.ny / 0.36) * 0.72 * tw;
      c.fillStyle = st.c;
      c.beginPath(); c.arc(st.nx * W, st.ny * H, st.r, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;

    // Soft warm setting sun halo behind Cholula horizon
    const sunX = W * 0.24, sunY = horizY - H * 0.14;
    const sunG = c.createRadialGradient(sunX, sunY, 8, sunX, sunY, Math.min(W, H) * 0.34);
    sunG.addColorStop(0, 'rgba(255, 248, 210, 0.85)');
    sunG.addColorStop(0.32, 'rgba(253, 186, 116, 0.42)');
    sunG.addColorStop(1, 'rgba(251, 146, 60, 0)');
    c.fillStyle = sunG; c.beginPath(); c.arc(sunX, sunY, Math.min(W, H) * 0.34, 0, Math.PI * 2); c.fill();

    // Soft drifting sunset clouds
    c.fillStyle = 'rgba(255, 232, 200, 0.22)';
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 260 + time * (6 + i * 1.6)) % (W + 190)) - 95;
      const cy = H * (0.17 + (i % 2) * 0.08);
      c.beginPath();
      c.ellipse(cx, cy, 46, 11, 0, 0, Math.PI * 2);
      c.ellipse(cx + 26, cy - 5, 30, 10, 0, 0, Math.PI * 2);
      c.ellipse(cx - 24, cy + 1, 28, 8, 0, 0, Math.PI * 2);
      c.fill();
    }

    // 2. Distant Sierra Foothills (atmospheric perspective layers)
    c.fillStyle = '#53305c';
    c.beginPath(); c.moveTo(0, horizY + 8);
    c.quadraticCurveTo(W * 0.14, horizY - 62, W * 0.32, horizY - 22);
    c.quadraticCurveTo(W * 0.50, horizY - 56, W * 0.72, horizY - 18);
    c.quadraticCurveTo(W * 0.88, horizY - 66, W, horizY - 30);
    c.lineTo(W, horizY + 12); c.closePath(); c.fill();

    // 3. MAJESTIC VOLCÁN POPOCATÉPETL (v78 — 100% proportional on portrait & landscape mobile!)
    const vx = W * 0.68;
    const vH = Math.min(horizY * 0.62, W * 0.38, 225);
    const vy = horizY - vH;
    const vHalfW = vH * 1.38;
    const topW = Math.max(8, vH * 0.088);
    const snH  = vH * 0.35;
    const snW  = vHalfW * 0.37;

    drawFumarola(c, vx - 2, vy + 2, time, {
      scale: Math.max(0.48, vH / 230),
      driftX: -58 * (vH / 200), riseY: 56 * (vH / 200), count: 9,
      tint: 'rgba(255, 244, 232, ', speed: 0.19
    });

    const vLeftG = c.createLinearGradient(vx - vHalfW, horizY, vx + topW * 1.6, vy);
    vLeftG.addColorStop(0, '#3a2b56'); vLeftG.addColorStop(0.65, '#614678'); vLeftG.addColorStop(1, '#8c698c');
    c.fillStyle = vLeftG;
    c.beginPath();
    c.moveTo(vx - vHalfW, horizY + 4);
    c.quadraticCurveTo(vx - vHalfW * 0.42, vy + vH * 0.48, vx - topW, vy);
    c.lineTo(vx + topW, vy);
    c.quadraticCurveTo(vx + vHalfW * 0.42, vy + vH * 0.48, vx + vHalfW, horizY + 4);
    c.closePath(); c.fill();

    c.fillStyle = 'rgba(28, 18, 48, 0.44)';
    c.beginPath();
    c.moveTo(vx + topW * 0.12, vy);
    c.lineTo(vx + topW, vy);
    c.quadraticCurveTo(vx + vHalfW * 0.42, vy + vH * 0.48, vx + vHalfW, horizY + 4);
    c.lineTo(vx + vHalfW * 0.18, horizY + 4);
    c.quadraticCurveTo(vx + topW * 0.8, vy + vH * 0.50, vx + topW * 0.12, vy);
    c.closePath(); c.fill();

    const snL = c.createLinearGradient(vx - snW, vy, vx + snW, vy + snH);
    snL.addColorStop(0, '#fff7ed'); snL.addColorStop(0.55, '#fce7d6'); snL.addColorStop(1, '#cbd5e1');
    c.fillStyle = snL;
    c.beginPath();
    c.moveTo(vx - topW, vy); c.lineTo(vx + topW, vy);
    c.quadraticCurveTo(vx + snW * 0.62, vy + snH * 0.58, vx + snW, vy + snH);
    c.lineTo(vx + snW * 0.66, vy + snH * 0.82);
    c.lineTo(vx + snW * 0.38, vy + snH * 1.05);
    c.lineTo(vx + snW * 0.12, vy + snH * 0.84);
    c.lineTo(vx - snW * 0.12, vy + snH * 1.06);
    c.lineTo(vx - snW * 0.40, vy + snH * 0.84);
    c.lineTo(vx - snW * 0.68, vy + snH * 1.00);
    c.lineTo(vx - snW,        vy + snH * 0.94);
    c.quadraticCurveTo(vx - snW * 0.62, vy + snH * 0.58, vx - topW, vy);
    c.closePath(); c.fill();

    c.fillStyle = 'rgba(99, 102, 155, 0.28)';
    c.beginPath();
    c.moveTo(vx + topW * 0.2, vy); c.lineTo(vx + topW, vy);
    c.quadraticCurveTo(vx + snW * 0.62, vy + snH * 0.58, vx + snW, vy + snH);
    c.lineTo(vx + snW * 0.66, vy + snH * 0.82);
    c.lineTo(vx + snW * 0.38, vy + snH * 1.05);
    c.lineTo(vx + snW * 0.20, vy + snH * 0.60);
    c.closePath(); c.fill();

    c.strokeStyle = 'rgba(255, 224, 178, 0.65)'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(vx - topW * 0.95, vy + 0.5); c.lineTo(vx + topW * 0.95, vy + 0.5); c.stroke();

    // 4. Midground Valley Haze & Distant Puebla Church Domes
    c.fillStyle = '#332044';
    c.beginPath(); c.moveTo(0, horizY + 8);
    for (let x = 0; x <= W + 40; x += 40) {
      c.lineTo(x, horizY - 16 - Math.sin(x * 0.015) * 10);
    }
    c.lineTo(W, horizY + 12); c.closePath(); c.fill();

    // 5. GRAN PIRÁMIDE DE CHOLULA (lush terraced green hill) + SANTUARIO DE LOS REMEDIOS (yellow colonial church!)
    const chX = W * 0.31, chBaseY = horizY + 4;
    const hillW = Math.min(W * 0.29, 230), hillH = Math.min(H * 0.23, 104);

    // Layered green pyramid hill silhouette
    const hillG = c.createLinearGradient(chX, chBaseY - hillH, chX, chBaseY);
    hillG.addColorStop(0, '#3f7d49'); hillG.addColorStop(0.55, '#295a3d'); hillG.addColorStop(1, '#1a3c2d');
    c.fillStyle = hillG;
    c.beginPath();
    c.moveTo(chX - hillW * 0.64, chBaseY);
    c.quadraticCurveTo(chX - hillW * 0.48, chBaseY - hillH * 0.85, chX - hillW * 0.28, chBaseY - hillH);
    c.lineTo(chX + hillW * 0.28, chBaseY - hillH);
    c.quadraticCurveTo(chX + hillW * 0.48, chBaseY - hillH * 0.85, chX + hillW * 0.64, chBaseY);
    c.closePath(); c.fill();

    // Subtle pre-Hispanic terraced stone ledges peeking through greenery
    c.fillStyle = 'rgba(202, 168, 120, 0.34)';
    for (let t = 0; t < 3; t++) {
      const ty = chBaseY - hillH * (0.28 + t * 0.22);
      const tw = hillW * (0.76 - t * 0.16);
      c.fillRect(chX - tw * 0.5, ty, tw, 4.5);
    }

    // Lush rounded tree canopy tufts along the Cholula mound
    const treeCols = ['#1e4d34', '#2d6a42', '#40834b', '#173828'];
    for (let t = -5; t <= 5; t++) {
      const tx = chX + t * (hillW * 0.088);
      const arch = 1 - (Math.abs(t) / 6.2) * (Math.abs(t) / 6.2);
      const ty = chBaseY - hillH * arch * 0.72 + Math.sin(t * 2.3) * 6;
      const tr = 10 + (Math.abs(t * 3) % 6);
      c.fillStyle = treeCols[Math.abs(t) % treeCols.length];
      c.beginPath(); c.arc(tx, ty, tr, 0, Math.PI * 2); c.fill();
    }

    // Winding stone staircase climbing up the left flank
    c.strokeStyle = 'rgba(235, 212, 168, 0.62)'; c.lineWidth = 3.0;
    c.beginPath();
    c.moveTo(chX - hillW * 0.44, chBaseY - 8);
    c.lineTo(chX - hillW * 0.24, chBaseY - hillH * 0.52);
    c.lineTo(chX - hillW * 0.30, chBaseY - hillH * 0.78);
    c.lineTo(chX - hillW * 0.14, chBaseY - hillH);
    c.stroke();

    // SANTUARIO DE NUESTRA SEÑORA DE LOS REMEDIOS perched cleanly atop the hill!
    c.save();
    const cs = isMob ? 0.78 : 1.02;
    c.translate(chX, chBaseY - hillH + 3);
    c.scale(cs, cs);

    // Retaining terrace wall & iconic triple front arches
    c.fillStyle = '#ca8a04'; c.strokeStyle = '#78350f'; c.lineWidth = 1.1;
    c.fillRect(-52, -16, 104, 18); c.strokeRect(-52, -16, 104, 18);
    c.fillStyle = '#451a03';
    [-36, -20, -4].forEach(ax => {
      c.beginPath(); c.roundRect(ax - 5.5, -12, 11, 13, [5.5, 5.5, 0, 0]); c.fill();
    });

    // Main sunlit yellow colonial nave & walls
    c.fillStyle = '#facc15'; c.strokeStyle = '#92400e'; c.lineWidth = 1.1;
    c.fillRect(-38, -36, 72, 22); c.strokeRect(-38, -36, 72, 22);
    // Shaded side block
    c.fillStyle = '#d97706';
    c.fillRect(14, -36, 22, 22);
    // Crisp white colonial cornice trim
    c.fillStyle = '#fffbeb';
    c.fillRect(-40, -37.5, 78, 3);
    c.fillRect(-53, -17.5, 106, 2.5);

    // Secondary front dome (left)
    c.fillStyle = '#fde047'; c.strokeStyle = '#92400e'; c.lineWidth = 1.0;
    c.fillRect(-32, -46, 18, 11); c.strokeRect(-32, -46, 18, 11);
    const d1G = c.createRadialGradient(-25, -51, 2, -23, -46, 11);
    d1G.addColorStop(0, '#fef08a'); d1G.addColorStop(0.65, '#eab308'); d1G.addColorStop(1, '#a16207');
    c.fillStyle = d1G;
    c.beginPath(); c.arc(-23, -46, 9.5, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    // Little teal tile stripes & lantern cross
    c.strokeStyle = '#0d9488'; c.lineWidth = 1.0;
    c.beginPath(); c.moveTo(-23, -55); c.lineTo(-23, -46); c.moveTo(-28, -53); c.lineTo(-26, -46); c.moveTo(-18, -53); c.lineTo(-20, -46); c.stroke();
    c.strokeStyle = '#fef3c7'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(-23, -55); c.lineTo(-23, -63); c.moveTo(-25.5, -60.5); c.lineTo(-20.5, -60.5); c.stroke();

    // Main tall central tiled dome!
    c.fillStyle = '#fef3c7'; c.strokeStyle = '#92400e'; c.lineWidth = 1.0;
    c.fillRect(-13, -54, 24, 19); c.strokeRect(-13, -54, 24, 19);
    // Clerestory arched windows
    c.fillStyle = '#1e293b';
    [-8, -1, 6].forEach(wx => { c.beginPath(); c.roundRect(wx - 1.5, -49, 3, 7, [1.5, 1.5, 0, 0]); c.fill(); });
    const d2G = c.createRadialGradient(-5, -62, 2, -1, -54, 16);
    d2G.addColorStop(0, '#fffbeb'); d2G.addColorStop(0.55, '#eab308'); d2G.addColorStop(1, '#854d0e');
    c.fillStyle = d2G; c.strokeStyle = '#92400e'; c.lineWidth = 1.1;
    c.beginPath(); c.arc(-1, -54, 13.5, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#0f766e'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(-1, -67); c.lineTo(-1, -54); c.moveTo(-8, -64); c.lineTo(-5, -54); c.moveTo(6, -64); c.lineTo(3, -54); c.stroke();
    // Lantern cupola & golden cross
    c.fillStyle = '#fffbeb'; c.fillRect(-3.5, -72, 7, 5);
    c.strokeStyle = '#fef08a'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(0, -72); c.lineTo(0, -82); c.moveTo(-3.5, -78.5); c.lineTo(3.5, -78.5); c.stroke();

    // Classic right-side Bell Tower (Campanario)
    c.fillStyle = '#fde047'; c.strokeStyle = '#92400e'; c.lineWidth = 1.1;
    c.fillRect(20, -64, 15, 30); c.strokeRect(20, -64, 15, 30);
    c.fillStyle = '#fffbeb'; c.fillRect(18.5, -65.5, 18, 2.8); c.fillRect(18.5, -49, 18, 2.2);
    c.fillStyle = '#1e293b';
    c.beginPath(); c.roundRect(24.5, -60, 6, 8, [3, 3, 0, 0]); c.fill();
    c.beginPath(); c.roundRect(24.5, -44, 6, 8, [3, 3, 0, 0]); c.fill();
    // Little domed bell-tower crown + cross
    c.fillStyle = '#ca8a04';
    c.beginPath(); c.arc(27.5, -65.5, 6.5, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#fef08a'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(27.5, -72); c.lineTo(27.5, -79); c.moveTo(25, -76.5); c.lineTo(30, -76.5); c.stroke();

    c.restore();

    // 6. Colonial Stone Balustrade separating the vista from our festive Mexican terrace!
    const balTop = horizY - 8;
    const balBot = H * 0.75;
    c.fillStyle = '#a89f94'; c.strokeStyle = '#5c4b3c'; c.lineWidth = 1.2;
    c.fillRect(0, balTop, W, 6); c.strokeRect(0, balTop, W, 6);
    c.fillStyle = '#7c6f64';
    c.fillRect(0, balTop + 6, W, balBot - balTop - 6);
    // Carved balusters spaced neatly
    const bStep = Math.max(18, W / 38);
    c.fillStyle = 'rgba(255, 240, 215, 0.25)';
    for (let bx = 10; bx < W - 10; bx += bStep) {
      c.beginPath(); c.roundRect(bx - 3.5, balTop + 8, 7, balBot - balTop - 10, 3.5); c.fill();
      c.fillStyle = '#2d1e2f';
      c.fillRect(bx + 3.5, balTop + 9, Math.max(4, bStep - 11), balBot - balTop - 12);
      c.fillStyle = 'rgba(255, 240, 215, 0.25)';
    }
    // Warm sunlit terracotta tiled patio floor
    const floorG = c.createLinearGradient(0, balBot, 0, H);
    floorG.addColorStop(0, '#a65934'); floorG.addColorStop(0.45, '#864225'); floorG.addColorStop(1, '#4a2114');
    c.fillStyle = floorG; c.fillRect(0, balBot, W, H - balBot);
    // Subtle perspective tile lines
    c.strokeStyle = 'rgba(255, 224, 165, 0.16)'; c.lineWidth = 1.0;
    const rows = [0.22, 0.48, 0.76];
    rows.forEach(rf => {
      const ry = balBot + (H - balBot) * rf;
      c.beginPath(); c.moveTo(0, ry); c.lineTo(W, ry); c.stroke();
    });
    for (let k = -6; k <= 6; k++) {
      c.beginPath();
      c.moveTo(W * 0.5 + k * (W * 0.08), balBot);
      c.lineTo(W * 0.5 + k * (W * 0.14), H);
      c.stroke();
    }
    c.strokeStyle = 'rgba(235, 208, 140, 0.36)'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(0, balBot); c.lineTo(W, balBot); c.stroke();

    // Terracotta flowerpots with bougainvilleas & nopales framing the balustrade!
    drawBougainvilleaPot(c, W * 0.14, balBot + 2, isMob ? 0.72 : 0.96);
    drawPottedNopal(c, W * 0.47, balBot + 1, isMob ? 0.68 : 0.88);
    drawBougainvilleaPot(c, W * 0.89, balBot + 2, isMob ? 0.72 : 0.96);

    // Subtle colonial stone corner pillars at far left & right edges (wide open center!)
    const pilW = Math.min(34, W * 0.042);
    c.fillStyle = '#c48341'; c.strokeStyle = '#6b3e1f'; c.lineWidth = 1.2;
    c.fillRect(0, 0, pilW, H); c.strokeRect(0, 0, pilW, H);
    c.fillRect(W - pilW, 0, pilW, H); c.strokeRect(W - pilW, 0, pilW, H);

    // 7. Overhead fluttering Papel Picado & wooden pulley beam
    drawPapelPicado(c, W, time, time * 14, 24);
    const beamY = 22;
    c.fillStyle = '#5c331c'; c.strokeStyle = '#d99b52'; c.lineWidth = 1.4;
    c.fillRect(pilW - 2, beamY - 5, W - (pilW - 2) * 2, 8);
    c.strokeRect(pilW - 2, beamY - 5, W - (pilW - 2) * 2, 8);

    // Soft warm hanging fiesta lanterns along the upper wooden beam
    const lanCols = ['#f43f5e', '#facc15', '#06b6d4', '#a855f7'];
    for (let l = 0; l < 4; l++) {
      const lx = W * (0.14 + l * 0.24);
      const ly = beamY + 18 + Math.sin(time * 2.1 + l) * 1.5;
      const lg = c.createRadialGradient(lx, ly, 2, lx, ly, 24);
      lg.addColorStop(0, 'rgba(255, 240, 180, 0.45)'); lg.addColorStop(1, 'rgba(255, 200, 100, 0)');
      c.fillStyle = lg; c.beginPath(); c.arc(lx, ly, 24, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#fde68a'; c.lineWidth = 1;
      c.beginPath(); c.moveTo(lx, beamY + 3); c.lineTo(lx, ly - 7); c.stroke();
      c.fillStyle = lanCols[l]; c.strokeStyle = '#fffbeb'; c.lineWidth = 0.9;
      c.beginPath(); c.ellipse(lx, ly, 7.5, 9, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    }

    // 8. ENLARGED Static Bronze Monument Statue "CRI-KRÍ" on the left patio!
    drawCriKriStatue(c, W * (isMob ? 0.115 : 0.10), H * 0.92, isMob ? 1.06 : 1.40);

    // 9. Hyper-Expressive Axolotl standing on the right patio physically pulling the rope!
    const axoX = W * (isMob ? 0.88 : 0.87), axoY = H * 0.89;
    const ropeHand = drawAxolotlRopePuller(c, axoX, axoY, time, pullLift, isMob ? 0.86 : 1.06, axoMood);

    // 10. 4 Cheering & Singing Dinos reciting the COMPLETE traditional piñata song!
    const cheering = DINO_IDS.filter(id => id !== selectedDino);
    const spots = [W * 0.19, W * 0.29, W * 0.65, W * 0.75];
    const lyrics = lang === 'es' ? PINATA_LYRICS_ES : PINATA_LYRICS_EN;
    const lineIdx = Math.floor(time * 0.78) % lyrics.length;
    const singerSlot = lineIdx % cheering.length;

    cheering.forEach((id, i) => {
      const dx = spots[i];
      const hop = Math.abs(Math.sin(time * (5.2 + i * 0.4) + i)) * (6 + cheerPulse * 14);
      const dy = H * 0.82 - hop;
      c.save(); c.translate(dx, dy);
      if (i >= 2) c.scale(-1, 1);
      drawDino(c, id, 0, 0, { scale: isMob ? 0.58 : 0.72, legPhase: time * 10 + i * 2 });
      c.restore();

      if (i === singerSlot) {
        const txt = lyrics[lineIdx];
        c.save();
        c.font = `700 ${isMob ? 9 : 11}px "Plus Jakarta Sans", sans-serif`;
        const tw = c.measureText(txt).width + 16;
        const bx = Math.max(tw * 0.5 + 8, Math.min(W - tw * 0.5 - 8, dx));
        const by = dy - (isMob ? 40 : 48);
        c.fillStyle = 'rgba(8, 12, 26, 0.86)'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.4;
        c.beginPath(); c.roundRect(bx - tw * 0.5, by - 11, tw, 22, 11); c.fill(); c.stroke();
        c.fillStyle = '#fff8eb'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(txt, bx, by);
        c.restore();
      }
    });

    return { beamY, ropeHand, rightPulleyX: axoX - 10 };
  }

  function drawBreakablePinata(c, anchorX, anchorY, px, py, angle, layer, hitFlash, time, scale = 1, pulleyInfo = null) {
    // Full continuous Mexican pulley rope: Piñata -> center pulley -> right pulley -> Axolotl's hands!
    c.save();
    c.strokeStyle = '#fde68a'; c.lineWidth = 2.8;
    c.beginPath();
    c.moveTo(px, py - 24 * scale);
    c.lineTo(anchorX, anchorY);
    if (pulleyInfo && pulleyInfo.ropeHand) {
      c.lineTo(pulleyInfo.rightPulleyX, anchorY);
      c.lineTo(pulleyInfo.ropeHand.handX, pulleyInfo.ropeHand.handY);
    }
    c.stroke();

    // Little brass pulley wheels on the beam
    c.fillStyle = '#d97706'; c.strokeStyle = '#fef08a'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(anchorX, anchorY, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();
    if (pulleyInfo) {
      c.beginPath(); c.arc(pulleyInfo.rightPulleyX, anchorY, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();
    }

    c.translate(px, py);
    c.rotate(angle);
    const sq = hitFlash > 0 ? (1 + hitFlash * 0.18) : 1;
    c.scale(scale * sq, scale * (2 - sq));

    const coneCols = ['#ec4899', '#06b6d4', '#facc15', '#10b981', '#a855f7', '#fb7185', '#f97316'];

    if (layer === 3) {
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI * 0.5 + (Math.PI * 2 * i) / 7;
        c.save(); c.rotate(a);
        c.fillStyle = coneCols[i]; c.strokeStyle = '#fffbeb'; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(-11, -14); c.lineTo(0, -48); c.lineTo(11, -14); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(-7, -25); c.lineTo(7, -25); c.moveTo(-4, -36); c.lineTo(4, -36); c.stroke();
        const fl = Math.sin(time * 7 + i) * 4;
        c.strokeStyle = coneCols[(i + 2) % 7]; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(0, -48); c.quadraticCurveTo(fl, -56, -5 + fl, -63); c.stroke();
        c.strokeStyle = coneCols[(i + 4) % 7];
        c.beginPath(); c.moveTo(0, -48); c.quadraticCurveTo(-fl, -56, 5 - fl, -63); c.stroke();
        c.restore();
      }
      c.fillStyle = '#db2777'; c.strokeStyle = '#ffd87a'; c.lineWidth = 2.4;
      c.beginPath(); c.arc(0, 0, 24, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#06b6d4'; c.beginPath(); c.arc(0, 0, 15, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#facc15'; c.beginPath(); c.arc(0, 0, 7, 0, Math.PI * 2); c.fill();
    } else if (layer === 2) {
      for (let i = 0; i < 7; i++) {
        if (i === 1 || i === 4) continue;
        const a = -Math.PI * 0.5 + (Math.PI * 2 * i) / 7;
        c.save(); c.rotate(a);
        c.fillStyle = '#c29b6b'; c.strokeStyle = '#78350f'; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(-10, -14); c.lineTo(0, -40); c.lineTo(10, -14); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = coneCols[i]; c.globalAlpha = 0.72;
        c.fillRect(-6, -24, 12, 6);
        c.restore();
      }
      c.fillStyle = '#b0895a'; c.strokeStyle = '#78350f'; c.lineWidth = 2.2;
      c.beginPath(); c.arc(0, 0, 23, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#451a03'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(-12, -8); c.lineTo(-2, 1); c.lineTo(8, -4); c.moveTo(-2, 1); c.lineTo(2, 14); c.stroke();
    } else {
      c.shadowColor = '#ffd87a'; c.shadowBlur = 16;
      const cg = c.createRadialGradient(-6, -6, 3, 0, 0, 24);
      cg.addColorStop(0, '#c26d3a'); cg.addColorStop(0.7, '#9a431d'); cg.addColorStop(1, '#5c230c');
      c.fillStyle = cg; c.strokeStyle = '#fde68a'; c.lineWidth = 2.0;
      c.beginPath(); c.arc(0, 0, 22, 0, Math.PI * 2); c.fill(); c.stroke();
      c.shadowBlur = 0;
      c.strokeStyle = '#fef08a'; c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(-14, -10); c.lineTo(-3, -1); c.lineTo(12, -8);
      c.moveTo(-3, -1); c.lineTo(-7, 13);
      c.moveTo(-3, -1); c.lineTo(9, 12);
      c.stroke();
    }

    if (hitFlash > 0) {
      c.fillStyle = `rgba(255, 255, 255, ${(hitFlash * 0.55).toFixed(2)})`;
      c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  /* -----------------------------------------------------------------------
     13. MODE 05 CLASSROOM BACKDROP + AJOLOTE PROFE (Examen Relámpago!)
     ----------------------------------------------------------------------- */
  function drawAxolotlTeacher(c, x, y, time, opts = {}) {
    const { mood = 'teach', pointX = null, pointY = null, scale = 1 } = opts;
    c.save();
    c.translate(x, y + Math.sin(time * 3.2) * 2.5);
    c.scale(scale, scale);

    const ag = c.createRadialGradient(0, -14, 4, 0, -14, 34);
    ag.addColorStop(0, 'rgba(244, 114, 182, 0.35)'); ag.addColorStop(1, 'rgba(244, 114, 182, 0)');
    c.fillStyle = ag; c.beginPath(); c.arc(0, -14, 34, 0, Math.PI * 2); c.fill();

    c.fillStyle = '#f9a8d4'; c.strokeStyle = '#db2777'; c.lineWidth = 1.3;
    c.beginPath(); c.moveTo(10, 4); c.quadraticCurveTo(26, 0, 28, -10 + Math.sin(time * 5) * 3); c.quadraticCurveTo(21, 10, 8, 12); c.closePath(); c.fill(); c.stroke();

    c.fillStyle = '#fbcfe8'; c.strokeStyle = '#db2777'; c.lineWidth = 1.4;
    c.beginPath(); c.ellipse(0, 6, 13, 14, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#1e3a8a';
    c.beginPath(); c.roundRect(-10, -2, 20, 14, 5); c.fill();
    c.fillStyle = '#ffd87a'; c.beginPath(); c.moveTo(-4, -2); c.lineTo(0, 5); c.lineTo(4, -2); c.closePath(); c.fill();

    c.strokeStyle = '#ec4899'; c.lineWidth = 3.2; c.lineCap = 'round';
    [[-13, -18, -24, -23], [-14, -14, -25, -14], [-13, -10, -22, -7],
     [13, -18, 24, -23], [14, -14, 25, -14], [13, -10, 22, -7]].forEach(([x1, y1, x2, y2]) => {
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    });

    c.fillStyle = '#fbcfe8'; c.strokeStyle = '#db2777'; c.lineWidth = 1.5;
    c.beginPath(); c.ellipse(0, -15, 16, 12.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();

    c.strokeStyle = '#ffd87a'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(-5.5, -15, 4.2, 0, Math.PI * 2); c.arc(5.5, -15, 4.2, 0, Math.PI * 2); c.moveTo(-1.3, -15); c.lineTo(1.3, -15); c.stroke();

    c.fillStyle = '#0f172a';
    if (mood === 'happy') {
      c.strokeStyle = '#0f172a'; c.lineWidth = 1.8;
      c.beginPath(); c.arc(-5.5, -14.5, 2.5, Math.PI, 0); c.stroke();
      c.beginPath(); c.arc(5.5, -14.5, 2.5, Math.PI, 0); c.stroke();
      c.strokeStyle = '#be185d';
      c.beginPath(); c.arc(0, -11, 4.5, 0.1, Math.PI - 0.1); c.stroke();
    } else if (mood === 'gentle') {
      c.beginPath(); c.arc(-5.5, -15, 2.0, 0, Math.PI * 2); c.arc(5.5, -15, 2.0, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(-6, -15.8, 0.8, 0, Math.PI * 2); c.arc(5, -15.8, 0.8, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#be185d'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(0, -8.5, 3, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    } else {
      c.beginPath(); c.arc(-5.5, -15, 2.1, 0, Math.PI * 2); c.arc(5.5, -15, 2.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffffff'; c.beginPath(); c.arc(-6, -15.8, 0.8, 0, Math.PI * 2); c.arc(5, -15.8, 0.8, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#be185d'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(0, -11.5, 3.6, 0.2, Math.PI - 0.2); c.stroke();
    }

    c.fillStyle = 'rgba(244, 63, 94, 0.35)';
    c.beginPath(); c.arc(-10, -12, 2.4, 0, Math.PI * 2); c.arc(10, -12, 2.4, 0, Math.PI * 2); c.fill();

    c.fillStyle = '#1e293b'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(0, -33); c.lineTo(-14, -27); c.lineTo(0, -23); c.lineTo(14, -27); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle = '#ffd87a'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(11, -26); c.lineTo(13, -19); c.stroke();

    let rAng = -0.55;
    if (pointX !== null && pointY !== null) {
      rAng = Math.atan2((pointY - y) / scale, (pointX - x) / scale);
    }
    c.save();
    c.translate(-8, 2);
    c.rotate(rAng);
    c.fillStyle = '#eab308'; c.strokeStyle = '#78350f'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(0, -2.5, 42, 5, 1.5); c.fill(); c.stroke();
    c.strokeStyle = '#78350f'; c.lineWidth = 0.9;
    for (let t = 6; t < 38; t += 6) { c.beginPath(); c.moveTo(t, -2.5); c.lineTo(t, 0.2); c.stroke(); }
    c.restore();

    c.restore();
  }

  // Helper: Draw a classic round ticking school wall clock
  function drawSchoolClock(c, x, y, r, time) {
    c.save();
    c.translate(x, y);
    // Drop shadow
    c.fillStyle = 'rgba(0, 0, 0, 0.30)';
    c.beginPath(); c.arc(1.5, 2.5, r + 1.5, 0, Math.PI * 2); c.fill();
    // Wooden/brass bezel
    c.fillStyle = '#5c381b'; c.strokeStyle = '#d4af6a'; c.lineWidth = 2.0;
    c.beginPath(); c.arc(0, 0, r + 2, 0, Math.PI * 2); c.fill(); c.stroke();
    // Crisp ivory clock face
    c.fillStyle = '#f8f3e6';
    c.beginPath(); c.arc(0, 0, r - 0.5, 0, Math.PI * 2); c.fill();
    // 12 subtle hour ticks
    c.strokeStyle = '#334155';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const major = i % 3 === 0;
      c.lineWidth = major ? 1.8 : 0.9;
      c.beginPath();
      c.moveTo(Math.cos(a) * (r - (major ? 5.5 : 3.5)), Math.sin(a) * (r - (major ? 5.5 : 3.5)));
      c.lineTo(Math.cos(a) * (r - 1.8), Math.sin(a) * (r - 1.8));
      c.stroke();
    }
    // Hour & minute hands (calm classic ~9:10 academic pose + gentle ticking second hand!)
    c.lineCap = 'round';
    c.strokeStyle = '#1e293b'; c.lineWidth = 2.0;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(-2.65) * r * 0.48, Math.sin(-2.65) * r * 0.48); c.stroke();
    c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(-0.98) * r * 0.68, Math.sin(-0.98) * r * 0.68); c.stroke();
    const secA = (Math.floor(time) / 60) * Math.PI * 2 - Math.PI * 0.5;
    c.strokeStyle = '#dc2626'; c.lineWidth = 0.9;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(secA) * r * 0.74, Math.sin(secA) * r * 0.74); c.stroke();
    c.fillStyle = '#d4af6a'; c.beginPath(); c.arc(0, 0, 1.8, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  // Helper: Draw a small polished cork bulletin board with academic notices
  function drawBulletinBoard(c, x, y, w, h) {
    c.save();
    c.fillStyle = 'rgba(0,0,0,0.28)';
    c.beginPath(); c.roundRect(x + 2, y + 3, w, h, 4); c.fill();
    c.fillStyle = '#6b4226'; c.strokeStyle = '#d4af6a'; c.lineWidth = 1.6;
    c.beginPath(); c.roundRect(x - 4, y - 4, w + 8, h + 8, 5); c.fill(); c.stroke();
    const cg = c.createLinearGradient(x, y, x, y + h);
    cg.addColorStop(0, '#9c6b3d'); cg.addColorStop(1, '#7c5129');
    c.fillStyle = cg; c.fillRect(x, y, w, h);
    // Subtle cork texture specks
    c.fillStyle = 'rgba(58, 32, 12, 0.22)';
    for (let i = 0; i < 14; i++) {
      c.fillRect(x + 4 + ((i * 19) % Math.max(8, w - 8)), y + 4 + ((i * 13) % Math.max(8, h - 8)), 2, 1.5);
    }
    // Pinned paper cards
    const notes = [
      { nx: 0.08, ny: 0.12, nw: 0.38, nh: 0.36, col: '#fef3c7', pin: '#dc2626' },
      { nx: 0.52, ny: 0.10, nw: 0.40, nh: 0.44, col: '#e0f2fe', pin: '#2563eb' },
      { nx: 0.14, ny: 0.56, nw: 0.44, nh: 0.34, col: '#fce7f3', pin: '#f59e0b' },
      { nx: 0.64, ny: 0.62, nw: 0.26, nh: 0.26, col: '#dcfce7', pin: '#ec4899' }
    ];
    notes.forEach(n => {
      const px = x + n.nx * w, py = y + n.ny * h, pw = n.nw * w, ph = n.nh * h;
      c.fillStyle = n.col; c.fillRect(px, py, pw, ph);
      c.strokeStyle = 'rgba(30,41,59,0.22)'; c.lineWidth = 0.8;
      for (let ly = py + 5; ly < py + ph - 3; ly += 4) {
        c.beginPath(); c.moveTo(px + 3, ly); c.lineTo(px + pw - 3, ly); c.stroke();
      }
      c.fillStyle = n.pin; c.beginPath(); c.arc(px + pw * 0.5, py + 2.5, 1.8, 0, Math.PI * 2); c.fill();
    });
    c.restore();
  }

  // Helper: Draw a neat miniature bookshelf with academic books & globe
  function drawClassroomBookshelf(c, x, y, w, h) {
    c.save();
    c.fillStyle = '#4a2b14'; c.strokeStyle = '#9c6b3b'; c.lineWidth = 1.4;
    c.fillRect(x, y, w, h); c.strokeRect(x, y, w, h);
    const shelves = 2;
    const rowH = h / shelves;
    const bookCols = ['#b91c1c', '#1d4ed8', '#15803d', '#b45309', '#6d28d9', '#0f766e', '#be185d'];
    for (let s = 0; s < shelves; s++) {
      const sy = y + (s + 1) * rowH;
      c.fillStyle = '#6e4220'; c.fillRect(x, sy - 4, w, 4);
      let bx = x + 4;
      let bi = s * 3;
      while (bx < x + w - 9) {
        const bw = 5 + (bi % 3) * 1.6;
        const bh = rowH * (0.58 + (bi % 4) * 0.08);
        c.fillStyle = bookCols[bi % bookCols.length];
        c.fillRect(bx, sy - 4 - bh, bw, bh);
        c.fillStyle = 'rgba(255,248,220,0.35)';
        c.fillRect(bx + 1, sy - bh + 2, bw - 2, 1.6);
        bx += bw + 1.4;
        bi++;
      }
    }
    // Tiny classic terrestrial globe sitting on top of the bookshelf!
    const gx = x + w * 0.5, gy = y - 12;
    c.strokeStyle = '#d4af6a'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(gx, y); c.lineTo(gx, y - 5); c.stroke();
    c.beginPath(); c.arc(gx, gy, 10, -Math.PI * 0.35, Math.PI * 0.85); c.stroke();
    c.fillStyle = '#0284c7'; c.strokeStyle = '#e0f2fe'; c.lineWidth = 0.8;
    c.beginPath(); c.arc(gx, gy, 8.2, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#22c55e';
    c.beginPath(); c.ellipse(gx - 2, gy - 1, 3.2, 4.2, 0.4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(gx + 4, gy + 2, 2.2, 2.6, -0.3, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  // Helper: Draw a subtle warm school ceiling pendant lamp casting a soft golden cone
  function drawPendantLamp(c, x, topY, dropLen, W, H) {
    c.save();
    // Suspension cord
    c.strokeStyle = '#1e293b'; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(x, topY); c.lineTo(x, topY + dropLen); c.stroke();
    // Warm downward light cone
    const coneG = c.createLinearGradient(x, topY + dropLen, x, H * 0.68);
    coneG.addColorStop(0, 'rgba(255, 232, 168, 0.22)');
    coneG.addColorStop(0.55, 'rgba(255, 224, 150, 0.08)');
    coneG.addColorStop(1, 'rgba(255, 224, 150, 0)');
    c.fillStyle = coneG;
    c.beginPath();
    c.moveTo(x - 16, topY + dropLen + 4);
    c.lineTo(x - Math.min(145, W * 0.18), H * 0.68);
    c.lineTo(x + Math.min(145, W * 0.18), H * 0.68);
    c.lineTo(x + 16, topY + dropLen + 4);
    c.closePath(); c.fill();
    // Frosted brass-rimmed school dome shade
    c.fillStyle = '#334155'; c.strokeStyle = '#ebd08c'; c.lineWidth = 1.3;
    c.beginPath(); c.arc(x, topY + dropLen + 5, 16, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#fff3c4';
    c.beginPath(); c.ellipse(x, topY + dropLen + 5, 13, 3.6, 0, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawExamClassroomBackdrop(c, W, H, time) {
    const isMob = W < 540;
    const wallBot = H * 0.61;
    const wainscotTop = H * 0.44;
    const ceilH = Math.max(20, H * 0.065);

    // 1. Acoustic School Ceiling & Crown Molding
    const ceilG = c.createLinearGradient(0, 0, 0, ceilH);
    ceilG.addColorStop(0, '#131f27'); ceilG.addColorStop(1, '#1e3038');
    c.fillStyle = ceilG; c.fillRect(0, 0, W, ceilH);
    c.fillStyle = '#d9ccb2'; c.fillRect(0, ceilH - 2, W, 3);
    c.fillStyle = '#9e8b6a'; c.fillRect(0, ceilH + 1, W, 1.5);

    // 2. Classic Prestigious Colegio Wall (deep muted sage-teal plaster — crisp contrast for chalk!)
    const wg = c.createLinearGradient(0, ceilH, 0, wainscotTop);
    wg.addColorStop(0, '#1f393e'); wg.addColorStop(0.55, '#28474c'); wg.addColorStop(1, '#203b40');
    c.fillStyle = wg; c.fillRect(0, ceilH, W, wainscotTop - ceilH);

    // Subtle vertical architectural wall panels
    c.strokeStyle = 'rgba(235, 222, 194, 0.06)'; c.lineWidth = 1;
    for (let px = W * 0.125; px < W; px += W * 0.125) {
      c.beginPath(); c.moveTo(px, ceilH + 2); c.lineTo(px, wainscotTop); c.stroke();
    }

    // 3. Rich Honey-Oak Wood Wainscoting (lower wall paneling) + Chair Rail & Baseboard
    const oakG = c.createLinearGradient(0, wainscotTop, 0, wallBot);
    oakG.addColorStop(0, '#6e4524'); oakG.addColorStop(0.5, '#59361b'); oakG.addColorStop(1, '#432712');
    c.fillStyle = oakG; c.fillRect(0, wainscotTop, W, wallBot - wainscotTop);
    // Vertical oak wainscoting beadboard grooves
    c.strokeStyle = 'rgba(28, 14, 5, 0.34)'; c.lineWidth = 1;
    for (let gx = 10; gx < W; gx += 18) {
      c.beginPath(); c.moveTo(gx, wainscotTop + 5); c.lineTo(gx, wallBot - 6); c.stroke();
    }
    // Crisp chair rail trim
    c.fillStyle = '#9a6838'; c.fillRect(0, wainscotTop - 3, W, 6);
    c.fillStyle = 'rgba(235, 208, 140, 0.45)'; c.fillRect(0, wainscotTop - 3, W, 1.5);
    // Floor baseboard molding (zoclo)
    c.fillStyle = '#331d0d'; c.fillRect(0, wallBot - 8, W, 8);
    c.fillStyle = '#8b5e34'; c.fillRect(0, wallBot - 9, W, 2);

    // 4. Polished Hardwood Classroom Floor with 3D Perspective Planks!
    const flG = c.createLinearGradient(0, wallBot, 0, H);
    flG.addColorStop(0, '#784c2b');
    flG.addColorStop(0.35, '#8c5a34');
    flG.addColorStop(0.75, '#663f22');
    flG.addColorStop(1, '#452814');
    c.fillStyle = flG; c.fillRect(0, wallBot, W, H - wallBot);

    // Perspective converging floorboards toward vanishing point near chalkboard center
    c.strokeStyle = 'rgba(42, 22, 8, 0.32)'; c.lineWidth = 1.0;
    const vpX = W * 0.46;
    for (let k = -9; k <= 9; k++) {
      const topX = vpX + k * (W * 0.068);
      const botX = vpX + k * (W * 0.132);
      c.beginPath(); c.moveTo(topX, wallBot); c.lineTo(botX, H); c.stroke();
    }
    // Horizontal board plank seams
    [0.10, 0.24, 0.42, 0.64, 0.86].forEach(rf => {
      const ry = wallBot + (H - wallBot) * rf;
      c.strokeStyle = 'rgba(42, 22, 8, 0.22)';
      c.beginPath(); c.moveTo(0, ry); c.lineTo(W, ry); c.stroke();
    });

    // Subtle front-of-class wool runner carpet (marks the stage area where YOUR dino stands!)
    const rugY = wallBot + (H - wallBot) * 0.08;
    const rugH = (H - wallBot) * 0.22;
    const rugX = W * 0.19, rugW = W * 0.56;
    c.fillStyle = 'rgba(136, 36, 52, 0.45)';
    c.strokeStyle = 'rgba(235, 208, 140, 0.42)'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(rugX, rugY, rugW, rugH, 4); c.fill(); c.stroke();

    // 5. Left Wall: Arched Colonial School Window overlooking Pico de Orizaba + Fumarola!
    if (W > 500) {
      const winX = W * 0.032, winY = H * 0.16, winW = Math.min(92, W * 0.108), winH = H * 0.34;
      c.save();
      // Soft window moonlight/twilight sill bounce on wall
      const wGlow = c.createRadialGradient(winX + winW * 0.5, winY + winH * 0.5, 10, winX + winW * 0.5, winY + winH * 0.5, winW * 1.35);
      wGlow.addColorStop(0, 'rgba(147, 197, 253, 0.18)'); wGlow.addColorStop(1, 'rgba(147, 197, 253, 0)');
      c.fillStyle = wGlow; c.fillRect(winX - 30, winY - 20, winW + 60, winH + 60);

      // Window opening clipped
      c.fillStyle = '#09122b'; c.strokeStyle = '#d4b483'; c.lineWidth = 3.2;
      c.beginPath(); c.roundRect(winX, winY, winW, winH, [winW * 0.42, winW * 0.42, 4, 4]); c.fill(); c.stroke();
      c.save();
      c.beginPath(); c.roundRect(winX + 2, winY + 2, winW - 4, winH - 4, [winW * 0.40, winW * 0.40, 2, 2]); c.clip();
      const skyG = c.createLinearGradient(0, winY, 0, winY + winH);
      skyG.addColorStop(0, '#0c1636'); skyG.addColorStop(0.55, '#3b2e7e'); skyG.addColorStop(1, '#c96f6b');
      c.fillStyle = skyG; c.fillRect(winX, winY, winW, winH);
      // Distant Pico de Orizaba snow cone + gentle live fumarola!
      c.fillStyle = '#334155';
      c.beginPath(); c.moveTo(winX - 6, winY + winH); c.lineTo(winX + winW * 0.52, winY + winH * 0.36); c.lineTo(winX + winW + 6, winY + winH); c.closePath(); c.fill();
      c.fillStyle = '#fff7ed';
      c.beginPath(); c.moveTo(winX + winW * 0.52, winY + winH * 0.36); c.lineTo(winX + winW * 0.32, winY + winH * 0.58); c.lineTo(winX + winW * 0.72, winY + winH * 0.58); c.closePath(); c.fill();
      drawFumarola(c, winX + winW * 0.52, winY + winH * 0.36, time, { scale: 0.34, driftX: 20, riseY: 32, count: 5, speed: 0.24 });
      // Twinkling stars
      for (let f = 0; f < 5; f++) {
        const fx = winX + 12 + ((f * 19 + Math.sin(time * 1.4 + f) * 5) % Math.max(16, winW - 22));
        const fy = winY + 20 + ((f * 23) % Math.max(18, winH * 0.38));
        c.fillStyle = '#fef3c7'; c.globalAlpha = 0.45 + 0.55 * Math.sin(time * 3.5 + f);
        c.beginPath(); c.arc(fx, fy, 1.5, 0, Math.PI * 2); c.fill();
      }
      c.globalAlpha = 1;
      // Wood window muntins
      c.strokeStyle = '#c49d64'; c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(winX + winW * 0.5, winY); c.lineTo(winX + winW * 0.5, winY + winH);
      c.moveTo(winX, winY + winH * 0.55); c.lineTo(winX + winW, winY + winH * 0.55); c.stroke();
      c.restore();
      // Deep wooden window sill
      c.fillStyle = '#8b5e34'; c.strokeStyle = '#4a2b14'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(winX - 6, winY + winH - 2, winW + 12, 8, 2); c.fill(); c.stroke();
      c.restore();
    }

    // 6. Prominent Center-Left Professional Chalkboard!
    const bw = Math.min(isMob ? W * 0.72 : W * 0.55, 480);
    const bh = Math.min(H * 0.37, 186);
    const bx = isMob ? (W * 0.42 - bw * 0.5) : (W * 0.455 - bw * 0.5);
    const by = Math.max(ceilH + 22, H * 0.135);

    // Classic ABC / Vocales / Numbers educational strip mounted right above the chalkboard!
    if (!isMob) {
      const stripY = by - 22;
      c.fillStyle = '#f5eedc'; c.strokeStyle = '#8b5e34'; c.lineWidth = 1.2;
      c.fillRect(bx + 12, stripY, bw - 24, 14); c.strokeRect(bx + 12, stripY, bw - 24, 14);
      c.fillStyle = '#1e293b'; c.font = '700 8px "Plus Jakarta Sans", sans-serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('A · E · I · O · U   ·   1 · 2 · 3 · 4 · 5   ·   ★ ESCUELA · CLASE ★   ·   α · β · γ', bx + bw * 0.5, stripY + 7);
    }

    c.save();
    // Board shadow
    c.fillStyle = 'rgba(0, 0, 0, 0.34)';
    c.beginPath(); c.roundRect(bx - 6, by - 5, bw + 20, bh + 18, 9); c.fill();
    // Carved oak outer frame
    const frG = c.createLinearGradient(bx - 10, by - 10, bx + bw + 10, by + bh + 10);
    frG.addColorStop(0, '#9a6838'); frG.addColorStop(0.5, '#704521'); frG.addColorStop(1, '#4f2f15');
    c.fillStyle = frG; c.strokeStyle = '#ebd08c'; c.lineWidth = 1.8;
    c.beginPath(); c.roundRect(bx - 9, by - 9, bw + 18, bh + 18, 9); c.fill(); c.stroke();
    // Matte dark forest-green chalkboard slate
    const bg = c.createLinearGradient(bx, by, bx, by + bh);
    bg.addColorStop(0, '#13382e'); bg.addColorStop(0.5, '#0e2b23'); bg.addColorStop(1, '#091f19');
    c.fillStyle = bg; c.fillRect(bx, by, bw, bh);
    // Faint horizontal notebook chalk lines & subtle eraser smudges
    c.strokeStyle = 'rgba(255, 255, 255, 0.045)'; c.lineWidth = 0.8;
    for (let ly = by + 32; ly < by + bh - 12; ly += 26) {
      c.beginPath(); c.moveTo(bx + 12, ly); c.lineTo(bx + bw - 12, ly); c.stroke();
    }
    c.fillStyle = 'rgba(255, 255, 255, 0.028)';
    c.beginPath(); c.ellipse(bx + bw * 0.30, by + bh * 0.45, bw * 0.22, bh * 0.20, 0.15, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(bx + bw * 0.72, by + bh * 0.62, bw * 0.18, bh * 0.16, -0.2, 0, Math.PI * 2); c.fill();
    // Tiny subtle decorative chalk note in bottom-left corner of slate
    c.fillStyle = 'rgba(248, 250, 252, 0.22)'; c.font = 'italic 600 9px "Cormorant Garamond", serif';
    c.textAlign = 'left'; c.fillText('Clase: Hoy', bx + 10, by + bh - 9);
    c.textAlign = 'right'; c.fillText('A+', bx + bw - 10, by + bh - 9);
    // Wooden chalk tray with colored chalk sticks + felt eraser
    c.fillStyle = '#8b5a2f'; c.strokeStyle = '#3b210e'; c.lineWidth = 1.0;
    c.fillRect(bx - 7, by + bh + 4, bw + 14, 9); c.strokeRect(bx - 7, by + bh + 4, bw + 14, 9);
    c.fillStyle = '#f8fafc'; c.fillRect(bx + 22, by + bh + 1, 18, 4);
    c.fillStyle = '#fde68a'; c.fillRect(bx + 46, by + bh + 1, 14, 4);
    c.fillStyle = '#f9a8d4'; c.fillRect(bx + 66, by + bh + 1, 12, 4);
    // Felt eraser on right side of tray
    c.fillStyle = '#1e293b'; c.fillRect(bx + bw - 44, by + bh - 1, 24, 6);
    c.fillStyle = '#9ca3af'; c.fillRect(bx + bw - 44, by + bh + 3, 24, 2.5);
    c.restore();

    // 7. Right-Side School Decor: Round Ticking Clock, Cork Bulletin Board & Bookshelf with Globe!
    if (W > 580) {
      drawSchoolClock(c, bx + bw + 44, by + 18, 17, time);
      const rightStart = bx + bw + 76;
      const availW = W - rightStart - 16;
      if (availW >= 62) {
        drawBulletinBoard(c, rightStart, by + 14, Math.min(82, availW), 60);
        drawClassroomBookshelf(c, rightStart, wainscotTop + 14, Math.min(82, availW), wallBot - wainscotTop - 22);
      } else {
        drawBulletinBoard(c, W - 70, by + 44, 56, 52);
      }
    }

    // 8. Two Warm Brass & Glass Ceiling Pendant Lamps illuminating the room!
    drawPendantLamp(c, bx + bw * 0.28, ceilH - 2, isMob ? 12 : 16, W, H);
    drawPendantLamp(c, bx + bw * 0.78, ceilH - 2, isMob ? 12 : 16, W, H);

    // 9. Teacher's Classic Oak Desk (right front corner beside Ajolote Profe!)
    const deskW = Math.min(isMob ? 98 : 138, W * 0.20);
    const deskH = Math.min(48, H * 0.105);
    const deskX = W - deskW - (isMob ? 8 : 20);
    const deskY = wallBot - 6;
    c.save();
    // Soft floor shadow
    c.fillStyle = 'rgba(0,0,0,0.28)';
    c.beginPath(); c.ellipse(deskX + deskW * 0.5, deskY + deskH + 2, deskW * 0.54, 7, 0, 0, Math.PI * 2); c.fill();
    // Front wooden desk body + drawers
    c.fillStyle = '#5c331c'; c.strokeStyle = '#d4af6a'; c.lineWidth = 1.4;
    c.beginPath(); c.roundRect(deskX, deskY + 6, deskW, deskH - 6, 3); c.fill(); c.stroke();
    // Top beveled desktop overhang
    c.fillStyle = '#8b5a2f'; c.strokeStyle = '#ebd08c'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(deskX - 5, deskY, deskW + 10, 9, 2); c.fill(); c.stroke();
    // Subtle drawer fronts & brass knobs
    c.strokeStyle = 'rgba(235, 208, 140, 0.35)'; c.lineWidth = 1;
    c.strokeRect(deskX + deskW - 34, deskY + 13, 26, 12);
    c.strokeRect(deskX + deskW - 34, deskY + 28, 26, 12);
    c.fillStyle = '#ffd87a';
    c.beginPath(); c.arc(deskX + deskW - 21, deskY + 19, 1.6, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(deskX + deskW - 21, deskY + 34, 1.6, 0, Math.PI * 2); c.fill();
    // Stacked textbooks + red apple + steaming Café de las Altas Montañas!
    c.fillStyle = '#1d4ed8'; c.fillRect(deskX + 6, deskY - 6, 26, 6);
    c.fillStyle = '#dc2626'; c.fillRect(deskX + 8, deskY - 11, 22, 5);
    c.fillStyle = '#ef4444'; c.beginPath(); c.arc(deskX + 19, deskY - 16, 5.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#16a34a'; c.beginPath(); c.ellipse(deskX + 22, deskY - 21, 3.2, 1.6, -0.5, 0, Math.PI * 2); c.fill();
    drawOrizabaVector(c, 'cafe_montana', deskX + deskW * 0.52, deskY + 2, time, { scale: isMob ? 0.56 : 0.72 });
    if (!isMob) drawOrizabaVector(c, 'pambazo', deskX + deskW * 0.80, deskY + 3, time, { scale: 0.56 });
    c.restore();

    // Subtle floating golden dust motes illuminated by the classroom pendant lamps!
    c.fillStyle = 'rgba(255, 242, 195, 0.42)';
    for (let d = 0; d < 12; d++) {
      const mx = bx + ((d * 61 + Math.sin(time * 0.7 + d) * 18) % Math.max(40, bw));
      const my = ceilH + 22 + ((d * 43 + Math.cos(time * 0.6 + d * 1.3) * 14) % Math.max(40, H * 0.36));
      c.globalAlpha = 0.25 + 0.4 * Math.sin(time * 2.2 + d);
      c.beginPath(); c.arc(mx, my, 1.3 + (d % 2) * 0.6, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;

    return { bx, by, bw, bh, wallBot, rugY, rugH, deskX, deskY };
  }

  // Helper: Draw 4 Seated Classmate Dinos in authentic School Desks ("bancas escolares") actively learning!
  function drawExamClassroomDesks(c, W, H, time, selectedDino, examState = 'watch', lang = 'es') {
    const isMob = W < 540;
    const classmates = DINO_IDS.filter(id => id !== selectedDino);
    // 4 neat desks framing a clear central aisle leading straight up to the standing player dino!
    const slots = [
      { x: W * (isMob ? 0.13 : 0.14), y: H * 0.90, face: 1,  pack: '#ec4899' },
      { x: W * (isMob ? 0.34 : 0.32), y: H * 0.93, face: 1,  pack: '#06b6d4' },
      { x: W * (isMob ? 0.66 : 0.68), y: H * 0.93, face: -1, pack: '#f59e0b' },
      { x: W * (isMob ? 0.87 : 0.86), y: H * 0.90, face: -1, pack: '#8b5cf6' }
    ];

    const deskW = isMob ? 64 : 88;
    const deskTopH = 10;
    const deskLegH = isMob ? 26 : 31;
    const seatH = isMob ? 19 : 23;
    const dScale = isMob ? 0.62 : 0.78;

    // Gentle synchronized classroom study bubbles
    const studyIdx = Math.floor(time * 0.85) % 4;
    const noteBubbles = lang === 'es'
      ? ['Apuntes...', '¡Interesante!', 'Mmm... ↓', '¡Listos!']
      : ['Notes...', 'Got it!', 'Hmm... ↓', 'Ready!'];
    const cheerBubbles = lang === 'es'
      ? ['¡10! ★', '¡Bien!', '¡Genial!', '¡Bravo!']
      : ['A+! ★', 'Nice!', 'Woohoo!', 'Smart!'];
    const encBubbles = lang === 'es'
      ? ['¡Tú puedes!', '¡Casi!', 'Ánimo', 'Otra vez']
      : ['You got it!', 'Almost!', 'Keep going', 'Try again'];

    classmates.forEach((dinoId, i) => {
      const s = slots[i];
      const dx = s.x;
      const floorY = s.y;
      const deskTopY = floorY - deskLegH;
      const isCheering = examState === 'roundclear';
      const isGentle = examState === 'retry';
      const bob = isCheering
        ? Math.abs(Math.sin(time * 10 + i)) * 9
        : Math.sin(time * 3.2 + i * 1.6) * 2.0;

      c.save();
      // 1. Ground contact shadow under banca
      c.fillStyle = 'rgba(12, 6, 4, 0.34)';
      c.beginPath(); c.ellipse(dx, floorY + 2, deskW * 0.56, 6.5, 0, 0, Math.PI * 2); c.fill();

      // 2. Tubular steel chair legs & wooden backrest (behind dino)
      const chBackX = dx - s.face * (deskW * 0.28);
      c.strokeStyle = '#64748b'; c.lineWidth = 2.4;
      c.beginPath();
      c.moveTo(chBackX, floorY); c.lineTo(chBackX, floorY - seatH - 18);
      c.moveTo(dx - s.face * (deskW * 0.08), floorY); c.lineTo(dx - s.face * (deskW * 0.08), floorY - seatH);
      c.stroke();
      c.fillStyle = '#9a6838'; c.strokeStyle = '#4a2b14'; c.lineWidth = 1.0;
      c.beginPath(); c.roundRect(chBackX - 5, floorY - seatH - 22, 10, 14, 3); c.fill(); c.stroke();
      // Hanging colorful school backpack behind the chair!
      c.fillStyle = s.pack; c.strokeStyle = '#1e293b'; c.lineWidth = 1.1;
      c.beginPath(); c.roundRect(chBackX - s.face * 10 - 6, floorY - seatH - 8, 12, 16, 4); c.fill(); c.stroke();
      c.fillStyle = 'rgba(255,255,255,0.28)';
      c.fillRect(chBackX - s.face * 10 - 3, floorY - seatH - 2, 6, 4);
      // Wooden chair seat cushion
      c.fillStyle = '#7c4e26';
      c.beginPath(); c.roundRect(dx - s.face * 10 - 15, floorY - seatH, 30, 6, 2); c.fill(); c.stroke();

      // 3. Classmate Dino seated on chair (leaning slightly forward toward desk & board!)
      c.save();
      c.translate(dx - s.face * 8, floorY - seatH + 5 - bob);
      drawDino(c, dinoId, 0, 0, {
        scale: dScale,
        facing: s.face,
        legPhase: isCheering ? time * 12 + i : (examState === 'watch' ? Math.sin(time * 2 + i) * 0.4 : 0)
      });
      c.restore();

      // 4. School Desk Front Frame & Steel Legs (drawn IN FRONT of waist so dino looks seated!)
      const dFrontX = dx + s.face * (deskW * 0.08);
      const dLeft = dFrontX - deskW * 0.46;
      const dRight = dFrontX + deskW * 0.46;
      // Front steel legs
      c.strokeStyle = '#94a3b8'; c.lineWidth = 2.6;
      c.beginPath();
      c.moveTo(dLeft + 8, deskTopY + deskTopH - 2); c.lineTo(dLeft + 6, floorY);
      c.moveTo(dRight - 8, deskTopY + deskTopH - 2); c.lineTo(dRight - 6, floorY);
      c.stroke();
      // Under-desk metal book basket tray
      c.fillStyle = 'rgba(30, 41, 59, 0.72)'; c.strokeStyle = '#64748b'; c.lineWidth = 1.0;
      c.fillRect(dLeft + 7, deskTopY + deskTopH, deskW - 22, 8);
      c.strokeRect(dLeft + 7, deskTopY + deskTopH, deskW - 22, 8);
      // Honey-oak desktop slab
      const dtG = c.createLinearGradient(dLeft, deskTopY, dLeft, deskTopY + deskTopH);
      dtG.addColorStop(0, '#d8a66c'); dtG.addColorStop(0.55, '#b88248'); dtG.addColorStop(1, '#855628');
      c.fillStyle = dtG; c.strokeStyle = '#4a2b14'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(dLeft, deskTopY, deskW - 8, deskTopH, 3); c.fill(); c.stroke();

      // 5. Open Spiral Notebook + tiny Yellow Pencil sitting on top of each desk!
      const nbX = dLeft + (deskW - 8) * 0.5;
      const nbY = deskTopY + 1;
      c.fillStyle = '#fffdf7'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 0.8;
      c.beginPath(); c.moveTo(nbX - 16, nbY - 4); c.lineTo(nbX + 16, nbY - 4); c.lineTo(nbX + 19, nbY + 3); c.lineTo(nbX - 19, nbY + 3); c.closePath(); c.fill(); c.stroke();
      c.strokeStyle = '#64748b'; c.lineWidth = 0.9;
      c.beginPath(); c.moveTo(nbX, nbY - 4); c.lineTo(nbX, nbY + 3); c.stroke();
      // Tiny animated writing pencil during "watch" phase!
      const scribble = examState === 'watch' ? Math.sin(time * 9 + i * 2) * 3 : 0;
      c.strokeStyle = '#facc15'; c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(nbX + s.face * 5 + scribble, nbY - 2); c.lineTo(nbX + s.face * 13 + scribble, nbY - 9); c.stroke();
      c.fillStyle = '#f43f5e'; c.beginPath(); c.arc(nbX + s.face * 13 + scribble, nbY - 9, 1.3, 0, Math.PI * 2); c.fill();

      // 6. Contextual subtle speech/reaction bubble above ONE classmate at a time (never cluttered!)
      const showBubble = isCheering ? (i === 0 || i === 3) : (isGentle ? (i === 1) : (i === studyIdx));
      if (showBubble) {
        const txt = isCheering ? cheerBubbles[i] : (isGentle ? encBubbles[i] : noteBubbles[i]);
        c.font = `700 ${isMob ? 8 : 9.5}px "Plus Jakarta Sans", sans-serif`;
        const tw = c.measureText(txt).width + 12;
        const bx = Math.max(tw * 0.5 + 6, Math.min(W - tw * 0.5 - 6, dx - s.face * 6));
        const by = floorY - seatH - (isMob ? 40 : 48) - bob * 0.4;
        c.fillStyle = isCheering ? 'rgba(6, 78, 59, 0.88)' : (isGentle ? 'rgba(131, 24, 67, 0.86)' : 'rgba(15, 23, 42, 0.84)');
        c.strokeStyle = isCheering ? '#34d399' : (isGentle ? '#f9a8d4' : '#ebd08c');
        c.lineWidth = 1.1;
        c.beginPath(); c.roundRect(bx - tw * 0.5, by - 9, tw, 18, 9); c.fill(); c.stroke();
        c.fillStyle = '#fff8eb'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(txt, bx, by);
      }

      c.restore();
    });
  }

  /* -----------------------------------------------------------------------
     14. MODE 06 VOLCANIC PICO DE ORIZABA + RICH FUMAROLAS (Escudo de Obsidiana!)
     ----------------------------------------------------------------------- */
  // Helper: Draw a stylized burning pine tree with animated flickering flames & rising smoke
  function drawBurningPine(c, x, y, h, time, seed = 0) {
    c.save();
    c.translate(x, y);
    // Rising smoke wisp from charred canopy
    const su = (time * 0.38 + seed * 0.23) % 1;
    c.fillStyle = `rgba(38, 26, 32, ${(0.42 * Math.sin(su * Math.PI)).toFixed(2)})`;
    c.beginPath(); c.arc(Math.sin(time + seed) * 5 + su * 14, -h - su * 28, 6 + su * 10, 0, Math.PI * 2); c.fill();

    // Charred pine trunk & tiered dark evergreen silhouette
    c.fillStyle = '#1c0f13';
    c.fillRect(-2.5, -h * 0.35, 5, h * 0.35);
    c.beginPath();
    c.moveTo(0, -h); c.lineTo(-h * 0.30, -h * 0.56); c.lineTo(-h * 0.14, -h * 0.56);
    c.lineTo(-h * 0.38, -h * 0.26); c.lineTo(h * 0.38, -h * 0.26);
    c.lineTo(h * 0.14, -h * 0.56); c.lineTo(h * 0.30, -h * 0.56);
    c.closePath(); c.fill();

    // Warm orange rim backlit glow on canopy
    c.strokeStyle = 'rgba(251, 146, 60, 0.52)'; c.lineWidth = 1.3; c.stroke();

    // Live animated layered flames licking up the burning tree!
    const flicker = Math.sin(time * 13 + seed * 3.1);
    const flames = [
      { fx: -h * 0.16, fy: -h * 0.32, fw: 5.5, fh: 11 + flicker * 2.5 },
      { fx:  h * 0.12, fy: -h * 0.38, fw: 5.0, fh: 10 - flicker * 2.0 },
      { fx:  0,        fy: -h * 0.66, fw: 6.2, fh: 13 + flicker * 3.0 }
    ];
    flames.forEach(fl => {
      c.fillStyle = 'rgba(239, 68, 68, 0.85)';
      c.beginPath();
      c.moveTo(fl.fx - fl.fw, fl.fy);
      c.quadraticCurveTo(fl.fx - fl.fw * 0.4, fl.fy - fl.fh * 0.65, fl.fx + flicker * 1.6, fl.fy - fl.fh);
      c.quadraticCurveTo(fl.fx + fl.fw * 0.4, fl.fy - fl.fh * 0.65, fl.fx + fl.fw, fl.fy);
      c.closePath(); c.fill();
      c.fillStyle = 'rgba(251, 191, 36, 0.92)';
      c.beginPath();
      c.moveTo(fl.fx - fl.fw * 0.55, fl.fy);
      c.quadraticCurveTo(fl.fx, fl.fy - fl.fh * 0.55, fl.fx + flicker * 1.0, fl.fy - fl.fh * 0.68);
      c.quadraticCurveTo(fl.fx + fl.fw * 0.4, fl.fy - fl.fh * 0.35, fl.fx + fl.fw * 0.55, fl.fy);
      c.closePath(); c.fill();
    });
    c.restore();
  }

  // Helper: Draw realistic multi-layered glowing lava river stream
  function drawLavaRiver(c, pts, width, time, seed = 0) {
    c.save();
    c.lineCap = 'round'; c.lineJoin = 'round';
    function trace() {
      c.beginPath();
      c.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length - 1; i += 2) {
        c.quadraticCurveTo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
      }
      c.stroke();
    }
    // 1. Dark cooled basalt crust halo
    c.strokeStyle = 'rgba(40, 12, 10, 0.92)'; c.lineWidth = width + 7; trace();
    // 2. Deep crimson radiating glow
    c.strokeStyle = 'rgba(185, 28, 28, 0.90)'; c.shadowColor = '#ea580c'; c.shadowBlur = 18; c.lineWidth = width + 2.5; trace();
    // 3. Vibrant molten orange flow
    const pulse = 0.85 + 0.15 * Math.sin(time * 5.2 + seed);
    c.strokeStyle = `rgba(249, 115, 22, ${pulse.toFixed(2)})`; c.lineWidth = width * 0.78; c.shadowBlur = 10; trace();
    // 4. White-hot flowing inner magma vein!
    c.strokeStyle = 'rgba(254, 240, 138, 0.94)'; c.lineWidth = width * 0.32; c.shadowBlur = 6;
    c.setLineDash([14, 9]); c.lineDashOffset = -(time * (28 + seed * 4));
    trace();
    c.setLineDash([]);
    c.restore();
  }

  // Helper: 4 Panicked Classmate Dinos running wildly left & right on both flanks!
  function drawPanickedFleeingDinos(c, W, groundY, time, selectedDino, lang = 'es') {
    const isMob = W < 540;
    const runners = DINO_IDS.filter(id => id !== selectedDino);
    const panicEs = ['¡CORRAN!', '¡LA LAVA!', '¡ESCÚDATE!', '¡QUÉ CALOR!'];
    const panicEn = ['RUN!!', 'THE LAVA!', 'SHIELD UP!', 'TOO HOT!'];
    const shoutIdx = Math.floor(time * 1.1) % runners.length;

    runners.forEach((dinoId, i) => {
      const onRight = i >= 2;
      const laneIdx = i % 2;
      // Keep them strictly on left & right flanks so center hero dino & falling meteors stay crystal clear!
      const minX = onRight ? W * 0.65 : W * 0.05;
      const maxX = onRight ? W * 0.95 : W * 0.35;
      const span = Math.max(24, maxX - minX);
      const speed = 1.45 + laneIdx * 0.42 + (i % 3) * 0.18;
      const wave = Math.sin(time * speed + i * 2.1);
      const dir = Math.cos(time * speed + i * 2.1) >= 0 ? 1 : -1;
      const x = minX + ((wave + 1) * 0.5) * span;
      const hop = Math.abs(Math.sin(time * (14 + i * 1.5))) * (isMob ? 7 : 10);
      const y = groundY - hop - (laneIdx === 1 ? 1 : 0);
      const sc = isMob ? 0.52 : 0.68;

      c.save();
      // Tiny scared shadow
      c.fillStyle = 'rgba(0,0,0,0.42)';
      c.beginPath(); c.ellipse(x, groundY + 1, 14 * sc, 4 * sc, 0, 0, Math.PI * 2); c.fill();
      drawDino(c, dinoId, x, y, { scale: sc, facing: dir, legPhase: time * 24 + i * 2 });

      // Little flying panic sweat drop & exclamation mark!
      c.fillStyle = '#38bdf8';
      c.beginPath(); c.arc(x - dir * 10 * sc, y - 34 * sc, 2.2, 0, Math.PI * 2); c.fill();

      if (i === shoutIdx) {
        const txt = (lang === 'es' ? panicEs : panicEn)[i];
        c.font = `800 ${isMob ? 7.5 : 9}px "Plus Jakarta Sans", sans-serif`;
        const tw = c.measureText(txt).width + 10;
        const bx = Math.max(tw * 0.5 + 4, Math.min(W - tw * 0.5 - 4, x));
        const by = y - (isMob ? 36 : 44);
        c.fillStyle = 'rgba(127, 29, 29, 0.90)'; c.strokeStyle = '#fde047'; c.lineWidth = 1.1;
        c.beginPath(); c.roundRect(bx - tw * 0.5, by - 8, tw, 16, 8); c.fill(); c.stroke();
        c.fillStyle = '#fef9c3'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(txt, bx, by);
      }
      c.restore();
    });
  }

  function drawObsidianVolcanoBackdrop(c, W, H, time, intensity = 0.3, flash = 0, selectedDino = 'rex', lang = 'es') {
    const vx = W * 0.50;
    const groundY = H * 0.83;
    const vH = Math.min(groundY - H * 0.27, W * 0.56);
    const craterY = groundY - vH;
    const coneHalfW = Math.max(W * 0.49, vH * 1.48);
    const craterHalfW = Math.min(34, Math.max(16, coneHalfW * 0.088));
    const vSc = Math.min(1.0, vH / 250);

    const sg = c.createLinearGradient(0, 0, 0, groundY);
    sg.addColorStop(0.00, '#09091e');
    sg.addColorStop(0.28, '#231333');
    sg.addColorStop(0.56, '#5c1824');
    sg.addColorStop(0.82, '#b9361c');
    sg.addColorStop(1.00, '#f59e0b');
    c.fillStyle = sg; c.fillRect(0, 0, W, groundY + 4);

    for (let i = 0; i < 24; i++) {
      const st = BG_STARS[i];
      if (st.ny > 0.24) continue;
      c.globalAlpha = 0.35 + 0.45 * Math.sin(time * 2.5 + st.p);
      c.fillStyle = '#fde68a';
      c.beginPath(); c.arc(st.nx * W, st.ny * H, st.r * 0.9, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;

    for (let i = 0; i < 5; i++) {
      const clx = ((i * 220 + time * (10 + i * 2.2)) % (W + 220)) - 110;
      const cly = H * (0.14 + (i % 3) * 0.08);
      const clG = c.createLinearGradient(clx, cly - 14, clx, cly + 14);
      clG.addColorStop(0, 'rgba(30, 18, 36, 0.72)');
      clG.addColorStop(1, 'rgba(180, 60, 30, 0.38)');
      c.fillStyle = clG;
      c.beginPath();
      c.ellipse(clx, cly, 62, 16, 0, 0, Math.PI * 2);
      c.ellipse(clx + 34, cly - 5, 42, 13, 0, 0, Math.PI * 2);
      c.fill();
    }

    if (flash > 0.05) {
      c.fillStyle = `rgba(255, 224, 150, ${(flash * 0.22).toFixed(2)})`;
      c.fillRect(0, 0, W, H);
      c.strokeStyle = `rgba(255, 248, 210, ${flash.toFixed(2)})`; c.lineWidth = 2.4;
      c.shadowColor = '#fde047'; c.shadowBlur = 12;
      c.beginPath();
      c.moveTo(W * 0.22, 0); c.lineTo(W * 0.19, H * 0.15); c.lineTo(W * 0.24, H * 0.19); c.lineTo(W * 0.20, H * 0.36);
      c.stroke();
      c.shadowBlur = 0;
    }

    c.fillStyle = '#26121d';
    c.beginPath(); c.moveTo(0, groundY);
    c.quadraticCurveTo(W * 0.14, groundY - vH * 0.48, W * 0.32, groundY - vH * 0.26);
    c.lineTo(W * 0.68, groundY - vH * 0.26);
    c.quadraticCurveTo(W * 0.86, groundY - vH * 0.50, W, groundY - vH * 0.34);
    c.lineTo(W, groundY); c.closePath(); c.fill();

    drawFumarola(c, vx, craterY + 4, time, {
      scale: Math.max(0.65, vSc * 1.15),
      driftX: 64 * vSc, riseY: 120 * vSc, count: 10,
      tint: 'rgba(180, 145, 148, ', speed: 0.34 + intensity * 0.18, warmGlow: true
    });
    drawFumarola(c, vx - 6, craterY + 6, time + 0.45, {
      scale: Math.max(0.55, vSc * 0.92),
      driftX: -48 * vSc, riseY: 98 * vSc, count: 8,
      tint: 'rgba(120, 88, 102, ', speed: 0.28 + intensity * 0.14, warmGlow: true
    });

    const bloomR = (96 + Math.sin(time * 6) * 12) * Math.max(0.7, vSc);
    const cg = c.createRadialGradient(vx, craterY, 6, vx, craterY, bloomR);
    cg.addColorStop(0, 'rgba(255, 248, 195, 0.96)');
    cg.addColorStop(0.28, 'rgba(251, 146, 60, 0.68)');
    cg.addColorStop(0.62, 'rgba(220, 38, 38, 0.28)');
    cg.addColorStop(1, 'rgba(220, 38, 38, 0)');
    c.fillStyle = cg; c.beginPath(); c.arc(vx, craterY, bloomR * 1.1, 0, Math.PI * 2); c.fill();

    for (let b = 0; b < 8; b++) {
      const u = (time * 0.85 + b * 0.125) % 1;
      const spread = (b % 2 === 0 ? 1 : -1) * (20 + (b % 4) * 14) * Math.max(0.7, vSc);
      const bx = vx + spread * u;
      const by = craterY - Math.sin(u * Math.PI) * (48 + (b % 3) * 16) * Math.max(0.65, vSc) + u * 24 * vSc;
      c.fillStyle = u < 0.4 ? '#fef08a' : '#f97316';
      c.shadowColor = '#f97316'; c.shadowBlur = 8;
      c.beginPath(); c.arc(bx, by, 2.2 + (1 - u) * 1.8, 0, Math.PI * 2); c.fill();
    }
    c.shadowBlur = 0;

    const vBodyG = c.createLinearGradient(vx, craterY, vx, groundY);
    vBodyG.addColorStop(0.0, '#2a1826');
    vBodyG.addColorStop(0.45, '#1d121f');
    vBodyG.addColorStop(1.0, '#120a13');
    c.fillStyle = vBodyG;
    c.beginPath();
    c.moveTo(vx - coneHalfW, groundY);
    c.lineTo(vx - coneHalfW * 0.68, craterY + vH * 0.68);
    c.lineTo(vx - coneHalfW * 0.42, craterY + vH * 0.42);
    c.lineTo(vx - coneHalfW * 0.20, craterY + vH * 0.18);
    c.lineTo(vx - craterHalfW, craterY);
    c.lineTo(vx - craterHalfW * 0.35, craterY + 6 * vSc);
    c.lineTo(vx + craterHalfW * 0.30, craterY + 2 * vSc);
    c.lineTo(vx + craterHalfW, craterY);
    c.lineTo(vx + coneHalfW * 0.20, craterY + vH * 0.18);
    c.lineTo(vx + coneHalfW * 0.44, craterY + vH * 0.43);
    c.lineTo(vx + coneHalfW * 0.70, craterY + vH * 0.70);
    c.lineTo(vx + coneHalfW, groundY);
    c.closePath(); c.fill();

    c.fillStyle = 'rgba(234, 88, 12, 0.18)';
    c.beginPath();
    c.moveTo(vx - craterHalfW, craterY); c.lineTo(vx - coneHalfW * 0.42, craterY + vH * 0.42); c.lineTo(vx - coneHalfW * 0.28, craterY + vH * 0.48);
    c.lineTo(vx - craterHalfW * 0.55, craterY + vH * 0.14); c.closePath(); c.fill();
    c.beginPath();
    c.moveTo(vx + craterHalfW, craterY); c.lineTo(vx + coneHalfW * 0.44, craterY + vH * 0.43); c.lineTo(vx + coneHalfW * 0.30, craterY + vH * 0.49);
    c.lineTo(vx + craterHalfW * 0.55, craterY + vH * 0.14); c.closePath(); c.fill();

    const snH = vH * 0.26, snW = coneHalfW * 0.24;
    c.fillStyle = 'rgba(241, 215, 210, 0.24)';
    c.beginPath();
    c.moveTo(vx - craterHalfW, craterY);
    c.lineTo(vx - snW, craterY + snH);
    c.lineTo(vx - snW * 0.54, craterY + snH * 0.72);
    c.lineTo(vx - snW * 0.20, craterY + snH * 1.12);
    c.lineTo(vx + snW * 0.18, craterY + snH * 0.72);
    c.lineTo(vx + snW * 0.56, craterY + snH * 1.06);
    c.lineTo(vx + snW, craterY + snH * 0.92);
    c.lineTo(vx + craterHalfW, craterY);
    c.closePath(); c.fill();

    c.strokeStyle = '#fef08a'; c.lineWidth = Math.max(2.2, 3.2 * vSc);
    c.shadowColor = '#f97316'; c.shadowBlur = 14;
    c.beginPath();
    c.moveTo(vx - craterHalfW * 0.94, craterY + 2);
    c.lineTo(vx - craterHalfW * 0.35, craterY + 7 * vSc);
    c.lineTo(vx + craterHalfW * 0.30, craterY + 3 * vSc);
    c.lineTo(vx + craterHalfW * 0.94, craterY + 2);
    c.stroke();
    c.shadowBlur = 0;

    drawLavaRiver(c, [
      [vx - craterHalfW * 0.40, craterY + 6],
      [vx - coneHalfW * 0.14, craterY + vH * 0.24],
      [vx - coneHalfW * 0.18, craterY + vH * 0.48],
      [vx - coneHalfW * 0.30, craterY + vH * 0.72],
      [vx - coneHalfW * 0.44, groundY - 14]
    ], Math.max(4.5, 7.2 * vSc), time, 0);
    drawLavaRiver(c, [
      [vx + craterHalfW * 0.32, craterY + 4],
      [vx + coneHalfW * 0.13, craterY + vH * 0.26],
      [vx + coneHalfW * 0.22, craterY + vH * 0.46],
      [vx + coneHalfW * 0.33, craterY + vH * 0.70],
      [vx + coneHalfW * 0.48, groundY - 12]
    ], Math.max(5.0, 7.8 * vSc), time, 1.3);
    drawLavaRiver(c, [
      [vx - craterHalfW * 0.08, craterY + 6],
      [vx + coneHalfW * 0.05, craterY + vH * 0.30],
      [vx - coneHalfW * 0.05, craterY + vH * 0.56],
      [vx - coneHalfW * 0.10, groundY - 16]
    ], Math.max(4.0, 6.2 * vSc), time, 2.4);

    c.save();
    const label = W < 420 ? '▲ PICO DE ORIZABA ▲' : '▲ PICO DE ORIZABA · CITLALTÉPETL ▲';
    c.font = `700 ${W < 420 ? 8.5 : 10}px "Plus Jakarta Sans", sans-serif`;
    const tw = c.measureText(label).width + 18;
    c.fillStyle = 'rgba(10, 6, 18, 0.72)'; c.strokeStyle = 'rgba(235, 208, 140, 0.50)'; c.lineWidth = 1.1;
    c.beginPath(); c.roundRect(vx - tw * 0.5, craterY - 26, tw, 18, 9); c.fill(); c.stroke();
    c.fillStyle = '#ebd08c'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(label, vx, craterY - 17);
    c.restore();

    // 6. BURNING PINE FOREST & SCORCHING GRASS along the volcano foothills!
    const isMob = W < 540;
    const pinePositions = isMob
      ? [[0.08, 40], [0.20, 48], [0.80, 46], [0.92, 38]]
      : [[0.05, 50], [0.12, 62], [0.21, 46], [0.29, 38], [0.71, 42], [0.79, 54], [0.88, 60], [0.95, 44]];
    pinePositions.forEach(([fx, fh], idx) => {
      drawBurningPine(c, W * fx, groundY + 2, fh, time, idx);
    });

    // Flickering burning grass tufts right along the ridge (flanks)
    for (let gx = 10; gx < W - 10; gx += (isMob ? 26 : 32)) {
      if (Math.abs(gx - vx) < 58) continue; // keep center platform clean for hero dino
      const fl = Math.sin(time * 12 + gx * 0.25) * 3;
      c.strokeStyle = '#dc2626'; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(gx, groundY); c.lineTo(gx - 3 + fl * 0.4, groundY - 9 - Math.abs(fl)); c.stroke();
      c.strokeStyle = '#facc15'; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(gx + 4, groundY); c.lineTo(gx + 6 - fl * 0.4, groundY - 7 - Math.abs(fl * 0.8)); c.stroke();
    }

    // Glowing molten ground cracks along volcanic ridge
    c.fillStyle = 'rgba(249, 115, 22, 0.28)';
    c.fillRect(0, groundY - 4, W, 8);

    // 7. Rising volcanic embers & ash sparks
    for (let i = 0; i < 34; i++) {
      const ex = ((i * 97 + Math.sin(time * 1.4 + i) * 35) % W + W) % W;
      const ey = H - (((time * (36 + (i % 5) * 16) + i * 47) % H));
      c.fillStyle = i % 3 === 0 ? '#fef08a' : '#fb923c';
      c.globalAlpha = 0.40 + 0.55 * Math.sin(time * 5.5 + i);
      c.beginPath(); c.arc(ex, ey, 1.4 + (i % 2) * 0.9, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;

    // 8. Dark Basalt Foreground Ridge & Molten Seam
    const bg = c.createLinearGradient(0, groundY, 0, H);
    bg.addColorStop(0, '#2c161e'); bg.addColorStop(0.35, '#180c14'); bg.addColorStop(1, '#09050b');
    c.fillStyle = bg; c.fillRect(0, groundY, W, H - groundY);
    c.strokeStyle = '#fb923c'; c.lineWidth = 2.2;
    c.shadowColor = '#f97316'; c.shadowBlur = 10;
    c.beginPath(); c.moveTo(0, groundY); c.lineTo(W, groundY); c.stroke();
    c.shadowBlur = 0;

    // 9. 4 PANICKED CLASSMATE DINOS running wildly back & forth on the left & right flanks!
    drawPanickedFleeingDinos(c, W, groundY, time, selectedDino, lang);

    return groundY;
  }

  function drawObsidianShell(c, x, y, time, parryFlash = 0, scale = 1) {
    c.save();
    c.translate(x, y - 22 * scale);
    c.scale(scale, scale);

    if (parryFlash > 0) {
      c.strokeStyle = `rgba(255, 216, 122, ${parryFlash.toFixed(2)})`;
      c.lineWidth = 4;
      c.beginPath(); c.arc(0, 0, 38 + (1 - parryFlash) * 42, 0, Math.PI * 2); c.stroke();
    }

    const og = c.createRadialGradient(-8, -12, 4, 0, 0, 38);
    og.addColorStop(0, 'rgba(139, 92, 246, 0.55)');
    og.addColorStop(0.55, 'rgba(24, 16, 44, 0.82)');
    og.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
    c.fillStyle = og;
    c.strokeStyle = parryFlash > 0 ? '#fef08a' : '#ebd08c';
    c.lineWidth = 2.4;
    c.shadowColor = parryFlash > 0 ? '#ffd87a' : '#a855f7';
    c.shadowBlur = 16;
    c.beginPath();
    c.moveTo(-34, 22); c.lineTo(-36, -6); c.lineTo(-18, -32); c.lineTo(0, -38);
    c.lineTo(18, -32); c.lineTo(36, -6); c.lineTo(34, 22); c.closePath();
    c.fill(); c.stroke();
    c.shadowBlur = 0;

    c.strokeStyle = 'rgba(235, 208, 140, 0.55)'; c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(0, -38); c.lineTo(-12, -8); c.lineTo(-34, 22);
    c.moveTo(0, -38); c.lineTo(14, -6); c.lineTo(34, 22);
    c.moveTo(-12, -8); c.lineTo(14, -6);
    c.stroke();
    c.restore();
  }

  function drawMeteor(c, m, time) {
    c.save();
    c.translate(m.x, m.y);
    const r = m.r || 20;

    const tg = c.createLinearGradient(0, 0, 0, -r * 3.8);
    if (m.kind === 'feint') {
      tg.addColorStop(0, 'rgba(168, 85, 247, 0.85)');
      tg.addColorStop(0.5, 'rgba(56, 189, 248, 0.42)');
      tg.addColorStop(1, 'rgba(56, 189, 248, 0)');
    } else if (m.kind === 'heavy') {
      tg.addColorStop(0, 'rgba(255, 216, 122, 0.92)');
      tg.addColorStop(0.5, 'rgba(239, 68, 68, 0.55)');
      tg.addColorStop(1, 'rgba(239, 68, 68, 0)');
    } else {
      tg.addColorStop(0, 'rgba(251, 146, 60, 0.88)');
      tg.addColorStop(0.55, 'rgba(239, 68, 68, 0.42)');
      tg.addColorStop(1, 'rgba(239, 68, 68, 0)');
    }
    c.fillStyle = tg;
    c.beginPath(); c.moveTo(-r * 0.9, 0); c.lineTo(0, -r * 3.8); c.lineTo(r * 0.9, 0); c.closePath(); c.fill();

    c.rotate(m.rot || 0);
    c.fillStyle = m.kind === 'heavy' ? '#451a03' : (m.kind === 'feint' ? '#312e81' : '#33242b');
    c.strokeStyle = m.kind === 'heavy' ? '#ffd87a' : (m.kind === 'feint' ? '#67e8f9' : '#fb923c');
    c.lineWidth = m.kind === 'heavy' ? 2.6 : 1.8;
    c.beginPath();
    const pts = 9;
    for (let i = 0; i < pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const rr = r * (i % 2 === 0 ? 1.05 : 0.82);
      if (i === 0) c.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      else c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    c.closePath(); c.fill(); c.stroke();

    c.strokeStyle = m.kind === 'feint' ? '#a5f3fc' : '#fde047'; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(-r * 0.4, -r * 0.2); c.lineTo(0, r * 0.15); c.lineTo(r * 0.45, -r * 0.1); c.stroke();
    c.restore();
  }


  /* -----------------------------------------------------------------------
     15. MODE 07: LA GARRA DEL ABUELO — Dynamic Orizaba Family World (v72)
     - Proportional Pico de Orizaba snow cap + live fumarola
     - Authentic Cerro El Escamela (lush dome + exposed limestone crag)
     - EXACT front facade of La Casa del Abuelo (from IMG-20261208-WA0018.jpg):
       red angled fascia, white vertical strips, upper clerestory/mullioned
       windows, right crenelated red tower, "1360" red mailbox pillar, wrought
       iron fence, lush nopal & organ-pipe cacti
     - Graceful arched palm + TWO vibrant green parrots (pericos verdes)
     - Detailed stone-vaulted underground tunnels with arch keystones, beams
       & lanterns leading up beneath La Parroquia
     - Ultra-clear Tamal Jarocho (green banana leaf, folded!), Nieve de Limón
       (bright green scoop + lime wedge!) & Nieve de Coco (white scoop + straw!)
     ----------------------------------------------------------------------- */
  function drawPericoVerde(c, x, y, time, scale = 1, flip = 1, phase = 0) {
    c.save();
    c.translate(x, y + Math.sin(time * 3.8 + phase) * 1.4);
    c.scale(scale * flip, scale);
    // Tail feathers
    c.fillStyle = '#15803d'; c.strokeStyle = '#052e16'; c.lineWidth = 0.8;
    c.beginPath(); c.moveTo(-4, 2); c.lineTo(-14, 14); c.lineTo(-9, 15); c.lineTo(-1, 4); c.closePath(); c.fill(); c.stroke();
    // Plump bright emerald body
    c.fillStyle = '#22c55e';
    c.beginPath(); c.ellipse(0, 0, 5.5, 8.2, -0.18, 0, Math.PI * 2); c.fill(); c.stroke();
    // Lime wing
    c.fillStyle = '#4ade80';
    c.beginPath(); c.ellipse(-1, 1, 4.2, 6.2, -0.35, 0, Math.PI * 2); c.fill();
    // Round head & subtle yellow forehead
    c.fillStyle = '#22c55e';
    c.beginPath(); c.arc(2.5, -7.5, 4.5, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#fde047';
    c.beginPath(); c.arc(4.8, -8.5, 1.9, 0, Math.PI * 2); c.fill();
    // Curved parrot beak
    c.fillStyle = '#f59e0b'; c.strokeStyle = '#78350f'; c.lineWidth = 0.7;
    c.beginPath(); c.moveTo(6.2, -8.2); c.quadraticCurveTo(10.5, -7.2, 8.8, -4.0); c.lineTo(5.8, -6.0); c.closePath(); c.fill(); c.stroke();
    // Sparkling eye
    c.fillStyle = '#0f172a'; c.beginPath(); c.arc(4.4, -8.2, 1.0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(4.7, -8.6, 0.35, 0, Math.PI * 2); c.fill();
    c.restore();
  }

  function drawNicePalm(c, x, y, h, time, swayPhase = 0) {
    const sway = Math.sin(time * 1.5 + swayPhase) * 3.0;
    const topX = x + 6 + sway, topY = y - h;
    c.save();
    // Segmented curved trunk
    c.strokeStyle = '#6b4226'; c.lineWidth = 5.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 6, y - h * 0.52, topX, topY); c.stroke();
    c.strokeStyle = '#9a6b3e'; c.lineWidth = 3.2;
    c.beginPath(); c.moveTo(x + 1, y); c.quadraticCurveTo(x - 5, y - h * 0.52, topX + 1, topY); c.stroke();
    // Tiny coconuts cluster
    c.fillStyle = '#78350f';
    [[-3, 3], [3, 3], [0, 5]].forEach(([dx, dy]) => {
      c.beginPath(); c.arc(topX + dx, topY + dy, 2.8, 0, Math.PI * 2); c.fill();
    });
    // Graceful drooping arched palm fronds!
    const fronds = [
      { dx: -34, dy: 4,  cy: -20, col: '#15803d' },
      { dx: -28, dy: -16, cy: -26, col: '#22c55e' },
      { dx: -10, dy: -26, cy: -30, col: '#16a34a' },
      { dx:  16, dy: -24, cy: -28, col: '#22c55e' },
      { dx:  32, dy: -12, cy: -22, col: '#15803d' },
      { dx:  34, dy: 8,   cy: -16, col: '#166534' }
    ];
    fronds.forEach(f => {
      c.fillStyle = f.col;
      c.beginPath();
      c.moveTo(topX, topY);
      c.quadraticCurveTo(topX + f.dx * 0.55, topY + f.cy, topX + f.dx, topY + f.dy);
      c.quadraticCurveTo(topX + f.dx * 0.55, topY + f.cy + 8.5, topX, topY + 2);
      c.closePath(); c.fill();
    });
    c.restore();
    return { topX, topY };
  }

  function drawAbueloBackdrop(c, W, H, time, opts = {}) {
    // Canonical logical Orizaba world: W = 1000, H = 580 (scaled uniformly in game.js!)
    const {
      cheerPulse = 0,
      steamBoost = 0,
      nievePulse = 0,
      parroquiaGlow = 0,
      selectedDino = 'rex'
    } = opts;
    const groundY = 268;

    // 1. Rich Orizaba Twilight Sky (extended wide for seamless fullscreen / ultra-wide monitors!)
    const skyG = c.createLinearGradient(0, 0, 0, groundY);
    skyG.addColorStop(0.00, '#0c1230');
    skyG.addColorStop(0.45, '#2b1846');
    skyG.addColorStop(0.82, '#5c2854');
    skyG.addColorStop(1.00, '#8a3d58');
    c.fillStyle = skyG; c.fillRect(-1200, -800, W + 2400, groundY + 804);

    for (let i = 0; i < 46; i++) {
      const st = BG_STARS[i];
      if (st.ny > 0.42) continue;
      const tw = 0.35 + 0.65 * Math.sin(time * 2.2 + st.p);
      c.globalAlpha = 0.72 * tw;
      c.fillStyle = st.c;
      c.beginPath(); c.arc(st.nx * W, st.ny * H, st.r * 0.9, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;

    c.fillStyle = 'rgba(220, 180, 210, 0.14)';
    for (let i = 0; i < 4; i++) {
      const clx = ((i * 260 + time * (6 + i * 1.4)) % (W + 200)) - 100;
      const cly = 56 + (i % 2) * 44;
      c.beginPath();
      c.ellipse(clx, cly, 44, 9.5, 0, 0, Math.PI * 2);
      c.ellipse(clx + 24, cly - 4, 28, 8.5, 0, 0, Math.PI * 2);
      c.fill();
    }

    // 2. FAR LEFT: Proportional Snow-Capped PICO DE ORIZABA (Citlaltépetl) + Fumarola!
    const peakX = 224, peakH = 148, peakY = groundY - peakH, pHalfW = 195;
    c.save();
    const pGrad = c.createLinearGradient(peakX - pHalfW, groundY, peakX + pHalfW, peakY);
    pGrad.addColorStop(0, '#1f1636'); pGrad.addColorStop(0.55, '#302452'); pGrad.addColorStop(1, '#1a132e');
    c.fillStyle = pGrad;
    c.beginPath();
    c.moveTo(peakX - pHalfW, groundY);
    c.quadraticCurveTo(peakX - pHalfW * 0.44, peakY + peakH * 0.56, peakX - 13, peakY);
    c.lineTo(peakX + 13, peakY);
    c.quadraticCurveTo(peakX + pHalfW * 0.44, peakY + peakH * 0.56, peakX + pHalfW, groundY);
    c.closePath(); c.fill();
    const snowDrop = peakH * 0.35, snowW = pHalfW * 0.33;
    const snG = c.createLinearGradient(peakX - snowW, peakY, peakX + snowW, peakY + snowDrop);
    snG.addColorStop(0, '#ffffff'); snG.addColorStop(0.65, '#f1f5f9'); snG.addColorStop(1, '#cbd5e1');
    c.fillStyle = snG;
    c.beginPath();
    c.moveTo(peakX - 13, peakY); c.lineTo(peakX + 13, peakY);
    c.quadraticCurveTo(peakX + snowW * 0.62, peakY + snowDrop * 0.58, peakX + snowW, peakY + snowDrop);
    c.lineTo(peakX + snowW * 0.62, peakY + snowDrop - 8);
    c.lineTo(peakX + snowW * 0.30, peakY + snowDrop + 6);
    c.lineTo(peakX,                peakY + snowDrop - 9);
    c.lineTo(peakX - snowW * 0.30, peakY + snowDrop + 5);
    c.lineTo(peakX - snowW * 0.62, peakY + snowDrop - 8);
    c.lineTo(peakX - snowW,        peakY + snowDrop);
    c.quadraticCurveTo(peakX - snowW * 0.62, peakY + snowDrop * 0.58, peakX - 13, peakY);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(100, 116, 139, 0.26)';
    c.beginPath();
    c.moveTo(peakX + 2, peakY); c.lineTo(peakX + 13, peakY);
    c.quadraticCurveTo(peakX + snowW * 0.62, peakY + snowDrop * 0.58, peakX + snowW, peakY + snowDrop);
    c.lineTo(peakX + snowW * 0.30, peakY + snowDrop * 0.68);
    c.closePath(); c.fill();
    drawFumarola(c, peakX, peakY - 1, time, { scale: 0.54, driftX: -34, riseY: 36, count: 6, speed: 0.22 });
    c.restore();

    // 3. FAR RIGHT: Authentic CERRO EL ESCAMELA (rounded lush green dome + limestone crag!)
    const escX = 770, escH = 128;
    c.save();
    const escG = c.createLinearGradient(escX, groundY - escH, escX, groundY);
    escG.addColorStop(0.0, '#448b48');
    escG.addColorStop(0.55, '#2b6639');
    escG.addColorStop(1.0, '#183c26');
    c.fillStyle = escG;
    c.beginPath();
    c.moveTo(565, groundY);
    c.bezierCurveTo(630, groundY - escH * 0.65, 700, groundY - escH * 0.96, escX, groundY - escH);
    c.bezierCurveTo(848, groundY - escH * 0.95, 922, groundY - escH * 0.58, 1060, groundY);
    c.closePath(); c.fill();
    const cCols = ['#1f502d', '#337541', '#4b914c', '#235933'];
    for (let i = 0; i < 15; i++) {
      const u = (i / 14) * 0.80 - 0.40;
      const bx = escX + u * 340;
      const arch = Math.max(0, 1 - (u / 0.46) * (u / 0.46));
      const by = groundY - escH * arch * 0.62 + Math.sin(i * 2.4) * 7;
      c.fillStyle = cCols[i % cCols.length];
      c.beginPath(); c.arc(bx, by, 13 + (i % 4) * 4, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#cbd5e1'; c.globalAlpha = 0.52;
    c.beginPath();
    c.moveTo(escX + 86, groundY - escH * 0.66);
    c.lineTo(escX + 116, groundY - escH * 0.46);
    c.lineTo(escX + 96, groundY - escH * 0.36);
    c.lineTo(escX + 70, groundY - escH * 0.54);
    c.closePath(); c.fill();
    c.globalAlpha = 1;
    c.restore();

    // 4. CENTER (100% UNCOVERED!): EXACT LA CASA DE LOS ABUELOS (faithful to 9A849F09-E31F-4B06-9676-BCF9D9BB29DA.png!)
    c.save();
    c.translate(486, groundY);
    c.scale(0.84, 0.84);

    // Pretty palm behind upper-left roof + neighbor white wall behind hedge
    drawNicePalm(c, -108, -14, 96, time, 0.25);
    c.fillStyle = '#f1f5f9'; c.fillRect(-156, -54, 48, 34);
    c.fillStyle = '#334155'; c.fillRect(-142, -46, 22, 18);

    // SECOND FLOOR (3 crisp white bays with thin terracotta-red roof trims & white-barred windows)
    c.fillStyle = '#f8f6f0';
    c.beginPath(); c.moveTo(-76, -86); c.lineTo(-47, -104); c.lineTo(-18, -86); c.lineTo(-18, -62); c.lineTo(-76, -62); c.closePath(); c.fill();
    c.strokeStyle = '#b9382c'; c.lineWidth = 3.0;
    c.beginPath(); c.moveTo(-80, -85); c.lineTo(-47, -105); c.lineTo(-16, -85); c.stroke();
    c.fillStyle = '#f8f6f0'; c.fillRect(-20, -96, 40, 34);
    c.fillStyle = '#b9382c'; c.fillRect(-23, -99, 46, 4);
    c.fillStyle = '#f8f6f0';
    c.beginPath(); c.moveTo(18, -86); c.lineTo(54, -104); c.lineTo(90, -86); c.lineTo(90, -62); c.lineTo(18, -62); c.closePath(); c.fill();
    c.strokeStyle = '#b9382c'; c.lineWidth = 3.0;
    c.beginPath(); c.moveTo(16, -85); c.lineTo(54, -105); c.lineTo(92, -85); c.stroke();

    function drawBarredWin(wx, wy, ww, wh, step = 4.6) {
      c.fillStyle = '#3b4a5e'; c.fillRect(wx, wy, ww, wh);
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.1; c.strokeRect(wx, wy, ww, wh);
      c.strokeStyle = '#e5e7eb'; c.lineWidth = 0.85;
      for (let gx = wx + step; gx < wx + ww; gx += step) {
        c.beginPath(); c.moveTo(gx, wy); c.lineTo(gx, wy + wh); c.stroke();
      }
      c.beginPath(); c.moveTo(wx, wy + wh * 0.5); c.lineTo(wx + ww, wy + wh * 0.5); c.stroke();
    }
    drawBarredWin(-62, -84, 28, 16, 4.5);
    drawBarredWin(-16, -92, 32, 22, 4.0);
    drawBarredWin(30, -84, 42, 16, 4.5);

    // TALL TERRACOTTA-RED CRENELATED TOWER ON RIGHT
    c.fillStyle = '#b9382c';
    c.fillRect(88, -106, 40, 106);
    c.fillRect(88, -113, 10, 8); c.fillRect(103, -113, 10, 8); c.fillRect(118, -113, 10, 8);
    c.fillStyle = '#992b21';
    c.fillRect(88, -68, 40, 4);
    c.fillRect(116, -106, 12, 106);
    c.fillStyle = '#2a3441';
    c.fillRect(96, -96, 4.5, 18); c.fillRect(111, -96, 4.5, 18);

    // RIGHT COVERED WHITE CARPORT ALCOVE + DRIVEWAY + LONG RED PERIMETER WALL
    c.fillStyle = '#f8f6f0'; c.fillRect(128, -56, 42, 56);
    c.fillStyle = '#64748b'; c.fillRect(130, -48, 28, 48);
    c.fillStyle = '#94a3b8'; c.fillRect(142, -48, 16, 48);
    c.fillStyle = '#b9382c'; c.fillRect(166, -64, 58, 64);
    c.fillStyle = '#992b21'; c.fillRect(166, -64, 58, 3.5);
    c.fillStyle = '#4d7c3f'; c.fillRect(124, -14, 46, 14);
    c.fillStyle = '#e2e8f0';
    c.beginPath(); c.moveTo(132, -14); c.lineTo(140, -14); c.lineTo(148, 0); c.lineTo(136, 0); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(150, -14); c.lineTo(158, -14); c.lineTo(166, 0); c.lineTo(154, 0); c.closePath(); c.fill();

    // MAIN FIRST-FLOOR FACADE (WHITE/CREAM WALLS + TERRACOTTA TRIM & CENTER BLOCK!)
    c.fillStyle = '#f8f6f0';
    c.beginPath();
    c.moveTo(-108, -64); c.lineTo(-14, -84); c.lineTo(88, -64);
    c.lineTo(88, 0); c.lineTo(-108, 0); c.closePath(); c.fill();
    c.fillStyle = '#e2dfd7';
    c.beginPath();
    c.moveTo(-108, -61); c.lineTo(-14, -81); c.lineTo(88, -61);
    c.lineTo(88, -55); c.lineTo(-14, -75); c.lineTo(-108, -55); c.closePath(); c.fill();
    c.strokeStyle = '#b9382c'; c.lineWidth = 3.2;
    c.beginPath(); c.moveTo(-110, -64); c.lineTo(-14, -85); c.lineTo(90, -64); c.stroke();
    c.fillStyle = '#b9382c'; c.fillRect(-17.5, -90, 7, 6);

    // 2 terracotta-red vertical strips on far left
    c.fillStyle = '#b9382c';
    c.fillRect(-114, -68, 7, 68);
    c.fillRect(-100, -65, 6.5, 65);
    c.fillStyle = '#992b21';
    c.fillRect(-116, -70, 11, 3); c.fillRect(-102, -67, 10, 3);

    // Left large ground-floor barred window
    drawBarredWin(-88, -52, 46, 38, 5.2);

    // SOLID TERRACOTTA-RED CENTER RECTANGULAR BLOCK
    c.fillStyle = '#c0392b';
    c.fillRect(-38, -62, 44, 62);
    c.fillStyle = '#992b21';
    c.fillRect(-38, -62, 44, 3);

    // Right large ground-floor barred window
    drawBarredWin(10, -52, 48, 38, 5.2);

    // 3 terracotta-red vertical strips on the right
    c.fillStyle = '#b9382c';
    c.fillRect(62, -65, 6, 65);
    c.fillRect(72, -67, 6, 67);
    c.fillRect(82, -68, 7, 68);
    c.fillStyle = '#992b21';
    c.fillRect(60, -67, 10, 3); c.fillRect(70, -69, 10, 3); c.fillRect(80, -70, 11, 3);

    // Recessed white wall + tall narrow vertical barred window beneath red tower
    c.fillStyle = '#f8f6f0'; c.fillRect(89, -56, 20, 56);
    drawBarredWin(93, -48, 12, 36, 4.0);

    // LUSH FRONT LAWN, LEFT HEDGE & TALL CACTI
    c.fillStyle = '#386e34';
    c.beginPath(); c.roundRect(-172, -52, 62, 52, [10, 8, 0, 0]); c.fill();
    c.fillStyle = '#4c8c42';
    for (let h = 0; h < 6; h++) {
      c.beginPath(); c.arc(-162 + h * 10, -46 + (h % 2) * 5, 10, 0, Math.PI * 2); c.fill();
    }
    c.fillStyle = '#4f853c'; c.fillRect(-114, -14, 212, 14);
    c.fillStyle = '#2d7a47';
    c.beginPath(); c.ellipse(-66, -24, 14, 10, -0.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(24, -22, 12, 9, 0.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#3d944e';
    [[-34, -40, 4.6, 30], [-20, -49, 5.4, 39], [-8, -36, 4.2, 26], [36, -34, 4.0, 24], [-78, -32, 4.0, 22]].forEach(([cx, cy, cw, ch]) => {
      c.beginPath(); c.roundRect(cx - cw * 0.5, cy, cw, ch, 2.5); c.fill();
    });

    // FRONT LOW RED WALL WITH WHITE STRIPE + BLACK WROUGHT-IRON FENCE
    c.fillStyle = '#c0392b'; c.fillRect(-174, -12, 298, 12);
    c.fillStyle = '#ffffff'; c.fillRect(-174, -14.2, 298, 2.2);
    c.fillStyle = '#b9382c'; c.fillRect(-176, -36, 6, 36); c.fillRect(118, -36, 6, 36);
    c.strokeStyle = '#111827'; c.lineWidth = 1.3;
    for (let fx = -170; fx <= 118; fx += 6.5) {
      c.beginPath(); c.moveTo(fx, -14); c.lineTo(fx, -33); c.stroke();
    }
    c.beginPath(); c.moveTo(-174, -31); c.lineTo(124, -31); c.stroke();
    c.beginPath(); c.moveTo(-174, -22); c.lineTo(124, -22); c.stroke();

    // RIGHT DRIVEWAY BLACK GATE + ICONIC RED MAILBOX PILLAR NUMBERED "1360"
    c.strokeStyle = '#111827'; c.lineWidth = 1.35;
    for (let fx = 126; fx <= 152; fx += 5.8) { c.beginPath(); c.moveTo(fx, 0); c.lineTo(fx, -33); c.stroke(); }
    c.beginPath(); c.moveTo(124, -31); c.lineTo(154, -31); c.moveTo(124, -16); c.lineTo(154, -16); c.stroke();
    for (let fx = 180; fx <= 222; fx += 5.8) { c.beginPath(); c.moveTo(fx, 0); c.lineTo(fx, -33); c.stroke(); }
    c.beginPath(); c.moveTo(178, -31); c.lineTo(224, -31); c.moveTo(178, -16); c.lineTo(224, -16); c.stroke();
    c.fillStyle = '#c0392b'; c.fillRect(154, -44, 24, 44);
    c.fillStyle = '#992b21'; c.fillRect(152, -46, 28, 3.5);
    c.fillStyle = '#1e293b'; c.fillRect(158, -38, 12, 11);
    c.strokeStyle = '#475569'; c.lineWidth = 0.7;
    for (let mx = 160; mx < 170; mx += 2.5) { c.beginPath(); c.moveTo(mx, -38); c.lineTo(mx, -27); c.stroke(); }
    c.fillStyle = '#111827'; c.fillRect(160, -21, 9, 1.8);
    // Crisp vertical white house number "1360"
    c.fillStyle = '#ffffff'; c.font = '800 5.4px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    ['1', '3', '6', '0'].forEach((dig, di) => { c.fillText(dig, 174.2, -36 + di * 5.2); });
    c.restore();

    // 5. FAR LEFT SIDEWALK (x = 96): Streetlamp + Toño & "Tamal Jarocho" Cart!
    c.save();
    c.translate(96, groundY);
    c.scale(0.95, 0.95);
    const lampX = -66;
    const lg = c.createRadialGradient(lampX, -82, 4, lampX, -82, 34);
    lg.addColorStop(0, 'rgba(255, 240, 175, 0.72)'); lg.addColorStop(1, 'rgba(255, 210, 120, 0)');
    c.fillStyle = lg; c.beginPath(); c.arc(lampX, -82, 34, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#1e293b'; c.lineWidth = 3.2;
    c.beginPath(); c.moveTo(lampX, 0); c.lineTo(lampX, -76); c.stroke();
    c.fillStyle = '#fef08a'; c.strokeStyle = '#475569'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(lampX - 6, -90, 12, 15, 2); c.fill(); c.stroke();
    c.fillStyle = '#1e293b';
    c.beginPath(); c.moveTo(lampX - 9, -90); c.lineTo(lampX, -98); c.lineTo(lampX + 9, -90); c.closePath(); c.fill();

    const tx = -40;
    const tBob = Math.sin(time * 3.0) * 1.2 + steamBoost * 3;
    c.save(); c.translate(tx, -tBob);
    c.fillStyle = '#1e3a5f'; c.fillRect(-7, -22, 6, 20); c.fillRect(1, -22, 6, 20);
    c.fillStyle = '#111827'; c.fillRect(-8, -3, 7, 3); c.fillRect(1, -3, 7, 3);
    c.fillStyle = '#64748b'; c.beginPath(); c.roundRect(-10, -46, 20, 26, 4); c.fill();
    c.strokeStyle = '#c98a5b'; c.lineWidth = 4.2; c.lineCap = 'round';
    c.beginPath(); c.moveTo(9, -40); c.lineTo(22, -38 - Math.sin(time * 4) * 2); c.stroke();
    c.beginPath(); c.moveTo(-9, -40); c.lineTo(-12, -26); c.stroke();
    c.fillStyle = '#c98a5b'; c.beginPath(); c.arc(0, -54, 8.5, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#1e293b';
    c.beginPath(); c.arc(0, -56, 8.8, Math.PI, 0); c.closePath(); c.fill();
    c.fillRect(-2, -57, 13, 2.8);
    c.fillStyle = '#0f172a'; c.beginPath(); c.arc(-2.5, -54, 1.1, 0, Math.PI * 2); c.arc(3, -54, 1.1, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7c2d12'; c.lineWidth = 1.1; c.beginPath(); c.arc(0.5, -51.5, 2.8, 0.15, Math.PI - 0.15); c.stroke();
    c.restore();

    c.fillStyle = '#cbd5e1'; c.strokeStyle = '#475569'; c.lineWidth = 1.1;
    c.beginPath(); c.roundRect(-22, -22, 12, 20, 4); c.fill(); c.stroke();
    c.fillStyle = '#94a3b8'; c.fillRect(-19, -26, 6, 4);

    c.strokeStyle = '#cbd5e1'; c.lineWidth = 2.0;
    c.beginPath(); c.moveTo(-8, -42); c.lineTo(-8, -76); c.moveTo(48, -42); c.lineTo(48, -76); c.stroke();

    [8, 32].forEach((px, idx) => {
      c.fillStyle = '#94a3b8'; c.strokeStyle = '#475569'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(px - 10, -56, 20, 15, 2); c.fill(); c.stroke();
      c.fillStyle = '#e2e8f0';
      c.beginPath(); c.ellipse(px, -56, 11, 3.2, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.beginPath(); c.arc(px, -59, 2.2, 0, Math.PI * 2); c.fill();
      const stCount = steamBoost > 0.1 ? 3 : 2;
      for (let s = 0; s < stCount; s++) {
        const u = (time * (0.55 + steamBoost * 0.4) + idx * 0.4 + s * 0.45) % 1;
        c.strokeStyle = `rgba(255, 252, 245, ${(Math.sin(u * Math.PI) * 0.65).toFixed(2)})`;
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(px - 3 + s * 5, -61 - u * 4);
        c.quadraticCurveTo(px - 7 + Math.sin(time * 5 + s) * 4, -67 - u * 10, px + s * 2, -73 - u * 12);
        c.stroke();
      }
    });

    const awCols = ['#15803d', '#ffffff'];
    for (let i = 0; i < 6; i++) {
      c.fillStyle = awCols[i % 2];
      const ax = -14 + i * 11.5;
      c.beginPath(); c.moveTo(ax + 1.5, -88); c.lineTo(ax + 12, -88); c.lineTo(ax + 13, -74); c.lineTo(ax, -74); c.closePath(); c.fill();
      c.beginPath(); c.arc(ax + 6.5, -74, 5.8, 0, Math.PI); c.fill();
    }

    c.fillStyle = '#e2e8f0'; c.strokeStyle = '#475569'; c.lineWidth = 1.4;
    c.fillRect(-10, -42, 60, 34); c.strokeRect(-10, -42, 60, 34);
    c.fillStyle = '#f7fee7'; c.strokeStyle = '#4d7c0f'; c.lineWidth = 1.3;
    c.beginPath(); c.roundRect(-5, -37, 50, 24, 4); c.fill(); c.stroke();
    c.fillStyle = '#365314'; c.font = '800 8.5px "Cormorant Garamond", Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('Tamal', 20, -29);
    c.fillText('Jarocho', 20, -20);
    c.fillStyle = '#1e293b'; c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.6;
    c.beginPath(); c.arc(4, -7, 7.5, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.arc(38, -7, 7.5, 0, Math.PI * 2); c.fill(); c.stroke();
    c.restore();

    // 6. LEFT SIDEWALK GARDEN (x = 248): ELBITA + SAYRA + FER + ROSITA (completely clear of the house!)
    const famSp = SPRITES.familia;
    const famH = 88;
    const famBounce = Math.abs(Math.sin(time * (cheerPulse > 0.05 ? 11 : 2.6))) * (cheerPulse > 0.05 ? 8 : 1.8);
    const famSway = Math.sin(time * 1.9) * 0.015;
    c.save();
    c.translate(248, groundY - famBounce);
    c.rotate(famSway);
    c.fillStyle = 'rgba(10, 6, 18, 0.34)';
    c.beginPath(); c.ellipse(0, famBounce + 1, famH * 0.68, 4.5, 0, 0, Math.PI * 2); c.fill();
    if (famSp && famSp.loaded) {
      const famW = famH * (famSp.img.naturalWidth / Math.max(1, famSp.img.naturalHeight));
      c.drawImage(famSp.img, -famW * 0.5, -famH + 2, famW, famH);
    }
    if (cheerPulse > 0.08) {
      c.fillStyle = '#fde047';
      for (let k = 0; k < 4; k++) {
        const sx = (k - 1.5) * 26 + Math.sin(time * 9 + k) * 4;
        const sy = -famH - 4 - (1 - cheerPulse) * 18 - (k % 2) * 8;
        c.globalAlpha = cheerPulse;
        c.font = '700 12px sans-serif'; c.textAlign = 'center';
        c.fillText('✦', sx, sy);
      }
      c.globalAlpha = 1;
    }
    c.restore();

    drawAxolotl(c, 330, groundY - 12 - cheerPulse * 6, time, 0.68);

    // 7. RIGHT SIDE (x = 736): Don Juanito & "NIEVES DON JUANITO" + "LIMÓN · COCO" (zero overlap!)
    c.save();
    c.translate(736, groundY);
    c.scale(0.92, 0.92);

    const jBob = Math.sin(time * 2.8 + 1) * 1.1 + nievePulse * 4;
    c.save(); c.translate(20, -jBob);
    c.fillStyle = '#334155'; c.fillRect(-6, -22, 5.5, 20); c.fillRect(1, -22, 5.5, 20);
    c.fillStyle = '#dbeafe'; c.strokeStyle = '#93c5fd'; c.lineWidth = 1.0;
    c.beginPath(); c.roundRect(-10, -45, 20, 24, 4); c.fill(); c.stroke();
    c.strokeStyle = '#c98a5b'; c.lineWidth = 4.0; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-9, -38); c.lineTo(-20, -34); c.stroke();
    c.beginPath(); c.moveTo(9, -38); c.lineTo(18, -46 - Math.sin(time * 5) * 2.5); c.stroke();
    c.fillStyle = '#c98a5b'; c.beginPath(); c.arc(0, -53, 8.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#3f2e21';
    c.beginPath(); c.arc(-6.5, -55, 3, 0, Math.PI * 2); c.arc(6.5, -55, 3, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#0f172a'; c.beginPath(); c.arc(-2.6, -53, 1.1, 0, Math.PI * 2); c.arc(2.6, -53, 1.1, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#7c2d12'; c.lineWidth = 1.1; c.beginPath(); c.arc(0, -50.5, 2.8, 0.15, Math.PI - 0.15); c.stroke();
    c.restore();

    c.fillStyle = '#cbd5e1'; c.strokeStyle = '#475569'; c.lineWidth = 1.4;
    c.fillRect(-38, -38, 56, 32); c.strokeRect(-38, -38, 56, 32);
    c.fillStyle = '#dc2626'; c.fillRect(-38, -45, 16, 13);
    c.fillStyle = '#ffffff'; c.fillRect(-35, -52, 4, 7); c.fillRect(-29, -51, 4, 6);
    c.fillStyle = '#facc15'; c.strokeStyle = '#ea580c'; c.lineWidth = 1.2;
    c.beginPath(); c.ellipse(-6, -22, 22, 13.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#c2410c'; c.font = '900 6.8px "Plus Jakarta Sans", sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('NIEVES', -6, -28);
    c.fillText('DON', -6, -21.5);
    c.fillText('JUANITO', -6, -15);
    c.fillStyle = '#1e293b'; c.strokeStyle = '#e2e8f0'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(-28, -5, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();
    c.beginPath(); c.arc(8, -5, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();

    c.fillStyle = '#ea580c'; c.strokeStyle = '#7c2d12'; c.lineWidth = 1.2;
    c.beginPath(); c.roundRect(22, -29, 20, 28, 3); c.fill(); c.stroke();
    c.fillStyle = '#94a3b8'; c.fillRect(22, -22, 20, 2.5); c.fillRect(22, -10, 20, 2.5);
    c.fillStyle = '#e2e8f0'; c.beginPath(); c.ellipse(32, -29, 9.5, 2.8, 0, 0, Math.PI * 2); c.fill();

    c.fillStyle = '#78350f'; c.fillRect(46, -28, 28, 28);
    c.fillStyle = '#0f172a'; c.fillRect(48, -26, 24, 21);
    c.fillStyle = '#84cc16'; c.beginPath(); c.arc(52, -20, 2.0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#ffffff'; c.beginPath(); c.arc(52, -11, 2.0, 0, Math.PI * 2); c.fill();
    c.font = '800 5.4px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle';
    c.fillStyle = '#fef08a'; c.fillText('LIMÓN', 55.5, -20);
    c.fillStyle = '#ffffff'; c.fillText('COCO', 55.5, -11);
    c.restore();

    // 8. FAR RIGHT (x = 905): LA PARROQUIA DE SAN MIGUEL ARCÁNGEL + NICE PALM + TWO GREEN PARROTS!
    c.save();
    c.translate(905, groundY);
    c.scale(0.92, 0.92);

    c.fillStyle = '#f8fafc'; c.strokeStyle = '#b91c1c'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(-50, -58, 16, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle = '#c83e32'; c.fillRect(-62, -58, 24, 14);
    c.fillStyle = '#f8fafc'; c.fillRect(-52, -77, 4, 4);

    c.fillStyle = '#eab308'; c.strokeStyle = '#9a3412'; c.lineWidth = 1.2;
    c.fillRect(-66, -46, 86, 46); c.strokeRect(-66, -46, 86, 46);
    c.fillStyle = '#c83e32';
    c.fillRect(-44, -62, 42, 62);
    c.beginPath(); c.moveTo(-44, -62); c.quadraticCurveTo(-23, -84, -2, -62); c.closePath(); c.fill();
    c.strokeStyle = '#fef3c7'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(-23, -76); c.lineTo(-23, -85); c.moveTo(-26, -82); c.lineTo(-20, -82); c.stroke();
    c.fillStyle = '#f8fafc';
    [-40, -34, -12, -6].forEach(cx => c.fillRect(cx, -58, 2.5, 58));
    c.fillStyle = '#451a03';
    c.beginPath(); c.roundRect(-31, -26, 16, 26, [8, 8, 0, 0]); c.fill();
    c.beginPath(); c.roundRect(-58, -20, 10, 20, [5, 5, 0, 0]); c.fill();
    c.beginPath(); c.roundRect(2, -20, 10, 20, [5, 5, 0, 0]); c.fill();
    c.fillStyle = '#78350f'; c.fillRect(-27, -52, 8, 12);

    c.fillStyle = '#facc15'; c.strokeStyle = '#b91c1c'; c.lineWidth = 1.3;
    c.fillRect(20, -118, 28, 118); c.strokeRect(20, -118, 28, 118);
    [-58, -86, -114].forEach(ly => {
      c.fillStyle = '#c83e32'; c.fillRect(17, ly, 34, 4);
      c.fillStyle = '#ffffff'; c.fillRect(18, ly + 4, 32, 2);
    });
    c.fillStyle = '#3b1d14';
    c.beginPath(); c.roundRect(27, -81, 14, 22, [7, 7, 0, 0]); c.fill();
    c.fillStyle = '#eab308';
    c.beginPath(); c.arc(34, -68, 4.2, Math.PI, 0); c.lineTo(39, -62); c.lineTo(29, -62); c.closePath(); c.fill();
    c.fillStyle = '#ffffff'; c.strokeStyle = '#9a3412'; c.lineWidth = 1.2;
    c.beginPath(); c.arc(34, -100, 7.5, 0, Math.PI * 2); c.fill(); c.stroke();
    c.strokeStyle = '#0f172a'; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(34, -100); c.lineTo(34, -105); c.moveTo(34, -100); c.lineTo(38, -99); c.stroke();
    c.fillStyle = '#c83e32';
    c.beginPath(); c.arc(34, -118, 11, Math.PI, 0); c.closePath(); c.fill();
    c.strokeStyle = '#fde68a'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(34, -129); c.lineTo(34, -140); c.moveTo(30, -136); c.lineTo(38, -136); c.stroke();

    const palmTop = drawNicePalm(c, 60, 0, 66, time, 1.4);
    drawPericoVerde(c, palmTop.topX - 15, palmTop.topY - 12, time, 0.94, 1, 0);
    drawPericoVerde(c, palmTop.topX + 15, palmTop.topY - 14, time, 0.94, -1, 1.7);
    c.restore();

    // 9. Sidewalk Strip & Golden Ground Line (extended edge-to-edge!)
    c.fillStyle = '#e7d5b2'; c.fillRect(-1200, groundY - 3, W + 2400, 6);
    c.fillStyle = '#d4a359'; c.fillRect(-1200, groundY + 3, W + 2400, 4);

    // 10. UNDERGROUND CROSS-SECTION (Canonical 1000x580 coords -> NEVER distorts!)
    const soilG = c.createLinearGradient(0, groundY + 6, 0, H + 120);
    soilG.addColorStop(0.00, '#8f522c');
    soilG.addColorStop(0.24, '#6e3a1c');
    soilG.addColorStop(0.60, '#4a2410');
    soilG.addColorStop(1.00, '#2a1207');
    c.fillStyle = soilG; c.fillRect(-1200, groundY + 6, W + 2400, H - groundY + 900);

    c.fillStyle = 'rgba(28, 12, 4, 0.24)';
    c.fillRect(-1200, 360, W + 2400, 14);
    c.fillRect(-1200, 470, W + 2400, 18);
    c.fillStyle = 'rgba(214, 178, 138, 0.14)';
    for (let p = 0; p < 18; p++) {
      c.beginPath(); c.ellipse((p * 67 + 22) % W, 290 + ((p * 41) % 250), 5 + (p % 4), 3, 0.2, 0, Math.PI * 2); c.fill();
    }

    const tunY = 340, tunH = 212, shaftL = 104, shaftR = 860;
    const cavG = c.createLinearGradient(0, tunY, 0, tunY + tunH);
    cavG.addColorStop(0, '#180c06'); cavG.addColorStop(0.5, '#261209'); cavG.addColorStop(1, '#140804');
    c.fillStyle = cavG;
    c.beginPath(); c.roundRect(shaftL, tunY + 14, shaftR - shaftL, tunH, 16); c.fill();
    c.strokeStyle = 'rgba(168, 138, 108, 0.18)'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(shaftL, tunY + 14, shaftR - shaftL, tunH, 16); c.stroke();

    c.fillStyle = '#5c3317'; c.strokeStyle = '#291508'; c.lineWidth = 1.2;
    [220, 460, 700].forEach(bx => {
      c.fillRect(bx - 5, tunY + 14, 10, tunH);
      c.strokeRect(bx - 5, tunY + 14, 10, tunH);
    });
    c.fillRect(shaftL + 10, tunY + 14, shaftR - shaftL - 20, 8);

    c.fillStyle = 'rgba(20, 9, 4, 0.88)';
    c.fillRect(shaftL, groundY + 6, 26, tunY - groundY + 26);
    c.strokeStyle = '#9ca3af'; c.lineWidth = 3.2;
    c.strokeRect(shaftL, groundY + 6, 26, tunY - groundY + 24);
    c.strokeStyle = '#cbd5e1'; c.lineWidth = 1.8;
    for (let ly = groundY + 14; ly < tunY + 24; ly += 10) {
      c.beginPath(); c.moveTo(shaftL + 5, ly); c.lineTo(shaftL + 21, ly); c.stroke();
    }

    [340, 588].forEach((ax, idx) => {
      const aw = 132, ah = 50, ay = tunY + 2;
      c.fillStyle = '#78716c'; c.strokeStyle = '#292524'; c.lineWidth = 1.4;
      c.fillRect(ax - aw * 0.5, ay, aw, ah); c.strokeRect(ax - aw * 0.5, ay, aw, ah);
      c.strokeStyle = 'rgba(28, 25, 23, 0.55)'; c.lineWidth = 1;
      for (let by = ay + 10; by < ay + ah; by += 10) {
        c.beginPath(); c.moveTo(ax - aw * 0.5, by); c.lineTo(ax + aw * 0.5, by); c.stroke();
      }
      c.fillStyle = '#120905';
      c.beginPath(); c.roundRect(ax - 19, ay + 12, 38, ah - 11, [19, 19, 0, 0]); c.fill();
      c.strokeStyle = '#d6d3d1'; c.lineWidth = 2.4;
      c.beginPath(); c.arc(ax, ay + 31, 19, Math.PI, 0); c.stroke();
      c.fillStyle = '#a8a29e'; c.fillRect(ax - 4, ay + 8, 8, 7);
      const lx = ax + (idx === 0 ? -aw * 0.36 : aw * 0.36), ly = ay + 24;
      const sG = c.createRadialGradient(lx, ly, 1, lx, ly, 20 + Math.sin(time * 5 + idx) * 2);
      sG.addColorStop(0, 'rgba(255, 232, 148, 0.72)'); sG.addColorStop(1, 'rgba(251, 191, 36, 0)');
      c.fillStyle = sG; c.beginPath(); c.arc(lx, ly, 22, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#fef08a'; c.beginPath(); c.arc(lx, ly, 2.5, 0, Math.PI * 2); c.fill();
    });

    const exitX = shaftR - 6, exitW = 132;
    c.save();
    c.fillStyle = '#160b06';
    c.beginPath();
    c.moveTo(exitX - 10, tunY + tunH - 8);
    c.lineTo(exitX + exitW * 0.35, tunY + 12);
    c.quadraticCurveTo(exitX + exitW * 0.72, groundY + 10, exitX + exitW, tunY + 28);
    c.lineTo(exitX + exitW, tunY + tunH - 8);
    c.closePath(); c.fill();
    c.strokeStyle = '#a8a29e'; c.lineWidth = 4.5;
    c.beginPath();
    c.moveTo(exitX + exitW * 0.20, tunY + 24);
    c.quadraticCurveTo(exitX + exitW * 0.65, groundY + 6, exitX + exitW * 0.98, tunY + 34);
    c.stroke();
    for (let st = 0; st < 6; st++) {
      const sx = exitX - 4 + st * 15;
      const sy = tunY + tunH - 12 - st * 12;
      c.fillStyle = st % 2 === 0 ? '#a8a29e' : '#78716c';
      c.fillRect(sx, sy, 22, 6);
      c.fillStyle = '#292524'; c.fillRect(sx, sy + 6, 22, 2);
    }
    const lanX = exitX + exitW * 0.62, lanY = groundY + 34;
    const lanSway = Math.sin(time * 2.4) * 2.5;
    const lanR = 26 + parroquiaGlow * 36 + Math.sin(time * 5) * 3;
    const lanG = c.createRadialGradient(lanX + lanSway, lanY + 6, 2, lanX + lanSway, lanY + 6, lanR);
    lanG.addColorStop(0, `rgba(255, 245, 190, ${(0.82 + parroquiaGlow * 0.18).toFixed(2)})`);
    lanG.addColorStop(0.45, `rgba(251, 191, 36, ${(0.34 + parroquiaGlow * 0.35).toFixed(2)})`);
    lanG.addColorStop(1, 'rgba(251, 191, 36, 0)');
    c.fillStyle = lanG; c.beginPath(); c.arc(lanX + lanSway, lanY + 6, lanR, 0, Math.PI * 2); c.fill();
    c.strokeStyle = '#1e293b'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(lanX, groundY + 18); c.lineTo(lanX + lanSway, lanY); c.stroke();
    c.fillStyle = '#fef08a'; c.strokeStyle = '#78350f'; c.lineWidth = 1.1;
    c.beginPath(); c.roundRect(lanX + lanSway - 4, lanY, 8, 11, 2); c.fill(); c.stroke();
    c.restore();

    c.strokeStyle = '#3f1e0e'; c.lineWidth = 2.4; c.lineCap = 'round';
    [260, 435, 685].forEach((rx, idx) => {
      c.beginPath();
      c.moveTo(rx, groundY + 6); c.quadraticCurveTo(rx - 14, groundY + 24, rx - 30, groundY + 32);
      c.moveTo(rx, groundY + 6); c.quadraticCurveTo(rx + 12, groundY + 22, rx + 26, groundY + 34);
      c.moveTo(rx - 8, groundY + 16); c.lineTo(rx - 6, groundY + 36 + (idx % 2) * 8);
      c.stroke();
    });

    // Stone winch platform centered on the underground rim (x=500, y=282)
    const winchX = 500, winchY = 282;
    c.fillStyle = '#57534e'; c.strokeStyle = '#ebd08c'; c.lineWidth = 1.4;
    c.beginPath(); c.roundRect(winchX - 30, winchY - 6, 60, 11, 5); c.fill(); c.stroke();

    c.save();
    const hlG = c.createRadialGradient(winchX + 12, winchY - 6, 2, winchX + 12, winchY + 28, 60);
    hlG.addColorStop(0, 'rgba(255, 245, 185, 0.36)'); hlG.addColorStop(1, 'rgba(255, 245, 185, 0)');
    c.fillStyle = hlG; c.beginPath(); c.arc(winchX + 12, winchY + 20, 60, 0, Math.PI * 2); c.fill();
    drawDino(c, selectedDino, winchX - 6, winchY + 2, { scale: 0.70, legPhase: time * 4 });
    c.fillStyle = '#d97706'; c.strokeStyle = '#fef08a'; c.lineWidth = 1.8;
    c.beginPath(); c.arc(winchX, winchY + 8, 8.2, 0, Math.PI * 2); c.fill(); c.stroke();
    c.fillStyle = '#fffbeb'; c.beginPath(); c.arc(winchX, winchY + 8, 2.4, 0, Math.PI * 2); c.fill();
    c.restore();

    return { groundY, winchX, winchY: winchY + 8 };
  }

  function drawAbueloRelic(c, kind, x, y, time, scale = 1, caught = false) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.lineCap = 'round'; c.lineJoin = 'round';

    if (kind !== 'bug' && !caught) {
      const gl = 0.25 + 0.55 * Math.sin(time * 4.5 + x * 0.08);
      const rg = c.createRadialGradient(0, 0, 2, 0, 0, 24);
      rg.addColorStop(0, `rgba(255, 232, 138, ${(gl * 0.48).toFixed(2)})`);
      rg.addColorStop(1, 'rgba(255, 232, 138, 0)');
      c.fillStyle = rg; c.beginPath(); c.arc(0, 0, 24, 0, Math.PI * 2); c.fill();
    }

    if (kind === 'viking') {
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#78350f'; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(-12, -4); c.quadraticCurveTo(-24, -10, -21, -20); c.quadraticCurveTo(-15, -14, -10, -10); c.closePath(); c.fill(); c.stroke();
      c.beginPath(); c.moveTo(12, -4); c.quadraticCurveTo(24, -10, 21, -20); c.quadraticCurveTo(15, -14, 10, -10); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#94a3b8'; c.strokeStyle = '#e2e8f0'; c.lineWidth = 1.5;
      c.beginPath(); c.arc(0, 0, 14, Math.PI, 0); c.lineTo(14, 8); c.lineTo(-14, 8); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#d97706'; c.fillRect(-14, 2, 28, 4); c.fillRect(-2, -14, 4, 22);
      c.fillStyle = '#1e293b'; c.fillRect(-9, 6, 6, 4); c.fillRect(3, 6, 6, 4);
    } else if (kind === 'brujula') {
      // Antique brass compass (brújula) — simple, recognizable, iconic!
      c.fillStyle = '#d97706'; c.strokeStyle = '#fef08a'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, 0, 14.5, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#78350f'; c.lineWidth = 1.1;
      c.beginPath(); c.arc(0, 0, 10.8, 0, Math.PI * 2); c.fill(); c.stroke();
      // Compass rose needle
      c.fillStyle = '#dc2626';
      c.beginPath(); c.moveTo(0, -8.5); c.lineTo(3.2, 0); c.lineTo(-3.2, 0); c.closePath(); c.fill();
      c.fillStyle = '#1e293b';
      c.beginPath(); c.moveTo(0, 8.5); c.lineTo(3.2, 0); c.lineTo(-3.2, 0); c.closePath(); c.fill();
      c.fillStyle = '#fbbf24'; c.beginPath(); c.arc(0, 0, 2.1, 0, Math.PI * 2); c.fill();
    } else if (kind === 'sword') {
      c.rotate(-0.55);
      c.fillStyle = '#e2e8f0'; c.strokeStyle = '#94a3b8'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(-20, 0); c.lineTo(14, -4.5); c.lineTo(22, 0); c.lineTo(14, 4.5); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#facc15'; c.strokeStyle = '#92400e'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(-14, -11, 5, 22, 2); c.fill(); c.stroke();
      c.fillStyle = '#78350f'; c.fillRect(-23, -2.5, 9, 5);
      c.fillStyle = '#ef4444'; c.beginPath(); c.arc(-24, 0, 3.2, 0, Math.PI * 2); c.fill();
    } else if (kind === 'rifle') {
      c.rotate(-0.12);
      c.fillStyle = '#9a4f2b'; c.strokeStyle = '#451a03'; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(-24, 5); c.lineTo(-10, -2); c.lineTo(8, -2); c.lineTo(6, 3); c.lineTo(-12, 4); c.lineTo(-22, 9); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#cbd5e1'; c.strokeStyle = '#475569'; c.lineWidth = 1.1;
      c.fillRect(-8, -5.5, 32, 3.8); c.strokeRect(-8, -5.5, 32, 3.8);
      c.fillStyle = '#facc15'; c.fillRect(-10, -5, 4, 6);
    } else if (kind === 'cannon') {
      c.fillStyle = '#44403c'; c.strokeStyle = '#d6d3d1'; c.lineWidth = 1.4;
      c.beginPath(); c.moveTo(-22, -6); c.lineTo(22, -10); c.lineTo(22, 4); c.lineTo(-22, 2); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#eab308';
      c.fillRect(-16, -7, 4, 10); c.fillRect(2, -9, 4, 12); c.fillRect(18, -11, 4, 16);
      c.fillStyle = '#78350f'; c.strokeStyle = '#fde68a'; c.lineWidth = 1.8;
      c.beginPath(); c.arc(-4, 7, 10, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#facc15'; c.beginPath(); c.arc(-4, 7, 3, 0, Math.PI * 2); c.fill();
    } else if (kind === 'chest') {
      c.fillStyle = '#92400e'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.8;
      c.beginPath(); c.roundRect(-18, -11, 36, 24, 4); c.fill(); c.stroke();
      c.fillStyle = '#b45309'; c.beginPath(); c.roundRect(-18, -14, 36, 10, [6, 6, 1, 1]); c.fill(); c.stroke();
      c.fillStyle = '#facc15';
      c.fillRect(-12, -14, 4, 27); c.fillRect(8, -14, 4, 27);
      c.beginPath(); c.roundRect(-4.5, -5, 9, 8, 2); c.fill();
      c.fillStyle = '#451a03'; c.beginPath(); c.arc(0, -1, 1.6, 0, Math.PI * 2); c.fill();
    } else if (kind === 'gem') {
      c.fillStyle = '#fde047'; c.strokeStyle = '#fffbeb'; c.lineWidth = 1.4;
      c.shadowColor = '#ffd87a'; c.shadowBlur = 12;
      c.beginPath(); c.moveTo(0, -14); c.lineTo(10, -2); c.lineTo(0, 14); c.lineTo(-10, -2); c.closePath(); c.fill(); c.stroke();
      c.shadowBlur = 0;
      c.fillStyle = '#ffffff'; c.globalAlpha = 0.72;
      c.beginPath(); c.moveTo(0, -11); c.lineTo(4, -2); c.lineTo(0, 3); c.lineTo(-4, -2); c.closePath(); c.fill();
      c.globalAlpha = 1;
    } else if (kind === 'bone') {
      c.rotate(0.28);
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#a8a29e'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(-11, -3, 22, 6, 2); c.fill(); c.stroke();
      [[-11, -3], [-11, 3], [11, -3], [11, 3]].forEach(([bx, by]) => {
        c.beginPath(); c.arc(bx, by, 3.6, 0, Math.PI * 2); c.fill(); c.stroke();
      });
    } else if (kind === 'tamal_boost') {
      // Unmistakable TAMAL JAROCHO wrapped in folded green banana leaf (+14s + turbo)
      c.fillStyle = 'rgba(132, 204, 22, 0.24)'; c.strokeStyle = '#a3e635'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, 0, 18.5, 0, Math.PI * 2); c.fill(); c.stroke();
      c.save(); c.rotate(-0.18);
      const lfG = c.createLinearGradient(-14, -9, 14, 9);
      lfG.addColorStop(0, '#65a30d'); lfG.addColorStop(0.5, '#4d7c0f'); lfG.addColorStop(1, '#365314');
      c.fillStyle = lfG; c.strokeStyle = '#1a2e05'; c.lineWidth = 1.3;
      c.beginPath(); c.roundRect(-14, -8.5, 28, 17, 2.5); c.fill(); c.stroke();
      c.fillStyle = '#3f6212';
      c.beginPath(); c.moveTo(-14, -8.5); c.lineTo(14, -1.5); c.lineTo(14, 8.5); c.lineTo(-14, 3); c.closePath(); c.fill();
      c.strokeStyle = 'rgba(217, 249, 157, 0.52)'; c.lineWidth = 0.85;
      [-4.5, -1, 2.5, 5.5].forEach(ry => { c.beginPath(); c.moveTo(-12, ry); c.lineTo(12, ry); c.stroke(); });
      c.fillStyle = 'rgba(255, 255, 255, 0.22)';
      c.beginPath(); c.ellipse(-3, -4, 7, 1.8, -0.1, 0, Math.PI * 2); c.fill();
      c.restore();
      c.fillStyle = '#bef264'; c.font = '800 7px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center';
      c.fillText('+14s', 0, -21);
    } else if (kind === 'reloj_tiempo') {
      // Golden hourglass / pocket clock (+10s time boost!)
      c.fillStyle = 'rgba(250, 204, 21, 0.22)'; c.strokeStyle = '#fde047'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, 0, 17.5, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fef3c7'; c.strokeStyle = '#b45309'; c.lineWidth = 1.3;
      c.beginPath(); c.arc(0, 1, 10.5, 0, Math.PI * 2); c.fill(); c.stroke();
      c.strokeStyle = '#78350f'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(0, 1); c.lineTo(0, -5.5); c.moveTo(0, 1); c.lineTo(5.5, 2.5); c.stroke();
      c.fillStyle = '#fde047'; c.font = '800 7px "Plus Jakarta Sans", sans-serif'; c.textAlign = 'center';
      c.fillText('+10s', 0, -20);
    } else if (kind === 'nieve_limon' || kind === 'nieve_coco') {
      // Unmistakable artisanal NIEVES DE LIMÓN (bright lime scoop + lime wedge!) & COCO!
      const isLimon = kind === 'nieve_limon';
      c.fillStyle = isLimon ? 'rgba(132, 204, 22, 0.22)' : 'rgba(224, 242, 254, 0.22)';
      c.strokeStyle = isLimon ? '#a3e635' : '#e0f2fe'; c.lineWidth = 1.6;
      c.beginPath(); c.arc(0, 0, 17.5, 0, Math.PI * 2); c.fill(); c.stroke();
      // Little tiny plastic tasting spoon peeking out
      c.strokeStyle = '#fde047'; c.lineWidth = 2.0;
      c.beginPath(); c.moveTo(-3, -5); c.lineTo(-9, -13); c.stroke();
      // Fluffy double-scoop artisanal nieve!
      c.fillStyle = isLimon ? '#84cc16' : '#f8fafc';
      c.strokeStyle = isLimon ? '#365314' : '#94a3b8'; c.lineWidth = 1.0;
      c.beginPath(); c.arc(0, -3.5, 8.2, Math.PI, 0); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = isLimon ? '#bef264' : '#ffffff';
      c.beginPath(); c.arc(-2.5, -6, 2.8, 0, Math.PI * 2); c.fill();
      // Crisp fresh green lime wedge perched on the rim for Nieve de Limón!
      if (isLimon) {
        c.fillStyle = '#15803d';
        c.beginPath(); c.arc(7.5, -5, 4.6, -Math.PI * 0.4, Math.PI * 0.6); c.closePath(); c.fill();
        c.fillStyle = '#d9f99d';
        c.beginPath(); c.arc(7.2, -5, 3.3, -Math.PI * 0.4, Math.PI * 0.6); c.closePath(); c.fill();
      }
      // Classic striped paper nieve cup ("vasito")
      c.fillStyle = '#ffffff'; c.strokeStyle = '#475569'; c.lineWidth = 1.1;
      c.beginPath(); c.moveTo(-8.5, -2.5); c.lineTo(8.5, -2.5); c.lineTo(6, 10.5); c.lineTo(-6, 10.5); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = isLimon ? '#65a30d' : '#38bdf8';
      c.fillRect(-7.5, 2, 15, 2.8);
    } else {
      c.fillStyle = 'rgba(244, 63, 94, 0.22)'; c.strokeStyle = '#fb7185'; c.lineWidth = 1.4;
      c.beginPath(); c.arc(0, 0, 15, 0, Math.PI * 2); c.fill(); c.stroke();
      const wig = Math.sin(time * 16) * 2;
      c.strokeStyle = '#fef08a'; c.lineWidth = 1.4;
      [-7, 0, 7].forEach(lx => {
        c.beginPath(); c.moveTo(lx, 2); c.lineTo(lx - 3, 9 + wig); c.moveTo(lx, -2); c.lineTo(lx + 3, -9 - wig); c.stroke();
      });
      c.fillStyle = '#7c2d12'; c.strokeStyle = '#fdba74'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(0, 0, 10, 6, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fef08a'; c.beginPath(); c.arc(6, -2, 1.5, 0, Math.PI * 2); c.arc(6, 2, 1.5, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  function drawAbueloHook(c, ox, oy, hx, hy, angle, openAmt = 1, turbo = false) {
    c.save();
    c.strokeStyle = turbo ? '#67e8f9' : '#ffd87a';
    c.lineWidth = turbo ? 3.2 : 2.5;
    c.shadowColor = turbo ? '#38bdf8' : '#ffd87a'; c.shadowBlur = turbo ? 12 : 6;
    c.beginPath(); c.moveTo(ox, oy); c.lineTo(hx, hy); c.stroke();
    c.shadowBlur = 0;

    c.translate(hx, hy);
    c.rotate(angle - Math.PI * 0.5);
    c.fillStyle = '#d97706'; c.strokeStyle = '#fffbeb'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(0, 0, 5.5, 0, Math.PI * 2); c.fill(); c.stroke();
    const spread = 0.25 + openAmt * 0.42;
    [-1, 1].forEach(dir => {
      c.save();
      c.rotate(dir * spread);
      c.strokeStyle = turbo ? '#a5f3fc' : '#ffd87a'; c.lineWidth = 3.0; c.lineCap = 'round';
      c.beginPath(); c.moveTo(0, 3); c.quadraticCurveTo(dir * 12, 10, dir * 5, 19); c.stroke();
      c.restore();
    });
    c.restore();
  }

  window.ARCADE_ART = {
    DINO_IDS,
    DINO_PAL,
    SKY_THEMES,
    dinoSvg,
    drawDino,
    drawDinoShip,
    drawAxolotl,
    drawKartRacer,
    drawHorizonBackdrop,
    drawSpaceBackdrop,
    drawMexicoSkyAndHills,
    drawRoadsideProp,
    drawBlackHole,
    drawObstacle,
    drawStar,
    drawPinata,
    drawMexItem,
    drawFumarola,
    drawIllustratedPlanet,
    drawSpiralGalaxy,
    drawOrizabaVector,
    drawOrbitalCosmicBackdrop,
    drawPinataPlazaBackdrop,
    drawCriKriStatue,
    drawBreakablePinata,
    drawAxolotlTeacher,
    drawExamClassroomBackdrop,
    drawExamClassroomDesks,
    drawObsidianVolcanoBackdrop,
    drawObsidianShell,
    drawMeteor,
    drawAbueloBackdrop,
    drawAbueloRelic,
    drawAbueloHook
  };
})();
