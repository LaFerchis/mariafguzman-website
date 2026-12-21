/* =========================================================================
   ACADEMIC REX ARCADE — Color Arcade Edition Engine (v55)
   Mode 01: Event Horizon Escape (Tuned Google Dino + Black Hole)
   Mode 02: Nebula Jump (Vertical platform climb through cosmic codex)
   5 Colored Dinosaurs w/ Mortarboards + Inkwell + Trivia + Arcade Music
   ========================================================================= */
(() => {
  'use strict';

  const DINO_IDS = ['rex', 'ptero', 'biblio', 'glosa', 'narraptor'];

  const DINO_PAL = {
    rex:       { body: '#6ee7b7', fill: 'rgba(52,211,153,0.34)',  accent: '#fef3c7', cap: '#ffd87a', tassel: '#ff8fa3' },
    ptero:     { body: '#cbd5e1', fill: 'rgba(203,213,225,0.32)', wing: '#818cf8', wingFill: 'rgba(99,102,241,0.40)', cap: '#ffd87a', tassel: '#ff8fa3' },
    biblio:    { body: '#7dd3fc', fill: 'rgba(56,189,248,0.34)',  accent: '#a7f3d0', cap: '#ffd87a', tassel: '#ff8fa3' },
    glosa:     { body: '#fda4af', fill: 'rgba(251,113,133,0.34)', accent: '#ffd87a', cap: '#ffd87a', tassel: '#67e8f9' },
    narraptor: { body: '#fdba74', fill: 'rgba(251,146,60,0.34)',  accent: '#fffbeb', cap: '#ffd87a', tassel: '#ff8fa3' }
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
      readyHeading: 'Ready to play?',
      startBtn: 'Play ▸',
      guideAvoidTitle: 'Jump / Dodge',
      guideCollectTitle: 'Collect (+PTS)',
      guideTrickTitle: 'Mode Trick',
      guideCollectDesc: 'Inkwells (+35 & boost), volutas, feathers & Matilda/Hana charms.',
      mode1Avoid: 'Books, volcanoes, Quetzalcóatl, pyramids, typewriters, CRT & 404.',
      mode2Avoid: 'Cracked/glitch ledges & void drops; bounce on golden/teal pads.',
      mode1Trick: 'Stay near the black hole rim for ×3 points & pass Top 10 banners.',
      mode2Trick: 'Climb past golden Top 10 lines & grab inkwells for sky surges.',
      mode1Hint: 'Space / ↑: Jump & Double Jump · ↓: Duck / Slam',
      mode2Hint: '← → / A D / Drag: Move · Space / ↑: Mid-air Boost',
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
      mode1Kicker: 'Mode 01 · Event Horizon Escape',
      mode2Kicker: 'Mode 02 · Nebula Jump',
      goHorizonKicker: 'Pulled into the Event Horizon',
      goNebulaKicker: 'Drifted Below the Nebula',
      nextRival: (rank, name, score) => `✦ Next rival #${rank}: ${name} (${score})`,
      leadingRival: '✦ You hold the #1 crown!',
      nudgeAway: (diff, name, rank) => `Only ${diff} pts from passing ${name} (#${rank})!`,
      nudgeNewKing: '✦ NEW #1 RECORD! Save your nickname.',
      nudgeTop10: '✦ Top 10 score! Save your nickname.',
      savedOk: (rank) => rank ? `✦ Saved at #${rank}!` : '✦ Record saved!',
      savedLocal: '✦ Saved locally (connect Upstash Redis in Vercel for Global).',
      invalidNick: 'Use a clean nickname (1–14 chars).',
      worlds: ['Research Conservatory', 'Literary Wing', 'Digital Culture Hub'],
      horizonZone: '×3 HORIZON',
      shieldLabel: '✦ SHIELD',
      overtakeToast: (name) => `✦ Passed ${name}!`,
      cameoToast: (who) => `✦ ${who} dropped a +50 charm!`,
      inkwellToast: '✒ Inkwell +35!',
      dinos: {
        rex:       { name: 'AcademicRex',     ability: 'Golden Streak — Collectibles build ×2–×4 combos faster.' },
        ptero:     { name: 'Dr. Pterodactyl', ability: 'Smooth Glide — Hold jump while falling to glide.' },
        biblio:    { name: 'Bibliosaurus',    ability: 'Shelf Reach — Pulls nearby inkwells & stars to you.' },
        glosa:     { name: 'Glosatops',       ability: 'Gloss Shield — Absorbs 1 hit without losing rhythm.' },
        narraptor: { name: 'Narraptor',       ability: 'Narrative Agility — Snappier jumps & stronger surge.' }
      },
      trivia: [
        { q: 'Which Pokémon is TuMaestra_’s favorite?', opts: ['Charmander', 'Mudkip', 'Chikorita', 'Gengar'], ans: 1 },
        { q: 'Under what pen name does the Literary Wing publish?', opts: ['M. Guzmán', 'S. Samuels', 'L. Montoya', 'R. Valdés'], ans: 1 },
        { q: 'What are the names of the two stream dogs?', opts: ['Luna & Sol', 'Hana & Matilda', 'Mía & Kira', 'Nube & Brisa'], ans: 1 },
        { q: 'What is the title of the published fantasy novel?', opts: ['Arcángel', 'Códice Sur', 'Ecos del Alba', 'Niebla'], ans: 0 }
      ],
      discoveries: [
        { text: 'Forthcoming chapter “Latinas in the Line of Fire” in Coded Latinx (University of Arizona Press).', url: 'research.html#publications', cta: 'Read Publications →' },
        { text: 'Archangel began when S. Samuels was ten years old and grew into a five-volume saga.', url: 'literary.html#saga', cta: 'Visit Literary Wing →' },
        { text: '“Play Brown. Play Loud.” — Inclusive gaming and streaming spaces as TuMaestra_.', url: 'digital.html#community', cta: 'Visit Digital Hub →' }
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
      readyHeading: '¿Listo para jugar?',
      startBtn: 'Jugar ▸',
      guideAvoidTitle: 'Saltar / Esquivar',
      guideCollectTitle: 'Agarrar (+PTS)',
      guideTrickTitle: 'Truco del modo',
      guideCollectDesc: 'Tinteros (+35 e impulso), volutas, plumas y amuletos de Matilda/Hana.',
      mode1Avoid: 'Libros, volcanes, Quetzalcóatl, pirámides, máquinas, CRT y 404.',
      mode2Avoid: 'Plataformas agrietadas o con glitch; rebota en las doradas/turquesa.',
      mode1Trick: 'Corre cerca del borde del hoyo negro por ×3 pts y pasa metas del Top 10.',
      mode2Trick: 'Rebasa las líneas doradas del Top 10 y agarra tinteros para subir.',
      mode1Hint: 'Espacio / ↑: Saltar y doble salto · ↓: Agacharse / Bajar',
      mode2Hint: '← → / A D / Arrastrar: Mover · Espacio / ↑: Impulso aéreo',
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
      mode1Kicker: 'Modo 01 · Fuga del Horizonte',
      mode2Kicker: 'Modo 02 · Salto de Nebulosa',
      goHorizonKicker: 'Atrapado por el Horizonte de Eventos',
      goNebulaKicker: 'Caíste fuera de la Nebulosa',
      nextRival: (rank, name, score) => `✦ Próximo rival #${rank}: ${name} (${score})`,
      leadingRival: '✦ ¡Tienes la corona del #1!',
      nudgeAway: (diff, name, rank) => `¡Te faltaron ${diff} pts para bajar a ${name} (#${rank})!`,
      nudgeNewKing: '✦ ¡NUEVO RÉCORD #1! Guarda tu apodo.',
      nudgeTop10: '✦ ¡Entraste al Top 10! Guarda tu apodo.',
      savedOk: (rank) => rank ? `✦ ¡Guardado en #${rank}!` : '✦ ¡Récord guardado!',
      savedLocal: '✦ Guardado localmente (conecta Upstash Redis en Vercel para Global).',
      invalidNick: 'Usa un apodo válido (1–14 caracteres).',
      worlds: ['Research Conservatory', 'Literary Wing', 'Digital Culture Hub'],
      horizonZone: '×3 HORIZONTE',
      shieldLabel: '✦ ESCUDO',
      overtakeToast: (name) => `✦ ¡Superaste a ${name}!`,
      cameoToast: (who) => `✦ ¡${who} soltó un amuleto +50!`,
      inkwellToast: '✒ ¡Tintero +35!',
      dinos: {
        rex:       { name: 'AcademicRex',     ability: 'Racha dorada — Cada coleccionable sube más rápido el combo ×2–×4.' },
        ptero:     { name: 'Dr. Pterodáctilo', ability: 'Planeo suave — Deja presionado el salto al caer para planear.' },
        biblio:    { name: 'Bibliosaurio',    ability: 'Alcance de estante — Atrae tinteros y estrellas cercanas.' },
        glosa:     { name: 'Glosatops',       ability: 'Escudo de glosa — Resiste 1 golpe sin perder el ritmo.' },
        narraptor: { name: 'Narraptor',       ability: 'Agilidad narrativa — Salto más ágil y mayor impulso.' }
      },
      trivia: [
        { q: '¿Cuál es el Pokémon favorito de TuMaestra_?', opts: ['Charmander', 'Mudkip', 'Chikorita', 'Gengar'], ans: 1 },
        { q: '¿Con qué seudónimo firma en Literary Wing?', opts: ['M. Guzmán', 'S. Samuels', 'L. Montoya', 'R. Valdés'], ans: 1 },
        { q: '¿Cómo se llaman las perritas del stream?', opts: ['Luna y Sol', 'Hana y Matilda', 'Mía y Kira', 'Nube y Brisa'], ans: 1 },
        { q: '¿Cómo se llama su novela publicada?', opts: ['Arcángel', 'Códice Sur', 'Ecos del Alba', 'Niebla'], ans: 0 }
      ],
      discoveries: [
        { text: 'Capítulo próximo «Latinas in the Line of Fire» en Coded Latinx (University of Arizona Press).', url: 'research.html#publications', cta: 'Ver publicaciones →' },
        { text: 'Arcángel nació cuando S. Samuels tenía diez años y creció hasta ser una saga de cinco libros.', url: 'literary.html#saga', cta: 'Ir a Literary Wing →' },
        { text: '«Play Brown. Play Loud.» — Comunidades inclusivas de gaming y streaming como TuMaestra_.', url: 'digital.html#community', cta: 'Ir a Digital Hub →' }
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

  /* -----------------------------------------------------------------------
     FINAL STAGE VICTORY-INSPIRED ARCADE LOOP (WebAudio, zero external file)
     ----------------------------------------------------------------------- */
  const ArcadeMusic = (() => {
    let ctx = null, timer = null, step = 0, enabled = true, playing = false, tense = false;
    const leadNotes = [392, 493.88, 587.33, 659.25, 587.33, 523.25, 493.88, 392, 440, 493.88, 587.33, 783.99, 659.25, 587.33, 493.88, 587.33];
    const arpNotes  = [783.99, 987.77, 1174.66, 987.77, 880, 1046.5, 1318.5, 1046.5];
    const bassNotes = [196, 196, 293.66, 196, 164.81, 164.81, 246.94, 164.81];

    function ensure() {
      if (ctx) return true;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try { ctx = new AC(); return true; } catch { return false; }
    }
    function note(freq, dur, vol, type, when) {
      if (!ctx || !enabled) return;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, when);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(vol, when + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(when); o.stop(when + dur + 0.02);
    }
    function tickNote() {
      if (!playing || !enabled || !ctx) return;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const now = ctx.currentTime + 0.01;
      const fLead = leadNotes[step % leadNotes.length] * (tense ? 1.06 : 1);
      const fArp  = arpNotes[step % arpNotes.length];
      const fBass = bassNotes[Math.floor(step / 2) % bassNotes.length];
      note(fLead, 0.16, 0.032, 'triangle', now);
      if (step % 2 === 1) note(fArp, 0.10, 0.018, 'sine', now);
      note(fBass, 0.18, 0.026, 'sine', now);
      step++;
      const ms = tense ? 165 : 195;
      timer = setTimeout(tickNote, ms);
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
      isEnabled() { return enabled; }
    };
  })();

  function playSfx(kind) {
    if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx(kind);
  }

  // State & Storage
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
  try { const d = localStorage.getItem('mfg_rex_dino'); if (d && DINO_IDS.includes(d)) selectedDino = d; } catch {}

  let scoresByMode = { horizon: SEED_SCORES.horizon.slice(), nebula: SEED_SCORES.nebula.slice() };
  let storageKind = 'local';
  let lastSavedId = null;

  function loadLocal(m) {
    try {
      const r = localStorage.getItem(`mfg_rex_lb_${m}`);
      if (r) { const p = JSON.parse(r); if (Array.isArray(p) && p.length) return p.slice(0, 10); }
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

  async function submitScore(m, name, sc, dino, world, durMs) {
    try {
      const res = await fetch('/api/scores', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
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
    lastSavedId = entry.id;
    renderLB();
    return { ok: true, global: false, rank: top10.findIndex(x => x.id === entry.id) + 1 };
  }

  // DOM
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
    const on = ArcadeMusic.toggle();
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
    dinoStrip.querySelectorAll('.dino-card').forEach(b => b.addEventListener('click', () => {
      selectedDino = b.dataset.dino;
      try { localStorage.setItem('mfg_rex_dino', selectedDino); } catch {}
      renderDinos();
      playSfx('rex');
    }));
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

  function syncModeCopy() {
    const d = GCOPY[lang];
    tabHorizon.classList.toggle('is-active', mode === 'horizon');
    tabNebula.classList.toggle('is-active', mode === 'nebula');
    document.getElementById('ov-mode-kicker').textContent = mode === 'horizon' ? d.mode1Kicker : d.mode2Kicker;
    document.getElementById('guide-avoid-text').textContent = mode === 'horizon' ? d.mode1Avoid : d.mode2Avoid;
    document.getElementById('guide-trick-text').textContent = mode === 'horizon' ? d.mode1Trick : d.mode2Trick;
    document.getElementById('ov-controls-hint').textContent = mode === 'horizon' ? d.mode1Hint : d.mode2Hint;
    hudGravity.textContent = d.horizonZone;
    hudShield.textContent = d.shieldLabel;
    renderLB();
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
  }

  document.getElementById('lang-toggle').addEventListener('click', () => applyLang(lang === 'en' ? 'es' : 'en'));

  function setMode(next) {
    mode = next === 'nebula' ? 'nebula' : 'horizon';
    resetIdle();
    syncModeCopy();
    fetchLB(mode);
  }
  tabHorizon.addEventListener('click', () => setMode('horizon'));
  tabNebula.addEventListener('click', () => setMode('nebula'));
  document.getElementById('btn-switch-mode').addEventListener('click', () => setMode(mode === 'horizon' ? 'nebula' : 'horizon'));

  // Canvas & Art
  const bhImg = new Image(); bhImg.src = 'assets/black-hole.png'; let bhLoaded = false; bhImg.onload = () => { bhLoaded = true; };
  const matildaImg = new Image(); matildaImg.src = 'assets/digital/matilda-fly.png'; let matildaLoaded = false; matildaImg.onload = () => { matildaLoaded = true; };
  const hanaImg = new Image(); hanaImg.src = 'assets/digital/hana-room.png'; let hanaLoaded = false; hanaImg.onload = () => { hanaLoaded = true; };

  let W = 820, H = 480;
  function resize() {
    const r = arenaFrame.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(300, Math.round(r.width));
    H = Math.max(300, Math.round(r.height));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const WORLD_COLORS = [
    { top: '#060d24', bot: '#13244a', glow: 'rgba(235,188,108,0.22)', line: '#ebd08c' },
    { top: '#09071f', bot: '#241442', glow: 'rgba(212,155,255,0.24)', line: '#d8b4fe' },
    { top: '#041224', bot: '#0b2d44', glow: 'rgba(98,230,240,0.24)',  line: '#62e6f0' }
  ];

  // Colorful Obstacles (8 distinct kinds + Inkwell collectibles + Matilda/Hana cameos)
  function drawObstacleArt(c, kind, x, y, time) {
    c.save();
    c.translate(x, y);
    if (kind === 'books') {
      // Illustrated 3-book stack
      c.fillStyle = '#6b1d3a'; c.strokeStyle = '#f0a8be'; c.lineWidth = 1.2;
      c.beginPath(); c.roundRect(-24, -13, 48, 13, 2); c.fill(); c.stroke();
      c.fillStyle = '#193b6b'; c.strokeStyle = '#8ec8ff';
      c.beginPath(); c.roundRect(-21, -25, 44, 12, 2); c.fill(); c.stroke();
      c.fillStyle = '#165249'; c.strokeStyle = '#76e3c8';
      c.beginPath(); c.roundRect(-18, -36, 38, 11, 2); c.fill(); c.stroke();
      c.fillStyle = '#ff7d9e'; c.fillRect(10, -25, 5, 13);
    } else if (kind === 'volcano') {
      c.fillStyle = '#2a1f3d'; c.strokeStyle = '#e5a87a'; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(-26, 0); c.lineTo(-9, -30); c.lineTo(9, -30); c.lineTo(26, 0); c.closePath(); c.fill(); c.stroke();
      c.fillStyle = '#ff6b4a'; c.beginPath(); c.moveTo(-8, -30); c.lineTo(0, -14); c.lineTo(8, -30); c.closePath(); c.fill();
      c.fillStyle = '#ffd166'; c.beginPath(); c.arc(Math.sin(time * 9) * 8, -38 - (time * 24 % 12), 3, 0, Math.PI * 2); c.fill();
    } else if (kind === 'quetzal') {
      const wave = Math.sin(time * 7) * 5;
      c.strokeStyle = '#18b69b'; c.lineWidth = 7; c.lineCap = 'round';
      c.beginPath(); c.moveTo(22, -6); c.quadraticCurveTo(8, -26 + wave, -8, -10 - wave); c.quadraticCurveTo(-18, -2, -24, -18); c.stroke();
      c.strokeStyle = '#ffd87a'; c.lineWidth = 1.4; c.setLineDash([4, 4]); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#138a76'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.2;
      c.beginPath(); c.ellipse(-25, -20, 8, 5, -0.2, 0, Math.PI * 2); c.fill(); c.stroke();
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
      c.fillStyle = '#ffd87a'; c.fillRect(-17, -39, 34, 4); c.fillRect(-17, -4, 34, 4);
    } else if (kind === 'crt') {
      c.fillStyle = '#182342'; c.strokeStyle = '#62e6f0'; c.lineWidth = 1.4;
      c.beginPath(); c.roundRect(-23, -36, 46, 30, 4); c.fill(); c.stroke();
      c.fillStyle = '#071124'; c.fillRect(-18, -31, 36, 20);
      c.fillStyle = '#ff5ca8'; c.fillRect(-20, -25, 22, 3);
      c.fillStyle = '#ffd166'; c.fillRect(0, -20, 20, 3);
      c.fillRect(-9, -6, 18, 6);
    } else {
      // 404 Glitch Block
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
    // Glowing quill
    c.strokeStyle = '#fffbeb'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(10, -24, 17, -26); c.stroke();
    // Inkwell bottle
    c.fillStyle = '#241545'; c.strokeStyle = '#ffd87a'; c.lineWidth = 1.3;
    c.beginPath(); c.roundRect(-8, -8, 16, 15, 3); c.fill(); c.stroke();
    c.fillStyle = '#62e6f0'; c.fillRect(-5, -3, 10, 7);
    c.restore();
  }

  function drawDino(c, id, x, y, scale, duck, legPhase, blink, hasShield) {
    if (blink) return;
    const p = DINO_PAL[id];
    c.save(); c.translate(x, y);
    c.scale(scale * (duck ? 1.06 : 1), scale * (duck ? 0.68 : 1));
    if (hasShield) {
      c.strokeStyle = '#5eead4'; c.fillStyle = 'rgba(94,234,212,0.12)'; c.lineWidth = 1.4;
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

  // Runtime
  let phase = 'idle', score = 0, worldIdx = 0, combo = 1, streak = 0, shield = false, invuln = 0, runStart = 0, submitted = false;
  let particles = [], toasts = [], passedIds = new Set();
  let cameo = null, nextCameoScore = 360;

  // Mode 1 (Horizon - Google Dino tuned)
  const H = { x: 0, y: 0, vy: 0, jumps: 2, speed: 300, dist: 0, obs: [], items: [], gates: [], nextObs: 460, nextItem: 280, rim: false };
  // Mode 2 (Nebula Jump)
  const N = { x: 0, y: 0, vx: 0, vy: 0, camY: 0, maxAlt: 0, plats: [], items: [], leftHeld: false, rightHeld: false, dragX: null };
  let jumpHeld = false, duckHeld = false, coyote = 0, jumpBuf = 0;

  function worldOf(s) { return s >= 1200 ? 2 : (s >= 500 ? 1 : 0); }

  function resetIdle() {
    phase = 'idle'; score = 0; worldIdx = 0; combo = 1; streak = 0; invuln = 0;
    shield = selectedDino === 'glosa';
    particles = []; toasts = []; passedIds = new Set(); cameo = null; nextCameoScore = 360;
    arenaFrame.classList.remove('is-playing');
    ArcadeMusic.stop();
    ArcadeMusic.setTense(false);

    H.x = W * 0.36; H.y = 0; H.vy = 0; H.jumps = 2; H.speed = 300; H.dist = 0; H.rim = false;
    H.obs = []; H.items = []; H.gates = []; H.nextObs = 480; H.nextItem = 270;

    N.x = W * 0.5; N.y = 60; N.vx = 0; N.vy = 220; N.camY = 0; N.maxAlt = 0; N.items = [];
    N.plats = [];
    for (let i = 0; i < 9; i++) {
      N.plats.push({
        x: 60 + ((i * 137) % Math.max(120, W - 120)),
        y: i * 54,
        w: 92,
        kind: i === 0 ? 'book' : (i % 5 === 0 ? 'pad' : (i % 4 === 0 ? 'fragile' : 'cloud')),
        broken: false
      });
    }

    hudScore.textContent = '0000';
    hudWorld.textContent = GCOPY[lang].worlds[0];
    hudShield.classList.toggle('is-hidden', !shield);
    hudGravity.classList.add('is-hidden');
    hudCombo.classList.add('is-hidden');
    syncTouchButtons();
    startOverlay.classList.add('is-visible');
    gameoverOverlay.classList.remove('is-visible');
  }

  function startRun() {
    resetIdle();
    phase = 'playing';
    runStart = performance.now();
    submitted = false;
    arenaFrame.classList.add('is-playing');
    startOverlay.classList.remove('is-visible');
    gameoverOverlay.classList.remove('is-visible');
    syncTouchButtons();
    ArcadeMusic.start();
    playSfx('jump');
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
  function addToast(txt, x, y, col = '#ffd87a') { toasts.push({ txt, x, y, vy: -32, life: 1, col }); }

  function jumpHorizon() {
    if (phase !== 'playing') return;
    const pow = selectedDino === 'narraptor' ? 660 : 635;
    if (H.y <= 3 || coyote > 0) {
      H.vy = pow; H.y = Math.max(H.y, 3); H.jumps = 1; coyote = 0;
      playSfx('jump'); addBurst(H.x, canvas.clientHeight * 0.78, '#ffd87a', 6);
    } else if (H.jumps > 0) {
      H.vy = pow * 0.90; H.jumps = 0;
      playSfx('doubleJump'); addBurst(H.x, canvas.clientHeight * 0.78 - H.y - 10, '#62e6f0', 9);
    } else {
      jumpBuf = 0.14;
    }
  }

  function triggerGameOver() {
    if (phase !== 'playing') return;
    phase = 'gameover';
    arenaFrame.classList.remove('is-playing');
    ArcadeMusic.stop();
    playSfx('gameover');
    const finalScore = Math.floor(score);
    const d = GCOPY[lang];
    document.getElementById('go-kicker').textContent = mode === 'horizon' ? d.goHorizonKicker : d.goNebulaKicker;
    document.getElementById('go-score').textContent = String(finalScore);

    const list = (scoresByMode[mode] || []).slice().sort((a, b) => b.score - a.score);
    const top1 = list[0] ? list[0].score : 0;
    document.getElementById('go-rival-nudge').textContent = finalScore > top1 ? d.nudgeNewKing : d.nudgeTop10;

    // Setup optional end-of-run trivia
    const triviaBox = document.getElementById('go-trivia');
    const tr = d.trivia[Math.floor(Math.random() * d.trivia.length)];
    triviaBox.classList.remove('is-hidden');
    document.getElementById('go-trivia-q').textContent = tr.q;
    document.getElementById('go-trivia-fb').textContent = '';
    const optsEl = document.getElementById('go-trivia-opts');
    optsEl.innerHTML = tr.opts.map((o, idx) => `<button type="button" class="go-trivia-opt" data-idx="${idx}">${o}</button>`).join('');
    optsEl.querySelectorAll('.go-trivia-opt').forEach(btn => btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      optsEl.querySelectorAll('.go-trivia-opt').forEach(x => x.disabled = true);
      if (idx === tr.ans) {
        btn.classList.add('is-correct');
        score += 60;
        document.getElementById('go-score').textContent = String(Math.floor(score));
        document.getElementById('go-trivia-fb').textContent = d.triviaCorrect;
        playSfx('overtake');
      } else {
        btn.classList.add('is-wrong');
        optsEl.querySelector(`[data-idx="${tr.ans}"]`).classList.add('is-correct');
        document.getElementById('go-trivia-fb').textContent = d.triviaWrong;
      }
    }));

    document.getElementById('go-submit-form').classList.toggle('is-hidden', finalScore < 10 || submitted);
    document.getElementById('go-submit-status').textContent = '';
    const discs = d.discoveries;
    const pick = discs[Math.floor(Math.random() * discs.length)];
    document.getElementById('go-disc-text').textContent = pick.text;
    document.getElementById('go-disc-link').textContent = pick.cta;
    document.getElementById('go-disc-link').href = pick.url;

    syncTouchButtons();
    gameoverOverlay.classList.add('is-visible');
  }

  document.getElementById('btn-start').addEventListener('click', startRun);
  document.getElementById('btn-retry').addEventListener('click', startRun);
  document.getElementById('btn-skip-trivia').addEventListener('click', () => document.getElementById('go-trivia').classList.add('is-hidden'));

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
      if (phase === 'gameover') { startRun(); return; }
      if (phase === 'idle') { startRun(); return; }
      if (!e.repeat) { jumpHeld = true; if (mode === 'horizon') jumpHorizon(); else if (N.vy < 120) { N.vy = 470; playSfx('doubleJump'); } }
    } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault(); duckHeld = true; if (mode === 'horizon' && H.y > 4) H.vy = Math.min(H.vy, -820);
    } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') { N.leftHeld = true; }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') { N.rightHeld = true; }
  });
  window.addEventListener('keyup', e => {
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') jumpHeld = false;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') duckHeld = false;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') N.leftHeld = false;
    if (e.code === 'ArrowRight' || e.code === 'KeyD') N.rightHeld = false;
  });

  touchLeft.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (mode === 'nebula') N.leftHeld = true;
    else { duckHeld = true; if (H.y > 4) H.vy = Math.min(H.vy, -820); }
  });
  touchLeft.addEventListener('pointerup', () => { N.leftHeld = false; duckHeld = false; });

  touchRight.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (phase === 'gameover') { startRun(); return; }
    if (phase === 'idle') { startRun(); return; }
    if (mode === 'nebula') N.rightHeld = true;
    else { jumpHeld = true; jumpHorizon(); }
  });
  touchRight.addEventListener('pointerup', () => { N.rightHeld = false; jumpHeld = false; });

  canvas.addEventListener('pointerdown', e => {
    if (phase !== 'playing') return;
    if (mode === 'horizon') { jumpHeld = true; jumpHorizon(); }
    else { N.dragX = e.clientX; }
  });
  canvas.addEventListener('pointermove', e => {
    if (phase === 'playing' && mode === 'nebula' && N.dragX !== null) {
      const dx = e.clientX - N.dragX;
      N.x = Math.max(24, Math.min(W - 24, N.x + dx * 1.15));
      N.dragX = e.clientX;
    }
  });
  window.addEventListener('pointerup', () => { jumpHeld = false; N.dragX = null; });

  function spawnHorizonObs() {
    const pools = [
      ['books', 'pyramid', 'volcano', 'quetzal'],
      ['typewriter', 'hourglass', 'books', 'quetzal'],
      ['crt', 'block404', 'typewriter', 'volcano']
    ];
    const list = pools[worldIdx];
    const kind = list[Math.floor(Math.random() * list.length)];
    H.obs.push({ x: W + 50, kind, w: 36, h: 32, hit: false });
  }

  function maybeSpawnCameo() {
    if (cameo || score < nextCameoScore) return;
    nextCameoScore += 420;
    const isMatilda = Math.random() < 0.55;
    cameo = { who: isMatilda ? 'Matilda' : 'Hana', img: isMatilda ? matildaImg : hanaImg, loaded: isMatilda ? matildaLoaded : hanaLoaded, x: W + 50, y: H * 0.24, dropped: false };
    playSfx('monarch');
  }

  function updateHorizon(dt) {
    const groundY = H * 0.78;
    const deathX = W * 0.14;
    const rimX = W * 0.25;
    H.speed = Math.min(540, 295 + score * 0.11);
    const dx = H.speed * dt;
    H.dist += dx;

    const pull = (8.5 + score * 0.004) * (selectedDino === 'narraptor' ? 0.78 : 1);
    H.x = Math.max(deathX - 4, H.x - pull * dt);
    H.rim = H.x < rimX;
    ArcadeMusic.setTense(H.rim);
    hudGravity.classList.toggle('is-hidden', !H.rim);

    const mult = H.rim ? 3 : 1;
    score += dt * 13 * mult;

    const nw = worldOf(score);
    if (nw !== worldIdx) {
      worldIdx = nw; hudWorld.textContent = GCOPY[lang].worlds[worldIdx];
      addToast(`✦ ${GCOPY[lang].worlds[worldIdx]}`, W * 0.5, H * 0.34, '#ffd87a');
      playSfx('worldShift');
    }

    // Rival gates
    (scoresByMode.horizon || []).forEach((r, i) => {
      if (!passedIds.has(r.id) && score >= r.score - 12 && score < r.score + 30 && !H.gates.some(g => g.id === r.id)) {
        H.gates.push({ id: r.id, name: r.name, score: r.score, rank: i + 1, x: W + 60, passed: false });
      }
    });

    if (H.y <= 1) coyote = 0.11; else coyote = Math.max(0, coyote - dt);
    if (jumpBuf > 0) { jumpBuf -= dt; if (H.y <= 1) { jumpBuf = 0; jumpHorizon(); } }

    const grav = (selectedDino === 'ptero' && jumpHeld && H.vy < 0 && H.y > 12) ? 520 : (duckHeld && H.y > 2 ? 2700 : 1620);
    H.vy -= grav * dt;
    H.y += H.vy * dt;
    if (H.y <= 0) { H.y = 0; H.vy = 0; H.jumps = 2; }
    if (invuln > 0) invuln = Math.max(0, invuln - dt);

    H.nextObs -= dx;
    if (H.nextObs <= 0) { spawnHorizonObs(); H.nextObs = Math.max(260, 390 - score * 0.03) + Math.random() * 190; }

    H.nextItem -= dx;
    if (H.nextItem <= 0) {
      H.items.push({ x: W + 40, yOff: 28 + Math.random() * 72, inkwell: Math.random() < 0.28, taken: false });
      H.nextItem = 170 + Math.random() * 150;
    }

    maybeSpawnCameo();
    if (cameo) {
      cameo.x -= dx * 1.15;
      if (!cameo.dropped && cameo.x < W * 0.55) {
        cameo.dropped = true;
        H.items.push({ x: cameo.x, yOff: 56, inkwell: true, charm: cameo.who, taken: false });
      }
      if (cameo.x < -80) cameo = null;
    }

    // Generous 60% hitboxes
    const pLeft = H.x - 10, pRight = H.x + 10, pBot = groundY - H.y, pTop = pBot - (duckHeld && H.y < 6 ? 16 : 24);
    for (let i = H.obs.length - 1; i >= 0; i--) {
      const o = H.obs[i]; o.x -= dx;
      if (o.x < 30) { H.obs.splice(i, 1); continue; }
      if (!o.hit && invuln <= 0 && pRight > o.x - 11 && pLeft < o.x + 11 && pBot > groundY - 22 && pTop < groundY) {
        o.hit = true;
        if (shield) { shield = false; hudShield.classList.add('is-hidden'); invuln = 1.1; addBurst(H.x, pTop, '#5eead4', 14); playSfx('shieldBreak'); }
        else { streak = 0; combo = 1; invuln = 0.9; H.x -= 54; addBurst(H.x, pTop, '#fb7185', 10); playSfx('stumble'); if (H.x <= deathX) { triggerGameOver(); return; } }
      }
    }

    const magR = selectedDino === 'biblio' ? 120 : 34;
    for (let i = H.items.length - 1; i >= 0; i--) {
      const it = H.items[i]; it.x -= dx;
      const iy = groundY - it.yOff;
      if (Math.hypot(it.x - H.x, iy - (pBot - 12)) < magR) {
        streak += selectedDino === 'rex' ? 2 : 1;
        combo = Math.min(4, 1 + Math.floor(streak / 3));
        const pts = (it.inkwell ? 35 : 15) * combo * mult;
        score += pts;
        H.x = Math.min(W * 0.52, H.x + (it.inkwell ? 44 : 22));
        addBurst(it.x, iy, it.inkwell ? '#62e6f0' : '#ffd87a', 10);
        addToast(it.charm ? GCOPY[lang].cameoToast(it.charm) : (it.inkwell ? GCOPY[lang].inkwellToast : `+${pts}`), it.x, iy - 12);
        playSfx('collect');
        H.items.splice(i, 1);
      } else if (it.x < 20) H.items.splice(i, 1);
    }

    for (let i = H.gates.length - 1; i >= 0; i--) {
      const g = H.gates[i]; g.x -= dx;
      if (!g.passed && g.x <= H.x) { g.passed = true; passedIds.add(g.id); addToast(GCOPY[lang].overtakeToast(g.name), H.x + 24, groundY - 82, '#fff4d6'); playSfx('overtake'); }
      if (g.x < -60) H.gates.splice(i, 1);
    }

    if (H.x <= deathX) triggerGameOver();
  }

  function updateNebula(dt) {
    const moveSpd = (selectedDino === 'narraptor' ? 370 : 330);
    if (N.leftHeld) N.vx = -moveSpd;
    else if (N.rightHeld) N.vx = moveSpd;
    else N.vx *= 0.84;

    N.x += N.vx * dt;
    if (N.x < 16) N.x = W - 16;
    if (N.x > W - 16) N.x = 16;

    const g = (selectedDino === 'ptero' && jumpHeld && N.vy < 0) ? 490 : 1040;
    N.vy -= g * dt;
    N.y += N.vy * dt;

    // Platform bounce
    if (N.vy < 0) {
      for (const pl of N.plats) {
        if (pl.broken) continue;
        if (Math.abs(N.x - pl.x) < pl.w * 0.56 && N.y <= pl.y + 12 && N.y >= pl.y - 16) {
          if (pl.kind === 'fragile') { pl.broken = true; addBurst(pl.x, H - (pl.y - N.camY), '#fb7185', 8); continue; }
          N.vy = pl.kind === 'pad' ? 760 : 540;
          playSfx(pl.kind === 'pad' ? 'doubleJump' : 'jump');
          addBurst(pl.x, H - (pl.y - N.camY), pl.kind === 'pad' ? '#ffd87a' : '#62e6f0', 6);
          if (Math.random() < 0.35) N.items.push({ x: pl.x, y: pl.y + 26, inkwell: Math.random() < 0.3 });
        }
      }
    }

    if (N.y > N.maxAlt) {
      score += (N.y - N.maxAlt) * 0.35;
      N.maxAlt = N.y;
    }
    const targetCam = Math.max(N.camY, N.y - H * 0.52);
    N.camY += (targetCam - N.camY) * Math.min(1, dt * 8);

    // Recycle platforms upward
    for (const pl of N.plats) {
      if (pl.y < N.camY - 90) {
        pl.y += 9 * 56;
        pl.x = 55 + Math.random() * Math.max(100, W - 110);
        pl.kind = Math.random() < 0.18 ? 'pad' : (Math.random() < 0.24 ? 'fragile' : 'book');
        pl.broken = false;
      }
    }

    const magR = selectedDino === 'biblio' ? 115 : 32;
    for (let i = N.items.length - 1; i >= 0; i--) {
      const it = N.items[i];
      const sy = H - (it.y - N.camY);
      if (Math.hypot(it.x - N.x, sy - (H - (N.y - N.camY) - 14)) < magR) {
        const pts = it.inkwell ? 35 : 15;
        score += pts;
        if (it.inkwell) N.vy = Math.max(N.vy, 640);
        addToast(it.inkwell ? GCOPY[lang].inkwellToast : `+${pts}`, it.x, sy - 10);
        playSfx('collect');
        N.items.splice(i, 1);
      } else if (sy > H + 50) N.items.splice(i, 1);
    }

    const nw = worldOf(score);
    if (nw !== worldIdx) { worldIdx = nw; hudWorld.textContent = GCOPY[lang].worlds[worldIdx]; playSfx('worldShift'); }

    if (N.y < N.camY - H * 0.58) triggerGameOver();
  }

  function drawCodexBackdrop(time) {
    // Subtle temporary codex filigree backdrop (stronger during world shift)
    ctx.save();
    ctx.translate(W * 0.5, H * 0.5);
    ctx.strokeStyle = 'rgba(235, 208, 140, 0.11)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, Math.min(W, H) * 0.34, 0, Math.PI * 2); ctx.stroke();
    ctx.rotate(time * 0.05);
    ctx.setLineDash([6, 10]);
    ctx.beginPath(); ctx.arc(0, 0, Math.min(W, H) * 0.27, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function loop(now) {
    const dt = Math.min((now - (loop.last || now)) / 1000, 0.045);
    loop.last = now;
    const time = now * 0.001;

    if (phase === 'playing') {
      if (mode === 'horizon') updateHorizon(dt); else updateNebula(dt);
      hudScore.textContent = String(Math.floor(score)).padStart(4, '0');
      hudCombo.classList.toggle('is-hidden', combo <= 1);
      hudCombo.textContent = `×${combo}`;
    }

    const wc = WORLD_COLORS[worldIdx];
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, wc.top); grad.addColorStop(1, wc.bot);
    ctx.fillStyle = grad; ctx.fillRect(0, 0, W, H);
    drawCodexBackdrop(time);

    if (mode === 'horizon') {
      const groundY = H * 0.78;
      ctx.strokeStyle = wc.line; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(W * 0.05, groundY); ctx.lineTo(W, groundY); ctx.stroke();
      if (bhLoaded) {
        ctx.save(); ctx.translate(W * 0.05, groundY - 42); ctx.rotate(-time * 0.65);
        ctx.drawImage(bhImg, -105, -105, 210, 210); ctx.restore();
      }
      for (const g of H.gates) {
        ctx.strokeStyle = 'rgba(255,216,122,0.65)'; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(g.x, groundY); ctx.lineTo(g.x, groundY - 120); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#ffd87a'; ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(`✦ #${g.rank} ${g.name} · ${g.score}`, g.x, groundY - 128);
      }
      for (const it of H.items) {
        if (it.inkwell) drawInkwell(ctx, it.x, groundY - it.yOff, time);
        else { ctx.fillStyle = '#ffd87a'; ctx.beginPath(); ctx.arc(it.x, groundY - it.yOff, 6, 0, Math.PI * 2); ctx.fill(); }
      }
      for (const o of H.obs) drawObstacleArt(ctx, o.kind, o.x, groundY, time);
      if (cameo && cameo.loaded) ctx.drawImage(cameo.img, cameo.x - 28, cameo.y - 24, 56, 44);
      drawDino(ctx, selectedDino, H.x, groundY - H.y, 1.12, duckHeld && H.y < 6, H.dist * 0.085, invuln > 0 && Math.floor(time * 16) % 2 === 0, shield);
    } else {
      for (const pl of N.plats) {
        if (pl.broken) continue;
        const sy = H - (pl.y - N.camY);
        if (sy < -30 || sy > H + 30) continue;
        ctx.fillStyle = pl.kind === 'pad' ? '#ffd87a' : (pl.kind === 'fragile' ? 'rgba(251,113,133,0.45)' : '#1f4d7a');
        ctx.strokeStyle = pl.kind === 'pad' ? '#fffbeb' : '#62e6f0';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(pl.x - pl.w * 0.5, sy - 6, pl.w, 12, 5); ctx.fill(); ctx.stroke();
      }
      for (const it of N.items) {
        const sy = H - (it.y - N.camY);
        if (it.inkwell) drawInkwell(ctx, it.x, sy, time);
        else { ctx.fillStyle = '#ffd87a'; ctx.beginPath(); ctx.arc(it.x, sy, 6, 0, Math.PI * 2); ctx.fill(); }
      }
      drawDino(ctx, selectedDino, N.x, H - (N.y - N.camY), 1.05, false, time * 12, false, shield);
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
})();
