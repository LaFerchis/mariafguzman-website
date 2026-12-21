/* =========================================================================
   ACADEMIC REX ARCADE — Color Arcade Edition Engine (v57)
   - ZERO duplicate identifiers (stageW / stageH vs horizon / nebula)
   - Live animated Mario-Party-style interactive preview in idle state!
   - 5 Colored Dinosaurs ALL w/ mortarboards (Ptero silver+indigo, Narraptor 2 claws)
   - 8 Illustrated Colorful Obstacles (NO Tetris in game.html!)
   - Codex backdrop, Glowing Inkwells (+35), Matilda & Hana cameos (+50)
   - 7-Question Shuffled End-of-Run Bonus Trivia (+60 PTS, "Girls play too.")
   - Final Stage Victory-inspired Synthwave Arcade Music + Crisp Built-in SFX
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

  function bootGame() {
    // Boot living starry index sky behind game.html!
    if (window.SITE_SKY && window.SITE_SKY.start) {
      window.SITE_SKY.start();
    }

    const DINO_IDS = ['rex', 'ptero', 'biblio', 'glosa', 'narraptor'];

    const DINO_PAL = {
      rex:       { body: '#6ee7b7', fill: 'rgba(52,211,153,0.36)',  accent: '#fef3c7', cap: '#ffd87a', tassel: '#ff8fa3' },
      ptero:     { body: '#e2e8f0', fill: 'rgba(203,213,225,0.36)', wing: '#818cf8', wingFill: 'rgba(99,102,241,0.44)', cap: '#ffd87a', tassel: '#ff8fa3' },
      biblio:    { body: '#7dd3fc', fill: 'rgba(56,189,248,0.36)',  accent: '#a7f3d0', cap: '#ffd87a', tassel: '#ff8fa3' },
      glosa:     { body: '#fda4af', fill: 'rgba(251,113,133,0.36)', accent: '#ffd87a', cap: '#ffd87a', tassel: '#67e8f9' },
      narraptor: { body: '#fdba74', fill: 'rgba(251,146,60,0.36)',  accent: '#fffbeb', cap: '#ffd87a', tassel: '#ff8fa3' }
    };

    const GCOPY = {
      en: {
        pageTitle: 'Academic Rex Arcade — María F. Guzmán',
        backHome: '← Home',
        eyebrow: 'Interactive Universe · Color Arcade Edition',
        title: 'Academic Rex Arcade',
        modeHorizonTitle: 'Event Horizon Escape',
        modeHorizonSub: 'Classic runner outrunning the black hole',
        modeNebulaTitle: 'Nebula Jump',
        modeNebulaSub: 'Vertical climb through the cosmic codex',
        startBtn: 'Play ▸',
        preview1Label: 'LIVE PREVIEW · 01 EVENT HORIZON ESCAPE',
        preview2Label: 'LIVE PREVIEW · 02 NEBULA JUMP',
        mode1Avoid: 'Jump books, volcanoes, Quetzalcóatl, CRT & 404',
        mode2Avoid: 'Dodge cracked ledges & bounce on gold pads',
        guideCollect: 'Inkwells +35 & Matilda/Hana +50',
        mode1Trick: 'Near black hole rim = ×3 PTS',
        mode2Trick: 'Pass golden Top 10 lines to climb',
        mode1Hint: 'Space / ↑: Jump & Double Jump · ↓: Duck',
        mode2Hint: '← → / A D / Drag: Move · Space: Air Boost',
        ptsLabel: 'PTS',
        saveScoreBtn: 'Save Record',
        retryBtn: 'Rematch ↻',
        switchModeBtn: 'Try Other Mode →',
        discTag: '✦ From the Archive',
        triviaTag: '✦ Bonus Trivia (+60 PTS)',
        skipTrivia: 'Skip',
        triviaCorrect: '✦ Correct! +60 PTS added to your run.',
        triviaWrong: 'Not quite — still ready to save or rematch!',
        touchDuck: '↓ Duck / Slam',
        touchJump: '↑ Jump / Glide',
        touchLeft: '← Left',
        touchRight: 'Right →',
        hallKicker: 'Hall of Fame · Top 10',
        hallFootnote: 'Beat any score to claim your spot on the cosmic record board.',
        footerCredit: '© 2027 María F. Guzmán · Academic Rex Arcade',
        footerContact: 'Contact',
        nickPlaceholder: 'Your nickname...',
        goHorizonKicker: 'Pulled into the Event Horizon',
        goNebulaKicker: 'Drifted Below the Nebula',
        nextRival: (rank, name, sc) => `✦ Next rival #${rank}: ${name} (${sc})`,
        leadingRival: '✦ You hold the #1 crown!',
        nudgeAway: (diff, name, rank) => `Only ${diff} pts from passing ${name} (#${rank})!`,
        nudgeNewKing: '✦ NEW #1 RECORD! Save your nickname.',
        nudgeTop10: '✦ Top 10 score! Save your nickname.',
        savedOk: (rank) => rank ? `✦ Saved at #${rank}!` : '✦ Record saved!',
        savedLocal: '✦ Saved locally (connect Upstash Redis in Vercel for Global).',
        worlds: ['Research Conservatory', 'Literary Wing', 'Digital Culture Hub'],
        horizonZone: '×3 HORIZON',
        shieldLabel: '✦ SHIELD',
        overtakeToast: (name) => `✦ Passed ${name}!`,
        cameoToast: (who) => `✦ ${who} charm +50!`,
        inkwellToast: '✒ Inkwell +35!',
        dinos: {
          rex:       { name: 'AcademicRex',     ability: 'Golden Streak — Collectibles build ×2–×4 combos faster.' },
          ptero:     { name: 'Dr. Pterodactyl', ability: 'Smooth Glide — Silver body & indigo wings; hold jump to glide.' },
          biblio:    { name: 'Bibliosaurus',    ability: 'Shelf Reach — Pulls nearby inkwells & stars to you.' },
          glosa:     { name: 'Glosatops',       ability: 'Gloss Shield — Absorbs 1 hit without losing rhythm.' },
          narraptor: { name: 'Narraptor',       ability: 'Narrative Agility — Dual sickle claws & snappier jumps.' }
        },
        trivia: [
          { q: 'Which Pokémon is TuMaestra_’s favorite?', opts: ['Charmander', 'Mudkip', 'Chikorita', 'Gengar'], ans: 1 },
          { q: 'Under what pen name does the Literary Wing publish?', opts: ['M. Guzmán', 'Miss Fernanda', 'S. Samuels', 'R. Rodríguez'], ans: 2 },
          { q: 'What is the title of the published fantasy novel?', opts: ['Arcángel', 'Códice Sur', 'El cielo del alba', 'Niebla'], ans: 0 },
          { q: 'What are the names of @tumaestra_’s two stream dogs?', opts: ['Marta & Patricia', 'Mía & Kira', 'Laia & Firulais', 'Hana & Matilda'], ans: 3 },
          { q: 'In which Mexican city did María Fernanda grow up?', opts: ['Orizaba', 'Puebla', 'Monterrey', 'Oaxaca'], ans: 0 },
          { q: 'Which motto accompanies her gaming & digital culture community?', opts: ['Game First.', 'Press Start.', 'Play Brown. Play Loud.', 'Neon Dawn.'], ans: 2 },
          { q: 'Which idea do her gaming and streaming spaces champion?', opts: ['High ranks only.', 'Play in silence.', 'Meta without voice.', 'Girls play too.'], ans: 3 }
        ],
        discoveries: [
          { text: 'Forthcoming chapter “Latinas in the Line of Fire” in Coded Latinx (University of Arizona Press).', url: 'research.html#publications', cta: 'Read Publications →' },
          { text: 'Archangel began when S. Samuels was ten years old and grew into a five-volume saga.', url: 'literary.html#saga', cta: 'Visit Literary Wing →' },
          { text: '“Play Brown. Play Loud.” — Started streaming with Call of Duty Mobile & Genshin Impact as TuMaestra_.', url: 'digital.html#gaming-streaming', cta: 'Visit Digital Hub →' }
        ]
      },
      es: {
        pageTitle: 'Academic Rex Arcade — María F. Guzmán',
        backHome: '← Inicio',
        eyebrow: 'Universo Interactivo · Edición Arcade a Color',
        title: 'Academic Rex Arcade',
        modeHorizonTitle: 'Fuga del Horizonte',
        modeHorizonSub: 'Runner clásico escapando del hoyo negro',
        modeNebulaTitle: 'Salto de Nebulosa',
        modeNebulaSub: 'Ascenso vertical por el códice cósmico',
        startBtn: 'Jugar ▸',
        preview1Label: 'VISTA PREVIA · 01 FUGA DEL HORIZONTE',
        preview2Label: 'VISTA PREVIA · 02 SALTO DE NEBULOSA',
        mode1Avoid: 'Salta libros, volcanes, Quetzalcóatl, CRT y 404',
        mode2Avoid: 'Evita grietas y rebota en plataformas doradas',
        guideCollect: 'Tinteros +35 y Matilda/Hana +50',
        mode1Trick: 'Cerca del hoyo negro = ×3 PTS',
        mode2Trick: 'Sube y rebasa las líneas del Top 10',
        mode1Hint: 'Espacio / ↑: Saltar y doble salto · ↓: Agachar',
        mode2Hint: '← → / A D / Arrastrar: Mover · Espacio: Impulso',
        ptsLabel: 'PTS',
        saveScoreBtn: 'Guardar récord',
        retryBtn: 'Revancha ↻',
        switchModeBtn: 'Probar otro modo →',
        discTag: '✦ Del Archivo',
        triviaTag: '✦ Trivia Bonus (+60 PTS)',
        skipTrivia: 'Saltar',
        triviaCorrect: '✦ ¡Correcto! +60 PTS sumados a tu partida.',
        triviaWrong: 'Casi — ¡igual puedes guardar o darle revancha!',
        touchDuck: '↓ Agachar',
        touchJump: '↑ Saltar',
        touchLeft: '← Izquierda',
        touchRight: 'Derecha →',
        hallKicker: 'Salón de la Fama · Top 10',
        hallFootnote: 'Supera cualquier puntaje para dejar tu apodo en el marcador.',
        footerCredit: '© 2027 María F. Guzmán · Academic Rex Arcade',
        footerContact: 'Contacto',
        nickPlaceholder: 'Tu apodo...',
        goHorizonKicker: 'Atrapado por el Horizonte de Eventos',
        goNebulaKicker: 'Caíste fuera de la Nebulosa',
        nextRival: (rank, name, sc) => `✦ Próximo rival #${rank}: ${name} (${sc})`,
        leadingRival: '✦ ¡Tienes la corona del #1!',
        nudgeAway: (diff, name, rank) => `¡Te faltaron ${diff} pts para bajar a ${name} (#${rank})!`,
        nudgeNewKing: '✦ ¡NUEVO RÉCORD #1! Guarda tu apodo.',
        nudgeTop10: '✦ ¡Entraste al Top 10! Guarda tu apodo.',
        savedOk: (rank) => rank ? `✦ ¡Guardado en #${rank}!` : '✦ ¡Récord guardado!',
        savedLocal: '✦ Guardado localmente (conecta Upstash Redis en Vercel para Global).',
        worlds: ['Research Conservatory', 'Literary Wing', 'Digital Culture Hub'],
        horizonZone: '×3 HORIZONTE',
        shieldLabel: '✦ ESCUDO',
        overtakeToast: (name) => `✦ ¡Superaste a ${name}!`,
        cameoToast: (who) => `✦ ¡Amuleto de ${who} +50!`,
        inkwellToast: '✒ ¡Tintero +35!',
        dinos: {
          rex:       { name: 'AcademicRex',     ability: 'Racha dorada — Cada coleccionable sube más rápido el combo ×2–×4.' },
          ptero:     { name: 'Dr. Pterodáctilo', ability: 'Planeo suave — Cuerpo plata y alas índigo; sostén salto para planear.' },
          biblio:    { name: 'Bibliosaurio',    ability: 'Alcance de estante — Atrae tinteros y estrellas cercanas.' },
          glosa:     { name: 'Glosatops',       ability: 'Escudo de glosa — Resiste 1 golpe sin perder el ritmo.' },
          narraptor: { name: 'Narraptor',       ability: 'Agilidad narrativa — Doble garrita en hoz y salto más ágil.' }
        },
        trivia: [
          { q: '¿Cuál es el Pokémon favorito de TuMaestra_?', opts: ['Charmander', 'Mudkip', 'Chikorita', 'Gengar'], ans: 1 },
          { q: '¿Con qué seudónimo firma en Literary Wing?', opts: ['M. Guzmán', 'Miss Fernanda', 'S. Samuels', 'R. Rodríguez'], ans: 2 },
          { q: '¿Cómo se llama su novela publicada de fantasía?', opts: ['Arcángel', 'Códice Sur', 'El cielo del alba', 'Niebla'], ans: 0 },
          { q: '¿Cómo se llaman las dos perritas de @tumaestra_ en el stream?', opts: ['Marta y Patricia', 'Mía y Kira', 'Laia y Firulais', 'Hana y Matilda'], ans: 3 },
          { q: '¿En qué ciudad mexicana creció María Fernanda?', opts: ['Orizaba', 'Puebla', 'Monterrey', 'Oaxaca'], ans: 0 },
          { q: '¿Qué lema acompaña su comunidad gamer y de cultura digital?', opts: ['Game First.', 'Press Start.', 'Play Brown. Play Loud.', 'Neon Dawn.'], ans: 2 },
          { q: '¿Qué idea defienden sus espacios de juego y streaming?', opts: ['Solo ranks altos.', 'Jugar en silencio.', 'Meta sin voz.', 'Girls play too.'], ans: 3 }
        ],
        discoveries: [
          { text: 'Capítulo próximo «Latinas in the Line of Fire» en Coded Latinx (University of Arizona Press).', url: 'research.html#publications', cta: 'Ver publicaciones →' },
          { text: 'Arcángel nació cuando S. Samuels tenía diez años y creció hasta ser una saga de cinco libros.', url: 'literary.html#saga', cta: 'Ir a Literary Wing →' },
          { text: '«Play Brown. Play Loud.» — Empezó haciendo streaming con Call of Duty Mobile y Genshin Impact.', url: 'digital.html#gaming-streaming', cta: 'Ir a Digital Hub →' }
        ]
      }
    };

    function dinoSvg(id) {
      const p = DINO_PAL[id];
      const cap = `<path d="M-5.8 0 L0 -2.6 L5.8 0 L0 2.2 Z" fill="${p.cap}" stroke="#fffbeb" stroke-width="0.7"/><path d="M5.8 0 L6.5 4.2" stroke="${p.tassel}" stroke-width="1"/>`;
      if (id === 'rex') {
        return `<svg viewBox="0 0 68 54" fill="none" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(56,16) scale(-1.2,1.2)"><path d="M22.8 14.2 C27.2 14.8 31.8 13.4 34.4 10.6 C32 15.2 28.2 17.8 22.8 18.4" fill="${p.fill}" stroke="${p.body}" stroke-width="1.4"/><path d="M13 11.5 C17.5 13 21.5 14 23 14.2 L23 18.4 C19 19.6 15.2 19.5 12.8 18 Z" fill="${p.fill}" stroke="${p.body}" stroke-width="1.4"/><path d="M21 18.4 L20.2 26.2 M15.2 18.6 L14.4 26.2" stroke="${p.body}" stroke-width="1.4"/><path d="M13.2 11.4 C13.5 7.4 10.6 5.6 7.4 6.0 L2.6 7.4 L2.8 9.6 L7.6 10.2 L11.4 12.2" fill="${p.fill}" stroke="${p.body}" stroke-width="1.4"/><circle cx="8.2" cy="8.1" r="1" fill="#fffbeb"/><g transform="translate(8.8,2.8)">${cap}</g></g></svg>`;
      }
      if (id === 'ptero') {
        return `<svg viewBox="0 0 68 54" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M35 30 L29 14 L19 12 L26 26" fill="${p.wingFill}" stroke="${p.wing}" stroke-width="1.2"/><path d="M44 27 L64 27.5 L45 31.5" fill="#fde68a" stroke="#ffd87a" stroke-width="1.3"/><path d="M40 29.5 Q32 32.5 23 34 L45 31.5" fill="${p.fill}" stroke="${p.body}" stroke-width="1.4"/><path d="M37 31.5 L24 16 L5 22 Q15 26 18 31 Q24 30.5 27 34.5 Z" fill="${p.wingFill}" stroke="${p.wing}" stroke-width="1.4"/><circle cx="45" cy="28.6" r="2" stroke="#67e8f9" stroke-width="1.2"/><g transform="translate(45.5,19.2)">${cap}</g></svg>`;
      }
      if (id === 'biblio') {
        return `<svg viewBox="0 0 68 54" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 43 Q15 41.5 24 33 C29 28 37 25.5 43 28.5 C47 20 50 12 53 9.5 Q57.5 8.5 61 10.8 L54.5 13.5 C51.5 17.5 49 25 46.5 33.5 C44 37.5 37 38.5 28 38 Z" fill="${p.fill}" stroke="${p.body}" stroke-width="1.4"/><path d="M28 38 L27.5 48.5 M33 38.2 L33 48.5 M40 37.5 L40 48.5 M44.5 35.8 L45 48.5" stroke="${p.body}" stroke-width="1.4"/><circle cx="56.5" cy="11.1" r="1" fill="#fffbeb"/><g transform="translate(55.5,6.2)">${cap}</g></svg>`;
      }
      if (id === 'glosa') {
        return `<svg viewBox="0 0 68 54" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M6 40 Q14 38 20 32 C26 27 34 27 40 30.5 L44 41 L23 41 Z" fill="${p.fill}" stroke="${p.body}" stroke-width="1.4"/><path d="M39.5 30.5 C37.2 23.5 39.2 16.8 44.5 17.5 C48.2 18 50 22.5 48.5 27.8" fill="rgba(251,113,133,0.25)" stroke="#ffd87a" stroke-width="1.4"/><path d="M48.5 27.8 L56.5 31.5 L60.2 35.8 L44 41" fill="${p.fill}" stroke="${p.body}" stroke-width="1.4"/><path d="M48.5 25.8 Q55.5 19.8 63 16.5 M55.8 31.2 L59.6 26.4" stroke="#fffbeb" stroke-width="1.5"/><path d="M24 41 L23.5 48.5 M38 41 L37.5 48.5 M43.5 41 L44.5 48.5" stroke="${p.body}" stroke-width="1.4"/><g transform="translate(43.5,14.2) rotate(-8)">${cap}</g></svg>`;
      }
      return `<svg viewBox="0 0 68 54" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 27 L26 28.2 Q34 26.5 41 28.8 C44.5 24.8 45.8 20.2 49.2 18.8 L62.5 20.0 L61.2 22.6 L51.8 22.6 L42.2 31.6 L26 31.8 Z" fill="${p.fill}" stroke="${p.body}" stroke-width="1.4"/><path d="M31.5 32.2 L33 48.2 M35.5 32.4 L43 47.8" stroke="${p.body}" stroke-width="1.4"/><path d="M34.8 47.8 Q37.8 43.4 40 45.2 M44.8 47.4 Q47.8 43 50 44.8" stroke="#fffbeb" stroke-width="1.4"/><circle cx="52.8" cy="20.5" r="1" fill="#fffbeb"/><g transform="translate(52.5,14.8) rotate(6)">${cap}</g></svg>`;
    }

    /* ---------------------------------------------------------------------
       BUILT-IN ARCADE SOUND ENGINE (Final Stage Victory synthwave loop + SFX)
       Always plays when ♪ ARCADE is ON (independent of muted ambient site BGM!)
       --------------------------------------------------------------------- */
    const ArcadeAudio = (() => {
      let ac = null, timer = null, step = 0, enabled = true, playing = false, tense = false;
      const leadNotes = [
        523.25, 659.25, 783.99, 1046.50, 783.99, 659.25, 587.33, 783.99,
        659.25, 783.99, 880.00, 1046.50, 987.77, 880.00, 783.99, 659.25
      ];
      const arpNotes = [1046.50, 1318.51, 1567.98, 1318.51, 1174.66, 1396.91, 1567.98, 1318.51];
      const bassNotes = [130.81, 130.81, 196.00, 196.00, 174.61, 174.61, 146.83, 196.00];

      function ensure() {
        if (ac) {
          if (ac.state === 'suspended') ac.resume().catch(() => {});
          return true;
        }
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return false;
        try { ac = new Ctor(); return true; } catch { return false; }
      }

      function tone(freq, endFreq, dur, vol, type, delay = 0) {
        if (!enabled || !ensure()) return;
        const when = ac.currentTime + 0.01 + delay;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = type;
        o.frequency.setValueAtTime(freq, when);
        if (endFreq && endFreq !== freq) {
          o.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), when + dur);
        }
        g.gain.setValueAtTime(0.0001, when);
        g.gain.exponentialRampToValueAtTime(vol, when + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
        o.connect(g);
        g.connect(ac.destination);
        o.start(when);
        o.stop(when + dur + 0.025);
      }

      function tickNote() {
        if (!playing || !enabled) return;
        if (!ensure()) return;
        const pitchMult = tense ? 1.06 : 1.0;
        const fLead = leadNotes[step % leadNotes.length] * pitchMult;
        const fArp  = arpNotes[step % arpNotes.length] * pitchMult;
        const fBass = bassNotes[Math.floor(step / 2) % bassNotes.length] * pitchMult;

        tone(fLead, fLead, 0.14, 0.026, 'triangle', 0);
        if (step % 2 === 1) tone(fArp, fArp, 0.08, 0.014, 'sine', 0);
        tone(fBass, fBass, 0.17, 0.024, 'sawtooth', 0);
        // Light synthwave kick pulse on downbeats
        if (step % 2 === 0) tone(118, 46, 0.075, 0.032, 'sine', 0);

        step++;
        timer = setTimeout(tickNote, tense ? 168 : 198);
      }

      function sfx(kind, comboLvl = 1) {
        if (!enabled) return;
        const pitch = 1 + Math.min(comboLvl - 1, 3) * 0.12;
        if (kind === 'jump') {
          tone(330, 640, 0.11, 0.065, 'triangle');
        } else if (kind === 'doubleJump') {
          tone(520, 920, 0.11, 0.062, 'sine');
          tone(760, 1180, 0.10, 0.045, 'triangle', 0.045);
        } else if (kind === 'collect') {
          tone(784 * pitch, 1046.5 * pitch, 0.085, 0.058, 'sine');
          tone(1046.5 * pitch, 1318.5 * pitch, 0.11, 0.048, 'triangle', 0.045);
        } else if (kind === 'inkwell') {
          tone(659.25, 987.77, 0.09, 0.062, 'triangle', 0);
          tone(987.77, 1318.5, 0.11, 0.058, 'sine', 0.06);
          tone(1318.5, 1567.98, 0.14, 0.050, 'sine', 0.12);
        } else if (kind === 'cameo') {
          [783.99, 987.77, 1174.66, 1567.98].forEach((f, idx) => tone(f, f, 0.14, 0.045, 'sine', idx * 0.055));
        } else if (kind === 'shieldBreak') {
          tone(860, 290, 0.22, 0.072, 'triangle');
          tone(620, 190, 0.24, 0.055, 'sine', 0.05);
        } else if (kind === 'stumble') {
          tone(210, 88, 0.20, 0.078, 'sawtooth');
        } else if (kind === 'overtake') {
          tone(587.33, 587.33, 0.09, 0.060, 'triangle', 0);
          tone(783.99, 783.99, 0.10, 0.060, 'triangle', 0.08);
          tone(1174.66, 1174.66, 0.22, 0.064, 'sine', 0.16);
        } else if (kind === 'worldShift') {
          tone(440, 659.25, 0.18, 0.052, 'sine', 0);
          tone(659.25, 880, 0.24, 0.052, 'sine', 0.10);
        } else if (kind === 'select') {
          tone(540, 760, 0.09, 0.052, 'sine');
        } else if (kind === 'gameover') {
          tone(330, 140, 0.28, 0.070, 'triangle', 0);
          tone(210, 68, 0.44, 0.068, 'sine', 0.14);
        }
      }

      return {
        start() { playing = true; if (enabled && ensure()) { clearTimeout(timer); tickNote(); } },
        stop()  { playing = false; clearTimeout(timer); },
        setTense(v) { tense = !!v; },
        toggle() {
          enabled = !enabled;
          if (enabled && playing) { ensure(); tickNote(); }
          else clearTimeout(timer);
          return enabled;
        },
        sfx,
        isEnabled() { return enabled; }
      };
    })();

    // Seed Scores & Persistent Storage
    const SEED_SCORES = {
      horizon: [
        { id: 's1', name: 'TuMaestra_', score: 1450, dino: 'rex', world: 3 },
        { id: 's2', name: 'S.Samuels',  score: 980,  dino: 'ptero', world: 2 },
        { id: 's3', name: 'Matilda',    score: 640,  dino: 'narraptor', world: 2 },
        { id: 's4', name: 'Hana',       score: 420,  dino: 'glosa', world: 1 },
        { id: 's5', name: 'Zuli',       score: 260,  dino: 'biblio', world: 1 }
      ],
      nebula: [
        { id: 'n1', name: 'TuMaestra_', score: 1120, dino: 'ptero', world: 3 },
        { id: 'n2', name: 'S.Samuels',  score: 760,  dino: 'biblio', world: 2 },
        { id: 'n3', name: 'Matilda',    score: 510,  dino: 'rex', world: 2 },
        { id: 'n4', name: 'Hana',       score: 320,  dino: 'glosa', world: 1 },
        { id: 'n5', name: 'Zuli',       score: 180,  dino: 'narraptor', world: 1 }
      ]
    };

    let lang = 'en';
    try { if (localStorage.getItem('mfg_lang') === 'es') lang = 'es'; } catch {}
    let mode = 'horizon';
    let selectedDino = 'rex';
    try { const savedD = localStorage.getItem('mfg_rex_dino'); if (savedD && DINO_IDS.includes(savedD)) selectedDino = savedD; } catch {}

    let scoresByMode = { horizon: SEED_SCORES.horizon.slice(), nebula: SEED_SCORES.nebula.slice() };
    let storageKind = 'local';

    function loadLocal(m) {
      try {
        const raw = localStorage.getItem(`mfg_rex_lb_${m}`);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length) return parsed.slice(0, 10);
        }
      } catch {}
      return SEED_SCORES[m].map(x => ({ ...x }));
    }
    function saveLocal(m, list) {
      try { localStorage.setItem(`mfg_rex_lb_${m}`, JSON.stringify(list.slice(0, 10))); } catch {}
    }

    async function fetchLB(m) {
      scoresByMode[m] = loadLocal(m);
      renderLB();
      try {
        const res = await fetch(`/api/scores?mode=${encodeURIComponent(m)}`, { cache: 'no-store' });
        const data = await res.json();
        if (res.ok && data && data.ok && data.storage === 'global') {
          storageKind = 'global';
          scoresByMode[m] = (data.scores && data.scores.length) ? data.scores : SEED_SCORES[m].slice();
          renderLB();
        }
      } catch {}
      const pill = document.getElementById('hall-storage-pill');
      if (pill) pill.textContent = storageKind === 'global' ? 'Global' : 'Local';
    }

    async function submitScore(m, name, sc, dino, world, durationMs) {
      try {
        const res = await fetch('/api/scores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode: m, name, score: sc, dino, world, durationMs })
        });
        const data = await res.json();
        if (res.ok && data && data.ok && data.storage === 'global') {
          storageKind = 'global';
          scoresByMode[m] = data.scores || [];
          renderLB();
          return { ok: true, global: true, rank: data.rank };
        }
      } catch {}
      const entry = { id: 'loc-' + Date.now().toString(36), name, score: sc, dino, world, ts: Date.now() };
      const list = (scoresByMode[m] || loadLocal(m)).slice();
      list.push(entry);
      list.sort((a, b) => b.score - a.score);
      const top10 = list.slice(0, 10);
      scoresByMode[m] = top10;
      saveLocal(m, top10);
      renderLB();
      return { ok: true, global: false, rank: top10.findIndex(x => x.id === entry.id) + 1 };
    }

    // DOM Elements
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const arenaFrame = document.getElementById('arena-frame');
    const tabHorizon = document.getElementById('tab-horizon');
    const tabNebula  = document.getElementById('tab-nebula');
    const dinoStrip  = document.getElementById('dino-strip');
    const dinoAbilityBar = document.getElementById('dino-ability-bar');
    const hudWorld = document.getElementById('hud-world');
    const hudRival = document.getElementById('hud-rival');
    const hudGravity = document.getElementById('hud-gravity');
    const hudShield = document.getElementById('hud-shield');
    const hudCombo = document.getElementById('hud-combo');
    const hudBest = document.getElementById('hud-best');
    const hudScore = document.getElementById('hud-score');
    const startOverlay = document.getElementById('start-overlay');
    const gameoverOverlay = document.getElementById('gameover-overlay');
    const touchLeft = document.getElementById('touch-left');
    const touchRight = document.getElementById('touch-right');
    const musicBtn = document.getElementById('arcade-music-btn');

    musicBtn.addEventListener('click', () => {
      const on = ArcadeAudio.toggle();
      musicBtn.classList.toggle('is-on', on);
      musicBtn.setAttribute('aria-pressed', String(on));
    });

    function renderDinos() {
      const dict = GCOPY[lang].dinos;
      dinoStrip.innerHTML = DINO_IDS.map(id => `
        <button type="button" class="dino-card ${id === selectedDino ? 'is-selected' : ''}" data-dino="${id}" role="radio" aria-checked="${id === selectedDino}">
          ${dinoSvg(id)}
          <span class="dino-card-name">${dict[id].name}</span>
        </button>
      `).join('');
      dinoStrip.querySelectorAll('.dino-card').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedDino = btn.dataset.dino;
          try { localStorage.setItem('mfg_rex_dino', selectedDino); } catch {}
          shield = selectedDino === 'glosa';
          hudShield.classList.toggle('is-hidden', !shield);
          renderDinos();
          ArcadeAudio.sfx('select');
        });
      });
      dinoAbilityBar.textContent = `✦ ${dict[selectedDino].ability}`;
    }

    function renderLB() {
      const list = scoresByMode[mode] || [];
      document.getElementById('hall-title').textContent = mode === 'horizon' ? GCOPY[lang].modeHorizonTitle : GCOPY[lang].modeNebulaTitle;
      document.getElementById('hall-list').innerHTML = list.slice(0, 10).map((it, idx) => `
        <li class="hall-row ${idx === 0 ? 'is-top1' : ''}">
          <span class="hall-rank">${idx === 0 ? '♛' : idx + 1}</span>
          <span class="hall-dino-ico">${dinoSvg(it.dino || 'rex')}</span>
          <span class="hall-name">${String(it.name || 'Anon').replace(/[<>&]/g, '')}</span>
          <span class="hall-score">${Math.floor(it.score)}</span>
        </li>
      `).join('');
      const best = list.length ? Math.floor(list[0].score) : 0;
      hudBest.textContent = `HI ${String(best).padStart(4, '0')}`;
    }

    function updateNextRivalHud() {
      const list = (scoresByMode[mode] || []).slice().sort((a, b) => a.score - b.score);
      const next = list.find(x => x.score > score);
      if (next) {
        const desc = (scoresByMode[mode] || []).slice().sort((a, b) => b.score - a.score);
        const rank = desc.findIndex(x => x.id === next.id) + 1;
        hudRival.textContent = GCOPY[lang].nextRival(rank, next.name, Math.floor(next.score));
      } else {
        hudRival.textContent = GCOPY[lang].leadingRival;
      }
    }

    function syncModeCopy() {
      const d = GCOPY[lang];
      tabHorizon.classList.toggle('is-active', mode === 'horizon');
      tabHorizon.setAttribute('aria-selected', String(mode === 'horizon'));
      tabNebula.classList.toggle('is-active', mode === 'nebula');
      tabNebula.setAttribute('aria-selected', String(mode === 'nebula'));
      document.getElementById('mp-preview-label').textContent = mode === 'horizon' ? d.preview1Label : d.preview2Label;
      document.getElementById('guide-avoid-text').textContent = mode === 'horizon' ? d.mode1Avoid : d.mode2Avoid;
      document.getElementById('guide-collect-text').textContent = d.guideCollect;
      document.getElementById('guide-trick-text').textContent = mode === 'horizon' ? d.mode1Trick : d.mode2Trick;
      document.getElementById('ov-controls-hint').textContent = mode === 'horizon' ? d.mode1Hint : d.mode2Hint;
      hudGravity.textContent = d.horizonZone;
      hudShield.textContent = d.shieldLabel;
      renderLB();
      updateNextRivalHud();
    }

    function applyLang(next) {
      lang = next === 'es' ? 'es' : 'en';
      try { localStorage.setItem('mfg_lang', lang); } catch {}
      document.documentElement.lang = lang;
      document.title = GCOPY[lang].pageTitle;
      document.querySelectorAll('[data-gcopy]').forEach(el => {
        const k = el.dataset.gcopy;
        if (GCOPY[lang][k]) el.textContent = GCOPY[lang][k];
      });
      document.getElementById('go-nick').placeholder = GCOPY[lang].nickPlaceholder;
      document.getElementById('lang-en').classList.toggle('lang-active', lang === 'en');
      document.getElementById('lang-es').classList.toggle('lang-active', lang === 'es');
      renderDinos();
      syncModeCopy();
      syncTouchButtons();
    }

    document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'en' ? 'es' : 'en'));

    function setMode(next) {
      mode = next === 'nebula' ? 'nebula' : 'horizon';
      ArcadeAudio.sfx('select');
      resetIdle();
      syncModeCopy();
      fetchLB(mode);
    }
    tabHorizon.addEventListener('click', () => setMode('horizon'));
    tabNebula.addEventListener('click', () => setMode('nebula'));
    document.getElementById('btn-switch-mode').addEventListener('click', () => setMode(mode === 'horizon' ? 'nebula' : 'horizon'));

    // Optional external image assets (with graceful canvas fallbacks!)
    const bhImg = new Image(); bhImg.src = 'assets/black-hole.png'; let bhLoaded = false; bhImg.onload = () => { bhLoaded = true; };
    const matildaImg = new Image(); matildaImg.src = 'assets/digital/matilda-fly.png'; let matildaLoaded = false; matildaImg.onload = () => { matildaLoaded = true; };
    const hanaImg = new Image(); hanaImg.src = 'assets/digital/hana-room.png'; let hanaLoaded = false; hanaImg.onload = () => { hanaLoaded = true; };

    let stageW = 820, stageH = 480;
    function resize() {
      const r = arenaFrame.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stageW = Math.max(300, Math.round(r.width));
      stageH = Math.max(300, Math.round(r.height));
      canvas.width = Math.round(stageW * dpr);
      canvas.height = Math.round(stageH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const WORLD_COLORS = [
      { top: '#050b1f', mid: '#122144', bot: '#1a284e', nebA: 'rgba(235,188,108,0.18)', nebB: 'rgba(240,120,104,0.12)', line: '#ebd08c' },
      { top: '#0a0720', mid: '#1e123e', bot: '#2c1854', nebA: 'rgba(212,155,255,0.20)', nebB: 'rgba(244,143,177,0.14)', line: '#d8b4fe' },
      { top: '#031224', mid: '#092440', bot: '#0f3654', nebA: 'rgba(98,230,240,0.20)',  nebB: 'rgba(185,146,255,0.14)', line: '#62e6f0' }
    ];

    // Twinkling arena background stars
    const arenaStars = Array.from({ length: 48 }, () => ({
      nx: Math.random(), ny: Math.random() * 0.82,
      r: 0.7 + Math.random() * 1.4,
      p: Math.random() * Math.PI * 2,
      c: ['#fff8e6', '#ebd08c', '#9fd9e0', '#e8b8cb', '#c7bef5'][Math.floor(Math.random() * 5)]
    }));

    function drawBlackHole(c, cx, cy, time) {
      if (bhLoaded) {
        c.save(); c.translate(cx, cy); c.rotate(-time * 0.65);
        c.drawImage(bhImg, -108, -108, 216, 216);
        c.restore();
        return;
      }
      // Gorgeous fallback black hole if PNG isn't present
      c.save(); c.translate(cx, cy);
      const glow = c.createRadialGradient(0, 0, 22, 0, 0, 102);
      glow.addColorStop(0, 'rgba(2,4,12,0.98)');
      glow.addColorStop(0.38, 'rgba(168,85,247,0.52)');
      glow.addColorStop(0.68, 'rgba(235,208,140,0.28)');
      glow.addColorStop(1, 'rgba(235,208,140,0)');
      c.fillStyle = glow;
      c.beginPath(); c.arc(0, 0, 102, 0, Math.PI * 2); c.fill();
      c.rotate(time * 0.9);
      c.strokeStyle = 'rgba(255,216,122,0.65)';
      c.lineWidth = 2;
      c.setLineDash([12, 8]);
      c.beginPath(); c.ellipse(0, 0, 62, 22, -0.35, 0, Math.PI * 2); c.stroke();
      c.setLineDash([]);
      c.fillStyle = '#02040b';
      c.beginPath(); c.arc(0, 0, 28, 0, Math.PI * 2); c.fill();
      c.restore();
    }

    function drawObstacleArt(c, kind, x, y, time) {
      c.save();
      c.translate(x, y);
      if (kind === 'books') {
        c.fillStyle = '#6b1d3a'; c.strokeStyle = '#f0a8be'; c.lineWidth = 1.3;
        c.beginPath(); c.roundRect(-24, -13, 48, 13, 2); c.fill(); c.stroke();
        c.fillStyle = '#f5ecd8'; c.fillRect(16, -11, 6, 9);
        c.fillStyle = '#193b6b'; c.strokeStyle = '#8ec8ff';
        c.beginPath(); c.roundRect(-21, -25, 44, 12, 2); c.fill(); c.stroke();
        c.fillStyle = '#f5ecd8'; c.fillRect(15, -23, 6, 8);
        c.fillStyle = '#165249'; c.strokeStyle = '#76e3c8';
        c.beginPath(); c.roundRect(-18, -36, 38, 11, 2); c.fill(); c.stroke();
        c.fillStyle = '#ff7d9e'; c.fillRect(8, -25, 5, 14);
      } else if (kind === 'volcano') {
        c.fillStyle = '#2a1f3d'; c.strokeStyle = '#e5a87a'; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(-26, 0); c.lineTo(-9, -31); c.lineTo(9, -31); c.lineTo(26, 0); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#ff6b4a'; c.beginPath(); c.moveTo(-8, -31); c.lineTo(0, -14); c.lineTo(8, -31); c.closePath(); c.fill();
        c.fillStyle = '#ffd166';
        c.beginPath(); c.arc(Math.sin(time * 9) * 8, -38 - ((time * 24) % 12), 3, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(Math.cos(time * 7) * 6, -34 - ((time * 18) % 10), 2.2, 0, Math.PI * 2); c.fill();
      } else if (kind === 'quetzal') {
        const wave = Math.sin(time * 7) * 5;
        c.strokeStyle = '#18b69b'; c.lineWidth = 7.5; c.lineCap = 'round';
        c.beginPath(); c.moveTo(22, -6); c.quadraticCurveTo(8, -26 + wave, -8, -10 - wave); c.quadraticCurveTo(-18, -2, -24, -18); c.stroke();
        c.strokeStyle = '#ffd87a'; c.lineWidth = 1.5; c.setLineDash([4, 4]); c.stroke(); c.setLineDash([]);
        c.strokeStyle = '#36e8c2'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(-18, -22); c.lineTo(-10, -32); c.moveTo(-16, -18); c.lineTo(-7, -26); c.stroke();
        c.fillStyle = '#138a76'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.2;
        c.beginPath(); c.ellipse(-25, -20, 8.5, 5.2, -0.2, 0, Math.PI * 2); c.fill(); c.stroke();
        c.fillStyle = '#ffd166'; c.beginPath(); c.arc(-26, -21, 1.5, 0, Math.PI * 2); c.fill();
        c.strokeStyle = '#ff6b8b'; c.beginPath(); c.moveTo(-33, -20); c.lineTo(-40, -22); c.stroke();
      } else if (kind === 'pyramid') {
        c.fillStyle = '#634435'; c.strokeStyle = '#ebd08c'; c.lineWidth = 1.2;
        c.beginPath(); c.moveTo(-28, 0); c.lineTo(-20, -12); c.lineTo(20, -12); c.lineTo(28, 0); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#7c5640'; c.beginPath(); c.moveTo(-20, -12); c.lineTo(-13, -24); c.lineTo(13, -24); c.lineTo(20, -12); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#996b4c'; c.beginPath(); c.moveTo(-13, -24); c.lineTo(-7, -34); c.lineTo(7, -34); c.lineTo(13, -24); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#ffd87a'; c.fillRect(-5, -42, 10, 8);
      } else if (kind === 'typewriter') {
        c.fillStyle = '#f5efe2'; c.fillRect(-13, -44, 26, 16);
        c.fillStyle = '#3a2356'; c.strokeStyle = '#d49bff'; c.lineWidth = 1.3;
        c.beginPath(); c.roundRect(-22, -29, 44, 29, 4); c.fill(); c.stroke();
        c.fillStyle = '#ebd08c';
        for (let r = 0; r < 2; r++) for (let k = -2; k <= 2; k++) c.fillRect(k * 6 - 2, -20 + r * 6, 4, 3);
      } else if (kind === 'hourglass') {
        c.strokeStyle = '#d7e5ff'; c.fillStyle = 'rgba(196,178,255,0.22)'; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(-15, -36); c.lineTo(15, -36); c.lineTo(0, -18); c.closePath(); c.fill(); c.stroke();
        c.beginPath(); c.moveTo(-15, 0); c.lineTo(15, 0); c.lineTo(0, -18); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#f098ba'; c.beginPath(); c.moveTo(-9, -31); c.lineTo(9, -31); c.lineTo(0, -21); c.closePath(); c.fill();
        c.fillStyle = '#ffd87a'; c.fillRect(-17, -39, 34, 4); c.fillRect(-17, -4, 34, 4);
      } else if (kind === 'crt') {
        c.fillStyle = '#182342'; c.strokeStyle = '#62e6f0'; c.lineWidth = 1.4;
        c.beginPath(); c.roundRect(-23, -36, 46, 30, 4); c.fill(); c.stroke();
        c.fillStyle = '#071124'; c.fillRect(-18, -31, 36, 20);
        c.fillStyle = '#ff5ca8'; c.fillRect(-20, -25, 22, 3);
        c.fillStyle = '#62e6f0'; c.fillRect(-4, -20, 22, 3);
        c.fillStyle = '#ffd166'; c.fillRect(-12, -15, 18, 2.5);
        c.fillStyle = '#1c2a4d'; c.fillRect(-9, -6, 18, 6);
      } else {
        c.strokeStyle = '#ff5ca8'; c.setLineDash([4, 3]); c.strokeRect(-18, -36, 42, 32); c.setLineDash([]);
        c.fillStyle = '#122140'; c.strokeStyle = '#62e6f0'; c.lineWidth = 1.4;
        c.beginPath(); c.roundRect(-24, -31, 42, 31, 3); c.fill(); c.stroke();
        c.fillStyle = '#ffd166'; c.font = 'bold 12px monospace'; c.textAlign = 'center'; c.fillText('404', -3, -11);
      }
      c.restore();
    }

    function drawInkwell(c, x, y, time) {
      c.save();
      c.translate(x, y + Math.sin(time * 4.5) * 4);
      c.shadowColor = '#ffd87a'; c.shadowBlur = 12;
      c.strokeStyle = '#fffbeb'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(10, -24, 17, -26); c.stroke();
      c.fillStyle = '#241545'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.3;
      c.beginPath(); c.roundRect(-8, -8, 16, 15, 3); c.fill(); c.stroke();
      c.fillStyle = '#62e6f0'; c.fillRect(-5, -3, 10, 7);
      c.restore();
    }

    function drawStarVoluta(c, x, y, time) {
      c.save();
      c.translate(x, y + Math.sin(time * 5 + x * 0.05) * 3);
      c.shadowColor = '#ffd87a'; c.shadowBlur = 10;
      c.fillStyle = '#ffd87a';
      c.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * i) / 4;
        const r = i % 2 === 0 ? 7.5 : 2.8;
        if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      c.closePath(); c.fill();
      c.restore();
    }

    function drawDino(c, id, x, y, scale, duck, legPhase, blink, hasShield) {
      if (blink) return;
      const p = DINO_PAL[id];
      c.save(); c.translate(x, y);
      c.scale(scale * (duck ? 1.06 : 1), scale * (duck ? 0.68 : 1));
      if (hasShield) {
        c.strokeStyle = '#5eead4'; c.fillStyle = 'rgba(94,234,212,0.14)'; c.lineWidth = 1.4;
        c.beginPath(); c.ellipse(0, -16, 26, 22, 0, 0, Math.PI * 2); c.fill(); c.stroke();
      }
      const sw = Math.sin(legPhase) * 4.5;
      const cap = (cx, cy, rot = 0) => {
        c.save(); c.translate(cx, cy); c.rotate(rot);
        c.fillStyle = p.cap; c.strokeStyle = '#fffbeb'; c.lineWidth = 0.8;
        c.beginPath(); c.moveTo(-7, 0); c.lineTo(0, -3.2); c.lineTo(7, 0); c.lineTo(0, 2.8); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = p.tassel; c.beginPath(); c.moveTo(7, 0); c.lineTo(8, 5); c.stroke();
        c.restore();
      };
      if (id === 'rex') {
        c.fillStyle = p.fill; c.strokeStyle = p.body; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(-22, -16); c.quadraticCurveTo(-8, -14, 0, -19); c.lineTo(8, -28); c.lineTo(19, -26); c.lineTo(18, -20); c.lineTo(10, -19); c.lineTo(10, -10); c.lineTo(-10, -10); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = p.accent; c.beginPath(); c.moveTo(-6, -12); c.lineTo(7, -12); c.stroke();
        c.strokeStyle = p.body; c.beginPath(); c.moveTo(-4, -10); c.lineTo(-6 + sw, 0); c.moveTo(5, -10); c.lineTo(7 - sw, 0); c.stroke();
        c.fillStyle = '#fffbeb'; c.beginPath(); c.arc(13, -24, 1.3, 0, Math.PI * 2); c.fill();
        cap(11, -30, 0.1);
      } else if (id === 'ptero') {
        const fl = Math.sin(legPhase * 0.7) * 5;
        c.fillStyle = p.wingFill; c.strokeStyle = p.wing; c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(4, -14); c.lineTo(-8, -32 + fl); c.lineTo(-27, -25 + fl); c.lineTo(-14, -14); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = p.fill; c.strokeStyle = p.body;
        c.beginPath(); c.moveTo(-18, -12); c.lineTo(6, -16); c.lineTo(25, -14); c.lineTo(7, -10); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = '#67e8f9'; c.beginPath(); c.arc(10, -14, 2.2, 0, Math.PI * 2); c.stroke();
        cap(8, -21, -0.05);
      } else if (id === 'biblio') {
        c.fillStyle = p.fill; c.strokeStyle = p.body; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(-28, -8); c.quadraticCurveTo(-12, -12, -2, -21); c.quadraticCurveTo(8, -23, 12, -20); c.lineTo(18, -38); c.lineTo(26, -37); c.lineTo(25, -33); c.lineTo(20, -33); c.lineTo(15, -14); c.lineTo(-8, -12); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = p.body; c.beginPath(); c.moveTo(-8, -12); c.lineTo(-9 + sw * 0.6, 0); c.moveTo(10, -13); c.lineTo(11 - sw * 0.6, 0); c.stroke();
        cap(21, -41, 0.08);
      } else if (id === 'glosa') {
        c.fillStyle = p.fill; c.strokeStyle = p.body; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(-24, -12); c.quadraticCurveTo(-8, -20, 6, -18); c.lineTo(22, -12); c.lineTo(16, -7); c.lineTo(-10, -7); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = 'rgba(251,113,133,0.26)'; c.strokeStyle = '#ffd87a';
        c.beginPath(); c.ellipse(4, -23, 8, 10, -0.25, 0, Math.PI * 2); c.fill(); c.stroke();
        c.strokeStyle = '#fffbeb'; c.lineWidth = 1.6;
        c.beginPath(); c.moveTo(12, -24); c.lineTo(24, -33); c.moveTo(18, -14); c.lineTo(25, -20); c.stroke();
        c.strokeStyle = p.body; c.beginPath(); c.moveTo(-10, -7); c.lineTo(-11 + sw * 0.5, 0); c.moveTo(10, -7); c.lineTo(11 - sw * 0.5, 0); c.stroke();
        cap(3, -35, -0.14);
      } else {
        c.fillStyle = p.fill; c.strokeStyle = p.body; c.lineWidth = 1.5;
        c.beginPath(); c.moveTo(-29, -18); c.lineTo(4, -16); c.lineTo(13, -27); c.lineTo(25, -25); c.lineTo(24, -21); c.lineTo(15, -21); c.lineTo(8, -12); c.lineTo(-6, -12); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = p.body; c.beginPath(); c.moveTo(-2, -12); c.lineTo(2 + sw, 0); c.moveTo(4, -12); c.lineTo(10 - sw, 0); c.stroke();
        c.strokeStyle = '#fffbeb'; c.lineWidth = 1.4;
        c.beginPath(); c.moveTo(2 + sw, -1); c.lineTo(6 + sw, -4); c.moveTo(10 - sw, -1); c.lineTo(14 - sw, -4); c.stroke();
        cap(18, -30, 0.12);
      }
      c.restore();
    }

    // Runtime State (clean non-colliding names!)
    let phase = 'idle', score = 0, worldIdx = 0, combo = 1, streak = 0, shield = false, invuln = 0, runStart = 0, submitted = false;
    let codexPulse = 0.25;
    let particles = [], toasts = [], passedIds = new Set();
    let cameo = null, nextCameoScore = 340;

    // Mode 1: Event Horizon Escape
    const horizon = { x: 0, y: 0, vy: 0, jumps: 2, speed: 300, dist: 0, obs: [], items: [], gates: [], nextObs: 460, nextItem: 260, rim: false };
    // Mode 2: Nebula Jump
    const nebula = { x: 0, y: 0, vx: 0, vy: 0, camY: 0, maxAlt: 0, plats: [], items: [], leftHeld: false, rightHeld: false, dragX: null };
    let jumpHeld = false, duckHeld = false, coyote = 0, jumpBuf = 0;

    function worldOf(s) { return s >= 1200 ? 2 : (s >= 500 ? 1 : 0); }

    function resetIdle() {
      phase = 'idle'; score = 0; worldIdx = 0; combo = 1; streak = 0; invuln = 0; codexPulse = 0.28;
      shield = selectedDino === 'glosa';
      particles = []; toasts = []; passedIds = new Set(); cameo = null; nextCameoScore = 340;
      arenaFrame.classList.remove('is-playing');
      ArcadeAudio.stop();
      ArcadeAudio.setTense(false);

      horizon.x = stageW * 0.36; horizon.y = 0; horizon.vy = 0; horizon.jumps = 2; horizon.speed = 300; horizon.dist = 0; horizon.rim = false;
      horizon.obs = []; horizon.items = []; horizon.gates = []; horizon.nextObs = 440; horizon.nextItem = 240;

      nebula.x = stageW * 0.5; nebula.y = 60; nebula.vx = 0; nebula.vy = 260; nebula.camY = 0; nebula.maxAlt = 0; nebula.items = [];
      nebula.plats = [];
      let prevKind = 'book';
      for (let i = 0; i < 9; i++) {
        const k = i === 0 ? 'book' : (i % 5 === 0 ? 'pad' : (i % 4 === 0 && prevKind !== 'fragile' ? 'fragile' : 'book'));
        prevKind = k;
        nebula.plats.push({
          x: i === 0 ? stageW * 0.5 : (64 + ((i * 149) % Math.max(120, stageW - 128))),
          y: i * 52,
          w: i === 0 ? 156 : 96,
          vx: 0,
          kind: k,
          broken: false
        });
      }

      hudScore.textContent = '0000';
      hudWorld.textContent = GCOPY[lang].worlds[0];
      hudShield.classList.toggle('is-hidden', !shield);
      hudGravity.classList.add('is-hidden');
      hudCombo.classList.add('is-hidden');
      updateNextRivalHud();
      syncTouchButtons();
      startOverlay.classList.add('is-visible');
      gameoverOverlay.classList.remove('is-visible');
      gameoverOverlay.setAttribute('aria-hidden', 'true');
    }

    function startRun() {
      resetIdle();
      phase = 'playing';
      runStart = performance.now();
      submitted = false;
      arenaFrame.classList.add('is-playing');
      startOverlay.classList.remove('is-visible');
      gameoverOverlay.classList.remove('is-visible');
      gameoverOverlay.setAttribute('aria-hidden', 'true');
      syncTouchButtons();
      if (window.SITE_AUDIO && window.SITE_AUDIO.getMode && window.SITE_AUDIO.getMode() === 'all' && ArcadeAudio.isEnabled()) {
        window.SITE_AUDIO.enableSfxOnly();
      }
      ArcadeAudio.start();
      ArcadeAudio.sfx('jump');
    }

    function syncTouchButtons() {
      const d = GCOPY[lang];
      if (mode === 'nebula') {
        touchLeft.textContent = d.touchLeft;
        touchRight.textContent = phase === 'gameover' ? d.retryBtn : d.touchRight;
        touchRight.classList.toggle('is-rematch', phase === 'gameover');
      } else {
        touchLeft.textContent = d.touchDuck;
        touchRight.textContent = phase === 'gameover' ? d.retryBtn : d.touchJump;
        touchRight.classList.toggle('is-rematch', phase === 'gameover');
      }
    }

    function addBurst(x, y, col, n = 10) {
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
        const sp = 35 + Math.random() * 95;
        particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, c: col, life: 1 });
      }
    }
    function addToast(txt, x, y, col = '#ffd87a') { toasts.push({ txt, x, y, vy: -34, life: 1, col }); }

    function jumpHorizon() {
      if (phase !== 'playing') return;
      const pow = selectedDino === 'narraptor' ? 665 : 640;
      if (horizon.y <= 3 || coyote > 0) {
        horizon.vy = pow; horizon.y = Math.max(horizon.y, 3); horizon.jumps = 1; coyote = 0;
        ArcadeAudio.sfx('jump'); addBurst(horizon.x, stageH * 0.78, '#ffd87a', 6);
      } else if (horizon.jumps > 0) {
        horizon.vy = pow * 0.90; horizon.jumps = 0;
        ArcadeAudio.sfx('doubleJump'); addBurst(horizon.x, stageH * 0.78 - horizon.y - 10, '#62e6f0', 9);
      } else {
        jumpBuf = 0.14;
      }
    }

    function triggerGameOver() {
      if (phase !== 'playing') return;
      phase = 'gameover';
      arenaFrame.classList.remove('is-playing');
      ArcadeAudio.stop();
      ArcadeAudio.sfx('gameover');

      const finalScore = Math.floor(score);
      const d = GCOPY[lang];
      document.getElementById('go-kicker').textContent = mode === 'horizon' ? d.goHorizonKicker : d.goNebulaKicker;
      document.getElementById('go-score').textContent = String(finalScore);

      const list = (scoresByMode[mode] || []).slice().sort((a, b) => b.score - a.score);
      const top1 = list[0] ? list[0].score : 0;
      const nextHigher = list.slice().reverse().find(it => it.score > finalScore);
      if (finalScore > top1) {
        document.getElementById('go-rival-nudge').textContent = d.nudgeNewKing;
      } else if (nextHigher) {
        const rank = list.findIndex(x => x.id === nextHigher.id) + 1;
        document.getElementById('go-rival-nudge').textContent = d.nudgeAway(Math.ceil(nextHigher.score - finalScore), nextHigher.name, rank);
      } else {
        document.getElementById('go-rival-nudge').textContent = d.nudgeTop10;
      }

      // Bonus Trivia (+60 PTS)
      const triviaBox = document.getElementById('go-trivia');
      const tr = d.trivia[Math.floor(Math.random() * d.trivia.length)];
      triviaBox.classList.remove('is-hidden');
      document.getElementById('go-trivia-q').textContent = tr.q;
      document.getElementById('go-trivia-fb').textContent = '';
      const optsEl = document.getElementById('go-trivia-opts');
      optsEl.innerHTML = tr.opts.map((o, idx) => `<button type="button" class="go-trivia-opt" data-idx="${idx}">${o}</button>`).join('');
      optsEl.querySelectorAll('.go-trivia-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          optsEl.querySelectorAll('.go-trivia-opt').forEach(x => { x.disabled = true; });
          if (idx === tr.ans) {
            btn.classList.add('is-correct');
            score += 60;
            document.getElementById('go-score').textContent = String(Math.floor(score));
            document.getElementById('go-trivia-fb').textContent = d.triviaCorrect;
            ArcadeAudio.sfx('overtake');
          } else {
            btn.classList.add('is-wrong');
            const corrBtn = optsEl.querySelector(`[data-idx="${tr.ans}"]`);
            if (corrBtn) corrBtn.classList.add('is-correct');
            document.getElementById('go-trivia-fb').textContent = d.triviaWrong;
          }
        });
      });

      document.getElementById('go-submit-form').classList.toggle('is-hidden', finalScore < 10 || submitted);
      document.getElementById('go-submit-status').textContent = '';
      const pick = d.discoveries[Math.floor(Math.random() * d.discoveries.length)];
      document.getElementById('go-disc-text').textContent = pick.text;
      document.getElementById('go-disc-link').textContent = pick.cta;
      document.getElementById('go-disc-link').href = pick.url;

      syncTouchButtons();
      gameoverOverlay.classList.add('is-visible');
      gameoverOverlay.setAttribute('aria-hidden', 'false');
    }

    document.getElementById('btn-start').addEventListener('click', startRun);
    document.getElementById('btn-retry').addEventListener('click', startRun);
    document.getElementById('btn-skip-trivia').addEventListener('click', () => {
      document.getElementById('go-trivia').classList.add('is-hidden');
    });

    document.getElementById('go-submit-form').addEventListener('submit', async e => {
      e.preventDefault();
      if (submitted) return;
      const nick = document.getElementById('go-nick').value.trim();
      if (!nick) return;
      const res = await submitScore(mode, nick, Math.floor(score), selectedDino, worldIdx + 1, Math.max(1000, Math.round(performance.now() - runStart)));
      if (res.ok) {
        submitted = true;
        document.getElementById('go-submit-form').classList.add('is-hidden');
        document.getElementById('go-submit-status').textContent = res.global ? GCOPY[lang].savedOk(res.rank) : GCOPY[lang].savedLocal;
      }
    });

    // Keyboard & Touch
    window.addEventListener('keydown', e => {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (phase === 'gameover' || phase === 'idle') { startRun(); return; }
        if (!e.repeat) {
          jumpHeld = true;
          if (mode === 'horizon') jumpHorizon();
          else if (nebula.vy < 140) { nebula.vy = 480; ArcadeAudio.sfx('doubleJump'); }
        }
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault(); duckHeld = true;
        if (mode === 'horizon' && horizon.y > 4) horizon.vy = Math.min(horizon.vy, -840);
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        nebula.leftHeld = true;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        nebula.rightHeld = true;
      }
    });
    window.addEventListener('keyup', e => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') jumpHeld = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') duckHeld = false;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') nebula.leftHeld = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') nebula.rightHeld = false;
    });

    touchLeft.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (mode === 'nebula') nebula.leftHeld = true;
      else { duckHeld = true; if (horizon.y > 4) horizon.vy = Math.min(horizon.vy, -840); }
    });
    touchLeft.addEventListener('pointerup', () => { nebula.leftHeld = false; duckHeld = false; });
    touchLeft.addEventListener('pointercancel', () => { nebula.leftHeld = false; duckHeld = false; });

    touchRight.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (phase === 'gameover' || phase === 'idle') { startRun(); return; }
      if (mode === 'nebula') nebula.rightHeld = true;
      else { jumpHeld = true; jumpHorizon(); }
    });
    touchRight.addEventListener('pointerup', () => { nebula.rightHeld = false; jumpHeld = false; });
    touchRight.addEventListener('pointercancel', () => { nebula.rightHeld = false; jumpHeld = false; });

    canvas.addEventListener('pointerdown', e => {
      if (phase !== 'playing') return;
      if (mode === 'horizon') { jumpHeld = true; jumpHorizon(); }
      else { nebula.dragX = e.clientX; }
    });
    canvas.addEventListener('pointermove', e => {
      if (phase === 'playing' && mode === 'nebula' && nebula.dragX !== null) {
        const dx = e.clientX - nebula.dragX;
        nebula.x = Math.max(24, Math.min(stageW - 24, nebula.x + dx * 1.18));
        nebula.dragX = e.clientX;
      }
    });
    window.addEventListener('pointerup', () => { jumpHeld = false; nebula.dragX = null; });

    function spawnHorizonObs() {
      const pools = [
        ['books', 'pyramid', 'volcano', 'quetzal'],
        ['typewriter', 'hourglass', 'books', 'quetzal'],
        ['crt', 'block404', 'typewriter', 'volcano']
      ];
      const list = pools[worldIdx];
      const kind = list[Math.floor(Math.random() * list.length)];
      const flying = (kind === 'quetzal' && score > 120 && Math.random() < 0.55);
      horizon.obs.push({ x: stageW + 50, kind, flying, hit: false });
    }

    function maybeSpawnCameo() {
      if (cameo || score < nextCameoScore) return;
      nextCameoScore += 420;
      const isMatilda = Math.random() < 0.55;
      cameo = { who: isMatilda ? 'Matilda' : 'Hana', isMatilda, x: stageW + 50, y: stageH * 0.24, dropped: false };
      ArcadeAudio.sfx('cameo');
    }

    function updateHorizon(dt) {
      const groundY = stageH * 0.78;
      const deathX = stageW * 0.14;
      const rimX = stageW * 0.25;
      horizon.speed = Math.min(545, 295 + score * 0.11);
      const dx = horizon.speed * dt;
      horizon.dist += dx;

      const scaleX = Math.max(0.48, stageW / 800);
      const pull = (8.2 + score * 0.0038) * scaleX * (selectedDino === 'narraptor' ? 0.76 : 1);
      horizon.x = Math.max(deathX - 4, horizon.x - pull * dt);
      horizon.rim = horizon.x < rimX;
      ArcadeAudio.setTense(horizon.rim);
      hudGravity.classList.toggle('is-hidden', !horizon.rim);

      const mult = horizon.rim ? 3 : 1;
      score += dt * 13 * mult;

      const nw = worldOf(score);
      if (nw !== worldIdx) {
        worldIdx = nw;
        codexPulse = 1.0;
        hudWorld.textContent = GCOPY[lang].worlds[worldIdx];
        addToast(`✦ ${GCOPY[lang].worlds[worldIdx]}`, stageW * 0.5, stageH * 0.34, '#ffd87a');
        ArcadeAudio.sfx('worldShift');
      }

      // Rival gates
      (scoresByMode.horizon || []).forEach((r, i) => {
        if (!passedIds.has(r.id) && score >= r.score - 12 && score < r.score + 30 && !horizon.gates.some(g => g.id === r.id)) {
          horizon.gates.push({ id: r.id, name: r.name, score: r.score, rank: i + 1, x: stageW + 60, passed: false });
        }
      });

      if (horizon.y <= 1) coyote = 0.11; else coyote = Math.max(0, coyote - dt);
      if (jumpBuf > 0) { jumpBuf -= dt; if (horizon.y <= 1) { jumpBuf = 0; jumpHorizon(); } }

      const grav = (selectedDino === 'ptero' && jumpHeld && horizon.vy < 0 && horizon.y > 12) ? 520 : (duckHeld && horizon.y > 2 ? 2700 : 1620);
      horizon.vy -= grav * dt;
      horizon.y += horizon.vy * dt;
      if (horizon.y <= 0) { horizon.y = 0; horizon.vy = 0; horizon.jumps = 2; }
      if (invuln > 0) invuln = Math.max(0, invuln - dt);

      horizon.nextObs -= dx;
      if (horizon.nextObs <= 0) {
        spawnHorizonObs();
        horizon.nextObs = Math.max(255, 385 - score * 0.03) + Math.random() * 185;
      }

      horizon.nextItem -= dx;
      if (horizon.nextItem <= 0) {
        horizon.items.push({ x: stageW + 40, yOff: 28 + Math.random() * 72, inkwell: Math.random() < 0.30, charm: null });
        horizon.nextItem = 165 + Math.random() * 145;
      }

      maybeSpawnCameo();
      if (cameo) {
        cameo.x -= dx * 1.15;
        if (!cameo.dropped && cameo.x < stageW * 0.56) {
          cameo.dropped = true;
          horizon.items.push({ x: cameo.x, yOff: 56, inkwell: true, charm: cameo.who });
        }
        if (cameo.x < -80) cameo = null;
      }

      // Generous 60% hitboxes
      const pLeft = horizon.x - 10, pRight = horizon.x + 10, pBot = groundY - horizon.y, pTop = pBot - (duckHeld && horizon.y < 6 ? 16 : 24);
      for (let i = horizon.obs.length - 1; i >= 0; i--) {
        const o = horizon.obs[i]; o.x -= dx;
        if (o.x < 30) { horizon.obs.splice(i, 1); continue; }
        const oTop = o.flying ? (groundY - 46) : (groundY - 22);
        const oBot = o.flying ? (groundY - 21) : groundY;
        if (!o.hit && invuln <= 0 && pRight > o.x - 11 && pLeft < o.x + 11 && pBot > oTop && pTop < oBot) {
          o.hit = true;
          if (shield) {
            shield = false; hudShield.classList.add('is-hidden'); invuln = 1.1;
            addBurst(horizon.x, pTop, '#5eead4', 14); ArcadeAudio.sfx('shieldBreak');
          } else {
            streak = 0; combo = 1; invuln = 0.95; horizon.x -= Math.round(48 * Math.max(0.52, stageW / 800));
            addBurst(horizon.x, pTop, '#fb7185', 10); ArcadeAudio.sfx('stumble');
            if (horizon.x <= deathX) { triggerGameOver(); return; }
          }
        }
      }

      const magR = selectedDino === 'biblio' ? 120 : 34;
      for (let i = horizon.items.length - 1; i >= 0; i--) {
        const it = horizon.items[i]; it.x -= dx;
        const iy = groundY - it.yOff;
        if (Math.hypot(it.x - horizon.x, iy - (pBot - 12)) < magR) {
          streak += selectedDino === 'rex' ? 2 : 1;
          combo = Math.min(4, 1 + Math.floor(streak / 3));
          const basePts = it.charm ? 50 : (it.inkwell ? 35 : 15);
          const pts = basePts * combo * mult;
          score += pts;
          const boostPx = (it.inkwell ? 44 : 22) * Math.max(0.55, stageW / 800);
          horizon.x = Math.min(stageW * 0.54, horizon.x + boostPx);
          addBurst(it.x, iy, it.inkwell ? '#62e6f0' : '#ffd87a', 11);
          addToast(it.charm ? GCOPY[lang].cameoToast(it.charm) : (it.inkwell ? GCOPY[lang].inkwellToast : `+${pts}`), it.x, iy - 12);
          ArcadeAudio.sfx(it.inkwell ? 'inkwell' : 'collect', combo);
          horizon.items.splice(i, 1);
        } else if (it.x < 20) {
          horizon.items.splice(i, 1);
        }
      }

      for (let i = horizon.gates.length - 1; i >= 0; i--) {
        const g = horizon.gates[i]; g.x -= dx;
        if (!g.passed && g.x <= horizon.x) {
          g.passed = true; passedIds.add(g.id);
          addToast(GCOPY[lang].overtakeToast(g.name), horizon.x + 24, groundY - 82, '#fff4d6');
          ArcadeAudio.sfx('overtake');
        }
        if (g.x < -60) horizon.gates.splice(i, 1);
      }

      updateNextRivalHud();
      if (horizon.x <= deathX) triggerGameOver();
    }

    function updateNebula(dt) {
      const moveSpd = (selectedDino === 'narraptor' ? 375 : 335);
      if (nebula.leftHeld) nebula.vx = -moveSpd;
      else if (nebula.rightHeld) nebula.vx = moveSpd;
      else nebula.vx *= 0.84;

      nebula.x += nebula.vx * dt;
      if (nebula.x < 16) nebula.x = stageW - 16;
      if (nebula.x > stageW - 16) nebula.x = 16;

      const g = (selectedDino === 'ptero' && jumpHeld && nebula.vy < 0) ? 490 : 1040;
      nebula.vy -= g * dt;
      nebula.y += nebula.vy * dt;

      if (nebula.vy < 0) {
        for (const pl of nebula.plats) {
          if (pl.broken) continue;
          if (Math.abs(nebula.x - pl.x) < pl.w * 0.56 && nebula.y <= pl.y + 12 && nebula.y >= pl.y - 16) {
            if (pl.kind === 'fragile') {
              pl.broken = true;
              addBurst(pl.x, stageH - (pl.y - nebula.camY), '#fb7185', 8);
              ArcadeAudio.sfx('stumble');
              continue;
            }
            nebula.vy = pl.kind === 'pad' ? 760 : 545;
            ArcadeAudio.sfx(pl.kind === 'pad' ? 'doubleJump' : 'jump');
            addBurst(pl.x, stageH - (pl.y - nebula.camY), pl.kind === 'pad' ? '#ffd87a' : '#62e6f0', 6);
            if (Math.random() < 0.36) nebula.items.push({ x: pl.x, y: pl.y + 28, inkwell: Math.random() < 0.32 });
          }
        }
      }

      if (nebula.y > nebula.maxAlt) {
        score += (nebula.y - nebula.maxAlt) * 0.35;
        nebula.maxAlt = nebula.y;
      }
      const targetCam = Math.max(nebula.camY, nebula.y - stageH * 0.52);
      nebula.camY += (targetCam - nebula.camY) * Math.min(1, dt * 8);

      for (const pl of nebula.plats) {
        if (pl.vx) {
          pl.x += pl.vx * dt;
          if (pl.x < 52 || pl.x > stageW - 52) pl.vx *= -1;
        }
        if (pl.y < nebula.camY - 90) {
          pl.y += 9 * 54;
          pl.x = 56 + Math.random() * Math.max(100, stageW - 112);
          pl.w = 94;
          const fragileCount = nebula.plats.filter(p => p.kind === 'fragile' && !p.broken).length;
          pl.kind = Math.random() < 0.22 ? 'pad' : (fragileCount < 2 && Math.random() < 0.20 ? 'fragile' : 'book');
          pl.vx = (score > 350 && pl.kind === 'book' && Math.random() < 0.30) ? ((Math.random() < 0.5 ? -1 : 1) * (42 + Math.min(48, score * 0.03))) : 0;
          pl.broken = false;
        }
      }

      const magR = selectedDino === 'biblio' ? 115 : 32;
      for (let i = nebula.items.length - 1; i >= 0; i--) {
        const it = nebula.items[i];
        const sy = stageH - (it.y - nebula.camY);
        if (Math.hypot(it.x - nebula.x, sy - (stageH - (nebula.y - nebula.camY) - 14)) < magR) {
          const pts = it.inkwell ? 35 : 15;
          score += pts;
          if (it.inkwell) nebula.vy = Math.max(nebula.vy, 650);
          addBurst(it.x, sy, it.inkwell ? '#62e6f0' : '#ffd87a', 9);
          addToast(it.inkwell ? GCOPY[lang].inkwellToast : `+${pts}`, it.x, sy - 10);
          ArcadeAudio.sfx(it.inkwell ? 'inkwell' : 'collect', combo);
          nebula.items.splice(i, 1);
        } else if (sy > stageH + 50) {
          nebula.items.splice(i, 1);
        }
      }

      const nw = worldOf(score);
      if (nw !== worldIdx) {
        worldIdx = nw;
        codexPulse = 1.0;
        hudWorld.textContent = GCOPY[lang].worlds[worldIdx];
        ArcadeAudio.sfx('worldShift');
      }

      updateNextRivalHud();
      if (nebula.y < nebula.camY - stageH * 0.58) triggerGameOver();
    }

    function drawCodexBackdrop(time) {
      const alpha = Math.max(0.09, codexPulse * 0.28);
      ctx.save();
      ctx.translate(stageW * 0.5, stageH * 0.46);
      ctx.strokeStyle = `rgba(235, 208, 140, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.1;
      const rad = Math.min(stageW, stageH) * 0.35;
      ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
      ctx.rotate(time * 0.06);
      ctx.setLineDash([7, 9]);
      ctx.beginPath(); ctx.arc(0, 0, rad * 0.78, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // 8 cardinal codex rays
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * i) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rad * 0.78, Math.sin(a) * rad * 0.78);
        ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawCallout(c, text, x, y, strokeCol, bgCol = 'rgba(4,10,24,0.78)') {
      c.save();
      c.font = '600 9.5px "Plus Jakarta Sans", sans-serif';
      const tw = c.measureText(text).width + 14;
      const rx = Math.max(8, Math.min(stageW - tw - 8, x - tw * 0.5));
      const ry = y - 10;
      c.fillStyle = bgCol;
      c.strokeStyle = strokeCol;
      c.lineWidth = 1;
      c.beginPath(); c.roundRect(rx, ry, tw, 19, 9.5); c.fill(); c.stroke();
      c.fillStyle = '#fff8eb';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(text, rx + tw * 0.5, ry + 9.5);
      c.restore();
    }

    // Mario-Party-style LIVE interactive preview while in 'idle'!
    function drawLivePreview(time) {
      const isEs = lang === 'es';
      if (mode === 'horizon') {
        const groundY = stageH * 0.67;
        ctx.strokeStyle = '#ebd08c'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(stageW * 0.06, groundY); ctx.lineTo(stageW, groundY); ctx.stroke();
        drawBlackHole(ctx, stageW * 0.08, groundY - 36, time);

        // ×3 Risk Zone visual shimmer band near black hole
        const zoneW = stageW * 0.16;
        const zg = ctx.createLinearGradient(stageW * 0.08, 0, stageW * 0.08 + zoneW, 0);
        zg.addColorStop(0, 'rgba(255, 126, 182, 0.22)');
        zg.addColorStop(1, 'rgba(255, 126, 182, 0)');
        ctx.fillStyle = zg;
        ctx.fillRect(stageW * 0.08, groundY - 92, zoneW, 92);
        drawCallout(ctx, isEs ? 'ZONA ×3' : '×3 ZONE', stageW * 0.15, groundY - 82, '#ff7eb6');

        // Looping showcase obstacles: books, volcano, quetzalcoatl
        const speed = 132;
        const kinds = ['books', 'volcano', 'quetzal'];
        const dinoX = stageW * 0.40;
        let jumpH = 0;
        let labeledObs = false;
        kinds.forEach((k, idx) => {
          const ox = stageW + 60 - (((time * speed) + idx * 240) % (stageW + 220));
          drawObstacleArt(ctx, k, ox, groundY, time);
          if (!labeledObs && ox > stageW * 0.56 && ox < stageW * 0.88) {
            labeledObs = true;
            drawCallout(ctx, isEs ? '▲ SALTA' : '▲ JUMP', ox, groundY - 48, '#ff7eb6');
          }
          const dist = Math.abs(ox - dinoX);
          if (dist < 62) {
            jumpH = Math.max(jumpH, Math.sin(((62 - dist) / 62) * Math.PI * 0.5) * 68);
          }
        });
        // Floating glowing inkwell demo
        const inkX = stageW + 40 - (((time * speed) + 120) % (stageW + 220));
        drawInkwell(ctx, inkX, groundY - 64, time);
        if (inkX > stageW * 0.25 && inkX < stageW * 0.88) {
          drawCallout(ctx, isEs ? '✒ +35 IMPULSO' : '✒ +35 BOOST', inkX, groundY - 96, '#ffd87a');
        }
        drawDino(ctx, selectedDino, dinoX, groundY - jumpH, 1.15, false, time * 12, false, selectedDino === 'glosa');
      } else {
        // Live Mode 02 Nebula Jump preview: bouncing dino across colorful book/gold platforms
        const basePlatforms = [
          { nx: 0.28, ny: 0.62, kind: 'book' },
          { nx: 0.56, ny: 0.47, kind: 'pad' },
          { nx: 0.36, ny: 0.33, kind: 'book' },
          { nx: 0.68, ny: 0.26, kind: 'fragile' }
        ];
        // Glowing Top 10 horizontal line
        const lineY = stageH * 0.22;
        ctx.strokeStyle = 'rgba(255,216,122,0.55)';
        ctx.setLineDash([5, 5]);
        ctx.beginPath(); ctx.moveTo(24, lineY); ctx.lineTo(stageW - 24, lineY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#ffd87a'; ctx.font = '10px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'right';
        ctx.fillText('✦ #1 TuMaestra_ · 1120', stageW - 26, lineY - 6);

        basePlatforms.forEach(pl => {
          const px = pl.nx * stageW;
          const py = pl.ny * stageH;
          ctx.fillStyle = pl.kind === 'pad' ? '#ffd87a' : (pl.kind === 'fragile' ? 'rgba(251,113,133,0.48)' : '#1f4d7a');
          ctx.strokeStyle = pl.kind === 'pad' ? '#fffbeb' : (pl.kind === 'fragile' ? '#fda4af' : '#62e6f0');
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.roundRect(px - 46, py - 6, 92, 12, 6); ctx.fill(); ctx.stroke();
        });

        drawCallout(ctx, isEs ? '★ REBOTE DORADO' : '★ GOLD BOOST', stageW * 0.56, stageH * 0.47 + 20, '#ffd87a');
        drawCallout(ctx, isEs ? '✕ SE ROMPE' : '✕ CRACKED', stageW * 0.68, stageH * 0.26 - 18, '#fb7185');

        drawInkwell(ctx, stageW * 0.36, stageH * 0.25, time);
        const hopPhase = (time * 2.2) % 1;
        const hopY = Math.sin(hopPhase * Math.PI) * 72;
        const dx = stageW * (0.42 + Math.sin(time * 1.1) * 0.13);
        const dy = stageH * 0.56 - hopY;
        drawDino(ctx, selectedDino, dx, dy, 1.10, false, time * 10, false, selectedDino === 'glosa');
        drawCallout(ctx, isEs ? '← MUEVE →' : '← MOVE →', dx, dy - 42, '#62e6f0');
      }
    }

    function loop(now) {
      const dt = Math.min((now - (loop.last || now)) / 1000, 0.045);
      loop.last = now;
      const time = now * 0.001;
      if (codexPulse > 0.25) codexPulse = Math.max(0.25, codexPulse - dt * 0.35);

      if (phase === 'playing') {
        if (mode === 'horizon') updateHorizon(dt); else updateNebula(dt);
        hudScore.textContent = String(Math.floor(score)).padStart(4, '0');
        hudCombo.classList.toggle('is-hidden', combo <= 1);
        hudCombo.textContent = `×${combo}`;
      }

      // Rich colorful cosmic arena sky (matching world palette + nebula glows)
      const wc = WORLD_COLORS[worldIdx];
      const grad = ctx.createLinearGradient(0, 0, 0, stageH);
      grad.addColorStop(0, wc.top);
      grad.addColorStop(0.55, wc.mid);
      grad.addColorStop(1, wc.bot);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, stageW, stageH);

      const nA = ctx.createRadialGradient(stageW * 0.24, stageH * 0.28, 10, stageW * 0.24, stageH * 0.28, stageW * 0.42);
      nA.addColorStop(0, wc.nebA); nA.addColorStop(1, 'transparent');
      ctx.fillStyle = nA; ctx.fillRect(0, 0, stageW, stageH);

      const nB = ctx.createRadialGradient(stageW * 0.80, stageH * 0.35, 10, stageW * 0.80, stageH * 0.35, stageW * 0.38);
      nB.addColorStop(0, wc.nebB); nB.addColorStop(1, 'transparent');
      ctx.fillStyle = nB; ctx.fillRect(0, 0, stageW, stageH);

      // Twinkling stars inside arena
      for (const st of arenaStars) {
        const tw = 0.35 + 0.65 * Math.sin(time * 2.1 + st.p);
        ctx.globalAlpha = tw * 0.85;
        ctx.fillStyle = st.c;
        ctx.beginPath(); ctx.arc(st.nx * stageW, st.ny * stageH, st.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      drawCodexBackdrop(time);

      if (phase === 'idle') {
        drawLivePreview(time);
      } else if (mode === 'horizon') {
        const groundY = stageH * 0.78;
        ctx.strokeStyle = wc.line; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(stageW * 0.05, groundY); ctx.lineTo(stageW, groundY); ctx.stroke();
        drawBlackHole(ctx, stageW * 0.06, groundY - 40, time);

        for (const g of horizon.gates) {
          ctx.strokeStyle = 'rgba(255,216,122,0.68)'; ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(g.x, groundY); ctx.lineTo(g.x, groundY - 120); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = '#ffd87a'; ctx.font = '10px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center';
          ctx.fillText(`✦ #${g.rank} ${g.name} · ${g.score}`, g.x, groundY - 128);
        }
        for (const it of horizon.items) {
          if (it.inkwell) drawInkwell(ctx, it.x, groundY - it.yOff, time);
          else drawStarVoluta(ctx, it.x, groundY - it.yOff, time);
        }
        for (const o of horizon.obs) drawObstacleArt(ctx, o.kind, o.x, o.flying ? groundY - 24 : groundY, time);

        if (cameo) {
          const img = cameo.isMatilda ? matildaImg : hanaImg;
          const ok = cameo.isMatilda ? matildaLoaded : hanaLoaded;
          if (ok) {
            ctx.drawImage(img, cameo.x - 28, cameo.y - 24, 56, 44);
          } else {
            ctx.save(); ctx.translate(cameo.x, cameo.y);
            ctx.fillStyle = '#ffd87a'; ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(`🐾 ${cameo.who}`, 0, 0);
            ctx.restore();
          }
        }
        drawDino(ctx, selectedDino, horizon.x, groundY - horizon.y, 1.12, duckHeld && horizon.y < 6, horizon.dist * 0.085, invuln > 0 && Math.floor(time * 16) % 2 === 0, shield);
      } else {
        // Horizontal Top 10 altitude lines in Nebula Jump
        (scoresByMode.nebula || []).slice(0, 5).forEach((r, idx) => {
          const ry = r.score / 0.35;
          const sy = stageH - (ry - nebula.camY);
          if (sy > 24 && sy < stageH - 24) {
            ctx.strokeStyle = 'rgba(255,216,122,0.5)'; ctx.setLineDash([5, 5]);
            ctx.beginPath(); ctx.moveTo(16, sy); ctx.lineTo(stageW - 16, sy); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = '#ffd87a'; ctx.font = '10px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'right';
            ctx.fillText(`✦ #${idx + 1} ${r.name} · ${r.score}`, stageW - 20, sy - 5);
          }
        });

        for (const pl of nebula.plats) {
          if (pl.broken) continue;
          const sy = stageH - (pl.y - nebula.camY);
          if (sy < -30 || sy > stageH + 30) continue;
          ctx.fillStyle = pl.kind === 'pad' ? '#ffd87a' : (pl.kind === 'fragile' ? 'rgba(251,113,133,0.48)' : '#1f4d7a');
          ctx.strokeStyle = pl.kind === 'pad' ? '#fffbeb' : (pl.kind === 'fragile' ? '#fda4af' : '#62e6f0');
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.roundRect(pl.x - pl.w * 0.5, sy - 6, pl.w, 12, 6); ctx.fill(); ctx.stroke();
        }
        for (const it of nebula.items) {
          const sy = stageH - (it.y - nebula.camY);
          if (it.inkwell) drawInkwell(ctx, it.x, sy, time);
          else drawStarVoluta(ctx, it.x, sy, time);
        }
        drawDino(ctx, selectedDino, nebula.x, stageH - (nebula.y - nebula.camY), 1.06, false, time * 12, false, shield);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt * 1.4;
        if (pt.life <= 0) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = pt.life; ctx.fillStyle = pt.c; ctx.beginPath(); ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (let i = toasts.length - 1; i >= 0; i--) {
        const ts = toasts[i]; ts.y += ts.vy * dt; ts.life -= dt * 0.9;
        if (ts.life <= 0) { toasts.splice(i, 1); continue; }
        ctx.globalAlpha = ts.life; ctx.fillStyle = ts.col; ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(ts.txt, ts.x, ts.y);
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(loop);
    }

    applyLang(lang);
    resetIdle();
    fetchLB('horizon');
    fetchLB('nebula');
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootGame, { once: true });
  } else {
    bootGame();
  }
})();
