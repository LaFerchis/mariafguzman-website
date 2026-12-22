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

  // MODE 01 BACKDROP: Orizaba Sunset / Cosmic Night / Festival Dawn
  function drawHorizonBackdrop(c, W, H, themeIdx, time, scrollX = 0) {
    const th = SKY_THEMES[themeIdx % SKY_THEMES.length];
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, th.top); g.addColorStop(0.55, th.mid); g.addColorStop(1, th.bot);
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    for (const st of BG_STARS) {
      if (st.ny > 0.70) continue;
      const tw = 0.35 + 0.65 * Math.sin(time * 2.0 + st.p);
      c.globalAlpha = (th.sun === 'sunset' ? 0.52 : 0.88) * tw;
      c.fillStyle = st.c; c.beginPath(); c.arc(st.nx * W, st.ny * H, st.r, 0, Math.PI * 2); c.fill();
    }
    c.globalAlpha = 1;

    const cx = W * 0.78, cy = H * 0.25;
    if (th.sun === 'moon') {
      c.save();
      c.fillStyle = '#fff3d1'; c.shadowColor = '#ffd87a'; c.shadowBlur = 24;
      c.beginPath(); c.arc(cx, cy, 22, 0, Math.PI * 2); c.fill();
      c.shadowBlur = 0; c.fillStyle = th.top;
      c.beginPath(); c.arc(cx + 8, cy - 5, 19, 0, Math.PI * 2); c.fill();
      c.restore();
    } else {
      const sg = c.createRadialGradient(cx, cy + 18, 6, cx, cy + 18, 68);
      sg.addColorStop(0, th.sun === 'sunset' ? '#ffe08a' : '#a5f3fc');
      sg.addColorStop(0.45, th.sun === 'sunset' ? 'rgba(251,146,60,0.45)' : 'rgba(192,132,252,0.35)');
      sg.addColorStop(1, 'rgba(251,146,60,0)');
      c.fillStyle = sg; c.beginPath(); c.arc(cx, cy + 18, 68, 0, Math.PI * 2); c.fill();
    }

    const baseLine = H * 0.78;
    const pSlow = (scrollX * 0.08) % (W + 260);
    c.save();
    c.fillStyle = th.hillA;
    c.beginPath(); c.moveTo(0, baseLine);
    const peakX = W * 0.65 - (pSlow * 0.25);
    c.lineTo(peakX - 190, baseLine);
    c.quadraticCurveTo(peakX - 65, baseLine - 58, peakX, baseLine - 118);
    c.quadraticCurveTo(peakX + 65, baseLine - 58, peakX + 190, baseLine);
    c.lineTo(W, baseLine); c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    c.fillStyle = 'rgba(255, 250, 244, 0.62)';
    c.beginPath();
    c.moveTo(peakX, baseLine - 118); c.lineTo(peakX - 30, baseLine - 86);
    c.lineTo(peakX - 10, baseLine - 91); c.lineTo(peakX + 4, baseLine - 82); c.lineTo(peakX + 28, baseLine - 88);
    c.closePath(); c.fill();

    c.fillStyle = th.hillB;
    c.beginPath(); c.moveTo(0, baseLine);
    for (let x = 0; x <= W + 60; x += 60) c.lineTo(x, baseLine - 18 - Math.sin((x + scrollX * 0.14) * 0.012) * 16);
    c.lineTo(W, H); c.lineTo(0, H); c.closePath(); c.fill();
    c.restore();

    if (th.papel) drawPapelPicado(c, W, time, scrollX, 44);
    return th;
  }

  // MODE 02 BACKDROP: DEEP OUTER SPACE (Planets, Ringed Saturn, Cratered Moon, Warp Stars!)
  function drawSpaceBackdrop(c, W, H, time) {
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#020410'); g.addColorStop(0.5, '#090d28'); g.addColorStop(1, '#150c2e');
    c.fillStyle = g; c.fillRect(0, 0, W, H);

    // Glowing space nebulae clouds
    const n1 = c.createRadialGradient(W * 0.22, H * 0.30, 12, W * 0.22, H * 0.30, W * 0.38);
    n1.addColorStop(0, 'rgba(168, 85, 247, 0.24)'); n1.addColorStop(0.55, 'rgba(56, 189, 248, 0.10)'); n1.addColorStop(1, 'transparent');
    c.fillStyle = n1; c.fillRect(0, 0, W, H);

    const n2 = c.createRadialGradient(W * 0.78, H * 0.65, 10, W * 0.78, H * 0.65, W * 0.34);
    n2.addColorStop(0, 'rgba(236, 72, 153, 0.18)'); n2.addColorStop(0.55, 'rgba(99, 102, 241, 0.09)'); n2.addColorStop(1, 'transparent');
    c.fillStyle = n2; c.fillRect(0, 0, W, H);

    // Vertically scrolling starfield (giving true spaceship warp speed!)
    for (const st of BG_STARS) {
      const sy = ((st.ny * H) + time * 48 * st.spd) % H;
      const sx = st.nx * W;
      c.globalAlpha = 0.45 + 0.55 * Math.sin(time * 3 + st.p);
      c.fillStyle = st.c;
      c.fillRect(sx, sy, st.r * 1.1, st.r * (1.2 + st.spd * 2.2));
    }
    c.globalAlpha = 1;

    // 1. Giant Ringed Planet drifting slowly top-left
    const px = W * 0.17, py = ((H * 0.26 + time * 5) % (H + 140)) - 70;
    c.save(); c.translate(px, py);
    // Back ring
    c.strokeStyle = 'rgba(253, 224, 71, 0.52)'; c.lineWidth = 4.5;
    c.beginPath(); c.ellipse(0, 0, 56, 15, -0.26, Math.PI, Math.PI * 2); c.stroke();
    // Planet sphere
    const pg = c.createRadialGradient(-10, -10, 4, 0, 0, 32);
    pg.addColorStop(0, '#fde68a'); pg.addColorStop(0.5, '#f59e0b'); pg.addColorStop(1, '#451a03');
    c.fillStyle = pg; c.beginPath(); c.arc(0, 0, 30, 0, Math.PI * 2); c.fill();
    // Front ring
    c.strokeStyle = 'rgba(255, 243, 199, 0.78)'; c.lineWidth = 4.5;
    c.beginPath(); c.ellipse(0, 0, 56, 15, -0.26, 0, Math.PI); c.stroke();
    c.restore();

    // 2. Cratered Silver Moon top-right
    const mx = W * 0.84, my = ((H * 0.32 + time * 3.2) % (H + 120)) - 60;
    c.save(); c.translate(mx, my);
    const mg = c.createRadialGradient(-8, -8, 3, 0, 0, 26);
    mg.addColorStop(0, '#f8fafc'); mg.addColorStop(0.65, '#94a3b8'); mg.addColorStop(1, '#1e293b');
    c.fillStyle = mg; c.beginPath(); c.arc(0, 0, 24, 0, Math.PI * 2); c.fill();
    c.fillStyle = 'rgba(30, 41, 59, 0.35)';
    c.beginPath(); c.arc(-7, -4, 4.5, 0, Math.PI * 2); c.arc(6, 5, 6, 0, Math.PI * 2); c.arc(3, -10, 3, 0, Math.PI * 2); c.fill();
    c.restore();

    // 3. Distant Turquoise Ice Planet lower-left
    const bx = W * 0.72, by = ((H * 0.78 + time * 2.2) % (H + 100)) - 50;
    c.save(); c.translate(bx, by);
    const bg = c.createRadialGradient(-5, -5, 2, 0, 0, 17);
    bg.addColorStop(0, '#67e8f9'); bg.addColorStop(0.6, '#0284c7'); bg.addColorStop(1, '#082f49');
    c.fillStyle = bg; c.beginPath(); c.arc(0, 0, 16, 0, Math.PI * 2); c.fill();
    c.restore();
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
      c.fillStyle = '#d97706'; c.strokeStyle = '#dc2626'; c.lineWidth = 2.4;
      c.beginPath(); c.roundRect(-17, -13, 34, 26, 4); c.fill(); c.stroke();
      c.strokeStyle = '#1c1917'; c.lineWidth = 2.0;
      c.beginPath();
      c.moveTo(-12, -9); c.quadraticCurveTo(-5, -3, -12, 3);
      c.moveTo(12, -9);  c.quadraticCurveTo(5, -3, 12, 3);
      c.moveTo(-4, -9);  c.lineTo(4, -9); c.moveTo(-5, 6); c.lineTo(5, 6); c.stroke();
      c.fillStyle = '#fef3c7'; c.beginPath(); c.arc(0, -1, 5.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#1c1917'; c.beginPath(); c.arc(-2, -2, 1.1, 0, Math.PI * 2); c.arc(2, -2, 1.1, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#dc2626'; c.beginPath(); c.arc(0, 0.8, 1.2, 0, Math.PI * 2); c.fill();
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
      c.fillStyle = '#f8fafc'; c.strokeStyle = '#fb7185'; c.lineWidth = 1.5;
      c.beginPath(); c.ellipse(0, 2, 16, 10, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      c.fillStyle = '#fde68a'; c.strokeStyle = '#d97706'; c.lineWidth = 1.1;
      c.beginPath(); c.ellipse(0, -1, 11, 5.5, 0, 0, Math.PI * 2); c.fill(); c.stroke();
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
    } else {
      // AJOLOTE CÓSMICO!
      drawAxolotl(c, 0, 0, 0, 0.85);
    }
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
    drawMexItem
  };
})();
