/* =========================================================================
   ACADEMIC REX ARCADE — 3-Mode Pro Engine (v60)
   - Dedicated 3-track .m4a music with smooth crossfade + 3-state audio
   - Mode 01: Event Horizon Escape (Slower fair start, real collision loss,
     clear red danger bases vs high gold star arcs, black hole spiral vortex)
   - Mode 02: Save the Semester! (Outer Space backdrop, Dino Spaceships,
     always-visible HUD hearts, progressive difficulty, REPORTE enemy,
     hostile red attack glow, clean cutout TuMaestra boss, Hana & Matilda
     exploding tennis-ball rings, Ajolote ally & Agüita de Coco!)
   - Mode 03: Copa TuMaestra (Pro Mario-Kart-64-style 3-Lap Curved Race on a
     Mexican dirt/barrio street with Baches, Topes, Steer, Accelerate, Brake,
     Drift + Mini-Turbo sparks, Top-Left Item Box w/ drawn icons, Big 1st-6th
     Rank, TIME, LAP 1/3, and 5 real racers: Hana, Matilda & Top 10 Ghosts!)
   ========================================================================= */
(() => {
  'use strict';

  function bootArcade() {
    if (window.SITE_SKY && window.SITE_SKY.start) {
      window.SITE_SKY.start();
    }
    const ART = window.ARCADE_ART;
    if (!ART) return;

    const DINO_IDS = ART.DINO_IDS;
    const MODES = ['horizon', 'shooter', 'kart'];
    const DIFF_MULT = { easy: 1.0, medium: 1.25, hard: 1.55 };

    // Authentic Mexican Items (ZERO beer — replaced with Agüita de Coco en bolsita + Ajolote Cósmico!)
    const MEX_ITEMS = {
      cobija:    { es: 'Cobija Tigre',    en: 'Tiger Blanket',   hintEs: 'Invencible',      hintEn: 'Invincible',   col: '#fb923c' },
      elote:     { es: 'Elote',           en: 'Street Elote',    hintEs: 'Turbo / ×3',      hintEn: 'Boost / ×3',   col: '#facc15' },
      huarache:  { es: 'Huarache',        en: 'Huarache',        hintEs: 'Lanza al frente', hintEn: 'Throw ahead',  col: '#f59e0b' },
      molcajete: { es: 'Molcajete',       en: 'Molcajete',       hintEs: 'Salsa atrás',     hintEn: 'Salsa behind', col: '#4ade80' },
      sanjuan:   { es: 'Huevos S.Juana',  en: 'San Juana Eggs',  hintEs: 'Escudo',          hintEn: 'Shield',       col: '#fef3c7' },
      bolsa:     { es: 'Bolsa Mandado',   en: 'Market Bag',      hintEs: 'Bono +80',        hintEn: 'Bonus +80',    col: '#fb7185' },
      balero:    { es: 'Balero',          en: 'Wooden Balero',   hintEs: 'Órbita escudo',   hintEn: 'Orbit shield', col: '#38bdf8' },
      tortillas: { es: 'Tortillas',       en: 'Tortillas',       hintEs: '+Vida / Impulso', hintEn: '+Life / Boost', col: '#fde68a' },
      loteria:   { es: 'Lotería',         en: 'Lotería Card',    hintEs: 'Puntos ×2',       hintEn: 'Double PTS',   col: '#c084fc' },
      coco:      { es: 'Agua de Coco',    en: 'Coconut Water',   hintEs: '+Vida y Turbo',   hintEn: '+Life & Boost', col: '#38bdf8' },
      ajolote:   { es: 'Ajolote',         en: 'Axolotl Ally',    hintEs: 'Aliado cósmico',  hintEn: 'Cosmic ally',  col: '#f472b6' }
    };

    const GCOPY = {
      en: {
        pageTitle: 'Academic Rex Arcade — María F. Guzmán',
        backHome: '← Home',
        eyebrow: 'Interactive Universe · 3 Modes · Original Soundtracks',
        title: 'Academic Rex Arcade',
        modeHorizonTitle: 'Event Horizon Escape',
        modeHorizonSub: 'Runner · Outrun the black hole',
        modeShooterTitle: 'Save the Semester!',
        modeShooterSub: 'Space Shooter · Dino Spaceships',
        modeKartTitle: 'Copa TuMaestra',
        modeKartSub: '3-Lap Kart Race · Curves & Drift',
        diffEasy: 'Easy', diffMedium: 'Medium', diffHard: 'Hard',
        sndAll: '♪ Music + SFX', sndSfx: '✦ SFX Only', sndOff: 'Silent',
        hdrAll: 'MUS + SFX', hdrSfx: 'SFX ONLY', hdrOff: 'SILENT',
        startBtn: 'Play ▸',
        ptsLabel: 'PTS',
        saveScoreBtn: 'Save Record',
        retryBtn: 'Rematch ↻',
        switchModeBtn: 'Next Mode →',
        discTag: '✦ From the Archive',
        triviaTag: '✦ Bonus Trivia (+60 PTS)',
        skipTrivia: 'Skip',
        triviaCorrect: '✦ Correct! +60 PTS added to your score.',
        triviaWrong: 'Not quite — still ready to save or rematch!',
        hallKicker: '♛ Hall of Fame · Top 10',
        hallFootnote: 'Beat any score to race as a ghost and claim the crown.',
        footerCredit: '© 2027 María F. Guzmán · Academic Rex Arcade',
        footerContact: 'Contact',
        nickPlaceholder: 'Your nickname...',
        previewLabels: {
          horizon: 'LIVE PREVIEW · 01 EVENT HORIZON ESCAPE',
          shooter: 'LIVE PREVIEW · 02 SAVE THE SEMESTER! (SPACE)',
          kart:    'LIVE PREVIEW · 03 COPA TUMAESTRA (3 LAPS)'
        },
        trackNames: {
          horizon: '♪ The Perfect Run',
          shooter: '♪ Tactical Overdrive',
          kart:    '♪ Triceratops Turbo'
        },
        guides: {
          horizon: {
            avoid: 'Jump red-glow books, Quetzalcóatl, volcano & DUE DATE',
            collect: 'Jump for golden Stars (★) & Piñatas (Axolotl & Coco!)',
            trick: 'Tap = quick low hop · Hold = high jump · ↓ = fast drop',
            hint: 'Space / ↑: Jump (tap or hold) · ↓: Fast Drop · E: Use Item'
          },
          shooter: {
            avoid: 'Dodge red-glow 5.0s, DUE DATE, Report & Boss blasts',
            collect: 'Pilot your Dino Spaceship! Grab Stars, Axolotl & Coco',
            trick: 'Space / Click Top-Left Box to trigger Mexican Items!',
            hint: '← → / A D / Drag: Pilot Ship · Space / E: Use Item'
          },
          kart: {
            avoid: 'Baches & Topes slow you down — finish 3 Laps first!',
            collect: 'Pop Piñatas: Item appears Top-Left · Space to launch!',
            trick: 'Hold Shift while turning to DRIFT for Mini-Turbo!',
            hint: '↑ Gas · ↓ Brake · ← → Steer · Shift Drift · Space Item'
          }
        },
        goKicker: {
          horizon: 'Swallowed by the Event Horizon!',
          shooter: 'The Semester Got Away!',
          kart:    'Checkered Flag · Race Finished!'
        },
        nextRival: (rank, name, sc) => `✦ Next rival #${rank}: ${name} (${sc})`,
        leadingRival: '♛ You hold the #1 crown!',
        nudgeAway: (diff, name, rank) => `Only ${diff} pts away from passing ${name} (#${rank})!`,
        nudgeNewKing: '♛ NEW #1 RECORD! Save your nickname.',
        nudgeTop10: '✦ Top 10 score! Save your nickname.',
        savedOk: (rank) => rank ? `✦ Saved at #${rank}!` : '✦ Record saved!',
        savedLocal: '✦ Saved locally (connect Upstash Redis in Vercel for Global).',
        overtakeToast: (name) => `♛ Passed ${name}!`,
        honorToast: '♛ HONORIS CAUSA OF THE COSMOS (99,999)!',
        spaceWorld: 'Deep Space Orbit',
        mexicoWorld: 'Barrio Mexa Circuit',
        dinos: {
          rex:       { name: 'AcademicRex',     tag: '×2–×4 Combo', ability: 'Golden Streak — Faster ×2–×4 star combos with golden aura.' },
          ptero:     { name: 'Dr. Pterodactyl', tag: 'Smooth Glide', ability: 'Smooth Glide — Hold jump while falling to glide cleanly.' },
          biblio:    { name: 'Bibliosaurus',    tag: 'Star Magnet',  ability: 'Star Magnet — Visible aqua aura pulls nearby stars.' },
          glosa:     { name: 'Glosatops',       tag: 'Gloss Shield', ability: 'Gloss Shield — Starts with a bubble shield (recharges every 15 ★).' },
          narraptor: { name: 'Narraptor',       tag: 'Fast Agility', ability: 'Narrative Agility — Tiny hands, sickle claws & snappy drift/jumps.' }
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
          { text: '“Play Brown. Play Loud.” — Started streaming with Call of Duty Mobile & Genshin Impact.', url: 'digital.html#gaming-streaming', cta: 'Visit Digital Hub →' }
        ]
      },
      es: {
        pageTitle: 'Academic Rex Arcade — María F. Guzmán',
        backHome: '← Inicio',
        eyebrow: 'Universo Interactivo · 3 Modos · Soundtracks Originales',
        title: 'Academic Rex Arcade',
        modeHorizonTitle: 'Fuga del Horizonte',
        modeHorizonSub: 'Runner · Escapa del hoyo negro',
        modeShooterTitle: '¡Salva el Semestre!',
        modeShooterSub: 'Shooter Espacial · Naves Dino',
        modeKartTitle: 'Copa TuMaestra',
        modeKartSub: 'Carreras 3 Vueltas · Curvas y Derrape',
        diffEasy: 'Fácil', diffMedium: 'Medio', diffHard: 'Difícil',
        sndAll: '♪ Música + SFX', sndSfx: '✦ Solo SFX', sndOff: 'Silencio',
        hdrAll: 'MÚS + SFX', hdrSfx: 'SOLO SFX', hdrOff: 'SILENCIO',
        startBtn: 'Jugar ▸',
        ptsLabel: 'PTS',
        saveScoreBtn: 'Guardar récord',
        retryBtn: 'Revancha ↻',
        switchModeBtn: 'Siguiente modo →',
        discTag: '✦ Del Archivo',
        triviaTag: '✦ Trivia Bonus (+60 PTS)',
        skipTrivia: 'Saltar',
        triviaCorrect: '✦ ¡Correcto! +60 PTS sumados a tu partida.',
        triviaWrong: 'Casi — ¡igual puedes guardar o darle revancha!',
        hallKicker: '♛ Salón de la Fama · Top 10',
        hallFootnote: 'Supera cualquier récord para correr como fantasma y ganar la corona.',
        footerCredit: '© 2027 María F. Guzmán · Academic Rex Arcade',
        footerContact: 'Contacto',
        nickPlaceholder: 'Tu apodo...',
        previewLabels: {
          horizon: 'VISTA PREVIA · 01 FUGA DEL HORIZONTE',
          shooter: 'VISTA PREVIA · 02 ¡SALVA EL SEMESTRE! (ESPACIO)',
          kart:    'VISTA PREVIA · 03 COPA TUMAESTRA (3 VUELTAS)'
        },
        trackNames: {
          horizon: '♪ The Perfect Run',
          shooter: '♪ Tactical Overdrive',
          kart:    '♪ Triceratops Turbo'
        },
        guides: {
          horizon: {
            avoid: 'Salta obstáculos con base roja: libros, Quetzalcóatl y FECHA LÍMITE',
            collect: 'Brinca por Estrellas (★) y Piñatas (Ajolote y Agua de Coco)',
            trick: 'Toque corto = brinquito · Sostener = alto · ↓ = bajar rápido',
            hint: 'Espacio / ↑: Saltar (corto o alto) · ↓: Bajar · E: Usar ítem'
          },
          shooter: {
            avoid: 'Esquiva enemigos rojos: 5.0, FECHA LÍMITE, Reporte y Jefes',
            collect: '¡Pilotea tu Nave Dino! Agarra Estrellas, Ajolote y Agua de Coco',
            trick: 'Espacio o clic en la caja arriba-izq para usar tu ítem mexa',
            hint: '← → / A D / Arrastrar: Nave · Espacio / E: Usar ítem'
          },
          kart: {
            avoid: 'Baches y Topes te frenan (NO pierdes) — ¡llega 1.º en 3 Vueltas!',
            collect: 'Rompe Piñatas: el ítem sale arriba-izq · Espacio para lanzarlo',
            trick: 'Mantén Shift al girar para DERRAPAR y sacar Mini-Turbo',
            hint: '↑ Acelerar · ↓ Frenar · ← → Volante · Shift Derrapar · Espacio Ítem'
          }
        },
        goKicker: {
          horizon: '¡Te tragó el Horizonte de Eventos!',
          shooter: '¡Se fue el semestre!',
          kart:    '¡Bandera a cuadros · Meta!'
        },
        nextRival: (rank, name, sc) => `✦ Próximo rival #${rank}: ${name} (${sc})`,
        leadingRival: '♛ ¡Tienes la corona del #1!',
        nudgeAway: (diff, name, rank) => `¡Te faltaron ${diff} pts para bajar a ${name} (#${rank})!`,
        nudgeNewKing: '♛ ¡NUEVO RÉCORD #1! Guarda tu apodo.',
        nudgeTop10: '✦ ¡Entraste al Top 10! Guarda tu apodo.',
        savedOk: (rank) => rank ? `✦ ¡Guardado en #${rank}!` : '✦ ¡Récord guardado!',
        savedLocal: '✦ Guardado localmente (conecta Upstash Redis en Vercel para Global).',
        overtakeToast: (name) => `♛ ¡Superaste a ${name}!`,
        honorToast: '♛ ¡DOCTORADO HONORIS CAUSA DEL COSMOS (99,999)!',
        spaceWorld: 'Espacio Profundo',
        mexicoWorld: 'Circuito Barrio Mexa',
        dinos: {
          rex:       { name: 'AcademicRex',     tag: 'Combo ×2–×4', ability: 'Racha dorada — Sube más rápido el combo ×2–×4 con aura dorada.' },
          ptero:     { name: 'Dr. Pterodáctilo', tag: 'Planeo suave', ability: 'Planeo suave — Sostén salto al caer para planear con estela índigo.' },
          biblio:    { name: 'Bibliosaurio',    tag: 'Imán ★',       ability: 'Imán de estrellas — Aro aguamarina visible que jala estrellas.' },
          glosa:     { name: 'Glosatops',       tag: 'Escudo',       ability: 'Escudo de glosa — Empieza con burbuja protectora (recarga cada 15 ★).' },
          narraptor: { name: 'Narraptor',       tag: 'Agilidad',     ability: 'Agilidad narrativa — Manitas chiquitas, doble garra y derrape ágil.' }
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

    /* ---------------------------------------------------------------------
       DEDICATED 3-TRACK SMOOTH CROSSFADE AUDIO ENGINE (NO site ambient audio!)
       --------------------------------------------------------------------- */
    const ArcadeSound = (() => {
      const TRACK_URLS = {
        horizon: 'assets/arcade-horizon.m4a',
        shooter: 'assets/arcade-shooter.m4a',
        kart:    'assets/arcade-kart.m4a'
      };
      const TARGET_VOL = 0.34;
      const STORAGE_KEY = 'mfg_arcade_audio_v60';
      let audioMode = 'all';
      try {
        const s = localStorage.getItem(STORAGE_KEY);
        if (s === 'all' || s === 'sfx' || s === 'off') audioMode = s;
      } catch {}

      const tracks = {}, fades = {};
      let activeMode = 'horizon', unlocked = false, ac = null;

      function getTrack(m) {
        if (!tracks[m]) {
          const a = new Audio(TRACK_URLS[m]);
          a.loop = true; a.preload = 'metadata'; a.volume = 0;
          tracks[m] = a;
        }
        return tracks[m];
      }

      function fadeTrack(m, target, ms, pauseOnZero = false) {
        const a = tracks[m];
        if (!a) return;
        if (fades[m]) cancelAnimationFrame(fades[m]);
        const startVol = a.volume, t0 = performance.now();
        function step(now) {
          const u = Math.min(1, (now - t0) / Math.max(1, ms));
          a.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * u));
          if (u < 1) fades[m] = requestAnimationFrame(step);
          else { fades[m] = null; if (pauseOnZero && target <= 0.001) { try { a.pause(); } catch {} } }
        }
        fades[m] = requestAnimationFrame(step);
      }

      function playModeTrack(m) {
        activeMode = m;
        MODES.forEach(k => { if (k !== m && tracks[k]) fadeTrack(k, 0, 360, true); });
        if (audioMode !== 'all') { if (tracks[m]) fadeTrack(m, 0, 280, true); return; }
        const a = getTrack(m);
        const p = a.play();
        if (p && p.then) {
          p.then(() => { unlocked = true; if (audioMode === 'all' && activeMode === m) fadeTrack(m, TARGET_VOL, 680, false); }).catch(() => {});
        } else {
          fadeTrack(m, TARGET_VOL, 680, false);
        }
      }

      function setAudioMode(next) {
        if (next !== 'all' && next !== 'sfx' && next !== 'off') next = 'all';
        audioMode = next;
        try { localStorage.setItem(STORAGE_KEY, audioMode); } catch {}
        if (audioMode === 'all') playModeTrack(activeMode);
        else MODES.forEach(k => { if (tracks[k]) fadeTrack(k, 0, 320, true); });
        syncAudioUI();
      }

      function cycleAudioMode() {
        if (audioMode === 'all') setAudioMode('sfx');
        else if (audioMode === 'sfx') setAudioMode('off');
        else setAudioMode('all');
      }

      function ensureAc() {
        if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return true; }
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return false;
        try { ac = new Ctor(); return true; } catch { return false; }
      }

      function unlockAndEnsure() {
        if (!unlocked && audioMode === 'all') playModeTrack(activeMode);
        ensureAc();
      }

      function tone(f1, f2, dur, vol, type = 'triangle', delay = 0) {
        if (audioMode === 'off' || !ensureAc()) return;
        const t0 = ac.currentTime + 0.008 + delay;
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = type; o.frequency.setValueAtTime(f1, t0);
        if (f2 && f2 !== f1) o.frequency.exponentialRampToValueAtTime(Math.max(24, f2), t0 + dur);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g); g.connect(ac.destination);
        o.start(t0); o.stop(t0 + dur + 0.025);
      }

      function sfx(kind, comboLvl = 1) {
        if (audioMode === 'off') return;
        const p = 1 + Math.min(comboLvl - 1, 3) * 0.11;
        if (kind === 'jump')        { tone(310, 620, 0.10, 0.075, 'triangle'); }
        else if (kind === 'slam')   { tone(280, 110, 0.09, 0.065, 'sine'); }
        else if (kind === 'star')   { tone(784 * p, 1046 * p, 0.08, 0.065, 'sine'); tone(1046 * p, 1318 * p, 0.10, 0.055, 'triangle', 0.045); }
        else if (kind === 'pinata') { [523, 659, 784, 1046].forEach((f, i) => tone(f, f * 1.05, 0.11, 0.065, 'triangle', i * 0.04)); }
        else if (kind === 'item')   { tone(440, 880, 0.14, 0.075, 'triangle'); tone(660, 1320, 0.16, 0.06, 'sine', 0.06); }
        else if (kind === 'turbo')  { tone(340, 960, 0.22, 0.075, 'sawtooth'); tone(540, 1280, 0.20, 0.05, 'triangle', 0.05); }
        else if (kind === 'pew')    { tone(920, 460, 0.055, 0.026, 'triangle'); }
        else if (kind === 'hit')    { tone(190, 85, 0.10, 0.072, 'sawtooth'); }
        else if (kind === 'bonk')   { tone(480, 140, 0.16, 0.085, 'triangle'); }
        else if (kind === 'salsa')  { tone(240, 520, 0.14, 0.07, 'sine'); tone(520, 180, 0.14, 0.06, 'triangle', 0.08); }
        else if (kind === 'shield') { tone(820, 260, 0.20, 0.075, 'triangle'); }
        else if (kind === 'overtake' || kind === 'lap') { tone(587, 587, 0.09, 0.065, 'triangle', 0); tone(784, 784, 0.10, 0.065, 'triangle', 0.08); tone(1174, 1174, 0.24, 0.075, 'sine', 0.16); }
        else if (kind === 'boss')   { tone(180, 120, 0.24, 0.08, 'sawtooth', 0); tone(140, 85, 0.28, 0.08, 'triangle', 0.14); }
        else if (kind === 'select') { tone(520, 740, 0.08, 0.055, 'sine'); }
        else if (kind === 'gameover') { tone(320, 130, 0.28, 0.08, 'triangle', 0); tone(195, 62, 0.44, 0.08, 'sine', 0.14); }
      }

      return { getMode: () => audioMode, setAudioMode, cycleAudioMode, playModeTrack, unlockAndEnsure, sfx };
    })();

    const SEED_SCORES = {
      horizon: [
        { id: 'h1', name: 'TuMaestra', score: 1450, dino: 'rex' },
        { id: 'h2', name: 'S.Samuels', score: 980,  dino: 'ptero' },
        { id: 'h3', name: 'Matilda',   score: 640,  dino: 'narraptor' },
        { id: 'h4', name: 'Hana',      score: 420,  dino: 'glosa' },
        { id: 'h5', name: 'Zuli',      score: 260,  dino: 'biblio' }
      ],
      shooter: [
        { id: 'sh1', name: 'TuMaestra', score: 1850, dino: 'narraptor' },
        { id: 'sh2', name: 'S.Samuels', score: 1240, dino: 'biblio' },
        { id: 'sh3', name: 'Matilda',   score: 820,  dino: 'rex' },
        { id: 'sh4', name: 'Hana',      score: 540,  dino: 'glosa' },
        { id: 'sh5', name: 'Zuli',      score: 310,  dino: 'ptero' }
      ],
      kart: [
        { id: 'k1', name: 'TuMaestra', score: 1620, dino: 'glosa' },
        { id: 'k2', name: 'S.Samuels', score: 1250, dino: 'ptero' },
        { id: 'k3', name: 'Zuli',      score: 980,  dino: 'biblio' },
        { id: 'k4', name: 'Matilda',   score: 790,  dino: 'narraptor' },
        { id: 'k5', name: 'Hana',      score: 620,  dino: 'rex' }
      ]
    };

    let lang = 'es';
    try {
      const sl = localStorage.getItem('mfg_lang');
      lang = sl === 'en' ? 'en' : (sl === 'es' ? 'es' : (document.documentElement.lang === 'es' ? 'es' : 'en'));
    } catch {}
    let mode = 'horizon', diff = 'medium', selectedDino = 'rex';
    try { const sd = localStorage.getItem('mfg_rex_dino'); if (sd && DINO_IDS.includes(sd)) selectedDino = sd; } catch {}

    let scoresByMode = { horizon: SEED_SCORES.horizon.slice(), shooter: SEED_SCORES.shooter.slice(), kart: SEED_SCORES.kart.slice() };
    let storageKind = 'local';

    function loadLocal(m) {
      try {
        const raw = localStorage.getItem(`mfg_rex_lb_v60_${m}`);
        if (raw) { const p = JSON.parse(raw); if (Array.isArray(p) && p.length) return p.slice(0, 10); }
      } catch {}
      return SEED_SCORES[m].map(x => ({ ...x }));
    }
    function saveLocal(m, list) { try { localStorage.setItem(`mfg_rex_lb_v60_${m}`, JSON.stringify(list.slice(0, 10))); } catch {} }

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
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode: m, name, score: sc, dino, world, durationMs })
        });
        const data = await res.json();
        if (res.ok && data && data.ok && data.storage === 'global') {
          storageKind = 'global'; scoresByMode[m] = data.scores || []; renderLB();
          return { ok: true, global: true, rank: data.rank };
        }
      } catch {}
      const entry = { id: 'loc-' + Date.now().toString(36), name, score: sc, dino, world, ts: Date.now() };
      const list = (scoresByMode[m] || loadLocal(m)).slice();
      list.push(entry); list.sort((a, b) => b.score - a.score);
      const top10 = list.slice(0, 10);
      scoresByMode[m] = top10; saveLocal(m, top10); renderLB();
      return { ok: true, global: false, rank: top10.findIndex(x => x.id === entry.id) + 1 };
    }

    // DOM References
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const itemBoxEl = document.getElementById('mk-item-box');
    const itemBoxCanvas = document.getElementById('item-box-canvas');
    const itemBoxCtx = itemBoxCanvas.getContext('2d');
    const itemBoxCaption = document.getElementById('mk-item-caption');
    const arenaFrame = document.getElementById('arena-frame');
    const tabHorizon = document.getElementById('tab-horizon');
    const tabShooter = document.getElementById('tab-shooter');
    const tabKart    = document.getElementById('tab-kart');
    const dinoStrip  = document.getElementById('dino-strip');
    const dinoAbilityBar = document.getElementById('dino-ability-bar');
    const diffPills  = document.getElementById('diff-pills');
    const hudWorld   = document.getElementById('hud-world');
    const hudHearts  = document.getElementById('hud-hearts');
    const hudRival   = document.getElementById('hud-rival');
    const hudTrack   = document.getElementById('hud-track');
    const hudFever   = document.getElementById('hud-fever');
    const hudAxolotl = document.getElementById('hud-axolotl');
    const hudGravity = document.getElementById('hud-gravity');
    const hudShield  = document.getElementById('hud-shield');
    const hudCombo   = document.getElementById('hud-combo');
    const hudBest    = document.getElementById('hud-best');
    const hudScore   = document.getElementById('hud-score');
    const hudScoreWrap = document.getElementById('hud-score-wrap');
    const startOverlay = document.getElementById('start-overlay');
    const gameoverOverlay = document.getElementById('gameover-overlay');
    const touchLeft  = document.getElementById('touch-left');
    const touchDrift = document.getElementById('touch-drift');
    const touchItem  = document.getElementById('touch-item');
    const touchBrake = document.getElementById('touch-brake');
    const touchRight = document.getElementById('touch-right');
    const audioBtn   = document.getElementById('arcade-audio-btn');
    const fsBtn      = document.getElementById('btn-fullscreen');

    // Clean external assets (including untouched new cutout assets/digital/tumaestra-boss.png!)
    const bhImg = new Image(); bhImg.src = 'assets/black-hole.png'; let bhLoaded = false; bhImg.onload = () => { bhLoaded = true; };
    const matildaImg = new Image(); matildaImg.src = 'assets/digital/matilda-fly.png'; let matildaLoaded = false; matildaImg.onload = () => { matildaLoaded = true; };
    const hanaImg = new Image(); hanaImg.src = 'assets/digital/hana-face.png'; let hanaLoaded = false; hanaImg.onload = () => { hanaLoaded = true; };
    const hanaRoomImg = new Image(); hanaRoomImg.src = 'assets/digital/hana-room.png'; let hanaRoomLoaded = false; hanaRoomImg.onload = () => { hanaRoomLoaded = true; };
    const maestraImg = new Image(); maestraImg.src = 'assets/digital/tumaestra-boss.png'; let maestraLoaded = false; maestraImg.onload = () => { maestraLoaded = true; };

    function syncAudioUI() {
      const m = ArcadeSound.getMode(), d = GCOPY[lang];
      audioBtn.classList.remove('is-all', 'is-sfx', 'is-off');
      audioBtn.classList.add(`is-${m}`);
      document.getElementById('aa-ico').textContent = m === 'all' ? '♪' : (m === 'sfx' ? '✦' : '🔇');
      document.getElementById('aa-lbl').textContent = m === 'all' ? d.hdrAll : (m === 'sfx' ? d.hdrSfx : d.hdrOff);
      document.querySelectorAll('.mp-sq-btn').forEach(b => b.classList.toggle('is-active', b.dataset.setAudio === m));
    }

    audioBtn.addEventListener('click', () => { ArcadeSound.cycleAudioMode(); ArcadeSound.sfx('select'); });
    document.querySelectorAll('.mp-sq-btn').forEach(btn => {
      btn.addEventListener('click', () => { ArcadeSound.setAudioMode(btn.dataset.setAudio); ArcadeSound.sfx('select'); });
    });

    fsBtn.addEventListener('click', () => {
      if (document.fullscreenElement === arenaFrame) document.exitFullscreen().catch(() => {});
      else if (arenaFrame.requestFullscreen) arenaFrame.requestFullscreen().catch(() => { arenaFrame.classList.toggle('is-expanded'); resize(); });
      else { arenaFrame.classList.toggle('is-expanded'); resize(); }
      setTimeout(resize, 120);
    });
    document.addEventListener('fullscreenchange', () => setTimeout(resize, 80));

    diffPills.querySelectorAll('.diff-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        if (phase === 'playing') return;
        diff = btn.dataset.diff;
        diffPills.querySelectorAll('.diff-pill').forEach(b => b.classList.toggle('is-active', b.dataset.diff === diff));
        ArcadeSound.unlockAndEnsure(); ArcadeSound.sfx('select');
      });
    });

    function renderDinos() {
      const dict = GCOPY[lang].dinos;
      dinoStrip.innerHTML = DINO_IDS.map(id => `
        <button type="button" class="dino-card ${id === selectedDino ? 'is-selected' : ''}" data-dino="${id}" role="radio" aria-checked="${id === selectedDino}">
          ${ART.dinoSvg(id)}
          <span class="dino-card-name">${dict[id].name}</span>
          <span class="dino-card-tag">${dict[id].tag}</span>
        </button>
      `).join('');
      dinoStrip.querySelectorAll('.dino-card').forEach(btn => {
        btn.addEventListener('click', () => {
          if (phase === 'playing') return;
          selectedDino = btn.dataset.dino;
          try { localStorage.setItem('mfg_rex_dino', selectedDino); } catch {}
          shield = selectedDino === 'glosa';
          hudShield.classList.toggle('is-hidden', !shield);
          renderDinos(); ArcadeSound.unlockAndEnsure(); ArcadeSound.sfx('select');
        });
      });
      dinoAbilityBar.textContent = `✦ ${dict[selectedDino].ability}`;
    }

    function renderLB() {
      const list = scoresByMode[mode] || [], d = GCOPY[lang];
      const titleMap = { horizon: d.modeHorizonTitle, shooter: d.modeShooterTitle, kart: d.modeKartTitle };
      document.getElementById('hall-title').textContent = titleMap[mode];
      document.getElementById('hall-list').innerHTML = list.slice(0, 10).map((it, idx) => `
        <li class="hall-row ${idx === 0 ? 'is-top1' : ''}">
          <span class="hall-rank">${idx === 0 ? '♛' : idx + 1}</span>
          <span class="hall-dino-ico">${ART.dinoSvg(it.dino || 'rex')}</span>
          <span class="hall-name">${String(it.name || 'Anon').replace(/[<>&]/g, '')}</span>
          <span class="hall-score">${Math.floor(it.score)}</span>
        </li>
      `).join('');
      hudBest.textContent = `HI ${String(list.length ? Math.floor(list[0].score) : 0).padStart(4, '0')}`;
    }

    function updateNextRivalHud() {
      if (mode === 'kart') { hudRival.textContent = ''; return; }
      const list = (scoresByMode[mode] || []).slice().sort((a, b) => a.score - b.score);
      const next = list.find(x => x.score > score);
      if (next) {
        const desc = (scoresByMode[mode] || []).slice().sort((a, b) => b.score - a.score);
        hudRival.textContent = GCOPY[lang].nextRival(desc.findIndex(x => x.id === next.id) + 1, next.name, Math.floor(next.score));
      } else hudRival.textContent = GCOPY[lang].leadingRival;
    }

    function syncHeartsHud() {
      if (mode === 'shooter' && phase === 'playing') {
        hudHearts.classList.remove('is-hidden');
        let s = '';
        const maxH = Math.max(3, sh.hp);
        for (let i = 0; i < maxH; i++) s += i < sh.hp ? '♥' : '♡';
        hudHearts.textContent = s;
      } else {
        hudHearts.classList.add('is-hidden');
      }
    }

    function syncModeCopy() {
      const d = GCOPY[lang];
      tabHorizon.classList.toggle('is-active', mode === 'horizon');
      tabShooter.classList.toggle('is-active', mode === 'shooter');
      tabKart.classList.toggle('is-active', mode === 'kart');
      document.getElementById('mp-preview-label').textContent = d.previewLabels[mode];
      hudTrack.textContent = d.trackNames[mode];
      const g = d.guides[mode];
      document.getElementById('guide-avoid-text').textContent = g.avoid;
      document.getElementById('guide-collect-text').textContent = g.collect;
      document.getElementById('guide-trick-text').textContent = g.trick;
      document.getElementById('ov-controls-hint').textContent = g.hint;
      hudScoreWrap.style.display = mode === 'kart' && phase === 'playing' ? 'none' : '';
      renderLB(); updateNextRivalHud(); syncTouchButtons();
    }

    function applyLang(next) {
      lang = next === 'es' ? 'es' : 'en';
      try { localStorage.setItem('mfg_lang', lang); } catch {}
      document.documentElement.lang = lang;
      document.title = GCOPY[lang].pageTitle;
      document.querySelectorAll('[data-gcopy]').forEach(el => {
        const k = el.dataset.gcopy; if (GCOPY[lang][k]) el.textContent = GCOPY[lang][k];
      });
      document.getElementById('go-nick').placeholder = GCOPY[lang].nickPlaceholder;
      document.getElementById('lang-en').classList.toggle('lang-active', lang === 'en');
      document.getElementById('lang-es').classList.toggle('lang-active', lang === 'es');
      renderDinos(); syncModeCopy(); syncAudioUI(); drawItemBox();
    }

    document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'en' ? 'es' : 'en'));

    function setMode(next) {
      mode = MODES.includes(next) ? next : 'horizon';
      ArcadeSound.playModeTrack(mode); ArcadeSound.sfx('select');
      resetIdle(); syncModeCopy(); fetchLB(mode);
    }
    tabHorizon.addEventListener('click', () => setMode('horizon'));
    tabShooter.addEventListener('click', () => setMode('shooter'));
    tabKart.addEventListener('click', () => setMode('kart'));
    document.getElementById('btn-switch-mode').addEventListener('click', () => setMode(MODES[(MODES.indexOf(mode) + 1) % MODES.length]));

    let stageW = 860, stageH = 490;
    function resize() {
      const r = arenaFrame.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      stageW = Math.max(300, Math.round(r.width));
      stageH = Math.max(300, Math.round(r.height));
      canvas.width = Math.round(stageW * dpr);
      canvas.height = Math.round(stageH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize(); window.addEventListener('resize', resize);

    /* ---------------------------------------------------------------------
       SHARED STATE + MARIO-KART-64 ITEM BOX ROULETTE (TOP-LEFT!)
       --------------------------------------------------------------------- */
    let phase = 'idle'; // 'idle' | 'playing' | 'sucking' | 'gameover'
    let score = 0, themeIdx = 0, combo = 1, streak = 0, starsCount = 0;
    let shield = false, invuln = 0, tigerTimer = 0, loteriaTimer = 0, baleroTimer = 0, tripleTimer = 0, turboTimer = 0, axolotlTimer = 0;
    let heldItem = null, rouletteTimer = 0, rouletteShow = null, honorShown = false;
    let runStart = 0, submitted = false, bhPulse = 0, suckAnim = 0;
    let particles = [], toasts = [], passedIds = new Set();

    // Mode 01: Event Horizon Escape (Slower start, real collision loss, black hole vortex)
    const hz = { x: 0, y: 0, vy: 0, speed: 215, dist: 0, obs: [], items: [], sucked: [], gates: [], nextObs: 420, nextStar: 240, rim: false };
    // Mode 02: Save the Semester! (Outer Space Shooter with Dino Spaceships & progressive waves)
    const sh = { x: 0, vx: 0, hp: 3, fireCd: 0, axoCd: 0, bullets: [], eBullets: [], enemies: [], pickups: [], boss: null, wave: 1, spawnCd: 1.0, nextBossScore: 300, left: false, right: false, dragX: null };
    // Mode 03: Copa TuMaestra (Pro 3-Lap Mario-Kart-64 Curved Race on Mexican Street!)
    const LAP_LEN = 2600;
    const TOTAL_LAPS = 3;
    const RACE_LEN = LAP_LEN * TOTAL_LAPS;
    const kt = {
      s: 0, x: 0, speed: 0, maxSpd: 315, steer: 0, driftDir: 0, driftCharge: 0,
      spin: 0, slowTimer: 0, lap: 1, timeSec: 0, rank: 6, finishedRank: 0,
      up: false, down: false, left: false, right: false, drift: false, touchAutoGas: false,
      obs: [], pickups: [], puddles: [], huaraches: [], rivals: []
    };

    let jumpHeld = false, duckHeld = false, coyote = 0, jumpBuf = 0;

    function addBurst(x, y, col, n = 10) {
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.4;
        const sp = 35 + Math.random() * 110;
        particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, c: col, life: 1 });
      }
    }
    function addToast(txt, x, y, col = '#ffd87a') { toasts.push({ txt, x, y, vy: -34, life: 1.25, col }); }

    function drawItemBox() {
      itemBoxCtx.clearRect(0, 0, 54, 54);
      const showId = rouletteTimer > 0 ? rouletteShow : heldItem;
      if (!showId && mode !== 'kart') {
        itemBoxEl.classList.add('is-hidden');
        touchItem.classList.add('is-hidden');
        return;
      }
      if (phase === 'playing' && (showId || mode === 'kart')) {
        itemBoxEl.classList.remove('is-hidden');
        itemBoxEl.classList.toggle('is-ready', Boolean(heldItem && rouletteTimer <= 0));
      } else {
        itemBoxEl.classList.add('is-hidden');
        touchItem.classList.add('is-hidden');
        return;
      }
      if (showId && MEX_ITEMS[showId]) {
        ART.drawMexItem(itemBoxCtx, showId, 27, 27, 1.25, 0);
        itemBoxCaption.textContent = rouletteTimer > 0 ? '...' : MEX_ITEMS[showId][lang];
        touchItem.classList.remove('is-hidden');
        touchItem.textContent = `✦ ${MEX_ITEMS[showId][lang].split(' ')[0]}`;
      } else {
        // Empty Mario-Kart item frame waiting for next Piñata!
        itemBoxCtx.fillStyle = 'rgba(255,216,122,0.35)';
        itemBoxCtx.font = '800 22px "Plus Jakarta Sans", sans-serif';
        itemBoxCtx.textAlign = 'center'; itemBoxCtx.textBaseline = 'middle';
        itemBoxCtx.fillText('?', 27, 28);
        itemBoxCaption.textContent = lang === 'es' ? 'PIÑATA' : 'PIÑATA';
        touchItem.classList.add('is-hidden');
      }
    }

    function grantRandomMexItem(x, y) {
      const pools = {
        horizon: ['cobija', 'ajolote', 'coco', 'sanjuan', 'elote', 'bolsa', 'tortillas', 'loteria'],
        shooter: ['ajolote', 'coco', 'elote', 'cobija', 'huarache', 'sanjuan', 'balero', 'bolsa', 'loteria'],
        kart:    ['huarache', 'molcajete', 'cobija', 'elote', 'coco', 'ajolote', 'sanjuan', 'bolsa', 'balero', 'tortillas', 'loteria']
      };
      const pool = pools[mode];
      const pick = pool[Math.floor(Math.random() * pool.length)];
      ArcadeSound.sfx('pinata');
      addBurst(x, y, '#ec4899', 16);

      if (mode === 'horizon') {
        // Immediate satisfying activation in runner!
        activateMexItem(pick, x, y);
      } else if (mode === 'shooter' && (pick === 'coco' || pick === 'ajolote' || pick === 'sanjuan' || pick === 'tortillas')) {
        // Helpful restorative/ally items activate immediately in Shooter so you don't have to stop dodging!
        activateMexItem(pick, x, y);
      } else {
        // Classic Mario-Kart-64 roulette spin in Top-Left Item Box!
        heldItem = pick;
        rouletteTimer = 0.65;
        rouletteShow = pick;
        drawItemBox();
        addToast(`🪅 ${MEX_ITEMS[pick][lang]}!`, x, y - 16, '#ffd87a');
      }
    }

    function activateMexItem(forceId = null, ox = null, oy = null) {
      if (phase !== 'playing') return;
      if (!forceId && rouletteTimer > 0) return;
      const id = forceId || heldItem;
      if (!id || !MEX_ITEMS[id]) return;
      if (!forceId) { heldItem = null; drawItemBox(); }

      const px = ox !== null ? ox : (mode === 'horizon' ? hz.x : (mode === 'shooter' ? sh.x : stageW * 0.5));
      const py = oy !== null ? oy : (mode === 'horizon' ? stageH * 0.78 - hz.y - 24 : stageH * 0.80);
      const label = MEX_ITEMS[id][lang];
      ArcadeSound.sfx('item');

      if (id === 'cobija') {
        tigerTimer = 5.5;
        if (mode === 'kart') turboTimer = Math.max(turboTimer, 4.5);
        addBurst(px, py, '#fb923c', 18);
        addToast(lang === 'es' ? '🐯 ¡COBIJA DE TIGRE!' : '🐯 TIGER BLANKET!', px, py - 24, '#fb923c');
      } else if (id === 'ajolote') {
        axolotlTimer = 9.0;
        if (mode === 'kart') turboTimer = Math.max(turboTimer, 3.0);
        addBurst(px, py, '#f472b6', 18);
        addToast(lang === 'es' ? '🩷 ¡AJOLOTE AL RESCATE!' : '🩷 AXOLOTL ALLY!', px, py - 24, '#f472b6');
      } else if (id === 'coco') {
        shield = true; hudShield.classList.remove('is-hidden');
        tripleTimer = Math.max(tripleTimer, 5.5);
        turboTimer = Math.max(turboTimer, 3.5);
        if (mode === 'shooter') { sh.hp = Math.min(4, sh.hp + 1); syncHeartsHud(); }
        if (mode === 'horizon') hz.x = Math.min(stageW * 0.56, hz.x + 56);
        addBurst(px, py, '#38bdf8', 16);
        addToast(lang === 'es' ? '🥥 ¡AGÜITA DE COCO!' : '🥥 COCONUT WATER!', px, py - 24, '#38bdf8');
      } else if (id === 'elote') {
        tripleTimer = 6.5; turboTimer = 4.0;
        if (mode === 'horizon') hz.x = Math.min(stageW * 0.56, hz.x + 48);
        addBurst(px, py, '#facc15', 14);
        addToast(`🌽 ${label}!`, px, py - 24, '#facc15');
      } else if (id === 'huarache') {
        if (mode === 'shooter') {
          sh.bullets.push({ x: sh.x, y: stageH * 0.80, vx: 0, vy: -520, dmg: 7, kind: 'huarache', rot: 0 });
        } else if (mode === 'kart') {
          kt.huaraches.push({ s: kt.s + 26, x: kt.x, rot: 0 });
        }
        addToast(lang === 'es' ? '🩴 ¡Aguas con el huarache!' : '🩴 Flying Huarache!', px, py - 24, '#f59e0b');
      } else if (id === 'molcajete') {
        ArcadeSound.sfx('salsa');
        if (mode === 'kart') kt.puddles.push({ s: Math.max(0, kt.s - 18), x: kt.x, life: 12 });
        else score += 70;
        addToast(lang === 'es' ? '🌶️ ¡Salsa de molcajete atrás!' : '🌶️ Salsa Trap Dropped!', px, py - 24, '#4ade80');
      } else if (id === 'sanjuan') {
        shield = true; hudShield.classList.remove('is-hidden');
        addBurst(px, py, '#5eead4', 14);
        addToast(lang === 'es' ? '🥚 ¡Escudo San Juana!' : '🥚 San Juana Shield!', px, py - 24, '#5eead4');
      } else if (id === 'bolsa') {
        score += Math.round(80 * DIFF_MULT[diff]);
        if (mode === 'shooter') sh.eBullets = [];
        if (mode === 'kart') turboTimer = Math.max(turboTimer, 2.2);
        addBurst(px, py, '#fb7185', 18);
        addToast(`🛍️ ${label} +80!`, px, py - 24, '#fb7185');
      } else if (id === 'balero') {
        baleroTimer = 7.0;
        addBurst(px, py, '#38bdf8', 14);
        addToast(`🪀 ${label}!`, px, py - 24, '#38bdf8');
      } else if (id === 'tortillas') {
        shield = true; hudShield.classList.remove('is-hidden');
        if (mode === 'horizon') hz.x = Math.min(stageW * 0.56, hz.x + 48);
        if (mode === 'shooter') { sh.hp = Math.min(4, sh.hp + 1); syncHeartsHud(); }
        if (mode === 'kart') turboTimer = Math.max(turboTimer, 3.0);
        addToast(`🫓 ${label}!`, px, py - 24, '#fde68a');
      } else {
        loteriaTimer = 7.0; score += Math.round(80 * DIFF_MULT[diff]);
        if (mode === 'kart') turboTimer = Math.max(turboTimer, 3.2);
        addToast(lang === 'es' ? '🃏 ¡LOTERÍA! ×2 +80' : '🃏 LOTERÍA! ×2 +80', px, py - 24, '#c084fc');
      }
    }

    itemBoxEl.addEventListener('click', () => activateMexItem());

    /* ---------------------------------------------------------------------
       PRO MARIO-KART 64 CURVED TRACK GEOMETRY (Mode 03)
       --------------------------------------------------------------------- */
    function trackCurveAt(s) {
      // Smooth repeating circuit per LAP_LEN: straight -> right curve -> S-turn -> sharp left -> finish straight!
      const u = ((s % LAP_LEN) + LAP_LEN) % LAP_LEN;
      if (u < 320) return 0;                    // Start / Finish straightaway
      if (u < 820) return 1.15;                 // Sweeping right curve
      if (u < 1060) return 0;                   // Short straight
      if (u < 1580) return -1.35;               // Tight Mexican barrio left curve!
      if (u < 1980) return 0.95;                // Right bend
      if (u < 2320) return -0.85;               // Left chicane
      return 0;                                 // Sprint back to checkered finish line!
    }

    function buildKartTrackEntities() {
      kt.obs = []; kt.pickups = []; kt.puddles = []; kt.huaraches = [];
      // Seed well-spaced Baches, Topes, 5.0s, Fecha Límite, Stars & Piñatas across all 3 laps!
      const hazardKinds = ['bache', 'bache', 'tope', 'exam5', 'duedate', 'reporte'];
      for (let s = 260; s < RACE_LEN - 140; s += 145) {
        const laneX = (Math.floor(Math.random() * 3) - 1) * 0.62;
        if (s % 435 < 145) {
          // Row of 2 Piñata mystery boxes like Mario Kart item blocks!
          kt.pickups.push({ s, x: -0.45, pinata: true, taken: false });
          kt.pickups.push({ s, x:  0.45, pinata: true, taken: false });
        } else if (Math.random() < 0.34) {
          kt.pickups.push({ s, x: laneX, pinata: false, taken: false });
        } else {
          kt.obs.push({ s, x: laneX, kind: hazardKinds[Math.floor(Math.random() * hazardKinds.length)], hitCd: 0 });
        }
      }

      // 5 real competing racers on the circuit: Hana, Matilda + Top 3 Leaderboard Ghosts!
      const lb = (scoresByMode.kart || []).slice().sort((a, b) => b.score - a.score);
      const topGhosts = lb.filter(e => e.name !== 'Hana' && e.name !== 'Matilda').slice(0, 3);
      while (topGhosts.length < 3) topGhosts.push({ name: ['TuMaestra', 'S.Samuels', 'Zuli'][topGhosts.length], dino: ['glosa', 'ptero', 'biblio'][topGhosts.length] });

      const baseAi = diff === 'easy' ? 232 : (diff === 'hard' ? 286 : 260);
      kt.rivals = [
        { kind: 'hana',    label: 'Hana',                 dino: 'rex',   ghost: false, s: 55,  x: -0.48, targetX: -0.48, spd: baseAi + 10, baseSpd: baseAi + 10, spin: 0, aiCd: 1.5 },
        { kind: 'matilda', label: 'Matilda',              dino: 'glosa', ghost: false, s: 85,  x:  0.48, targetX:  0.48, spd: baseAi + 16, baseSpd: baseAi + 16, spin: 0, aiCd: 1.8 },
        { kind: 'dino',    label: `👻 #1 ${topGhosts[0].name}`, dino: topGhosts[0].dino || 'glosa', ghost: true, s: 115, x:  0.00, targetX:  0.00, spd: baseAi + 22, baseSpd: baseAi + 22, spin: 0, aiCd: 1.4 },
        { kind: 'dino',    label: `👻 #2 ${topGhosts[1].name}`, dino: topGhosts[1].dino || 'ptero', ghost: true, s: 40,  x:  0.32, targetX:  0.32, spd: baseAi + 4,  baseSpd: baseAi + 4,  spin: 0, aiCd: 1.7 },
        { kind: 'dino',    label: `👻 #3 ${topGhosts[2].name}`, dino: topGhosts[2].dino || 'biblio', ghost: true, s: 22, x: -0.32, targetX: -0.32, spd: baseAi - 4,  baseSpd: baseAi - 4,  spin: 0, aiCd: 2.0 }
      ];
    }

    /* ---------------------------------------------------------------------
       RESET, START, GAME OVER & TOUCH BAR SYNC
       --------------------------------------------------------------------- */
    function resetIdle() {
      phase = 'idle'; score = 0; themeIdx = 0; combo = 1; streak = 0; starsCount = 0;
      shield = selectedDino === 'glosa';
      invuln = 0; tigerTimer = 0; loteriaTimer = 0; baleroTimer = 0; tripleTimer = 0; turboTimer = 0; axolotlTimer = 0;
      heldItem = null; rouletteTimer = 0; rouletteShow = null; honorShown = false; bhPulse = 0; suckAnim = 0;
      particles = []; toasts = []; passedIds = new Set();

      document.body.classList.remove('is-playing-arcade');
      arenaFrame.classList.remove('is-playing');
      dinoStrip.classList.remove('is-locked');
      diffPills.classList.remove('is-locked');

      // Mode 01 reset (fair slower start!)
      hz.x = stageW * 0.38; hz.y = 0; hz.vy = 0; hz.speed = 215; hz.dist = 0; hz.rim = false;
      hz.obs = []; hz.items = []; hz.sucked = []; hz.gates = []; hz.nextObs = 430; hz.nextStar = 260;

      // Mode 02 reset (progressive waves!)
      sh.x = stageW * 0.5; sh.vx = 0; sh.hp = 3; sh.fireCd = 0; sh.axoCd = 0;
      sh.bullets = []; sh.eBullets = []; sh.enemies = []; sh.pickups = [];
      sh.boss = null; sh.wave = 1; sh.spawnCd = 0.9; sh.nextBossScore = 300;

      // Mode 03 reset (Pro 3-Lap Mario Kart!)
      kt.s = 0; kt.x = 0; kt.speed = 0; kt.steer = 0; kt.driftDir = 0; kt.driftCharge = 0;
      kt.spin = 0; kt.slowTimer = 0; kt.lap = 1; kt.timeSec = 0; kt.rank = 6; kt.finishedRank = 0;
      kt.up = false; kt.down = false; kt.left = false; kt.right = false; kt.drift = false;
      buildKartTrackEntities();

      hudScore.textContent = '0000';
      hudScoreWrap.style.display = '';
      hudWorld.textContent = mode === 'shooter' ? GCOPY[lang].spaceWorld : (mode === 'kart' ? GCOPY[lang].mexicoWorld : (lang === 'es' ? ART.SKY_THEMES[0].nameEs : ART.SKY_THEMES[0].nameEn));
      hudShield.classList.toggle('is-hidden', !shield);
      hudFever.classList.add('is-hidden');
      hudAxolotl.classList.add('is-hidden');
      hudGravity.classList.add('is-hidden');
      hudCombo.classList.add('is-hidden');
      syncHeartsHud();
      drawItemBox();
      updateNextRivalHud();
      syncTouchButtons();
      startOverlay.classList.add('is-visible');
      gameoverOverlay.classList.remove('is-visible');
      gameoverOverlay.setAttribute('aria-hidden', 'true');
    }

    function startRun() {
      ArcadeSound.unlockAndEnsure();
      ArcadeSound.playModeTrack(mode);
      resetIdle();
      phase = 'playing';
      runStart = performance.now();
      submitted = false;
      kt.touchAutoGas = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (mode === 'kart') kt.speed = 110; // rolling launch off the line!
      document.body.classList.add('is-playing-arcade');
      arenaFrame.classList.add('is-playing');
      dinoStrip.classList.add('is-locked');
      diffPills.classList.add('is-locked');
      hudScoreWrap.style.display = mode === 'kart' ? 'none' : '';
      startOverlay.classList.remove('is-visible');
      gameoverOverlay.classList.remove('is-visible');
      syncHeartsHud();
      drawItemBox();
      syncTouchButtons();
      ArcadeSound.sfx('jump');
    }

    function syncTouchButtons() {
      const isEs = lang === 'es';
      touchDrift.classList.toggle('is-hidden', mode !== 'kart' || phase !== 'playing');
      touchBrake.classList.toggle('is-hidden', mode !== 'kart' || phase !== 'playing');
      touchDrift.textContent = isEs ? 'DERRAPE' : 'DRIFT';
      touchBrake.textContent = isEs ? 'FRENO' : 'BRAKE';
      if (mode === 'horizon') {
        touchLeft.textContent = isEs ? '↓ Bajar' : '↓ Drop';
        touchRight.textContent = phase === 'gameover' ? GCOPY[lang].retryBtn : (isEs ? '↑ Saltar' : '↑ Jump');
      } else {
        touchLeft.textContent = isEs ? '← Izq' : '← Left';
        touchRight.textContent = phase === 'gameover' ? GCOPY[lang].retryBtn : (isEs ? 'Der →' : 'Right →');
      }
      touchRight.classList.toggle('is-rematch', phase === 'gameover');
    }

    function showGameOver(customKicker = null) {
      phase = 'gameover';
      document.body.classList.remove('is-playing-arcade');
      arenaFrame.classList.remove('is-playing');
      dinoStrip.classList.remove('is-locked');
      diffPills.classList.remove('is-locked');
      hudScoreWrap.style.display = '';
      syncHeartsHud();
      drawItemBox();
      ArcadeSound.sfx(mode === 'kart' && kt.finishedRank > 0 && kt.finishedRank <= 3 ? 'overtake' : 'gameover');

      const finalScore = Math.min(99999, Math.floor(score));
      const d = GCOPY[lang];
      document.getElementById('go-kicker').textContent = customKicker || d.goKicker[mode];
      document.getElementById('go-score').textContent = String(finalScore);

      const list = (scoresByMode[mode] || []).slice().sort((a, b) => b.score - a.score);
      const top1 = list[0] ? list[0].score : 0;
      const nextHigher = list.slice().reverse().find(it => it.score > finalScore);
      if (finalScore > top1) document.getElementById('go-rival-nudge').textContent = d.nudgeNewKing;
      else if (nextHigher) document.getElementById('go-rival-nudge').textContent = d.nudgeAway(Math.ceil(nextHigher.score - finalScore), nextHigher.name, list.findIndex(x => x.id === nextHigher.id) + 1);
      else document.getElementById('go-rival-nudge').textContent = d.nudgeTop10;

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
            btn.classList.add('is-correct'); score = Math.min(99999, score + 60);
            document.getElementById('go-score').textContent = String(Math.floor(score));
            document.getElementById('go-trivia-fb').textContent = d.triviaCorrect;
            ArcadeSound.sfx('overtake');
          } else {
            btn.classList.add('is-wrong');
            const corr = optsEl.querySelector(`[data-idx="${tr.ans}"]`);
            if (corr) corr.classList.add('is-correct');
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
    document.getElementById('btn-skip-trivia').addEventListener('click', () => document.getElementById('go-trivia').classList.add('is-hidden'));

    document.getElementById('go-submit-form').addEventListener('submit', async e => {
      e.preventDefault();
      if (submitted) return;
      const nick = document.getElementById('go-nick').value.trim();
      if (!nick) return;
      const res = await submitScore(mode, nick, Math.min(99999, Math.floor(score)), selectedDino, themeIdx + 1, Math.max(1000, Math.round(performance.now() - runStart)));
      if (res.ok) {
        submitted = true;
        document.getElementById('go-submit-form').classList.add('is-hidden');
        document.getElementById('go-submit-status').textContent = res.global ? GCOPY[lang].savedOk(res.rank) : GCOPY[lang].savedLocal;
      }
    });

    /* ---------------------------------------------------------------------
       PROPORTIONAL JUMP (Mode 01) + KEYBOARD & TOUCH INPUTS
       --------------------------------------------------------------------- */
    function startHorizonJump() {
      if (phase !== 'playing') return;
      if (hz.y <= 3 || coyote > 0) {
        hz.vy = selectedDino === 'narraptor' ? 670 : 645;
        hz.y = Math.max(hz.y, 3); coyote = 0;
        ArcadeSound.sfx('jump'); addBurst(hz.x, stageH * 0.78, '#ffd87a', 6);
      } else jumpBuf = 0.13;
    }
    function releaseHorizonJump() { if (mode === 'horizon' && hz.vy > 230) hz.vy = 230; }

    window.addEventListener('keydown', e => {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (e.code === 'Space') {
        e.preventDefault();
        if (phase === 'idle' || phase === 'gameover') { startRun(); return; }
        if (!e.repeat) {
          if (mode === 'horizon') { jumpHeld = true; startHorizonJump(); }
          else activateMexItem();
        }
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (phase === 'idle' || phase === 'gameover') { startRun(); return; }
        if (mode === 'horizon' && !e.repeat) { jumpHeld = true; startHorizonJump(); }
        else if (mode === 'kart') kt.up = true;
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault(); duckHeld = true;
        if (mode === 'horizon' && hz.y > 4) { hz.vy = Math.min(hz.vy, -880); ArcadeSound.sfx('slam'); }
        else if (mode === 'kart') kt.down = true;
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        if (mode === 'shooter') sh.left = true;
        else if (mode === 'kart') kt.left = true;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        if (mode === 'shooter') sh.right = true;
        else if (mode === 'kart') kt.right = true;
      } else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyZ') {
        if (mode === 'kart') kt.drift = true;
      } else if (e.code === 'KeyE') {
        if (phase === 'playing') activateMexItem();
      }
    });

    window.addEventListener('keyup', e => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (mode === 'horizon') { jumpHeld = false; releaseHorizonJump(); }
        if (e.code !== 'Space') kt.up = false;
      }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') { duckHeld = false; kt.down = false; }
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') { sh.left = false; kt.left = false; }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') { sh.right = false; kt.right = false; }
      if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyZ') {
        if (mode === 'kart' && kt.drift && kt.driftCharge >= 0.85) {
          turboTimer = Math.max(turboTimer, 1.35);
          ArcadeSound.sfx('turbo');
          addToast('🔥 MINI-TURBO!', stageW * 0.5, stageH * 0.72, '#fb923c');
        }
        kt.drift = false; kt.driftDir = 0; kt.driftCharge = 0;
      }
    });

    // Touch controls
    touchLeft.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (mode === 'horizon') { duckHeld = true; if (hz.y > 4) { hz.vy = Math.min(hz.vy, -880); ArcadeSound.sfx('slam'); } }
      else if (mode === 'shooter') sh.left = true;
      else kt.left = true;
    });
    touchLeft.addEventListener('pointerup', () => { duckHeld = false; sh.left = false; kt.left = false; });
    touchLeft.addEventListener('pointercancel', () => { duckHeld = false; sh.left = false; kt.left = false; });

    touchRight.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (phase === 'idle' || phase === 'gameover') { startRun(); return; }
      if (mode === 'horizon') { jumpHeld = true; startHorizonJump(); }
      else if (mode === 'shooter') sh.right = true;
      else kt.right = true;
    });
    touchRight.addEventListener('pointerup', () => { jumpHeld = false; releaseHorizonJump(); sh.right = false; kt.right = false; });
    touchRight.addEventListener('pointercancel', () => { jumpHeld = false; releaseHorizonJump(); sh.right = false; kt.right = false; });

    touchDrift.addEventListener('pointerdown', e => { e.preventDefault(); kt.drift = true; });
    touchDrift.addEventListener('pointerup', () => {
      if (kt.drift && kt.driftCharge >= 0.85) { turboTimer = Math.max(turboTimer, 1.35); ArcadeSound.sfx('turbo'); addToast('🔥 MINI-TURBO!', stageW * 0.5, stageH * 0.72, '#fb923c'); }
      kt.drift = false; kt.driftDir = 0; kt.driftCharge = 0;
    });
    touchBrake.addEventListener('pointerdown', e => { e.preventDefault(); kt.down = true; });
    touchBrake.addEventListener('pointerup', () => { kt.down = false; });
    touchItem.addEventListener('pointerdown', e => { e.preventDefault(); activateMexItem(); });

    canvas.addEventListener('pointerdown', e => {
      if (phase !== 'playing') return;
      if (mode === 'horizon') { jumpHeld = true; startHorizonJump(); }
      else if (mode === 'shooter') sh.dragX = e.clientX;
    });
    canvas.addEventListener('pointermove', e => {
      if (phase === 'playing' && mode === 'shooter' && sh.dragX !== null) {
        sh.x = Math.max(32, Math.min(stageW - 32, sh.x + (e.clientX - sh.dragX) * 1.15));
        sh.dragX = e.clientX;
      }
    });
    window.addEventListener('pointerup', () => { if (jumpHeld) { jumpHeld = false; releaseHorizonJump(); } sh.dragX = null; });

    /* ---------------------------------------------------------------------
       MODE 01: EVENT HORIZON ESCAPE (Fixed Fair Pace & Real Collision Loss!)
       --------------------------------------------------------------------- */
    function updateHorizon(dt) {
      const groundY = stageH * 0.78;
      const bhX = stageW * 0.08, bhY = groundY - 40;
      const deathX = stageW * 0.145, rimX = stageW * 0.255;
      const diffSpd = diff === 'easy' ? 0.88 : (diff === 'hard' ? 1.18 : 1.0);

      // Smooth progressive start (215 px/s instead of 300!)
      hz.speed = Math.min(480, (215 + score * 0.065) * diffSpd) * (tigerTimer > 0 ? 1.14 : 1);
      const dx = hz.speed * dt;
      hz.dist += dx;

      const scaleX = Math.max(0.55, stageW / 840);
      const pull = (8.5 + score * 0.0028) * scaleX * diffSpd * (selectedDino === 'narraptor' ? 0.82 : 1);
      if (tigerTimer <= 0) hz.x = Math.max(deathX - 4, hz.x - pull * dt);
      hz.rim = hz.x < rimX;
      hudGravity.classList.toggle('is-hidden', !hz.rim);

      const mult = (hz.rim ? 3 : 1) * (loteriaTimer > 0 ? 2 : 1) * DIFF_MULT[diff];
      score += dt * 11 * mult;

      (scoresByMode.horizon || []).forEach((r, i) => {
        if (!passedIds.has(r.id) && score >= r.score - 15 && score < r.score + 35 && !hz.gates.some(g => g.id === r.id)) {
          hz.gates.push({ id: r.id, name: r.name, score: r.score, rank: i + 1, x: stageW + 60, passed: false });
        }
      });

      if (hz.y <= 1) coyote = 0.11; else coyote = Math.max(0, coyote - dt);
      if (jumpBuf > 0) { jumpBuf -= dt; if (hz.y <= 1) { jumpBuf = 0; startHorizonJump(); } }
      const gliding = selectedDino === 'ptero' && jumpHeld && hz.vy < 0 && hz.y > 14;
      const grav = gliding ? 520 : (duckHeld && hz.y > 2 ? 2900 : (hz.vy < 0 ? 1980 : 1680));
      hz.vy -= grav * dt; hz.y += hz.vy * dt;
      if (hz.y <= 0) { hz.y = 0; hz.vy = 0; }

      // Well-spaced clear obstacles
      hz.nextObs -= dx;
      if (hz.nextObs <= 0) {
        const pool = ['books', 'quetzal', 'pyramid', 'volcano', 'duedate', 'exam5'];
        const kind = pool[Math.floor(Math.random() * pool.length)];
        const flying = kind === 'quetzal' && score > 180 && Math.random() < 0.42;
        hz.obs.push({ x: stageW + 60, kind, flying, hit: false });
        const minGap = diff === 'hard' ? 295 : (diff === 'easy' ? 390 : 340);
        hz.nextObs = Math.max(minGap, 440 - score * 0.02) + Math.random() * 170;
      }

      // Stars & Piñatas placed HIGH in jump arcs (so you MUST jump to grab them — zero free saves standing still!)
      hz.nextStar -= dx;
      if (hz.nextStar <= 0) {
        if (Math.random() < 0.22) {
          hz.items.push({ x: stageW + 50, yOff: 96, pinata: true });
        } else {
          for (let k = 0; k < 3; k++) hz.items.push({ x: stageW + 50 + k * 36, yOff: 74 + (k === 1 ? 34 : 0), pinata: false });
        }
        hz.nextStar = 290 + Math.random() * 170;
      }

      // Real fair collision (if you don't jump, you definitely get hit and lose!)
      const pLeft = hz.x - 16, pRight = hz.x + 16, pBot = groundY - hz.y, pTop = pBot - (duckHeld && hz.y < 6 ? 18 : 30);
      for (let i = hz.obs.length - 1; i >= 0; i--) {
        const o = hz.obs[i]; o.x -= dx;
        if (o.x < bhX + 122) {
          hz.sucked.push({ kind: o.kind, x: o.x, y: o.flying ? groundY - 26 : groundY, t: 0, dur: 0.52, isStar: false });
          bhPulse = 0.85; hz.obs.splice(i, 1); continue;
        }
        const oTop = o.flying ? groundY - 52 : groundY - 34;
        const oBot = o.flying ? groundY - 22 : groundY;
        if (!o.hit && pRight > o.x - 18 && pLeft < o.x + 18 && pBot > oTop && pTop < oBot) {
          o.hit = true;
          if (tigerTimer > 0) {
            score += Math.round(45 * DIFF_MULT[diff]);
            addBurst(o.x, oTop, '#fb923c', 16); addToast('+45 🐯', o.x, oTop - 10, '#fb923c');
            ArcadeSound.sfx('bonk'); hz.obs.splice(i, 1);
          } else if (invuln <= 0) {
            if (shield) {
              shield = false; hudShield.classList.add('is-hidden'); invuln = 0.65;
              addBurst(hz.x, pTop, '#5eead4', 15); ArcadeSound.sfx('shield');
            } else {
              streak = 0; combo = 1; invuln = 0.55;
              hz.x -= Math.round(92 * scaleX); // Strong real setback: 2 hits = black hole!
              addBurst(hz.x, pTop, '#fb7185', 14); ArcadeSound.sfx('hit');
              if (hz.x <= deathX) { phase = 'sucking'; suckAnim = 0; bhPulse = 1.2; return; }
            }
          }
        }
      }

      // Collectibles (Bibliosaurus magnet only pulls stars when you jump near them or Axolotl ally helps!)
      const magR = axolotlTimer > 0 ? 115 : (selectedDino === 'biblio' && hz.y > 18 ? 110 : 34);
      for (let i = hz.items.length - 1; i >= 0; i--) {
        const it = hz.items[i]; it.x -= dx;
        let iy = groundY - it.yOff;
        const dist = Math.hypot(it.x - hz.x, iy - (pBot - 16));
        if ((selectedDino === 'biblio' && hz.y > 18 && !it.pinata && dist < magR) || (axolotlTimer > 0 && dist < magR)) {
          it.x += (hz.x - it.x) * Math.min(1, dt * 10);
          it.yOff += ((hz.y + 16) - it.yOff) * Math.min(1, dt * 10);
          iy = groundY - it.yOff;
        }
        if (dist < 32) {
          if (it.pinata) {
            grantRandomMexItem(it.x, iy);
            hz.x = Math.min(stageW * 0.54, hz.x + 30 * scaleX);
          } else {
            starsCount++;
            streak += selectedDino === 'rex' ? 2 : 1;
            combo = Math.min(4, 1 + Math.floor(streak / 3));
            const pts = Math.round(18 * combo * mult);
            score += pts;
            hz.x = Math.min(stageW * 0.54, hz.x + 15 * scaleX);
            if (selectedDino === 'glosa' && !shield && starsCount % 15 === 0) {
              shield = true; hudShield.classList.remove('is-hidden');
              addToast('✦ ESCUDO!', hz.x, pTop - 16, '#5eead4');
            }
            addBurst(it.x, iy, '#ffd87a', 8); addToast(`+${pts} ★`, it.x, iy - 12, '#ffd87a');
            ArcadeSound.sfx('star', combo);
          }
          hz.items.splice(i, 1); continue;
        }
        if (it.x < bhX + 115) {
          hz.sucked.push({ kind: 'star', x: it.x, y: iy, t: 0, dur: 0.44, isStar: true });
          bhPulse = Math.max(bhPulse, 0.5); hz.items.splice(i, 1);
        }
      }

      for (let i = hz.sucked.length - 1; i >= 0; i--) {
        hz.sucked[i].t += dt / hz.sucked[i].dur;
        if (hz.sucked[i].t >= 1) { addBurst(bhX, bhY, '#c4b5fd', 5); hz.sucked.splice(i, 1); }
      }
      for (let i = hz.gates.length - 1; i >= 0; i--) {
        const g = hz.gates[i]; g.x -= dx;
        if (!g.passed && g.x <= hz.x) {
          g.passed = true; passedIds.add(g.id);
          addToast(GCOPY[lang].overtakeToast(g.name), hz.x + 28, groundY - 86, '#fff4d6');
          ArcadeSound.sfx('overtake');
        }
        if (g.x < -60) hz.gates.splice(i, 1);
      }
      if (hz.x <= deathX) { phase = 'sucking'; suckAnim = 0; bhPulse = 1.2; }
    }

    /* ---------------------------------------------------------------------
       MODE 02: ¡SALVA EL SEMESTRE! (Space Shooter + Dino Ships + Progressive Waves!)
       --------------------------------------------------------------------- */
    function spawnShooterBoss() {
      const which = (sh.wave - 1) % 3;
      const baseHp = (diff === 'easy' ? 16 : (diff === 'hard' ? 28 : 22)) + sh.wave * 5;
      sh.boss = {
        which, x: stageW * 0.5, y: 100, vx: 85 + sh.wave * 14,
        hp: baseHp, maxHp: baseHp, fireCd: 1.35,
        name: which === 0
          ? (lang === 'es' ? 'EXAMEN FINAL SORPRESA' : 'SURPRISE FINAL EXAM')
          : (which === 1
            ? (lang === 'es' ? 'TuMaestra · MODO SINODAL' : 'TuMaestra · THESIS JUDGE')
            : (lang === 'es' ? 'HANA Y MATILDA · PELOTAS BOOM' : 'HANA & MATILDA · BOOM BALLS')),
        quote: which === 0
          ? (lang === 'es' ? '¡Sin calculadora!' : 'No calculators!')
          : (which === 1
            ? (lang === 'es' ? '¿Y tus citas en APA?' : 'Where are your APA citations?')
            : (lang === 'es' ? '¡Atrapen las pelotas!' : 'Dodge the mega balls!'))
      };
      ArcadeSound.sfx('boss');
      addToast(`⚠ ${sh.boss.name}`, stageW * 0.5, stageH * 0.42, '#ff7eb6');
    }

    function updateShooter(dt) {
      const speed = (selectedDino === 'narraptor' || selectedDino === 'ptero') ? 400 : 340;
      if (sh.left) sh.vx = -speed;
      else if (sh.right) sh.vx = speed;
      else sh.vx *= 0.80;
      sh.x = Math.max(34, Math.min(stageW - 34, sh.x + sh.vx * dt));
      const py = stageH * 0.87;

      // Auto-fire crisp twin plasma bolts from Dino Spaceship!
      sh.fireCd -= dt;
      const fireRate = (tigerTimer > 0 || tripleTimer > 0) ? 0.16 : 0.23;
      if (sh.fireCd <= 0) {
        sh.fireCd = fireRate;
        sh.bullets.push({ x: sh.x - 10, y: py - 24, vx: 0, vy: -560, dmg: 1, kind: 'laser' });
        sh.bullets.push({ x: sh.x + 10, y: py - 24, vx: 0, vy: -560, dmg: 1, kind: 'laser' });
        if (tripleTimer > 0) {
          sh.bullets.push({ x: sh.x, y: py - 28, vx: -105, vy: -540, dmg: 1, kind: 'laser' });
          sh.bullets.push({ x: sh.x, y: py - 28, vx:  105, vy: -540, dmg: 1, kind: 'laser' });
        }
        ArcadeSound.sfx('pew');
      }

      // Ajolote Cósmico ally fires pink homing bolts alongside your ship!
      if (axolotlTimer > 0) {
        sh.axoCd -= dt;
        if (sh.axoCd <= 0) {
          sh.axoCd = 0.42;
          sh.bullets.push({ x: sh.x + 48, y: py - 22, vx: 0, vy: -540, dmg: 2, kind: 'axo' });
        }
      }

      // Progressive wave pacing (gentle Wave 1, gradually intensifies!)
      if (!sh.boss) {
        sh.spawnCd -= dt;
        const waveFactor = Math.max(0.55, 1.0 - (sh.wave - 1) * 0.10);
        const baseRate = diff === 'easy' ? 1.40 : (diff === 'hard' ? 0.82 : 1.12);
        if (sh.spawnCd <= 0) {
          sh.spawnCd = baseRate * waveFactor;
          // Early waves feature simpler foes; later waves add Reporte & Expulsión
          const pool = sh.wave === 1 ? ['exam5', 'duedate', 'speech', 'popquiz'] : ['exam5', 'duedate', 'speech', 'popquiz', 'reporte', 'expulsion'];
          const kind = pool[Math.floor(Math.random() * pool.length)];
          const hp = (kind === 'expulsion' || kind === 'reporte') ? 3 : (kind === 'duedate' ? 2 : 1);
          const spd = (diff === 'easy' ? 48 : (diff === 'hard' ? 84 : 62)) + (sh.wave - 1) * 11;
          sh.enemies.push({
            kind, x: 48 + Math.random() * (stageW - 96), y: -24,
            vy: spd, phase: Math.random() * 6.28, hp, maxHp: hp,
            shootCd: 1.9 + Math.random() * 1.6
          });
        }
        if (score >= sh.nextBossScore) { sh.nextBossScore += 440; spawnShooterBoss(); }
      } else {
        const b = sh.boss;
        b.x += b.vx * dt;
        if (b.x < 92 || b.x > stageW - 92) b.vx *= -1;
        b.fireCd -= dt;
        if (b.fireCd <= 0) {
          b.fireCd = diff === 'easy' ? 1.50 : (diff === 'hard' ? 0.92 : 1.22);
          if (b.which === 2) {
            // Hana & Matilda toss giant glowing TENNIS BALLS that explode into dodgeable rings!
            sh.eBullets.push({ x: b.x - 28, y: b.y + 24, vx: -36, vy: 155, kind: 'megaball', fuse: 1.05 });
            sh.eBullets.push({ x: b.x + 28, y: b.y + 24, vx:  36, vy: 155, kind: 'megaball', fuse: 1.15 });
          } else {
            const projKind = b.which === 1 ? 'books' : 'exam5';
            sh.eBullets.push({ x: b.x - 22, y: b.y + 34, vx: -58, vy: 205, kind: projKind });
            sh.eBullets.push({ x: b.x,      y: b.y + 36, vx:   0, vy: 225, kind: 'redorb' });
            sh.eBullets.push({ x: b.x + 22, y: b.y + 34, vx:  58, vy: 205, kind: projKind });
          }
        }
      }

      const mult = (loteriaTimer > 0 ? 2 : 1) * DIFF_MULT[diff];

      // Update player bullets
      for (let i = sh.bullets.length - 1; i >= 0; i--) {
        const bl = sh.bullets[i];
        bl.x += bl.vx * dt; bl.y += bl.vy * dt;
        if (bl.kind === 'huarache') bl.rot += dt * 16;
        if (bl.y < -30) { sh.bullets.splice(i, 1); continue; }

        if (sh.boss && Math.hypot(bl.x - sh.boss.x, bl.y - sh.boss.y) < 52) {
          sh.boss.hp -= bl.dmg;
          addBurst(bl.x, bl.y, sh.boss.which === 2 ? '#f472b6' : '#ffd87a', 6);
          sh.bullets.splice(i, 1);
          if (sh.boss.hp <= 0) {
            const reward = Math.round(220 * mult);
            score += reward;
            addBurst(sh.boss.x, sh.boss.y, '#ec4899', 26);
            addToast(sh.boss.which === 2 ? `🐾 +${reward} PTS!` : `♛ +${reward} PTS!`, sh.boss.x, sh.boss.y, '#ffd87a');
            sh.pickups.push({ x: sh.boss.x, y: sh.boss.y, vy: 105, pinata: true });
            sh.boss = null; sh.wave++;
            ArcadeSound.sfx('overtake');
          } else ArcadeSound.sfx('hit');
          continue;
        }

        let hit = false;
        for (let j = sh.enemies.length - 1; j >= 0; j--) {
          const en = sh.enemies[j];
          if (Math.hypot(bl.x - en.x, bl.y - (en.y - 16)) < 26) {
            en.hp -= bl.dmg; hit = true;
            if (en.hp <= 0) {
              const pts = Math.round(en.maxHp * 22 * mult);
              score += pts; addBurst(en.x, en.y - 16, '#ffd87a', 12); addToast(`+${pts}`, en.x, en.y - 20, '#ffd87a');
              if (Math.random() < 0.25) sh.pickups.push({ x: en.x, y: en.y - 10, vy: 112, pinata: Math.random() < 0.45 });
              sh.enemies.splice(j, 1); ArcadeSound.sfx('bonk');
            } else ArcadeSound.sfx('hit');
            break;
          }
        }
        if (hit && bl.kind !== 'huarache') sh.bullets.splice(i, 1);
      }

      const balX = sh.x + Math.cos(performance.now() * 0.008) * 48;
      const balY = py - 12 + Math.sin(performance.now() * 0.008) * 34;

      for (let i = sh.enemies.length - 1; i >= 0; i--) {
        const en = sh.enemies[i];
        en.y += en.vy * dt;
        en.x += Math.sin(en.y * 0.022 + en.phase) * 38 * dt;
        en.x = Math.max(34, Math.min(stageW - 34, en.x));
        en.shootCd -= dt;
        if (en.shootCd <= 0 && en.y > 42 && en.y < stageH * 0.56) {
          en.shootCd = diff === 'hard' ? 1.85 : 2.85;
          sh.eBullets.push({ x: en.x, y: en.y + 4, vx: 0, vy: 195 + sh.wave * 10, kind: 'redorb' });
        }
        if (baleroTimer > 0 && Math.hypot(en.x - balX, en.y - 16 - balY) < 28) {
          score += 30; addBurst(en.x, en.y - 16, '#38bdf8', 10); sh.enemies.splice(i, 1); ArcadeSound.sfx('bonk'); continue;
        }
        if (Math.hypot(en.x - sh.x, (en.y - 14) - (py - 8)) < 32) {
          sh.enemies.splice(i, 1); damageShooter(sh.x, py - 12); continue;
        }
        if (en.y > stageH + 45) sh.enemies.splice(i, 1);
      }

      for (let i = sh.eBullets.length - 1; i >= 0; i--) {
        const eb = sh.eBullets[i];
        eb.x += eb.vx * dt; eb.y += eb.vy * dt;
        // Giant Hana & Matilda tennis balls EXPLODE mid-air into a dodgeable ring of sparks!
        if (eb.kind === 'megaball') {
          eb.fuse -= dt;
          if (eb.fuse <= 0) {
            addBurst(eb.x, eb.y, '#a3e635', 14);
            ArcadeSound.sfx('bonk');
            const spokes = diff === 'easy' ? 5 : 7;
            for (let k = 0; k < spokes; k++) {
              const a = (Math.PI * 2 * k) / spokes;
              sh.eBullets.push({ x: eb.x, y: eb.y, vx: Math.cos(a) * 145, vy: Math.sin(a) * 145 + 45, kind: 'redorb' });
            }
            sh.eBullets.splice(i, 1); continue;
          }
        }
        if (baleroTimer > 0 && Math.hypot(eb.x - balX, eb.y - balY) < 24) {
          addBurst(eb.x, eb.y, '#38bdf8', 6); sh.eBullets.splice(i, 1); continue;
        }
        if (Math.hypot(eb.x - sh.x, eb.y - (py - 8)) < 24) {
          sh.eBullets.splice(i, 1); damageShooter(sh.x, py - 12); continue;
        }
        if (eb.y > stageH + 40 || eb.x < -30 || eb.x > stageW + 30) sh.eBullets.splice(i, 1);
      }

      const magR = (selectedDino === 'biblio' || axolotlTimer > 0) ? 135 : 38;
      for (let i = sh.pickups.length - 1; i >= 0; i--) {
        const pk = sh.pickups[i]; pk.y += pk.vy * dt;
        const dist = Math.hypot(pk.x - sh.x, pk.y - (py - 8));
        if ((selectedDino === 'biblio' || axolotlTimer > 0) && dist < magR) {
          pk.x += (sh.x - pk.x) * Math.min(1, dt * 10);
          pk.y += (py - 8 - pk.y) * Math.min(1, dt * 10);
        }
        if (dist < 36) {
          if (pk.pinata) grantRandomMexItem(pk.x, pk.y);
          else { starsCount++; score += Math.round(25 * mult); addBurst(pk.x, pk.y, '#ffd87a', 8); ArcadeSound.sfx('star'); }
          sh.pickups.splice(i, 1);
        } else if (pk.y > stageH + 35) sh.pickups.splice(i, 1);
      }
    }

    function damageShooter(x, y) {
      if (tigerTimer > 0 || invuln > 0) return;
      if (shield) {
        shield = false; hudShield.classList.add('is-hidden'); invuln = 1.1;
        addBurst(x, y, '#5eead4', 14); ArcadeSound.sfx('shield'); return;
      }
      sh.hp--; invuln = 1.15; syncHeartsHud();
      addBurst(x, y, '#fb7185', 14); ArcadeSound.sfx('hit');
      if (sh.hp <= 0) showGameOver();
    }

    /* ---------------------------------------------------------------------
       MODE 03: COPA TUMAESTRA (PRO MARIO KART 64 3-LAP RACE!)
       - Accelerate, Brake, Steer, Drift + Mini-Turbo!
       - Baches & Topes slow/spin you (NEVER instant Game Over!)
       - Finish 3 Laps against Hana, Matilda & 3 Top 10 Ghosts!
       --------------------------------------------------------------------- */
    function updateKart(dt) {
      kt.timeSec += dt;
      if (kt.spin > 0) kt.spin = Math.max(0, kt.spin - dt);
      if (kt.slowTimer > 0) kt.slowTimer = Math.max(0, kt.slowTimer - dt);

      // Speed physics: Accelerate (↑/W or touch auto-gas), Brake (↓/S), Off-road penalty, Turbo!
      const boostSpd = (turboTimer > 0 || tigerTimer > 0) ? 1.32 : (kt.slowTimer > 0 ? 0.56 : 1.0);
      const offRoad = Math.abs(kt.x) > 1.04 && tigerTimer <= 0 && turboTimer <= 0;
      const topSpd = (kt.maxSpd + (selectedDino === 'narraptor' ? 14 : 0)) * boostSpd * (offRoad ? 0.66 : 1.0);

      const gasOn = kt.up || kt.touchAutoGas;
      if (kt.spin > 0) {
        kt.speed = Math.max(60, kt.speed - 220 * dt);
      } else if (kt.down) {
        kt.speed = Math.max(0, kt.speed - 360 * dt);
      } else if (gasOn) {
        kt.speed = Math.min(topSpd, kt.speed + 230 * dt);
      } else {
        // Gentle coasting deceleration so manual ↑ acceleration feels super responsive
        kt.speed = Math.max(85, kt.speed - 110 * dt);
      }

      // Steering + Drift + Centrifugal force on real curves!
      const steerInput = (kt.right ? 1 : 0) - (kt.left ? 1 : 0);
      kt.steer += (steerInput - kt.steer) * Math.min(1, dt * 11);

      if (kt.drift && kt.speed > 130 && Math.abs(steerInput) > 0) {
        if (kt.driftDir === 0) kt.driftDir = steerInput;
        kt.driftCharge = Math.min(1.5, kt.driftCharge + dt);
      } else if (!kt.drift) {
        kt.driftDir = 0; kt.driftCharge = 0;
      }

      const curve = trackCurveAt(kt.s);
      const speedFrac = Math.min(1.2, kt.speed / kt.maxSpd);
      // Curve pushes you gently outward; drifting lets you carve tightly inside and build Mini-Turbo!
      const turnPower = (selectedDino === 'narraptor' ? 1.95 : 1.72) * (kt.drift ? 1.28 : 1.0);
      kt.x += (kt.steer * turnPower - curve * 0.52 * speedFrac) * dt;
      kt.x = Math.max(-1.38, Math.min(1.38, kt.x));

      const prevLap = kt.lap;
      kt.s += kt.speed * dt;
      kt.lap = Math.min(TOTAL_LAPS, Math.floor(kt.s / LAP_LEN) + 1);
      if (kt.lap > prevLap && kt.s < RACE_LEN) {
        ArcadeSound.sfx('lap');
        addToast(lang === 'es' ? `🏁 ¡VUELTA ${kt.lap}/${TOTAL_LAPS}!` : `🏁 LAP ${kt.lap}/${TOTAL_LAPS}!`, stageW * 0.5, stageH * 0.34, '#ffd87a');
      }

      // Checkered Finish Line!
      if (kt.s >= RACE_LEN) {
        const placeBonus = [1200, 900, 680, 480, 320, 200][Math.max(0, Math.min(5, kt.rank - 1))];
        const timeBonus = Math.max(0, Math.round((75 - kt.timeSec) * 14));
        score = Math.round((score + placeBonus + timeBonus) * DIFF_MULT[diff]);
        kt.finishedRank = kt.rank;
        const ordEs = ['1.er LUGAR ♛', '2.º LUGAR 🥈', '3.er LUGAR 🥉', '4.º LUGAR', '5.º LUGAR', '6.º LUGAR'];
        const ordEn = ['1st PLACE ♛', '2nd PLACE 🥈', '3rd PLACE 🥉', '4th PLACE', '5th PLACE', '6th PLACE'];
        const kicker = (lang === 'es' ? '¡META! ' + ordEs[kt.rank - 1] : 'FINISH! ' + ordEn[kt.rank - 1]) + ` · ${formatKartTime(kt.timeSec)}`;
        showGameOver(kicker);
        return;
      }

      // Update 5 Real Rivals (Hana, Matilda & 3 Top 10 Ghosts) with natural rubber-band racing!
      kt.rivals.forEach(rv => {
        if (rv.spin > 0) {
          rv.spin = Math.max(0, rv.spin - dt);
          rv.spd = Math.max(70, rv.spd - 220 * dt);
        } else {
          // Competitive rubber-banding so you can ALWAYS catch & overtake them with good driving/drifting!
          const gap = rv.s - kt.s;
          let targetSpd = rv.baseSpd;
          if (gap > 260) targetSpd *= 0.84;
          else if (gap < -220) targetSpd *= 1.12;
          rv.spd += (targetSpd - rv.spd) * Math.min(1, dt * 2.5);
        }
        rv.s += rv.spd * dt;
        rv.aiCd -= dt;
        if (rv.aiCd <= 0) {
          rv.aiCd = 1.6 + Math.random() * 2.0;
          rv.targetX = (Math.floor(Math.random() * 3) - 1) * 0.58;
        }
        rv.x += (rv.targetX - rv.x) * Math.min(1, dt * 3.0);

        // Molcajete salsa puddles spin out rivals behind you!
        kt.puddles.forEach(pd => {
          if (rv.spin <= 0 && Math.abs(rv.s - pd.s) < 22 && Math.abs(rv.x - pd.x) < 0.34) {
            rv.spin = 1.7; score += 65;
            addToast(`🌶️ ${rv.label} +65!`, stageW * 0.5, stageH * 0.42, '#4ade80');
            ArcadeSound.sfx('salsa');
          }
        });
      });

      // Compute LIVE Race Position (1st to 6th!)
      let ahead = 0;
      kt.rivals.forEach(rv => { if (rv.s > kt.s) ahead++; });
      kt.rank = ahead + 1;

      // Flying Huaraches launched ahead!
      for (let i = kt.huaraches.length - 1; i >= 0; i--) {
        const hu = kt.huaraches[i];
        hu.s += (kt.speed + 380) * dt; hu.rot += dt * 18;
        let hit = false;
        kt.rivals.forEach(rv => {
          if (!hit && Math.abs(rv.s - hu.s) < 34 && Math.abs(rv.x - hu.x) < 0.46) {
            rv.spin = 2.0; hit = true; score += 85;
            addToast(`🩴 BONK ${rv.label} +85!`, stageW * 0.5, stageH * 0.38, '#f59e0b');
            ArcadeSound.sfx('bonk');
          }
        });
        if (hit || hu.s > kt.s + 520) kt.huaraches.splice(i, 1);
      }

      for (let i = kt.puddles.length - 1; i >= 0; i--) {
        kt.puddles[i].life -= dt;
        if (kt.puddles[i].life <= 0) kt.puddles.splice(i, 1);
      }

      // Road Hazards (Baches, Topes, 5.0, Fecha Límite) — SLOW / SPIN YOU, NEVER END THE RACE!
      kt.obs.forEach(o => {
        if (o.hitCd > 0) { o.hitCd -= dt; return; }
        if (Math.abs(o.s - kt.s) < 22 && Math.abs(o.x - kt.x) < 0.32) {
          o.hitCd = 1.5;
          if (tigerTimer > 0 || baleroTimer > 0 || axolotlTimer > 0) {
            score += 45; ArcadeSound.sfx('bonk');
            addToast('+45 ★', stageW * 0.5, stageH * 0.68, '#fb923c');
          } else if (shield) {
            shield = false; hudShield.classList.add('is-hidden');
            ArcadeSound.sfx('shield');
            addToast(lang === 'es' ? '🥚 ¡Escudo salvó el bache!' : '🥚 Shield saved it!', stageW * 0.5, stageH * 0.68, '#5eead4');
          } else {
            kt.slowTimer = 1.15;
            if (o.kind !== 'bache' && o.kind !== 'tope') kt.spin = 0.7;
            kt.speed *= 0.48;
            ArcadeSound.sfx('hit');
            addToast(o.kind === 'bache' ? (lang === 'es' ? '💥 ¡BACHE!' : '💥 POTHOLE!') : (lang === 'es' ? '💥 ¡FRENÓN!' : '💥 SLOWED!'), stageW * 0.5, stageH * 0.68, '#fb7185');
          }
        }
      });

      // Collect Stars & Piñatas on track!
      kt.pickups.forEach(pk => {
        if (pk.taken) return;
        const reach = (selectedDino === 'biblio' || axolotlTimer > 0) ? 0.52 : 0.32;
        if (Math.abs(pk.s - kt.s) < 24 && Math.abs(pk.x - kt.x) < reach) {
          pk.taken = true;
          if (pk.pinata) {
            grantRandomMexItem(stageW * 0.5, stageH * 0.72);
          } else {
            starsCount++; score += 30;
            addToast('+30 ★', stageW * 0.5, stageH * 0.68, '#ffd87a');
            ArcadeSound.sfx('star');
          }
        }
      });
    }

    function formatKartTime(sec) {
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      const cs = Math.floor((sec * 100) % 100);
      return `${String(m).padStart(2, '0')}'${String(s).padStart(2, '0')}"${String(cs).padStart(2, '0')}`;
    }

    /* ---------------------------------------------------------------------
       DRAWING: PRO CURVED MEXICAN DIRT/BARRIO ROAD + MARIO KART 64 HUD!
       --------------------------------------------------------------------- */
    function projectKart(relS, roadX) {
      // relS in [5 .. 380] ahead of camera
      const horizonY = stageH * 0.38;
      const drawDist = 380;
      const t = Math.max(0.01, Math.min(1, relS / drawDist));
      const inv = 1 - t; // 0 at horizon, 1 at bottom
      const zCurve = Math.pow(inv, 1.55);
      const y = horizonY + zCurve * (stageH - horizonY);
      const curveVal = trackCurveAt(kt.s + relS * 0.5);
      const curveShift = curveVal * Math.pow(t, 1.8) * (stageW * 0.42);
      const halfW = (stageW * 0.045) + zCurve * (stageW * 0.44);
      const centerX = stageW * 0.5 - (kt.x * halfW * 0.58) + curveShift;
      const x = centerX + roadX * halfW * 0.86;
      const sc = 0.16 + zCurve * 0.92;
      return { x, y, sc, halfW, centerX };
    }

    function drawCurvedMexicoRoad(time) {
      const horizonY = stageH * 0.38;
      const curCurve = trackCurveAt(kt.s);
      ART.drawMexicoSkyAndHills(ctx, stageW, stageH, horizonY, curCurve, time, kt.s);

      // Draw segmented pseudo-3D curved Mexican unpaved/worn barrio street (far to near!)
      const slices = 44;
      const drawDist = 380;
      for (let i = slices - 1; i >= 0; i--) {
        const sFar  = ((i + 1) / slices) * drawDist;
        const sNear = (i / slices) * drawDist;
        const pF = projectKart(sFar, 0);
        const pN = projectKart(sNear, 0);
        const worldSeg = Math.floor((kt.s + sNear) / 26);
        const alt = worldSeg % 2 === 0;

        // Checkered Finish Line strip right at LAP boundaries!
        const modLap = ((kt.s + sNear) % LAP_LEN + LAP_LEN) % LAP_LEN;
        const isFinishStrip = modLap < 24;

        // Dusty Mexican roadside shoulder (warm adobe red/ochre alternating)
        ctx.fillStyle = alt ? '#a16207' : '#854d0e';
        ctx.beginPath();
        ctx.moveTo(pF.centerX - pF.halfW * 1.16, pF.y);
        ctx.lineTo(pF.centerX + pF.halfW * 1.16, pF.y);
        ctx.lineTo(pN.centerX + pN.halfW * 1.16, pN.y);
        ctx.lineTo(pN.centerX - pN.halfW * 1.16, pN.y);
        ctx.closePath(); ctx.fill();

        // Unpaved / worn Mexican street surface (warm dusty clay-asphalt alternating)
        ctx.fillStyle = alt ? '#57463b' : '#4a3b32';
        ctx.beginPath();
        ctx.moveTo(pF.centerX - pF.halfW, pF.y);
        ctx.lineTo(pF.centerX + pF.halfW, pF.y);
        ctx.lineTo(pN.centerX + pN.halfW, pN.y);
        ctx.lineTo(pN.centerX - pN.halfW, pN.y);
        ctx.closePath(); ctx.fill();

        // Checkered Start/Finish Line!
        if (isFinishStrip) {
          const cols = 8;
          for (let k = 0; k < cols; k++) {
            const f0 = -1 + (2 * k) / cols, f1 = -1 + (2 * (k + 1)) / cols;
            ctx.fillStyle = (k + worldSeg) % 2 === 0 ? '#ffffff' : '#0f172a';
            ctx.beginPath();
            ctx.moveTo(pF.centerX + f0 * pF.halfW, pF.y);
            ctx.lineTo(pF.centerX + f1 * pF.halfW, pF.y);
            ctx.lineTo(pN.centerX + f1 * pN.halfW, pN.y);
            ctx.lineTo(pN.centerX + f0 * pN.halfW, pN.y);
            ctx.closePath(); ctx.fill();
          }
        } else if (alt) {
          // Subtle faded lane track marks on dirt street
          ctx.fillStyle = 'rgba(254, 240, 138, 0.28)';
          ctx.beginPath();
          ctx.moveTo(pF.centerX - pF.halfW * 0.03, pF.y);
          ctx.lineTo(pF.centerX + pF.halfW * 0.03, pF.y);
          ctx.lineTo(pN.centerX + pN.halfW * 0.03, pN.y);
          ctx.lineTo(pN.centerX - pN.halfW * 0.03, pN.y);
          ctx.closePath(); ctx.fill();
        }

        // Roadside Mexican barrio houses & nopales scrolling past!
        if (worldSeg % 4 === 0 && i % 3 === 0) {
          const propKind = worldSeg % 8 === 0 ? `house${worldSeg % 4}` : 'nopal';
          ART.drawRoadsideProp(ctx, propKind, pN.centerX - pN.halfW * 1.48, pN.y, pN.sc * 0.95);
          ART.drawRoadsideProp(ctx, propKind === 'nopal' ? `house${(worldSeg + 1) % 4}` : 'nopal', pN.centerX + pN.halfW * 1.48, pN.y, pN.sc * 0.95);
        }
      }
    }

    function drawMarioKartHud() {
      // Exact Mario Kart 64 HUD layout from user's reference screenshot!
      const isEs = lang === 'es';
      const ordEn = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
      const ordEs = ['1.º', '2.º', '3.º', '4.º', '5.º', '6.º'];
      const rankTxt = isEs ? ordEs[kt.rank - 1] : ordEn[kt.rank - 1];
      const rankCol = kt.rank === 1 ? '#facc15' : (kt.rank <= 3 ? '#fb923c' : '#ef4444');

      // 1. BIG RETRO POSITION (Bottom-Left!)
      ctx.save();
      ctx.font = 'italic 800 50px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.lineWidth = 6; ctx.strokeStyle = '#0f172a';
      ctx.strokeText(rankTxt, 18, stageH - 12);
      ctx.fillStyle = rankCol;
      ctx.fillText(rankTxt, 18, stageH - 12);
      ctx.restore();

      // 2. TIME 00'00"00 (Top-Right, cleanly left of fullscreen button)
      ctx.save();
      ctx.font = '800 16px monospace';
      ctx.textAlign = 'right'; ctx.textBaseline = 'top';
      ctx.lineWidth = 4; ctx.strokeStyle = '#0f172a';
      const tLbl = `TIME ${formatKartTime(kt.timeSec)}`;
      ctx.strokeText(tLbl, stageW - 56, 16);
      ctx.fillStyle = '#fde047';
      ctx.fillText(tLbl, stageW - 56, 16);

      // 3. Mini Race Progress Bar showing all 6 racers!
      const barW = 165, barX = stageW - 56 - barW, barY = 40;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
      ctx.strokeStyle = 'rgba(255,216,122,0.55)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(barX, barY, barW, 10, 5); ctx.fill(); ctx.stroke();
      kt.rivals.forEach(rv => {
        const u = Math.max(0, Math.min(1, rv.s / RACE_LEN));
        ctx.fillStyle = rv.kind === 'hana' ? '#f472b6' : (rv.kind === 'matilda' ? '#2dd4bf' : '#94a3b8');
        ctx.beginPath(); ctx.arc(barX + u * barW, barY + 5, 3.6, 0, Math.PI * 2); ctx.fill();
      });
      const pu = Math.max(0, Math.min(1, kt.s / RACE_LEN));
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(barX + pu * barW, barY + 5, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // 4. LAP 1/3 + Speedometer KM/H (Bottom-Right!)
      const lapTxt = `${isEs ? 'VUELTA' : 'LAP'} ${kt.lap}/${TOTAL_LAPS}`;
      ctx.font = '800 20px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
      ctx.lineWidth = 5; ctx.strokeStyle = '#0f172a';
      ctx.strokeText(lapTxt, stageW - 18, stageH - 26);
      ctx.fillStyle = '#e879f9';
      ctx.fillText(lapTxt, stageW - 18, stageH - 26);

      const kmh = Math.round(kt.speed * 0.42);
      ctx.font = '700 12px monospace';
      ctx.strokeText(`${kmh} KM/H`, stageW - 18, stageH - 10);
      ctx.fillStyle = turboTimer > 0 ? '#fb923c' : '#9fd9e0';
      ctx.fillText(`${kmh} KM/H`, stageW - 18, stageH - 10);
      ctx.restore();
    }

    function drawCallout(text, x, y, strokeCol) {
      ctx.save();
      ctx.font = '600 9.5px "Plus Jakarta Sans", sans-serif';
      const tw = ctx.measureText(text).width + 14;
      const rx = Math.max(8, Math.min(stageW - tw - 8, x - tw * 0.5));
      const ry = y - 10;
      ctx.fillStyle = 'rgba(4, 10, 24, 0.84)';
      ctx.strokeStyle = strokeCol; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.roundRect(rx, ry, tw, 19, 9.5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff8eb'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, rx + tw * 0.5, ry + 9.5);
      ctx.restore();
    }

    function drawLivePreview(time) {
      const isEs = lang === 'es';
      if (mode === 'horizon') {
        const groundY = stageH * 0.68;
        ctx.strokeStyle = '#ffd87a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(stageW * 0.06, groundY); ctx.lineTo(stageW, groundY); ctx.stroke();
        ART.drawBlackHole(ctx, stageW * 0.09, groundY - 38, time, bhImg, bhLoaded, 0.2);

        const speed = 115, kinds = ['books', 'quetzal', 'pyramid', 'duedate'];
        const dinoX = stageW * 0.40;
        let jumpH = 0;
        kinds.forEach((k, idx) => {
          const ox = stageW + 60 - (((time * speed) + idx * 245) % (stageW + 250));
          if (ox < stageW * 0.21) {
            const u = Math.max(0, Math.min(1, (stageW * 0.21 - ox) / (stageW * 0.13)));
            ART.drawObstacle(ctx, k, ox - u * 22, groundY - u * 34, time, { scale: 1 - u * 0.65, stretchX: 1 + u * 0.8, stretchY: 1 - u * 0.4, rot: -u * 3.5, alpha: 1 - u, lang });
          } else {
            ART.drawObstacle(ctx, k, ox, groundY, time, { lang, dangerBase: true });
          }
          const dist = Math.abs(ox - dinoX);
          if (dist < 65) jumpH = Math.max(jumpH, Math.sin(((65 - dist) / 65) * Math.PI * 0.5) * 72);
        });
        ART.drawStar(ctx, dinoX + 86, groundY - 82, time, 0.95);
        ART.drawAxolotl(ctx, dinoX - 52, groundY - 56, time, 0.85);
        ART.drawDino(ctx, selectedDino, dinoX, groundY - jumpH, { scale: 1.12, legPhase: time * 12, hasShield: selectedDino === 'glosa', magnetOn: selectedDino === 'biblio' });
      } else if (mode === 'shooter') {
        const dx = stageW * (0.5 + Math.sin(time * 1.4) * 0.24), py = stageH * 0.68;
        ART.drawObstacle(ctx, 'exam5',   stageW * 0.28, stageH * 0.38 + Math.sin(time * 2) * 8, time, { lang, hostile: true });
        ART.drawObstacle(ctx, 'duedate', stageW * 0.52, stageH * 0.34 + Math.cos(time * 2.4) * 8, time, { lang, hostile: true, charging: true });
        ART.drawObstacle(ctx, 'reporte', stageW * 0.74, stageH * 0.40 + Math.sin(time * 1.8) * 8, time, { lang, hostile: true });
        ART.drawPinata(ctx, stageW * 0.64, stageH * 0.50, time, 0.9);
        drawCallout(isEs ? '▲ ENEMIGOS ROJOS' : '▲ RED ENEMIES', stageW * 0.28, stageH * 0.24, '#fb7185');
        for (let k = 0; k < 3; k++) {
          const by = py - 24 - (((time * 260) + k * 62) % 165);
          ctx.fillStyle = '#67e8f9'; ctx.fillRect(dx - 10, by, 3, 12); ctx.fillRect(dx + 7, by, 3, 12);
        }
        ART.drawDinoShip(ctx, selectedDino, dx, py, time, { hasShield: selectedDino === 'glosa' });
      } else {
        // Live Mode 03 Mexican Curved Dirt Street Preview!
        kt.s = (time * 165) % LAP_LEN;
        kt.x = Math.sin(time * 0.9) * 0.35;
        drawCurvedMexicoRoad(time);
        const pH = projectKart(150, -0.45);
        ART.drawKartRacer(ctx, pH.x, pH.y, pH.sc * 0.95, { kind: 'hana', img: hanaImg, imgLoaded: hanaLoaded, label: 'Hana', wheelPhase: time });
        const pM = projectKart(125, 0.45);
        ART.drawKartRacer(ctx, pM.x, pM.y, pM.sc * 0.95, { kind: 'matilda', img: matildaImg, imgLoaded: matildaLoaded, label: 'Matilda', wheelPhase: time });
        const pB = projectKart(85, -0.25);
        ART.drawObstacle(ctx, 'bache', pB.x, pB.y, time, { scale: pB.sc, lang });
        const pP = projectKart(18, 0);
        ART.drawKartRacer(ctx, stageW * 0.5, stageH * 0.72, 1.0, { kind: 'dino', dinoId: selectedDino, wheelPhase: time, drift: Math.sin(time * 1.4) > 0.3 ? 1 : 0, driftCharge: 1.1, turbo: true });
      }
    }

    /* ---------------------------------------------------------------------
       MAIN ANIMATION LOOP
       --------------------------------------------------------------------- */
    function loop(now) {
      const dt = Math.min((now - (loop.last || now)) / 1000, 0.045);
      loop.last = now;
      const time = now * 0.001;

      if (invuln > 0) invuln = Math.max(0, invuln - dt);
      if (tigerTimer > 0) tigerTimer = Math.max(0, tigerTimer - dt);
      if (loteriaTimer > 0) loteriaTimer = Math.max(0, loteriaTimer - dt);
      if (baleroTimer > 0) baleroTimer = Math.max(0, baleroTimer - dt);
      if (tripleTimer > 0) tripleTimer = Math.max(0, tripleTimer - dt);
      if (turboTimer > 0) turboTimer = Math.max(0, turboTimer - dt);
      if (axolotlTimer > 0) axolotlTimer = Math.max(0, axolotlTimer - dt);
      if (bhPulse > 0) bhPulse = Math.max(0, bhPulse - dt * 1.6);

      // Animate Mario-Kart Item Box roulette!
      if (rouletteTimer > 0) {
        rouletteTimer = Math.max(0, rouletteTimer - dt);
        const keys = Object.keys(MEX_ITEMS);
        rouletteShow = keys[Math.floor(time * 18) % keys.length];
        drawItemBox();
      }

      if (phase === 'playing') {
        if (mode === 'horizon') updateHorizon(dt);
        else if (mode === 'shooter') updateShooter(dt);
        else updateKart(dt);

        if (score >= 99999) {
          score = 99999;
          if (!honorShown) { honorShown = true; addToast(GCOPY[lang].honorToast, stageW * 0.5, stageH * 0.35, '#ffd87a'); ArcadeSound.sfx('overtake'); }
        }
        if (mode === 'horizon') {
          const nextTheme = Math.floor(score / 380) % ART.SKY_THEMES.length;
          if (nextTheme !== themeIdx) {
            themeIdx = nextTheme;
            const thObj = ART.SKY_THEMES[themeIdx];
            hudWorld.textContent = lang === 'es' ? thObj.nameEs : thObj.nameEn;
            addToast(`✦ ${hudWorld.textContent}`, stageW * 0.5, stageH * 0.28, '#ffd87a');
          }
        }
        hudScore.textContent = String(Math.floor(score)).padStart(4, '0');
        hudFever.classList.toggle('is-hidden', tigerTimer <= 0);
        hudAxolotl.classList.toggle('is-hidden', axolotlTimer <= 0);
        hudCombo.classList.toggle('is-hidden', combo <= 1 && loteriaTimer <= 0);
        hudCombo.textContent = loteriaTimer > 0 ? `×${combo * 2} 🃏` : `×${combo}`;
        updateNextRivalHud();
      } else if (phase === 'sucking') {
        suckAnim += dt / 0.65;
        if (suckAnim >= 1) showGameOver();
      }

      // Draw Mode-Specific Dedicated World Backdrop!
      if (mode === 'horizon') {
        const th = ART.drawHorizonBackdrop(ctx, stageW, stageH, themeIdx, time, hz.dist);
        if (phase === 'idle') {
          drawLivePreview(time);
        } else {
          const groundY = stageH * 0.78, bhX = stageW * 0.08, bhY = groundY - 40;
          ctx.strokeStyle = th.line; ctx.lineWidth = 2.0;
          ctx.beginPath(); ctx.moveTo(stageW * 0.05, groundY); ctx.lineTo(stageW, groundY); ctx.stroke();
          ART.drawBlackHole(ctx, bhX, bhY, time, bhImg, bhLoaded, bhPulse);

          for (const s of hz.sucked) {
            const u = s.t, sx = s.x + (bhX - s.x) * (u * u), sy = s.y + (bhY - s.y) * u - Math.sin(u * Math.PI) * 26;
            if (s.isStar) ART.drawStar(ctx, sx, sy, time, Math.max(0.2, 1 - u * 0.75), 1 - u);
            else ART.drawObstacle(ctx, s.kind, sx, sy, time, { scale: Math.max(0.18, 1 - u * 0.72), stretchX: 1 + u * 0.85, stretchY: Math.max(0.35, 1 - u * 0.55), rot: -u * 5.2, alpha: 1 - u, lang });
          }
          for (const g of hz.gates) {
            ctx.strokeStyle = 'rgba(255,216,122,0.72)'; ctx.setLineDash([4, 4]);
            ctx.beginPath(); ctx.moveTo(g.x, groundY); ctx.lineTo(g.x, groundY - 118); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = '#ffd87a'; ctx.font = '600 10px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center';
            ctx.fillText(`♛ #${g.rank} ${g.name} · ${g.score}`, g.x, groundY - 126);
          }
          for (const it of hz.items) {
            if (it.pinata) ART.drawPinata(ctx, it.x, groundY - it.yOff, time, 0.95);
            else ART.drawStar(ctx, it.x, groundY - it.yOff, time, 0.95);
          }
          for (const o of hz.obs) ART.drawObstacle(ctx, o.kind, o.x, o.flying ? groundY - 26 : groundY, time, { lang, dangerBase: !o.flying });

          if (axolotlTimer > 0) ART.drawAxolotl(ctx, hz.x - 44, groundY - hz.y - 44, time, 0.88);
          if (phase === 'sucking') {
            const u = Math.min(1, suckAnim);
            const dx = hz.x + (bhX - hz.x) * (u * u), dy = (groundY - hz.y) + (bhY - (groundY - hz.y)) * u;
            ctx.save(); ctx.translate(dx, dy); ctx.rotate(-u * 6.5); ctx.scale(1 - u * 0.78, 1 - u * 0.78);
            ART.drawDino(ctx, selectedDino, 0, 0, { scale: 1.12, alpha: 1 - u });
            ctx.restore();
          } else {
            const gliding = selectedDino === 'ptero' && jumpHeld && hz.vy < 0 && hz.y > 14;
            ART.drawDino(ctx, selectedDino, hz.x, groundY - hz.y, {
              scale: 1.14, duck: duckHeld && hz.y < 6, legPhase: hz.dist * 0.085,
              blink: invuln > 0 && Math.floor(time * 16) % 2 === 0,
              hasShield: shield, tigerAura: tigerTimer > 0, gliding, magnetOn: selectedDino === 'biblio', combo
            });
          }
        }
      } else if (mode === 'shooter') {
        ART.drawSpaceBackdrop(ctx, stageW, stageH, time);
        if (phase === 'idle') {
          drawLivePreview(time);
        } else {
          const py = stageH * 0.87;
          for (const pk of sh.pickups) {
            if (pk.pinata) ART.drawPinata(ctx, pk.x, pk.y, time, 0.95);
            else ART.drawStar(ctx, pk.x, pk.y, time, 0.9);
          }
          for (const en of sh.enemies) {
            ART.drawObstacle(ctx, en.kind, en.x, en.y, time, { lang, hostile: true, charging: en.shootCd < 0.55 });
          }

          // Boss! (Clean uncropped TuMaestra cutout with golden halo — zero awkward circle crop!)
          if (sh.boss) {
            const b = sh.boss;
            ctx.save();
            if (b.which === 0) {
              ART.drawObstacle(ctx, 'exam5', b.x, b.y + 26, time, { scale: 1.75, lang, hostile: true, charging: b.fireCd < 0.45 });
            } else if (b.which === 1 && maestraLoaded) {
              const gh = ctx.createRadialGradient(b.x, b.y + 4, 12, b.x, b.y + 4, 58);
              gh.addColorStop(0, 'rgba(255, 216, 122, 0.42)'); gh.addColorStop(1, 'rgba(255, 216, 122, 0)');
              ctx.fillStyle = gh; ctx.beginPath(); ctx.arc(b.x, b.y + 4, 58, 0, Math.PI * 2); ctx.fill();
              const aspect = maestraImg.naturalWidth / Math.max(1, maestraImg.naturalHeight);
              const bh = 96, bw = bh * aspect;
              ctx.drawImage(maestraImg, b.x - bw * 0.5, b.y - bh * 0.46, bw, bh);
            } else if (b.which === 2 && hanaRoomLoaded && matildaLoaded) {
              ctx.drawImage(hanaRoomImg, b.x - 58, b.y - 24, 54, 48);
              ctx.drawImage(matildaImg,  b.x + 4,  b.y - 24, 56, 46);
            } else {
              ART.drawObstacle(ctx, 'expulsion', b.x, b.y + 18, time, { scale: 1.6, lang, hostile: true });
            }
            ctx.restore();
            const bw = 148;
            ctx.fillStyle = 'rgba(4,10,24,0.88)'; ctx.fillRect(b.x - bw * 0.5, b.y - 54, bw, 10);
            ctx.fillStyle = b.which === 2 ? '#f472b6' : '#fb7185';
            ctx.fillRect(b.x - bw * 0.5 + 1, b.y - 53, Math.max(0, (bw - 2) * (b.hp / b.maxHp)), 8);
            drawCallout(`${b.name} · "${b.quote}"`, b.x, b.y - 66, '#ffd87a');
          }

          // Player Spaceship Bolts
          for (const bl of sh.bullets) {
            if (bl.kind === 'huarache') ART.drawMexItem(ctx, 'huarache', bl.x, bl.y, 1.15, bl.rot);
            else if (bl.kind === 'axo') {
              ctx.fillStyle = '#f472b6'; ctx.shadowColor = '#f472b6'; ctx.shadowBlur = 10;
              ctx.beginPath(); ctx.arc(bl.x, bl.y, 5, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
            } else {
              ctx.fillStyle = '#67e8f9'; ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 8;
              ctx.beginPath(); ctx.roundRect(bl.x - 2, bl.y - 8, 4, 15, 2); ctx.fill(); ctx.shadowBlur = 0;
            }
          }

          // Hostile Enemy Projectiles (Clearly bright RED/LIME hazardous projectiles!)
          for (const eb of sh.eBullets) {
            if (eb.kind === 'megaball') {
              // Giant bouncing/exploding tennis ball from Hana & Matilda!
              ctx.save(); ctx.translate(eb.x, eb.y);
              ctx.shadowColor = '#a3e635'; ctx.shadowBlur = 14;
              ctx.fillStyle = '#bef264'; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
              ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
              ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.arc(0, 0, 16 + Math.sin(time * 28) * 3, 0, Math.PI * 2); ctx.stroke();
              ctx.restore();
            } else if (eb.kind === 'books' || eb.kind === 'exam5') {
              ART.drawObstacle(ctx, eb.kind, eb.x, eb.y + 14, time, { scale: 0.62, lang, hostile: true });
            } else {
              ctx.save();
              ctx.shadowColor = '#ff2a55'; ctx.shadowBlur = 12;
              ctx.fillStyle = '#ff2a55'; ctx.beginPath(); ctx.arc(eb.x, eb.y, 6.5, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(eb.x, eb.y, 2.8, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }
          }

          if (baleroTimer > 0) {
            const bx = sh.x + Math.cos(now * 0.008) * 48, by = py - 12 + Math.sin(now * 0.008) * 34;
            ART.drawMexItem(ctx, 'balero', bx, by, 0.9, now * 0.01);
          }
          if (axolotlTimer > 0) ART.drawAxolotl(ctx, sh.x + 48, py - 10, time, 0.85);

          ART.drawDinoShip(ctx, selectedDino, sh.x, py, time, {
            blink: invuln > 0 && Math.floor(time * 16) % 2 === 0,
            hasShield: shield, tigerAura: tigerTimer > 0, tilt: sh.vx * 0.00055
          });
        }
      } else {
        // MODE 03: COPA TUMAESTRA (CURVED MEXICAN DIRT/BARRIO CIRCUIT!)
        if (phase === 'idle') {
          drawLivePreview(time);
        } else {
          drawCurvedMexicoRoad(time);

          // Depth-sort all track entities ahead of player (far -> near)
          const drawables = [];
          kt.puddles.forEach(pd => {
            const rel = pd.s - kt.s;
            if (rel > 6 && rel < 360) drawables.push({ rel, fn: () => {
              const p = projectKart(rel, pd.x);
              ctx.fillStyle = 'rgba(34, 197, 94, 0.82)';
              ctx.beginPath(); ctx.ellipse(p.x, p.y, 28 * p.sc, 9 * p.sc, 0, 0, Math.PI * 2); ctx.fill();
            }});
          });
          kt.obs.forEach(o => {
            const rel = o.s - kt.s;
            if (rel > 8 && rel < 365) drawables.push({ rel, fn: () => {
              const p = projectKart(rel, o.x);
              ART.drawObstacle(ctx, o.kind, p.x, p.y, time, { scale: p.sc * 0.95, lang });
            }});
          });
          kt.pickups.forEach(pk => {
            if (pk.taken) return;
            const rel = pk.s - kt.s;
            if (rel > 8 && rel < 365) drawables.push({ rel, fn: () => {
              const p = projectKart(rel, pk.x);
              if (pk.pinata) ART.drawPinata(ctx, p.x, p.y - 20 * p.sc, time, p.sc * 0.95);
              else ART.drawStar(ctx, p.x, p.y - 16 * p.sc, time, p.sc * 0.9);
            }});
          });
          kt.rivals.forEach(rv => {
            const rel = rv.s - kt.s;
            if (rel > 10 && rel < 370) drawables.push({ rel, fn: () => {
              const p = projectKart(rel, rv.x);
              ART.drawKartRacer(ctx, p.x, p.y, p.sc * 0.96, {
                kind: rv.kind, dinoId: rv.dino, ghost: rv.ghost,
                img: rv.kind === 'hana' ? hanaImg : matildaImg,
                imgLoaded: rv.kind === 'hana' ? hanaLoaded : matildaLoaded,
                label: rv.label, spin: rv.spin, wheelPhase: rv.s * 0.03
              });
            }});
          });
          kt.huaraches.forEach(hu => {
            const rel = hu.s - kt.s;
            if (rel > 8 && rel < 365) drawables.push({ rel, fn: () => {
              const p = projectKart(rel, hu.x);
              ART.drawMexItem(ctx, 'huarache', p.x, p.y - 14 * p.sc, p.sc * 1.1, hu.rot);
            }});
          });
          drawables.sort((a, b) => b.rel - a.rel);
          drawables.forEach(d => d.fn());

          // Player Dino Kart at bottom center!
          if (axolotlTimer > 0) ART.drawAxolotl(ctx, stageW * 0.5 + 54, stageH * 0.78, time, 0.88);
          ART.drawKartRacer(ctx, stageW * 0.5, stageH * 0.84, 1.06, {
            kind: 'dino', dinoId: selectedDino,
            spin: kt.spin, turbo: turboTimer > 0, tigerAura: tigerTimer > 0,
            hasShield: shield, wheelPhase: kt.s * 0.04,
            steer: kt.steer, drift: kt.driftDir, driftCharge: kt.driftCharge
          });

          // Mario Kart 64 HUD overlay (Big Rank, TIME, Progress Bar, LAP 1/3, KM/H!)
          drawMarioKartHud();
        }
      }

      // Shared Particles & Toasts
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i]; pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt * 1.45;
        if (pt.life <= 0) { particles.splice(i, 1); continue; }
        ctx.globalAlpha = pt.life; ctx.fillStyle = pt.c; ctx.beginPath(); ctx.arc(pt.x, pt.y, 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;

      for (let i = toasts.length - 1; i >= 0; i--) {
        const ts = toasts[i]; ts.y += ts.vy * dt; ts.life -= dt * 0.85;
        if (ts.life <= 0) { toasts.splice(i, 1); continue; }
        ctx.globalAlpha = Math.min(1, ts.life);
        ctx.fillStyle = ts.col; ctx.font = '800 14px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.shadowColor = 'rgba(0,0,0,0.92)'; ctx.shadowBlur = 6;
        ctx.fillText(ts.txt, ts.x, ts.y);
        ctx.shadowBlur = 0;
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(loop);
    }

    applyLang(lang);
    resetIdle();
    MODES.forEach(m => fetchLB(m));
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootArcade, { once: true });
  else bootArcade();
})();
