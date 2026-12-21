/* =========================================================================
   ACADEMIC REX ARCADE — Dual-Mode Cosmic Runner Engine (v54)
   Mode 1: Event Horizon Escape (Horizontal runner chased by a black hole)
   Mode 2: Orbital Runner (Circular runner around the black hole ring)
   5 Playable Fine-Line Golden Dinosaurs + Micro-Abilities + Top 10 Global
   ========================================================================= */
(() => {
  'use strict';

  /* -----------------------------------------------------------------------
     1. BILINGUAL COPY & ARCHIVE DISCOVERY TIDBITS
     ----------------------------------------------------------------------- */
  const GCOPY = {
    en: {
      pageTitle: 'Academic Rex Arcade — María F. Guzmán',
      backHome: '← Home',
      eyebrow: 'Interactive Universe · Two Cosmic Modes',
      title: 'Academic Rex Arcade',
      modeHorizonTitle: 'Event Horizon Escape',
      modeHorizonSub: 'Outrun the black hole across 3 worlds',
      modeOrbitalTitle: 'Orbital Runner',
      modeOrbitalSub: 'Sprint the luminous ring around the abyss',
      readyHeading: 'Ready to defy gravity?',
      startBtn: 'Play ▸',
      controlsHint: 'Space / ↑ / Tap: Jump & Double Jump · ↓ / Swipe Down: Duck / Slam',
      ptsLabel: 'PTS',
      saveScoreBtn: 'Save Record',
      retryBtn: 'Play Again ↻',
      switchModeBtn: 'Try Other Mode →',
      discTag: '✦ From the Archive',
      touchDuck: '↓ Duck / Slam',
      touchJump: '↑ Jump / Glide',
      hallKicker: 'Hall of Fame · Top 10',
      hallFootnote: 'Beat any score to claim your spot on the cosmic record board.',
      footerCredit: '© 2027 María F. Guzmán · Academic Rex Arcade',
      footerContact: 'Contact',
      nickPlaceholder: 'Your nickname...',
      mode1Kicker: 'Mode 01 · Event Horizon Escape',
      mode1Desc: 'Outrun the black hole across Research, Literary & Digital skies. Collect stars to surge forward—or dare to run near the rim for ×3 points.',
      mode2Kicker: 'Mode 02 · Orbital Runner',
      mode2Desc: 'Sprint around the glowing ring of the black hole. Jump obstacles, catch orbiting stars, and ride low-gravity pulses across 3 worlds.',
      goHorizonKicker: 'Pulled into the Event Horizon',
      goOrbitalKicker: 'Lost to the Orbital Abyss',
      nextRival: (rank, name, score) => `✦ Next rival #${rank}: ${name} (${score})`,
      leadingRival: '✦ You hold the #1 crown!',
      nudgeAway: (diff, name, rank) => `Only ${diff} pts away from overtaking ${name} (#${rank})!`,
      nudgeNewKing: '✦ NEW #1 RECORD! Save your nickname to claim the crown.',
      nudgeTop10: '✦ Top 10 score! Put your nickname on the cosmic board.',
      savedOk: (rank) => rank ? `✦ Saved at #${rank} on the leaderboard!` : '✦ Record saved!',
      savedLocal: '✦ Saved locally (connect Upstash Redis in Vercel for Global sync).',
      invalidNick: 'Use a clean nickname (1–14 letters/numbers).',
      storageGlobal: 'Global',
      storageLocal: 'Local',
      worlds: ['Research Conservatory', 'Literary Wing', 'Digital Culture Hub'],
      horizonZone: '×3 HORIZON',
      lowGZone: '✦ LOW-G PULSE',
      shieldLabel: '✦ SHIELD',
      overtakeToast: (name) => `✦ Passed ${name}!`,
      dinos: {
        rex:       { name: 'AcademicRex',    ability: 'Golden Streak — Collectibles build ×2–×4 score combos faster.' },
        ptero:     { name: 'Dr. Pterodactyl', ability: 'Smooth Glide — Hold jump while falling to glide gracefully.' },
        biblio:    { name: 'Bibliosaurus',   ability: 'Shelf Reach — Long-neck aura pulls nearby stars & volutas to you.' },
        glosa:     { name: 'Glosatops',      ability: 'Gloss Shield — Absorbs 1 collision cleanly without losing momentum.' },
        narraptor: { name: 'Narraptor',      ability: 'Narrative Agility — Snappier jumps, instant drop & faster escape surge.' }
      },
      discoveries: [
        { text: 'Forthcoming chapter “Latinas in the Line of Fire” in Coded Latinx (University of Arizona Press).', url: 'research.html#publications', cta: 'Read Publications →' },
        { text: 'Upcoming LASA 2027 presentation: “Disappearance as Play: Digital Resistance in Dark México.”', url: 'research.html#research', cta: 'Explore Research →' },
        { text: 'Archangel began when S. Samuels was ten years old and grew into a five-volume celestial saga.', url: 'literary.html#saga', cta: 'Visit Literary Wing →' },
        { text: '“Play Brown. Play Loud.” — Building inclusive gaming and streaming spaces as TuMaestra_.', url: 'digital.html#community', cta: 'Visit Digital Hub →' },
        { text: 'M.A. Thesis (UBC): representations of female agency from the Mexican Revolution to narco-modernity.', url: 'research.html#research', cta: 'View Thesis →' }
      ]
    },
    es: {
      pageTitle: 'Academic Rex Arcade — María F. Guzmán',
      backHome: '← Inicio',
      eyebrow: 'Universo Interactivo · Dos Modos Cósmicos',
      title: 'Academic Rex Arcade',
      modeHorizonTitle: 'Fuga del Horizonte',
      modeHorizonSub: 'Escapa del hoyo negro por los 3 mundos',
      modeOrbitalTitle: 'Runner Orbital',
      modeOrbitalSub: 'Corre sobre el anillo luminoso del abismo',
      readyHeading: '¿Listo para desafiar la gravedad?',
      startBtn: 'Jugar ▸',
      controlsHint: 'Espacio / ↑ / Toque: Saltar y doble salto · ↓ / Deslizar abajo: Agacharse / Bajar rápido',
      ptsLabel: 'PTS',
      saveScoreBtn: 'Guardar récord',
      retryBtn: 'Revancha ↻',
      switchModeBtn: 'Probar otro modo →',
      discTag: '✦ Del Archivo',
      touchDuck: '↓ Agachar / Bajar',
      touchJump: '↑ Saltar / Planear',
      hallKicker: 'Salón de la Fama · Top 10',
      hallFootnote: 'Supera cualquier puntaje para dejar tu apodo en el marcador cósmico.',
      footerCredit: '© 2027 María F. Guzmán · Academic Rex Arcade',
      footerContact: 'Contacto',
      nickPlaceholder: 'Tu apodo...',
      mode1Kicker: 'Modo 01 · Fuga del Horizonte',
      mode1Desc: 'Corre escapando del hoyo negro por Research, Literary y Digital. Junta estrellas para impulsarte—o arriesga cerca del borde por ×3 puntos.',
      mode2Kicker: 'Modo 02 · Runner Orbital',
      mode2Desc: 'Corre en círculo alrededor del hoyo negro. Salta obstáculos, atrapa estrellas en órbita y aprovecha los pulsos de baja gravedad.',
      goHorizonKicker: 'Atrapado por el Horizonte de Eventos',
      goOrbitalKicker: 'Absorbido por el Abismo Orbital',
      nextRival: (rank, name, score) => `✦ Próximo rival #${rank}: ${name} (${score})`,
      leadingRival: '✦ ¡Tienes la corona del #1!',
      nudgeAway: (diff, name, rank) => `¡Te faltaron solo ${diff} pts para bajar a ${name} (#${rank})!`,
      nudgeNewKing: '✦ ¡NUEVO RÉCORD #1! Pon tu apodo para reclamar la corona.',
      nudgeTop10: '✦ ¡Entraste al Top 10! Guarda tu apodo en el marcador.',
      savedOk: (rank) => rank ? `✦ ¡Guardado en el puesto #${rank}!` : '✦ ¡Récord guardado!',
      savedLocal: '✦ Guardado localmente (conecta Upstash Redis en Vercel para sincronización global).',
      invalidNick: 'Usa un apodo válido (1–14 letras o números).',
      storageGlobal: 'Global',
      storageLocal: 'Local',
      worlds: ['Research Conservatory', 'Literary Wing', 'Digital Culture Hub'],
      horizonZone: '×3 HORIZONTE',
      lowGZone: '✦ BAJA GRAVEDAD',
      shieldLabel: '✦ ESCUDO',
      overtakeToast: (name) => `✦ ¡Superaste a ${name}!`,
      dinos: {
        rex:       { name: 'AcademicRex',     ability: 'Racha dorada — Cada estrella sube más rápido el multiplicador ×2–×4.' },
        ptero:     { name: 'Dr. Pterodáctilo', ability: 'Planeo suave — Deja presionado el salto al caer para planear en el aire.' },
        biblio:    { name: 'Bibliosaurio',    ability: 'Alcance de estante — Atrae estrellas y volutas cercanas con su aura.' },
        glosa:     { name: 'Glosatops',       ability: 'Escudo de glosa — Resiste 1 golpe completo sin perder el ritmo.' },
        narraptor: { name: 'Narraptor',       ability: 'Agilidad narrativa — Salto más reactivo, bajada rápida y mayor impulso.' }
      },
      discoveries: [
        { text: 'Capítulo próximo «Latinas in the Line of Fire» en Coded Latinx (University of Arizona Press).', url: 'research.html#publications', cta: 'Ver publicaciones →' },
        { text: 'Ponencia LASA 2027: «Disappearance as Play: Digital Resistance in Dark México».', url: 'research.html#research', cta: 'Explorar investigación →' },
        { text: 'Arcángel nació cuando S. Samuels tenía diez años y creció hasta convertirse en una saga de cinco libros.', url: 'literary.html#saga', cta: 'Ir a Literary Wing →' },
        { text: '«Play Brown. Play Loud.» — Comunidades inclusivas de videojuegos y streaming como TuMaestra_.', url: 'digital.html#community', cta: 'Ir a Digital Hub →' },
        { text: 'Tesis de maestría (UBC): representaciones de la agencia femenina de la Revolución mexicana a la narco-modernidad.', url: 'research.html#research', cta: 'Ver tesis →' }
      ]
    }
  };

  /* -----------------------------------------------------------------------
     2. FINE-LINE GOLDEN SVG ICONS FOR THE 5 DINOSAURS (UI + Hall of Fame)
     ----------------------------------------------------------------------- */
  const DINO_IDS = ['rex', 'ptero', 'biblio', 'glosa', 'narraptor'];

  const DINO_SVGS = {
    rex: `<svg viewBox="0 0 42 36" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(3,7)"><path d="M22.8 14.2 C27.2 14.8 31.8 13.4 34.4 10.6 C32 15.2 28.2 17.8 22.8 18.4"/><path d="M13 11.5 C17.5 13 21.5 14 23 14.2 L23 18.4 C19 19.6 15.2 19.5 12.8 18 C11.4 16.5 11.4 13.8 13 11.5 Z"/><path d="M21 18.4 L20.2 25.5 L17.6 25.5"/><path d="M15.2 18.6 L14.4 25.5 L11.8 25.5"/><path d="M13.2 11.4 C13.5 7.4 10.6 5.6 7.4 6.0 L2.6 7.4 L2.8 9.6 L7.6 10.2 L3.4 11.2 L4.8 12.4 L11.4 12.2"/><circle cx="8.2" cy="8.1" r="0.95" fill="currentColor" stroke="none"/><path d="M2.2 3.2 L8.8 0 L15.4 3.2 L8.8 5.8 Z" stroke-width="1.05" fill="rgba(235,208,140,0.18)"/></g></svg>`,
    ptero: `<svg viewBox="0 0 44 34" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15 L14 14 L20 11 L15 9"/><path d="M14 14 Q22 14 27 17 L34 19"/><path d="M18 13 C12 4 6 4 3 10 C8 11 13 13 16 15"/><path d="M21 14 C27 4 35 4 41 11 C35 12 29 14 25 16"/><circle cx="14.5" cy="12.2" r="1.5" stroke-width="0.9"/><circle cx="14.5" cy="12.2" r="0.55" fill="currentColor" stroke="none"/><path d="M13 8.2 L17.5 6.4 L22 8.2 L17.5 9.8 Z" stroke-width="0.95" fill="rgba(235,208,140,0.18)"/></svg>`,
    biblio: `<svg viewBox="0 0 44 38" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M37 25 C31 24 27 21 24 20 C19 18 15 19 13 21 C12 24 14 27 18 27 L27 27"/><path d="M16 20 C14 14 12 9 10 6 L6 6.8 C5 8 7 9.5 10 9 C11 12 12 16 13 21"/><path d="M16 27 L15.5 34"/><path d="M19.5 27 L19 34"/><path d="M24.5 27 L24.5 34"/><path d="M27.5 27 L28 34"/><circle cx="8.8" cy="7.2" r="0.85" fill="currentColor" stroke="none"/><path d="M4.5 3.6 L9 1.6 L13.5 3.6 L9 5.3 Z" stroke-width="0.95" fill="rgba(235,208,140,0.18)"/></svg>`,
    glosa: `<svg viewBox="0 0 44 34" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15 C14 9 19 8 22 12 C27 12 31 14 33 17 L39 18 C36 21 33 22 31 22 L15 22 C11 22 9 19 12 15 Z"/><path d="M12 15 L5 13.5 L8 18 L12 19"/><path d="M11 13 L5.5 9.2"/><path d="M13 11.5 L9.5 7.4"/><path d="M6.5 14 L5.2 11.8"/><path d="M16 22 L15.5 29"/><path d="M20 22 L20 29"/><path d="M27 22 L27 29"/><path d="M30.5 22 L31.2 29"/><circle cx="10.8" cy="15.2" r="0.9" fill="currentColor" stroke="none"/></svg>`,
    narraptor: `<svg viewBox="0 0 44 34" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M24 15 L40 11 L26 19"/><path d="M12 15 C16 13 21 13 25 15 L25 19 C20 20 15 20 12 18 Z"/><path d="M13 15 L9 10 L3 11.2 L4 13.4 L9.5 13.2"/><path d="M9.5 9.8 Q13 5.5 17 7.2"/><path d="M12 17 L8.5 19.5"/><path d="M17 19.5 L15.5 27.5 L12.5 27.5"/><path d="M21 19.2 L23.5 27.5 L20.5 27.5"/><circle cx="8.2" cy="11.3" r="0.9" fill="currentColor" stroke="none"/></svg>`
  };

  /* -----------------------------------------------------------------------
     3. STATE & LEADERBOARD STORAGE (Vercel Upstash Redis + Local Fallback)
     ----------------------------------------------------------------------- */
  const SEED_SCORES = {
    horizon: [
      { id: 's1', name: 'TuMaestra_',  score: 1450, dino: 'rex',       world: 3 },
      { id: 's2', name: 'S.Samuels',   score: 980,  dino: 'ptero',     world: 2 },
      { id: 's3', name: 'Matilda',     score: 640,  dino: 'narraptor', world: 2 },
      { id: 's4', name: 'Hana',        score: 420,  dino: 'glosa',     world: 1 },
      { id: 's5', name: 'Zuli',        score: 260,  dino: 'biblio',    world: 1 }
    ],
    orbital: [
      { id: 'o1', name: 'TuMaestra_',  score: 1280, dino: 'narraptor', world: 3 },
      { id: 'o2', name: 'S.Samuels',   score: 860,  dino: 'ptero',     world: 2 },
      { id: 'o3', name: 'Matilda',     score: 540,  dino: 'glosa',     world: 2 },
      { id: 'o4', name: 'Hana',        score: 360,  dino: 'rex',       world: 1 },
      { id: 'o5', name: 'Zuli',        score: 210,  dino: 'biblio',    world: 1 }
    ]
  };

  let lang = 'en';
  try { if (localStorage.getItem('mfg_lang') === 'es') lang = 'es'; } catch {}

  let activeMode = 'horizon'; // 'horizon' | 'orbital'
  let selectedDino = 'rex';
  try {
    const savedDino = localStorage.getItem('mfg_rex_dino');
    if (savedDino && DINO_IDS.includes(savedDino)) selectedDino = savedDino;
  } catch {}

  let scoresByMode = { horizon: [], orbital: [] };
  let storageKind = 'local'; // 'global' | 'local'
  let lastSavedId = null;

  function loadLocalScores(mode) {
    try {
      const raw = localStorage.getItem(`mfg_rex_lb_${mode}`);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed.slice(0, 10);
      }
    } catch {}
    return SEED_SCORES[mode].map(x => ({ ...x }));
  }

  function saveLocalScores(mode, list) {
    try { localStorage.setItem(`mfg_rex_lb_${mode}`, JSON.stringify(list.slice(0, 10))); } catch {}
  }

  async function fetchLeaderboard(mode) {
    const local = loadLocalScores(mode);
    scoresByMode[mode] = local;
    renderLeaderboard();
    try {
      const res = await fetch(`/api/scores?mode=${encodeURIComponent(mode)}`, { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (data && data.ok && data.storage === 'global') {
        storageKind = 'global';
        scoresByMode[mode] = (data.scores && data.scores.length) ? data.scores : SEED_SCORES[mode].slice();
        renderLeaderboard();
        updateStorageBadge();
        return;
      }
    } catch {}
    storageKind = 'local';
    updateStorageBadge();
  }

  async function submitScore(mode, name, score, dino, world, durationMs) {
    // Try global Vercel Redis API first
    if (storageKind === 'global' || window.location.protocol.startsWith('http')) {
      try {
        const res = await fetch('/api/scores', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ mode, name, score, dino, world, durationMs })
        });
        const data = await res.json();
        if (res.ok && data && data.ok && data.storage === 'global') {
          storageKind = 'global';
          scoresByMode[mode] = data.scores || [];
          const found = scoresByMode[mode].find(s => s.name === name && s.score === score);
          lastSavedId = found ? found.id : null;
          renderLeaderboard();
          updateStorageBadge();
          return { ok: true, global: true, rank: data.rank };
        }
        if (res.status === 400 && data && data.error === 'invalid_name') {
          return { ok: false, error: 'invalid_name' };
        }
      } catch {}
    }

    // Graceful local fallback (never breaks!)
    const clean = name.replace(/[<>&"'`]/g, '').trim().slice(0, 14);
    if (!clean) return { ok: false, error: 'invalid_name' };
    const entry = {
      id: `loc-${Date.now().toString(36)}`,
      name: clean,
      score,
      dino,
      world,
      ts: Date.now()
    };
    const merged = (scoresByMode[mode] || loadLocalScores(mode)).slice();
    merged.push(entry);
    merged.sort((a, b) => (b.score - a.score) || ((a.ts || 0) - (b.ts || 0)));
    const top10 = merged.slice(0, 10);
    scoresByMode[mode] = top10;
    saveLocalScores(mode, top10);
    lastSavedId = entry.id;
    storageKind = 'local';
    renderLeaderboard();
    updateStorageBadge();
    const rank = top10.findIndex(x => x.id === entry.id) + 1;
    return { ok: true, global: false, rank: rank > 0 ? rank : null };
  }

  /* -----------------------------------------------------------------------
     4. DOM REFERENCES & UI RENDERERS
     ----------------------------------------------------------------------- */
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const arenaFrame = document.getElementById('arena-frame');

  const tabHorizon = document.getElementById('tab-horizon');
  const tabOrbital = document.getElementById('tab-orbital');
  const dinoStrip = document.getElementById('dino-strip');
  const dinoAbilityBar = document.getElementById('dino-ability-bar');

  const hudWorld = document.getElementById('hud-world');
  const hudRival = document.getElementById('hud-rival');
  const hudGravity = document.getElementById('hud-gravity');
  const hudShield = document.getElementById('hud-shield');
  const hudCombo = document.getElementById('hud-combo');
  const hudBest = document.getElementById('hud-best');
  const hudScore = document.getElementById('hud-score');

  const startOverlay = document.getElementById('start-overlay');
  const ovModeKicker = document.getElementById('ov-mode-kicker');
  const ovModeDesc = document.getElementById('ov-mode-desc');
  const btnStart = document.getElementById('btn-start');

  const gameoverOverlay = document.getElementById('gameover-overlay');
  const goKicker = document.getElementById('go-kicker');
  const goScoreEl = document.getElementById('go-score');
  const goRivalNudge = document.getElementById('go-rival-nudge');
  const goSubmitForm = document.getElementById('go-submit-form');
  const goNick = document.getElementById('go-nick');
  const goSaveBtn = document.getElementById('go-save-btn');
  const goSubmitStatus = document.getElementById('go-submit-status');
  const btnRetry = document.getElementById('btn-retry');
  const btnSwitchMode = document.getElementById('btn-switch-mode');
  const goDiscText = document.getElementById('go-disc-text');
  const goDiscLink = document.getElementById('go-disc-link');

  const touchJump = document.getElementById('touch-jump');
  const touchDuck = document.getElementById('touch-duck');

  const hallTitle = document.getElementById('hall-title');
  const hallStoragePill = document.getElementById('hall-storage-pill');
  const hallList = document.getElementById('hall-list');

  function updateStorageBadge() {
    if (!hallStoragePill) return;
    const d = GCOPY[lang];
    hallStoragePill.textContent = storageKind === 'global' ? d.storageGlobal : d.storageLocal;
    hallStoragePill.classList.toggle('is-local', storageKind !== 'global');
  }

  function renderDinoSelector() {
    const dict = GCOPY[lang].dinos;
    dinoStrip.innerHTML = DINO_IDS.map(id => `
      <button type="button" class="dino-card ${id === selectedDino ? 'is-selected' : ''}" data-dino="${id}" role="radio" aria-checked="${id === selectedDino}">
        ${DINO_SVGS[id]}
        <span class="dino-card-name">${dict[id].name}</span>
      </button>
    `).join('');

    dinoStrip.querySelectorAll('.dino-card').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDino = btn.dataset.dino;
        try { localStorage.setItem('mfg_rex_dino', selectedDino); } catch {}
        renderDinoSelector();
        if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) window.SITE_AUDIO.playSfx('rex');
      });
    });

    dinoAbilityBar.textContent = `✦ ${dict[selectedDino].ability}`;
  }

  function renderLeaderboard() {
    const list = scoresByMode[activeMode] || [];
    hallTitle.textContent = activeMode === 'horizon'
      ? GCOPY[lang].modeHorizonTitle
      : GCOPY[lang].modeOrbitalTitle;

    hallList.innerHTML = list.slice(0, 10).map((item, idx) => {
      const rank = idx + 1;
      const isTop1 = rank === 1;
      const isJust = lastSavedId && item.id === lastSavedId;
      const svg = DINO_SVGS[item.dino] || DINO_SVGS.rex;
      const safeName = String(item.name || 'Anon').replace(/[<>&]/g, '');
      return `
        <li class="hall-row ${isTop1 ? 'is-top1' : ''} ${isJust ? 'is-just-saved' : ''}">
          <span class="hall-rank">${isTop1 ? '♛' : rank}</span>
          <span class="hall-dino-ico" aria-hidden="true">${svg}</span>
          <span class="hall-name">${safeName}</span>
          <span class="hall-score">${Math.floor(item.score)}</span>
        </li>
      `;
    }).join('');

    const best = list.length ? Math.floor(list[0].score) : 0;
    hudBest.textContent = `HI ${String(best).padStart(4, '0')}`;
  }

  function syncModeUI() {
    tabHorizon.classList.toggle('is-active', activeMode === 'horizon');
    tabHorizon.setAttribute('aria-selected', String(activeMode === 'horizon'));
    tabOrbital.classList.toggle('is-active', activeMode === 'orbital');
    tabOrbital.setAttribute('aria-selected', String(activeMode === 'orbital'));

    const d = GCOPY[lang];
    ovModeKicker.textContent = activeMode === 'horizon' ? d.mode1Kicker : d.mode2Kicker;
    ovModeDesc.textContent = activeMode === 'horizon' ? d.mode1Desc : d.mode2Desc;
    hudGravity.textContent = activeMode === 'horizon' ? d.horizonZone : d.lowGZone;
    hudShield.textContent = d.shieldLabel;

    renderLeaderboard();
  }

  function applyLang(nextLang) {
    lang = nextLang === 'es' ? 'es' : 'en';
    try { localStorage.setItem('mfg_lang', lang); } catch {}
    document.documentElement.lang = lang;
    document.title = GCOPY[lang].pageTitle;

    document.querySelectorAll('[data-gcopy]').forEach(el => {
      const k = el.dataset.gcopy;
      if (GCOPY[lang][k]) el.textContent = GCOPY[lang][k];
    });
    goNick.placeholder = GCOPY[lang].nickPlaceholder;

    const enEl = document.getElementById('lang-en');
    const esEl = document.getElementById('lang-es');
    if (enEl) enEl.classList.toggle('lang-active', lang === 'en');
    if (esEl) esEl.classList.toggle('lang-active', lang === 'es');

    renderDinoSelector();
    syncModeUI();
    updateStorageBadge();
  }

  document.getElementById('lang-toggle').addEventListener('click', () => {
    applyLang(lang === 'en' ? 'es' : 'en');
  });

  function switchMode(nextMode) {
    if (nextMode !== 'horizon' && nextMode !== 'orbital') return;
    activeMode = nextMode;
    lastSavedId = null;
    resetToIdle();
    syncModeUI();
    fetchLeaderboard(activeMode);
  }

  tabHorizon.addEventListener('click', () => switchMode('horizon'));
  tabOrbital.addEventListener('click', () => switchMode('orbital'));
  btnSwitchMode.addEventListener('click', () => {
    switchMode(activeMode === 'horizon' ? 'orbital' : 'horizon');
  });

  /* -----------------------------------------------------------------------
     5. CANVAS ENGINE — SHARED ASSETS, 5 VECTOR DINOS & BOTH GAME MODES
     ----------------------------------------------------------------------- */
  const bhImg = new Image();
  bhImg.src = 'assets/black-hole.png';
  let bhLoaded = false;
  bhImg.onload = () => { bhLoaded = true; };
  if (bhImg.complete && bhImg.naturalWidth > 0) bhLoaded = true;

  let W = 820, H = 480;
  function resizeCanvas() {
    const r = arenaFrame.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(300, Math.round(r.width));
    H = Math.max(260, Math.round(r.height));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // World visual themes (0: Research, 1: Literary, 2: Digital)
  const WORLD_THEMES = [
    { top: '#040814', bot: '#0c1b36', accent: '#ebd08c', accent2: '#bcd2f5', line: 'rgba(235, 208, 140, 0.72)' },
    { top: '#01030b', bot: '#060d24', accent: '#d7e5ff', accent2: '#ebd08c', line: 'rgba(215, 229, 255, 0.68)' },
    { top: '#030a15', bot: '#072030', accent: '#9fd9e0', accent2: '#ff8ad4', line: 'rgba(159, 217, 224, 0.78)' }
  ];

  // Background starfield inside arena
  const bgStars = Array.from({ length: 72 }, () => ({
    nx: Math.random(),
    ny: Math.random(),
    r: 0.6 + Math.random() * 1.4,
    spd: 0.15 + Math.random() * 0.55,
    phase: Math.random() * Math.PI * 2,
    gold: Math.random() < 0.35
  }));

  // Game runtime state
  let phase = 'idle'; // 'idle' | 'playing' | 'dying' | 'gameover'
  let runStartMs = 0;
  let score = 0;
  let worldIdx = 0;
  let combo = 1;
  let streak = 0;
  let shieldActive = false;
  let shakeTime = 0;
  let flashAlpha = 0;
  let flashColor = '#ebd08c';
  let deathTimer = 0;
  let scoreSubmitted = false;

  // Input flags
  let jumpHeld = false;
  let duckHeld = false;
  let jumpBuffer = 0;
  let coyoteTimer = 0;

  // Particles & Floating toasts
  let particles = [];
  let toasts = [];
  let passedRivalIds = new Set();

  // Mode 1 (Horizon) state
  const HState = {
    playerX: 0,
    playerY: 0,
    vy: 0,
    jumpsLeft: 2,
    invuln: 0,
    speed: 330,
    distPx: 0,
    inGravityZone: false,
    nextObsDist: 380,
    nextColDist: 220,
    obstacles: [],
    collectibles: [],
    rivalGates: [],
    bhSwirl: 0
  };

  // Mode 2 (Orbital) state
  const OState = {
    angle: -Math.PI * 0.5, // Dino starts at top of ring (12 o'clock)
    alt: 0,                // Height above ring surface
    vAlt: 0,
    jumpsLeft: 2,
    angSpeed: 1.05,        // Radians/sec
    invuln: 0,
    lowGTimer: 0,
    nextPulseScore: 350,
    pulseWave: 0,
    obstacles: [],
    collectibles: [],
    nextObsAng: 1.5,
    nextColAng: 0.9,
    totalRad: 0
  };

  function getWorldFromScore(s) {
    if (s >= 1200) return 2;
    if (s >= 500) return 1;
    return 0;
  }

  function playSfx(name) {
    if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) {
      window.SITE_AUDIO.playSfx(name);
    }
  }

  function addToast(text, x, y, color = '#ebd08c') {
    toasts.push({ text, x, y, vy: -34, life: 1.0, color });
  }

  function burst(x, y, color, count = 14, spdMax = 130) {
    for (let i = 0; i < count; i++) {
      const a = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const spd = 28 + Math.random() * spdMax;
      particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        char: i % 3 === 0 ? '✦' : '·',
        size: 9 + Math.random() * 6,
        color,
        life: 1.0,
        decay: 0.85 + Math.random() * 0.5
      });
    }
  }

  /* -----------------------------------------------------------------------
     6. CANVAS 2D VECTOR DRAWERS (5 Fine-Line Golden Dinosaurs & World Props)
     ----------------------------------------------------------------------- */
  function drawDinoCanvas(c, id, x, y, scale, duck, legPhase, stroke, invulnBlink, hasShield) {
    if (invulnBlink) return;
    c.save();
    c.translate(x, y);
    const sx = scale * (duck ? 1.08 : 1.0);
    const sy = scale * (duck ? 0.68 : 1.0);
    c.scale(sx, sy);

    // Shield halo for Glosatops
    if (hasShield) {
      c.save();
      c.strokeStyle = 'rgba(159, 217, 224, 0.82)';
      c.fillStyle = 'rgba(159, 217, 224, 0.09)';
      c.lineWidth = 1.25;
      c.shadowColor = '#9fd9e0';
      c.shadowBlur = 12;
      c.beginPath();
      c.ellipse(0, -14, 24, 21, 0, 0, Math.PI * 2);
      c.fill();
      c.stroke();
      c.restore();
    }

    c.strokeStyle = stroke;
    c.fillStyle = stroke;
    c.lineWidth = 1.45;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = stroke;
    c.shadowBlur = 10;

    // Facing RIGHT (scaleX = -1 flips our left-facing classic SVG coordinates cleanly to face right!)
    const swing = Math.sin(legPhase) * 3.8;
    const flap = Math.sin(legPhase * 1.15) * 6.5;

    if (id === 'rex') {
      c.save();
      c.scale(-1, 1);
      c.translate(-17, -27);
      // Tail
      c.beginPath();
      c.moveTo(22.8, 14.2); c.bezierCurveTo(27.2, 14.8, 31.8, 13.4, 34.4, 10.6); c.bezierCurveTo(32, 15.2, 28.2, 17.8, 22.8, 18.4);
      // Body
      c.moveTo(13, 11.5); c.bezierCurveTo(17.5, 13, 21.5, 14, 23, 14.2); c.lineTo(23, 18.4);
      c.bezierCurveTo(19, 19.6, 15.2, 19.5, 12.8, 18); c.bezierCurveTo(11.4, 16.5, 11.4, 13.8, 13, 11.5);
      // Running legs
      c.moveTo(21, 18.4); c.lineTo(20.2 + swing, 26.2); c.lineTo(17.6 + swing, 26.2);
      c.moveTo(15.2, 18.6); c.lineTo(14.4 - swing, 26.2); c.lineTo(11.8 - swing, 26.2);
      // Little arms
      c.moveTo(12.2, 14.8); c.lineTo(9.2, 16.2);
      c.moveTo(12.8, 15.8); c.lineTo(10.2, 17.4);
      // Head
      c.moveTo(13.2, 11.4); c.bezierCurveTo(13.5, 7.4, 10.6, 5.6, 7.4, 6.0);
      c.lineTo(2.6, 7.4); c.lineTo(2.8, 9.6); c.lineTo(7.6, 10.2); c.lineTo(3.4, 11.2); c.lineTo(4.8, 12.4); c.lineTo(11.4, 12.2);
      c.stroke();
      // Eye
      c.beginPath(); c.arc(8.2, 8.1, 0.95, 0, Math.PI * 2); c.fill();
      // World-reactive accessory: Graduation Cap (Research), Wings (Literary), Headphones (Digital)
      if (worldIdx === 1) {
        c.strokeStyle = '#d7e5ff';
        c.beginPath();
        c.moveTo(16.5, 12.2); c.bezierCurveTo(17, 6 + flap * 0.4, 23, 3 + flap * 0.5, 27, 6.5 + flap * 0.3);
        c.bezierCurveTo(25, 11, 20, 13, 16.5, 12.2);
        c.stroke();
      } else if (worldIdx === 2) {
        c.strokeStyle = '#9fd9e0';
        c.beginPath(); c.arc(10.5, 7.5, 3.8, Math.PI, 0); c.stroke();
        c.beginPath(); c.ellipse(12.0, 8.2, 1.5, 2.2, 0, 0, Math.PI * 2); c.stroke();
      } else {
        c.lineWidth = 1.1;
        c.beginPath(); c.moveTo(1.8, 3.2); c.lineTo(8.8, -0.2); c.lineTo(15.8, 3.2); c.lineTo(8.8, 6.0); c.closePath(); c.stroke();
        c.beginPath(); c.moveTo(15.8, 3.2); c.lineTo(16.5, 8.0); c.stroke();
      }
      c.restore();
    } else if (id === 'ptero') {
      c.save();
      c.translate(0, -16);
      // Streamlined soaring Dr. Pterodáctilo facing right!
      c.beginPath();
      // Beak & crest
      c.moveTo(20, -2); c.lineTo(7, -3.5); c.lineTo(1, -6.5); c.lineTo(5, -0.5);
      c.lineTo(18, 0.5);
      // Body & tail
      c.moveTo(6, -1); c.quadraticCurveTo(-4, 0, -13, 3);
      // Back & front flapping wings
      c.moveTo(-1, -1); c.bezierCurveTo(-8, -14 + flap, -17, -11 + flap, -20, -2 + flap * 0.7);
      c.quadraticCurveTo(-11, -2 + flap * 0.3, -4, 0);
      c.moveTo(3, 0); c.bezierCurveTo(-2, -16 - flap * 0.8, 9, -15 - flap * 0.8, 15, -7 - flap * 0.5);
      c.quadraticCurveTo(9, -3 - flap * 0.2, 5, 0.5);
      // Little dangling feet
      c.moveTo(-7, 2); c.lineTo(-10 + swing * 0.4, 9);
      c.moveTo(-4, 2); c.lineTo(-6 - swing * 0.4, 9);
      c.stroke();
      // Round glasses & tiny doctoral cap
      c.lineWidth = 0.95;
      c.beginPath(); c.arc(9.5, -2.0, 1.7, 0, Math.PI * 2); c.stroke();
      c.beginPath(); c.arc(9.5, -2.0, 0.6, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.moveTo(3.5, -7.2); c.lineTo(8.5, -9.2); c.lineTo(13.5, -7.2); c.lineTo(8.5, -5.4); c.closePath(); c.stroke();
      c.restore();
    } else if (id === 'biblio') {
      c.save();
      c.translate(0, -2);
      // Long-necked Bibliosaurio facing right!
      c.beginPath();
      // Sweeping tail & rounded body
      c.moveTo(-21, -8); c.quadraticCurveTo(-13, -10, -8, -14);
      c.bezierCurveTo(-2, -17, 4, -16, 7, -13);
      c.bezierCurveTo(8, -9, 6, -6, 1, -6); c.lineTo(-9, -6);
      // Tall graceful neck + head
      c.moveTo(4, -14); c.bezierCurveTo(7, -21, 9, -28, 11.5, -31.5);
      c.lineTo(17.5, -30.5); c.bezierCurveTo(18.5, -28.5, 16.5, -27, 13, -27.5);
      c.bezierCurveTo(11, -23, 9.5, -17, 7, -11);
      // 4 animated legs
      c.moveTo(-7, -6); c.lineTo(-7.5 + swing, 0);
      c.moveTo(-3.5, -6); c.lineTo(-3 - swing, 0);
      c.moveTo(2, -6); c.lineTo(2.5 - swing, 0);
      c.moveTo(5.2, -6); c.lineTo(5.8 + swing, 0);
      c.stroke();
      // Eye + tiny mortarboard perched high
      c.beginPath(); c.arc(13.8, -29.6, 0.9, 0, Math.PI * 2); c.fill();
      c.lineWidth = 1.0;
      c.beginPath(); c.moveTo(8.5, -34.2); c.lineTo(13.2, -36.2); c.lineTo(18, -34.2); c.lineTo(13.2, -32.4); c.closePath(); c.stroke();
      c.restore();
    } else if (id === 'glosa') {
      c.save();
      c.translate(0, -2);
      // Sturdy 3-horned Glosatops facing right!
      c.beginPath();
      // Body & tail
      c.moveTo(-20, -10); c.quadraticCurveTo(-14, -12, -10, -15);
      c.bezierCurveTo(-4, -18, 3, -17, 7, -14);
      // Crown frill behind head
      c.bezierCurveTo(9, -21, 14, -21, 15, -15);
      // Snout & jaw
      c.lineTo(22, -12.5); c.lineTo(19, -8.5); c.lineTo(12, -8);
      c.lineTo(-10, -7.5); c.quadraticCurveTo(-14, -7.5, -20, -10);
      // Three signature horns!
      c.moveTo(14.5, -16); c.lineTo(21.5, -20.5);
      c.moveTo(13.2, -17.5); c.lineTo(18.5, -22.5);
      c.moveTo(20.5, -13); c.lineTo(22.5, -15.5);
      // 4 sturdy animated legs
      c.moveTo(-9, -7.5); c.lineTo(-9.5 + swing, 0);
      c.moveTo(-5, -7.5); c.lineTo(-4.5 - swing, 0);
      c.moveTo(3, -7.5); c.lineTo(2.5 - swing, 0);
      c.moveTo(7.5, -7.5); c.lineTo(8 + swing, 0);
      c.stroke();
      c.beginPath(); c.arc(15.2, -12.5, 0.95, 0, Math.PI * 2); c.fill();
      c.restore();
    } else {
      // Narraptor — sleek leaning velociraptor facing right with quill crest!
      c.save();
      c.translate(0, -2);
      c.beginPath();
      // Straight aerodynamic balance tail
      c.moveTo(-3, -13); c.lineTo(-22, -16); c.lineTo(-4, -9.5);
      // Sleek torso
      c.moveTo(-4, -13.5); c.bezierCurveTo(2, -15, 7, -15, 11, -13);
      c.bezierCurveTo(10, -9, 4, -8, -4, -9.5);
      // Forward leaning neck & agile head
      c.moveTo(9, -13.5); c.lineTo(14, -19.5); c.lineTo(21.5, -18.2); c.lineTo(20.5, -15.6); c.lineTo(14.5, -15.8);
      // Little arms
      c.moveTo(10, -11); c.lineTo(14.5, -8.5);
      // Agile stride legs
      c.moveTo(1, -9); c.lineTo(3 + swing * 1.2, 0); c.lineTo(6.5 + swing * 1.2, 0);
      c.moveTo(-2, -9); c.lineTo(-4 - swing * 1.2, 0); c.lineTo(-0.5 - swing * 1.2, 0);
      c.stroke();
      // Swept quill plume on crest
      c.lineWidth = 0.95;
      c.beginPath(); c.moveTo(13.5, -19.5); c.quadraticCurveTo(9, -24.5, 4.5, -22.2); c.stroke();
      c.beginPath(); c.arc(16.2, -18.0, 0.9, 0, Math.PI * 2); c.fill();
      c.restore();
    }
    c.restore();
  }

  function drawObstacle(c, ob, x, y, angle = 0) {
    c.save();
    c.translate(x, y);
    if (angle) c.rotate(angle);
    const theme = WORLD_THEMES[ob.world || worldIdx];
    c.strokeStyle = ob.danger ? '#f29eb4' : theme.accent;
    c.fillStyle = ob.danger ? 'rgba(242, 158, 180, 0.14)' : 'rgba(235, 208, 140, 0.10)';
    c.lineWidth = 1.25;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    c.shadowColor = c.strokeStyle;
    c.shadowBlur = 9;

    const w = ob.w, h = ob.h;
    if (ob.kind === 'books') {
      // Neat stack of academic books
      const rows = Math.max(2, Math.round(h / 11));
      const rh = h / rows;
      for (let i = 0; i < rows; i++) {
        const bw = w - (i % 2) * 4;
        const by = -h + i * rh;
        c.beginPath();
        c.roundRect(-bw * 0.5, by, bw, rh - 1.5, 1.5);
        c.fill();
        c.stroke();
      }
    } else if (ob.kind === 'pyramid') {
      // Stepped Mesoamerican pyramid
      c.beginPath();
      c.moveTo(-w * 0.5, 0); c.lineTo(-w * 0.36, -h * 0.35); c.lineTo(w * 0.36, -h * 0.35); c.lineTo(w * 0.5, 0); c.closePath();
      c.fill(); c.stroke();
      c.beginPath();
      c.moveTo(-w * 0.32, -h * 0.35); c.lineTo(-w * 0.2, -h * 0.72); c.lineTo(w * 0.2, -h * 0.72); c.lineTo(w * 0.32, -h * 0.35);
      c.moveTo(-w * 0.14, -h * 0.72); c.lineTo(-w * 0.14, -h); c.lineTo(w * 0.14, -h); c.lineTo(w * 0.14, -h * 0.72);
      c.stroke();
    } else if (ob.kind === 'glyphHigh') {
      // Floating dark-gold § / deadline barrier you can duck under or jump over!
      c.strokeStyle = '#f2a4bc';
      c.fillStyle = 'rgba(242, 164, 188, 0.15)';
      c.beginPath();
      c.roundRect(-w * 0.5, -h, w, h, 3);
      c.fill(); c.stroke();
      c.font = 'italic 500 15px "Cormorant Garamond", Georgia, serif';
      c.fillStyle = '#ffe6ef';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('§', 0, -h * 0.5);
    } else if (ob.kind === 'tetris') {
      // Crisp neon Tetris cluster
      const cell = Math.min(w / 2, h / 2, 14);
      const blocks = [[0, 0], [1, 0], [0, 1], [1, 1]];
      c.strokeStyle = '#9fd9e0';
      c.fillStyle = 'rgba(159, 217, 224, 0.20)';
      blocks.forEach(([bx, by]) => {
        const px = (bx - 1) * cell;
        const py = -(by + 1) * cell;
        c.fillRect(px + 1, py + 1, cell - 2, cell - 2);
        c.strokeRect(px + 1, py + 1, cell - 2, cell - 2);
      });
    } else {
      // Crystalline dark ink spire (Literary Wing)
      c.beginPath();
      c.moveTo(-w * 0.48, 0);
      c.lineTo(-w * 0.18, -h * 0.65);
      c.lineTo(0, -h);
      c.lineTo(w * 0.22, -h * 0.62);
      c.lineTo(w * 0.48, 0);
      c.closePath();
      c.fill(); c.stroke();
    }
    c.restore();
  }

  function drawCollectible(c, item, x, y, time) {
    c.save();
    c.translate(x, y + Math.sin(time * 4.2 + item.phase) * 3.5);
    const col = item.bonus ? '#9fd9e0' : '#ebd08c';
    c.strokeStyle = col;
    c.fillStyle = item.bonus ? 'rgba(159, 217, 224, 0.24)' : 'rgba(235, 208, 140, 0.22)';
    c.shadowColor = col;
    c.shadowBlur = 12;
    c.lineWidth = 1.25;
    c.lineCap = 'round';

    if (item.bonus) {
      // Special bright 4-point cosmic star worth +35 pts!
      const s = 9.5;
      c.beginPath();
      c.moveTo(0, -s); c.quadraticCurveTo(1.5, -1.5, s, 0);
      c.quadraticCurveTo(1.5, 1.5, 0, s);
      c.quadraticCurveTo(-1.5, 1.5, -s, 0);
      c.quadraticCurveTo(-1.5, -1.5, 0, -s);
      c.closePath();
      c.fill(); c.stroke();
    } else if (worldIdx === 1) {
      // Luminous falling feather
      c.rotate(-0.45);
      c.beginPath();
      c.moveTo(-9, 2); c.quadraticCurveTo(0, -2, 10, -3);
      c.moveTo(-6, 1.5); c.quadraticCurveTo(0, -6, 10, -3); c.quadraticCurveTo(2, 4, -6, 1.5);
      c.stroke();
    } else {
      // Golden codex voluta / starlight orb
      c.beginPath();
      c.arc(0, 0, 5.5, 0, Math.PI * 2);
      c.fill(); c.stroke();
      c.fillStyle = '#fff9ec';
      c.beginPath(); c.arc(0, 0, 2.0, 0, Math.PI * 2); c.fill();
    }
    c.restore();
  }

  /* -----------------------------------------------------------------------
     7. GAME LIFECYCLE, CONTROLS & RIVAL TRACKING
     ----------------------------------------------------------------------- */
  function getNextRival(curScore) {
    const list = (scoresByMode[activeMode] || []).slice().sort((a, b) => a.score - b.score);
    for (let i = 0; i < list.length; i++) {
      if (list[i].score > curScore) {
        const rank = list.length - i;
        return { name: list[i].name, score: list[i].score, rank };
      }
    }
    return null;
  }

  function updateRivalHUD() {
    const nxt = getNextRival(Math.floor(score));
    if (nxt) {
      hudRival.textContent = GCOPY[lang].nextRival(nxt.rank, nxt.name, nxt.score);
    } else {
      hudRival.textContent = GCOPY[lang].leadingRival;
    }
  }

  function resetToIdle() {
    phase = 'idle';
    score = 0;
    worldIdx = 0;
    combo = 1;
    streak = 0;
    shieldActive = selectedDino === 'glosa';
    particles = [];
    toasts = [];
    passedRivalIds = new Set();
    shakeTime = 0;
    flashAlpha = 0;

    // Mode 1 defaults
    HState.playerX = W * 0.35;
    HState.playerY = 0;
    HState.vy = 0;
    HState.jumpsLeft = 2;
    HState.invuln = 0;
    HState.speed = 325;
    HState.distPx = 0;
    HState.inGravityZone = false;
    HState.obstacles = [];
    HState.collectibles = [];
    HState.rivalGates = [];
    HState.nextObsDist = 420;
    HState.nextColDist = 240;

    // Mode 2 defaults
    OState.angle = -Math.PI * 0.5;
    OState.alt = 0;
    OState.vAlt = 0;
    OState.jumpsLeft = 2;
    OState.angSpeed = 1.02;
    OState.invuln = 0;
    OState.lowGTimer = 0;
    OState.nextPulseScore = 350;
    OState.pulseWave = 0;
    OState.obstacles = [];
    OState.collectibles = [];
    OState.nextObsAng = 1.45;
    OState.nextColAng = 0.85;
    OState.totalRad = 0;

    hudScore.textContent = '0000';
    hudWorld.textContent = GCOPY[lang].worlds[0];
    hudCombo.classList.add('is-hidden');
    hudGravity.classList.add('is-hidden');
    hudShield.classList.toggle('is-hidden', !shieldActive);
    updateRivalHUD();

    startOverlay.classList.add('is-visible');
    startOverlay.setAttribute('aria-hidden', 'false');
    gameoverOverlay.classList.remove('is-visible');
    gameoverOverlay.setAttribute('aria-hidden', 'true');
  }

  function startRun() {
    resetToIdle();
    phase = 'playing';
    runStartMs = performance.now();
    scoreSubmitted = false;
    shieldActive = selectedDino === 'glosa';
    hudShield.classList.toggle('is-hidden', !shieldActive);

    startOverlay.classList.remove('is-visible');
    startOverlay.setAttribute('aria-hidden', 'true');
    gameoverOverlay.classList.remove('is-visible');
    gameoverOverlay.setAttribute('aria-hidden', 'true');

    // Seed initial orbital collectibles/obstacles nicely ahead of start
    if (activeMode === 'orbital') {
      spawnOrbitalObstacle(OState.angle + 1.45);
      spawnOrbitalObstacle(OState.angle + 3.05);
      spawnOrbitalCollectible(OState.angle + 0.85);
      spawnOrbitalCollectible(OState.angle + 2.25);
    }
    playSfx('jump');
  }

  function triggerJump() {
    if (phase === 'idle') {
      startRun();
      return;
    }
    if (phase !== 'playing') return;

    const agile = selectedDino === 'narraptor';
    const jumpPower = agile ? 610 : 575;
    const doublePower = agile ? 545 : 510;

    if (activeMode === 'horizon') {
      if (HState.playerY <= 2 || coyoteTimer > 0) {
        HState.vy = jumpPower;
        HState.playerY = Math.max(HState.playerY, 2);
        HState.jumpsLeft = 1;
        coyoteTimer = 0;
        playSfx('jump');
        burst(HState.playerX, H * 0.78, '#ebd08c', 6, 55);
      } else if (HState.jumpsLeft > 0) {
        HState.vy = doublePower;
        HState.jumpsLeft = 0;
        playSfx('doubleJump');
        burst(HState.playerX, H * 0.78 - HState.playerY, '#9fd9e0', 10, 75);
      } else {
        jumpBuffer = 0.11;
      }
    } else {
      const lowGMult = OState.lowGTimer > 0 ? 1.08 : 1.0;
      if (OState.alt <= 2 || coyoteTimer > 0) {
        OState.vAlt = jumpPower * 0.84 * lowGMult;
        OState.alt = Math.max(OState.alt, 2);
        OState.jumpsLeft = 1;
        coyoteTimer = 0;
        playSfx('jump');
      } else if (OState.jumpsLeft > 0) {
        OState.vAlt = doublePower * 0.82 * lowGMult;
        OState.jumpsLeft = 0;
        playSfx('doubleJump');
        const p = getOrbitalPos(OState.angle, OState.alt);
        burst(p.x, p.y, '#9fd9e0', 10, 75);
      } else {
        jumpBuffer = 0.11;
      }
    }
  }

  function triggerDuck(on) {
    duckHeld = on;
    if (!on || phase !== 'playing') return;
    const slam = selectedDino === 'narraptor' ? -920 : -680;
    if (activeMode === 'horizon' && HState.playerY > 4) {
      HState.vy = Math.min(HState.vy, slam);
    } else if (activeMode === 'orbital' && OState.alt > 4) {
      OState.vAlt = Math.min(OState.vAlt, slam * 0.85);
    }
  }

  function triggerGameOver() {
    if (phase !== 'playing') return;
    phase = 'dying';
    deathTimer = 0.72;
    shakeTime = 0.45;
    flashAlpha = 0.45;
    flashColor = '#f29eb4';
    playSfx('gameover');

    if (activeMode === 'horizon') {
      burst(HState.playerX, H * 0.78 - HState.playerY - 14, '#ebd08c', 22, 160);
    } else {
      const p = getOrbitalPos(OState.angle, OState.alt);
      burst(p.x, p.y, '#ebd08c', 22, 160);
    }
  }

  function showGameOverModal() {
    phase = 'gameover';
    const finalScore = Math.floor(score);
    const d = GCOPY[lang];
    goKicker.textContent = activeMode === 'horizon' ? d.goHorizonKicker : d.goOrbitalKicker;
    goScoreEl.textContent = String(finalScore);

    // Rival nudge message
    const list = (scoresByMode[activeMode] || []).slice().sort((a, b) => b.score - a.score);
    const top1 = list[0] ? list[0].score : 0;
    const tenth = list.length >= 10 ? list[9].score : 0;
    if (finalScore > top1) {
      goRivalNudge.textContent = d.nudgeNewKing;
    } else {
      const nxt = getNextRival(finalScore);
      if (nxt) {
        goRivalNudge.textContent = d.nudgeAway(nxt.score - finalScore + 1, nxt.name, nxt.rank);
      } else if (finalScore > tenth) {
        goRivalNudge.textContent = d.nudgeTop10;
      } else {
        goRivalNudge.textContent = '';
      }
    }

    // Show nickname form if score >= 10 and not yet submitted
    const canSubmit = finalScore >= 10;
    goSubmitForm.classList.toggle('is-hidden', !canSubmit);
    goSubmitStatus.textContent = '';
    goSaveBtn.disabled = false;
    try {
      const prevNick = localStorage.getItem('mfg_rex_nick');
      if (prevNick && !goNick.value) goNick.value = prevNick;
    } catch {}

    // Pick a random Archive Discovery tidbit
    const discs = d.discoveries;
    const pick = discs[Math.floor(Math.random() * discs.length)];
    goDiscText.textContent = pick.text;
    goDiscLink.textContent = pick.cta;
    goDiscLink.href = pick.url;

    gameoverOverlay.classList.add('is-visible');
    gameoverOverlay.setAttribute('aria-hidden', 'false');
  }

  goSubmitForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (scoreSubmitted) return;
    const nick = goNick.value.trim();
    if (!nick) {
      goSubmitStatus.textContent = GCOPY[lang].invalidNick;
      return;
    }
    goSaveBtn.disabled = true;
    const finalScore = Math.floor(score);
    const durMs = Math.max(1000, Math.round(performance.now() - runStartMs));
    const res = await submitScore(activeMode, nick, finalScore, selectedDino, worldIdx + 1, durMs);
    if (!res.ok) {
      goSubmitStatus.textContent = GCOPY[lang].invalidNick;
      goSaveBtn.disabled = false;
      return;
    }
    scoreSubmitted = true;
    try { localStorage.setItem('mfg_rex_nick', nick); } catch {}
    goSubmitForm.classList.add('is-hidden');
    goSubmitStatus.textContent = res.global
      ? GCOPY[lang].savedOk(res.rank)
      : GCOPY[lang].savedLocal;
    playSfx('overtake');
  });

  btnStart.addEventListener('click', startRun);
  btnRetry.addEventListener('click', startRun);

  // Keyboard controls
  window.addEventListener('keydown', e => {
    if (document.activeElement === goNick) return;
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      if (phase === 'gameover') {
        startRun();
        return;
      }
      if (!e.repeat) {
        jumpHeld = true;
        triggerJump();
      }
    } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault();
      triggerDuck(true);
    } else if (e.code === 'Enter' && (phase === 'idle' || phase === 'gameover')) {
      e.preventDefault();
      startRun();
    }
  });

  window.addEventListener('keyup', e => {
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') jumpHeld = false;
    if (e.code === 'ArrowDown' || e.code === 'KeyS') triggerDuck(false);
  });

  // Canvas pointer & swipe controls
  let touchStartY = null;
  canvas.addEventListener('pointerdown', e => {
    if (phase !== 'playing') return;
    e.preventDefault();
    touchStartY = e.clientY;
    jumpHeld = true;
    triggerJump();
  });
  canvas.addEventListener('pointermove', e => {
    if (touchStartY !== null && e.clientY - touchStartY > 34) {
      jumpHeld = false;
      triggerDuck(true);
    }
  });
  window.addEventListener('pointerup', () => {
    touchStartY = null;
    jumpHeld = false;
    triggerDuck(false);
  });

  // Dedicated mobile touch bar buttons
  touchJump.addEventListener('pointerdown', e => {
    e.preventDefault();
    jumpHeld = true;
    triggerJump();
  });
  touchJump.addEventListener('pointerup', () => { jumpHeld = false; });
  touchJump.addEventListener('pointercancel', () => { jumpHeld = false; });

  touchDuck.addEventListener('pointerdown', e => {
    e.preventDefault();
    triggerDuck(true);
  });
  touchDuck.addEventListener('pointerup', () => { triggerDuck(false); });
  touchDuck.addEventListener('pointercancel', () => { triggerDuck(false); });

  /* -----------------------------------------------------------------------
     8. MODE 1 (EVENT HORIZON ESCAPE) UPDATE & RENDER
     ----------------------------------------------------------------------- */
  function spawnHorizonObstacle() {
    const wIdx = worldIdx;
    const r = Math.random();
    let kind = 'books', w = 26, h = 34, yOff = 0, danger = false;
    if (wIdx === 0) {
      if (r < 0.42) { kind = 'books'; w = 24 + Math.random() * 10; h = 28 + Math.random() * 14; }
      else if (r < 0.76) { kind = 'pyramid'; w = 34; h = 32; }
      else { kind = 'glyphHigh'; w = 30; h = 24; yOff = 30; danger = true; }
    } else if (wIdx === 1) {
      if (r < 0.48) { kind = 'spire'; w = 24; h = 36 + Math.random() * 10; }
      else if (r < 0.78) { kind = 'glyphHigh'; w = 32; h = 24; yOff = 30; danger = true; }
      else { kind = 'books'; w = 26; h = 38; }
    } else {
      if (r < 0.54) { kind = 'tetris'; w = 28; h = 28 + (Math.random() < 0.4 ? 12 : 0); }
      else if (r < 0.80) { kind = 'glyphHigh'; w = 32; h = 24; yOff = 30; danger = true; }
      else { kind = 'spire'; w = 24; h = 38; }
    }
    HState.obstacles.push({
      x: W + 60,
      w, h, yOff,
      kind,
      danger,
      world: wIdx,
      hit: false
    });
  }

  function spawnHorizonCollectible() {
    const bonus = Math.random() < 0.16;
    const arcY = 26 + Math.random() * 78;
    HState.collectibles.push({
      x: W + 45,
      yOff: arcY,
      bonus,
      phase: Math.random() * Math.PI * 2,
      taken: false
    });
  }

  function updateHorizon(dt, time) {
    const groundY = H * 0.78;
    const bhCenterX = W * 0.055;
    const deathX = W * 0.155;
    const gravityZoneX = W * 0.258;
    const maxSafeX = W * 0.49;

    HState.bhSwirl += dt * 1.65;
    HState.speed = Math.min(640, 330 + score * 0.16);
    const dx = HState.speed * dt;
    HState.distPx += dx;

    // Gentle constant black hole gravitational tug toward left edge!
    const pullRate = (11.5 + score * 0.008) * (selectedDino === 'narraptor' ? 0.84 : 1.0);
    HState.playerX = Math.max(deathX - 6, HState.playerX - pullRate * dt);
    HState.inGravityZone = HState.playerX < gravityZoneX;

    // Score gain: ×3 inside Event Horizon Danger Zone!
    const zoneMult = HState.inGravityZone ? 3 : 1;
    score += dt * 14.5 * zoneMult;

    // Check world transitions
    const newW = getWorldFromScore(score);
    if (newW !== worldIdx) {
      worldIdx = newW;
      hudWorld.textContent = GCOPY[lang].worlds[worldIdx];
      flashAlpha = 0.26;
      flashColor = WORLD_THEMES[worldIdx].accent;
      addToast(`✦ ${GCOPY[lang].worlds[worldIdx]}`, W * 0.5, H * 0.34, WORLD_THEMES[worldIdx].accent);
      playSfx('worldShift');
    }

    // Spawn live Rival Gate banners right on the track when approaching someone's score!
    const list = scoresByMode.horizon || [];
    for (let i = 0; i < list.length; i++) {
      const r = list[i];
      if (!passedRivalIds.has(r.id) && score >= r.score - 22 && score < r.score + 40) {
        const exists = HState.rivalGates.some(g => g.id === r.id);
        if (!exists) {
          HState.rivalGates.push({ id: r.id, name: r.name, score: r.score, rank: i + 1, x: W + 70, passed: false });
        }
      }
    }

    // Physics: vertical jump, double jump, coyote time, Dr. Pterodáctilo smooth glide!
    if (HState.playerY <= 0.5) coyoteTimer = 0.09;
    else coyoteTimer = Math.max(0, coyoteTimer - dt);

    if (jumpBuffer > 0) {
      jumpBuffer -= dt;
      if (HState.playerY <= 1) {
        jumpBuffer = 0;
        triggerJump();
      }
    }

    let grav = 1650;
    if (selectedDino === 'ptero' && jumpHeld && HState.vy < 0 && HState.playerY > 10) {
      grav = 540; // Smooth winged glide!
    } else if (duckHeld && HState.playerY > 2) {
      grav = selectedDino === 'narraptor' ? 3200 : 2500;
    }

    HState.vy -= grav * dt;
    HState.playerY += HState.vy * dt;
    if (HState.playerY <= 0) {
      HState.playerY = 0;
      HState.vy = 0;
      HState.jumpsLeft = 2;
    }

    if (HState.invuln > 0) HState.invuln = Math.max(0, HState.invuln - dt);

    // Spawn obstacles & collectibles
    HState.nextObsDist -= dx;
    if (HState.nextObsDist <= 0) {
      spawnHorizonObstacle();
      const gapMin = Math.max(205, 315 - score * 0.045);
      HState.nextObsDist = gapMin + Math.random() * 195;
    }

    HState.nextColDist -= dx;
    if (HState.nextColDist <= 0) {
      spawnHorizonCollectible();
      HState.nextColDist = 145 + Math.random() * 140;
    }

    // Player hitbox (forgiving 80% bounds)
    const pW = duckHeld && HState.playerY < 6 ? 30 : 24;
    const pH = duckHeld && HState.playerY < 6 ? 19 : 30;
    const pLeft = HState.playerX - pW * 0.5;
    const pRight = HState.playerX + pW * 0.5;
    const pBottom = groundY - HState.playerY;
    const pTop = pBottom - pH;

    // Update obstacles & check collisions
    for (let i = HState.obstacles.length - 1; i >= 0; i--) {
      const ob = HState.obstacles[i];
      ob.x -= dx;
      if (ob.x < bhCenterX + 18) {
        // Sucked into the black hole behind you!
        burst(bhCenterX + 26, groundY - 12, '#ebd08c', 5, 45);
        HState.obstacles.splice(i, 1);
        continue;
      }
      if (!ob.hit && HState.invuln <= 0) {
        const oLeft = ob.x - ob.w * 0.38;
        const oRight = ob.x + ob.w * 0.38;
        const oBottom = groundY - ob.yOff;
        const oTop = oBottom - ob.h * 0.85;
        if (pRight > oLeft && pLeft < oRight && pBottom > oTop && pTop < oBottom) {
          ob.hit = true;
          if (shieldActive) {
            // Glosatops Gloss Shield absorbs collision cleanly!
            shieldActive = false;
            hudShield.classList.add('is-hidden');
            HState.invuln = 1.05;
            shakeTime = 0.22;
            burst(HState.playerX, pTop + 10, '#9fd9e0', 18, 130);
            playSfx('shieldBreak');
          } else {
            // Stumble: knocked backward toward the black hole!
            streak = 0;
            combo = 1;
            shakeTime = 0.28;
            flashAlpha = 0.28;
            flashColor = '#f29eb4';
            HState.invuln = 0.9;
            HState.playerX -= (selectedDino === 'narraptor' ? 52 : 68);
            burst(HState.playerX, pTop + 10, '#f29eb4', 12, 95);
            playSfx('stumble');
            if (HState.playerX <= deathX) {
              triggerGameOver();
              return;
            }
          }
        }
      }
    }

    // Update collectibles & Bibliosaurio magnetic shelf reach!
    const magnetR = selectedDino === 'biblio' ? 118 : 34;
    for (let i = HState.collectibles.length - 1; i >= 0; i--) {
      const it = HState.collectibles[i];
      it.x -= dx;
      const iy = groundY - it.yOff;
      const pyCenter = pBottom - pH * 0.5;
      const dist = Math.hypot(it.x - HState.playerX, iy - pyCenter);

      if (dist < magnetR && !it.taken) {
        // Magnetic pull toward Bibliosaurio (or direct pickup)
        if (dist < 28) {
          it.taken = true;
          streak += (selectedDino === 'rex' ? 2 : 1);
          combo = Math.min(4, 1 + Math.floor(streak / 3));
          const pts = (it.bonus ? 35 : 15) * combo * zoneMult;
          score += pts;
          // Surge forward away from the black hole!
          const surge = (it.bonus ? 44 : 26) * (selectedDino === 'narraptor' ? 1.2 : 1.0);
          HState.playerX = Math.min(maxSafeX, HState.playerX + surge);
          burst(it.x, iy, it.bonus ? '#9fd9e0' : '#ebd08c', it.bonus ? 14 : 8, 95);
          addToast(`+${pts}`, it.x, iy - 12, it.bonus ? '#9fd9e0' : '#ebd08c');
          playSfx('collect');
          HState.collectibles.splice(i, 1);
          continue;
        } else {
          const pull = Math.min(1, dt * 9.5);
          it.x += (HState.playerX - it.x) * pull;
          it.yOff += ((groundY - pyCenter) - it.yOff) * pull;
        }
      }
      if (it.x < bhCenterX + 12) HState.collectibles.splice(i, 1);
    }

    // Update Rival Gates
    for (let i = HState.rivalGates.length - 1; i >= 0; i--) {
      const g = HState.rivalGates[i];
      g.x -= dx;
      if (!g.passed && g.x <= HState.playerX) {
        g.passed = true;
        passedRivalIds.add(g.id);
        burst(g.x, groundY - 68, '#ebd08c', 18, 125);
        addToast(GCOPY[lang].overtakeToast(g.name), HState.playerX + 32, groundY - 82, '#fff4d6');
        playSfx('overtake');
      }
      if (g.x < -60) HState.rivalGates.splice(i, 1);
    }

    // Check black hole capture
    if (HState.playerX <= deathX) {
      triggerGameOver();
      return;
    }

    // Update HUD badges
    hudGravity.classList.toggle('is-hidden', !HState.inGravityZone);
    hudCombo.classList.toggle('is-hidden', combo <= 1);
    hudCombo.textContent = `×${combo}`;
    hudScore.textContent = String(Math.floor(score)).padStart(4, '0');
    updateRivalHUD();
  }

  function drawHorizon(time) {
    const theme = WORLD_THEMES[worldIdx];
    const groundY = H * 0.78;
    const bhX = W * 0.055;
    const bhY = groundY - 46;
    const gravityZoneX = W * 0.258;

    // 1. Subtle horizon baseline & danger-zone crimson-gold gradient near black hole
    const lineGrad = ctx.createLinearGradient(bhX, 0, W, 0);
    lineGrad.addColorStop(0.0, 'rgba(242, 158, 180, 0.05)');
    lineGrad.addColorStop(0.18, 'rgba(242, 158, 180, 0.85)');
    lineGrad.addColorStop(0.32, theme.line);
    lineGrad.addColorStop(1.0, 'rgba(188, 210, 245, 0.16)');
    ctx.save();
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(bhX, groundY);
    ctx.lineTo(W, groundY);
    ctx.stroke();

    // Subtle scrolling ticks along ground line for unmistakable sense of speed
    ctx.strokeStyle = 'rgba(235, 208, 140, 0.24)';
    ctx.lineWidth = 1;
    const tickSpacing = 48;
    const offset = HState.distPx % tickSpacing;
    for (let tx = W - offset; tx > bhX + 35; tx -= tickSpacing) {
      ctx.beginPath();
      ctx.moveTo(tx, groundY + 3);
      ctx.lineTo(tx - 6, groundY + 7);
      ctx.stroke();
    }

    // Faint dashed rim marker for the ×3 Gravity Zone
    ctx.strokeStyle = HState.inGravityZone ? 'rgba(242, 158, 180, 0.52)' : 'rgba(242, 158, 180, 0.16)';
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.moveTo(gravityZoneX, groundY - 115);
    ctx.lineTo(gravityZoneX, groundY);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 2. Rival Gates scrolling across track
    for (let i = 0; i < HState.rivalGates.length; i++) {
      const g = HState.rivalGates[i];
      ctx.save();
      ctx.strokeStyle = g.passed ? 'rgba(159, 217, 224, 0.72)' : 'rgba(235, 208, 140, 0.62)';
      ctx.lineWidth = 1.1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(g.x, groundY);
      ctx.lineTo(g.x, groundY - 120);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '500 10px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = g.passed ? '#9fd9e0' : '#ebd08c';
      ctx.textAlign = 'center';
      ctx.fillText(`✦ #${g.rank} ${g.name} · ${g.score}`, g.x, groundY - 128);
      ctx.restore();
    }

    // 3. Swirling Astronomical Black Hole looming on the left!
    const bhSize = Math.min(H * 0.66, 250);
    ctx.save();
    ctx.translate(bhX, bhY);
    // Gravitational pull arcs streaming into the black hole
    for (let k = 0; k < 4; k++) {
      const p = (time * 0.9 + k * 0.25) % 1;
      const rad = bhSize * (0.28 + (1 - p) * 0.56);
      ctx.strokeStyle = `rgba(176, 208, 255, ${(Math.sin(p * Math.PI) * 0.30).toFixed(3)})`;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.arc(0, 0, rad, -0.8, 0.9);
      ctx.stroke();
    }
    ctx.rotate(-HState.bhSwirl * 0.38);
    if (bhLoaded) {
      ctx.globalAlpha = 0.92;
      ctx.drawImage(bhImg, -bhSize * 0.5, -bhSize * 0.5, bhSize, bhSize);
    } else {
      ctx.fillStyle = '#02040a';
      ctx.strokeStyle = '#9fd9e0';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, bhSize * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // 4. Collectibles & Obstacles
    for (let i = 0; i < HState.collectibles.length; i++) {
      const it = HState.collectibles[i];
      drawCollectible(ctx, it, it.x, groundY - it.yOff, time);
    }
    for (let i = 0; i < HState.obstacles.length; i++) {
      const ob = HState.obstacles[i];
      drawObstacle(ctx, ob, ob.x, groundY - ob.yOff, 0);
    }

    // 5. Player Dinosaur (if dying, spirals dramatically into the black hole!)
    let px = HState.playerX;
    let py = groundY - HState.playerY;
    let pScale = 1.15;
    let pRot = 0;
    if (phase === 'dying') {
      const u = 1 - Math.max(0, deathTimer / 0.72);
      px = px + (bhX - px) * u;
      py = py + (bhY - py) * u;
      pScale = 1.15 * (1 - u * 0.85);
      pRot = -u * 7.5;
    }
    const blink = HState.invuln > 0 && Math.floor(time * 18) % 2 === 0;
    ctx.save();
    ctx.translate(px, py);
    if (pRot) ctx.rotate(pRot);
    // Subtle gravity-zone halo when earning ×3!
    if (HState.inGravityZone && phase === 'playing') {
      ctx.strokeStyle = 'rgba(242, 158, 180, 0.55)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, -16, 26 + Math.sin(time * 12) * 2, 0, Math.PI * 2);
      ctx.stroke();
    }
    drawDinoCanvas(ctx, selectedDino, 0, 0, pScale, duckHeld && HState.playerY < 6, HState.distPx * 0.085, theme.accent, blink, shieldActive);
    ctx.restore();
  }

  /* -----------------------------------------------------------------------
     9. MODE 2 (ORBITAL RUNNER) UPDATE & RENDER
     ----------------------------------------------------------------------- */
  function getOrbitalCenter() {
    const cx = W * 0.5;
    const cy = H * 0.54;
    const ringR = Math.min(W * 0.30, H * 0.31, 138);
    return { cx, cy, ringR };
  }

  function getOrbitalPos(ang, alt = 0) {
    const { cx, cy, ringR } = getOrbitalCenter();
    const r = ringR + alt;
    return { x: cx + Math.cos(ang) * r, y: cy + Math.sin(ang) * r, r };
  }

  function normAngDiff(a, b) {
    let d = (a - b) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  function spawnOrbitalObstacle(ang) {
    const kinds = worldIdx === 0 ? ['books', 'pyramid'] : (worldIdx === 1 ? ['spire', 'books'] : ['tetris', 'spire']);
    const kind = kinds[Math.floor(Math.random() * kinds.length)];
    OState.obstacles.push({
      angle: ang,
      w: 22,
      h: 26 + Math.random() * 10,
      kind,
      world: worldIdx,
      hit: false
    });
  }

  function spawnOrbitalCollectible(ang) {
    OState.collectibles.push({
      angle: ang,
      alt: 28 + Math.random() * 42,
      bonus: Math.random() < 0.18,
      phase: Math.random() * Math.PI * 2,
      taken: false
    });
  }

  function updateOrbital(dt, time) {
    OState.angSpeed = Math.min(2.15, 1.02 + score * 0.00062);
    const dAng = OState.angSpeed * dt;
    OState.angle += dAng;
    OState.totalRad += dAng;
    score += dt * 16.5;

    // World progression & Low-G Gravitational Pulses every 350 pts!
    const newW = getWorldFromScore(score);
    if (newW !== worldIdx) {
      worldIdx = newW;
      hudWorld.textContent = GCOPY[lang].worlds[worldIdx];
      addToast(`✦ ${GCOPY[lang].worlds[worldIdx]}`, W * 0.5, H * 0.24, WORLD_THEMES[worldIdx].accent);
      playSfx('worldShift');
    }

    if (score >= OState.nextPulseScore) {
      OState.nextPulseScore += 350;
      OState.lowGTimer = 4.6;
      OState.pulseWave = 1.0;
      flashAlpha = 0.22;
      flashColor = '#9fd9e0';
      addToast(GCOPY[lang].lowGZone, W * 0.5, H * 0.20, '#9fd9e0');
      playSfx('worldShift');
    }
    if (OState.lowGTimer > 0) OState.lowGTimer = Math.max(0, OState.lowGTimer - dt);
    if (OState.pulseWave > 0) OState.pulseWave = Math.max(0, OState.pulseWave - dt * 1.1);

    // Check overtaking Top-10 rivals live!
    const list = scoresByMode.orbital || [];
    for (let i = 0; i < list.length; i++) {
      const r = list[i];
      if (!passedRivalIds.has(r.id) && score >= r.score) {
        passedRivalIds.add(r.id);
        const p = getOrbitalPos(OState.angle, OState.alt + 24);
        burst(p.x, p.y, '#ebd08c', 18, 130);
        addToast(GCOPY[lang].overtakeToast(r.name), W * 0.5, H * 0.16, '#fff4d6');
        playSfx('overtake');
      }
    }

    // Vertical radial jump physics off the ring
    if (OState.alt <= 0.5) coyoteTimer = 0.09;
    else coyoteTimer = Math.max(0, coyoteTimer - dt);

    if (jumpBuffer > 0) {
      jumpBuffer -= dt;
      if (OState.alt <= 1) {
        jumpBuffer = 0;
        triggerJump();
      }
    }

    let grav = OState.lowGTimer > 0 ? 860 : 1420;
    if (selectedDino === 'ptero' && jumpHeld && OState.vAlt < 0 && OState.alt > 8) {
      grav = 480;
    } else if (duckHeld && OState.alt > 2) {
      grav = selectedDino === 'narraptor' ? 2800 : 2100;
    }

    OState.vAlt -= grav * dt;
    OState.alt += OState.vAlt * dt;
    if (OState.alt <= 0) {
      OState.alt = 0;
      OState.vAlt = 0;
      OState.jumpsLeft = 2;
    }
    if (OState.invuln > 0) OState.invuln = Math.max(0, OState.invuln - dt);

    // Maintain a steady stream of obstacles & collectibles ahead on the ring
    OState.nextObsAng -= dAng;
    if (OState.nextObsAng <= 0) {
      spawnOrbitalObstacle(OState.angle + 2.55 + Math.random() * 0.45);
      OState.nextObsAng = Math.max(0.95, 1.52 - score * 0.0003) + Math.random() * 0.55;
    }
    OState.nextColAng -= dAng;
    if (OState.nextColAng <= 0) {
      spawnOrbitalCollectible(OState.angle + 2.2 + Math.random() * 0.6);
      OState.nextColAng = 0.72 + Math.random() * 0.55;
    }

    // Check obstacle collisions (angular proximity + altitude)
    const { ringR } = getOrbitalCenter();
    const hitAngTol = 17 / Math.max(ringR, 80);
    for (let i = OState.obstacles.length - 1; i >= 0; i--) {
      const ob = OState.obstacles[i];
      const diff = normAngDiff(ob.angle, OState.angle);
      if (diff < -1.1) {
        OState.obstacles.splice(i, 1);
        continue;
      }
      if (!ob.hit && OState.invuln <= 0 && Math.abs(diff) < hitAngTol && OState.alt < ob.h * 0.78) {
        ob.hit = true;
        if (shieldActive) {
          shieldActive = false;
          hudShield.classList.add('is-hidden');
          OState.invuln = 1.1;
          shakeTime = 0.22;
          const p = getOrbitalPos(OState.angle, OState.alt + 12);
          burst(p.x, p.y, '#9fd9e0', 18, 130);
          playSfx('shieldBreak');
          OState.obstacles.splice(i, 1);
        } else {
          triggerGameOver();
          return;
        }
      }
    }

    // Check collectibles & Bibliosaurio magnetic pull
    const pPos = getOrbitalPos(OState.angle, OState.alt + 14);
    const magnetR = selectedDino === 'biblio' ? 112 : 34;
    for (let i = OState.collectibles.length - 1; i >= 0; i--) {
      const it = OState.collectibles[i];
      const diff = normAngDiff(it.angle, OState.angle);
      if (diff < -1.0) {
        OState.collectibles.splice(i, 1);
        continue;
      }
      const cPos = getOrbitalPos(it.angle, it.alt);
      const dist = Math.hypot(cPos.x - pPos.x, cPos.y - pPos.y);
      if (dist < magnetR) {
        if (dist < 28) {
          streak += (selectedDino === 'rex' ? 2 : 1);
          combo = Math.min(4, 1 + Math.floor(streak / 3));
          const pts = (it.bonus ? 35 : 15) * combo;
          score += pts;
          burst(cPos.x, cPos.y, it.bonus ? '#9fd9e0' : '#ebd08c', it.bonus ? 14 : 8, 95);
          addToast(`+${pts}`, cPos.x, cPos.y - 12, it.bonus ? '#9fd9e0' : '#ebd08c');
          playSfx('collect');
          OState.collectibles.splice(i, 1);
        } else {
          it.angle += normAngDiff(OState.angle, it.angle) * Math.min(1, dt * 8);
          it.alt += (OState.alt + 14 - it.alt) * Math.min(1, dt * 8);
        }
      }
    }

    hudGravity.classList.toggle('is-hidden', OState.lowGTimer <= 0);
    hudCombo.classList.toggle('is-hidden', combo <= 1);
    hudCombo.textContent = `×${combo}`;
    hudScore.textContent = String(Math.floor(score)).padStart(4, '0');
    updateRivalHUD();
  }

  function drawOrbital(time) {
    const theme = WORLD_THEMES[worldIdx];
    const { cx, cy, ringR } = getOrbitalCenter();

    // 1. Expanding Low-G Gravitational Pulse wave
    if (OState.pulseWave > 0) {
      const pr = ringR + (1 - OState.pulseWave) * ringR * 1.4;
      ctx.save();
      ctx.strokeStyle = `rgba(159, 217, 224, ${(OState.pulseWave * 0.65).toFixed(3)})`;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(cx, cy, pr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 2. Central Astronomical Black Hole
    const bhDraw = ringR * 1.38;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(time * 0.35);
    if (bhLoaded) {
      ctx.globalAlpha = 0.92;
      ctx.drawImage(bhImg, -bhDraw * 0.5, -bhDraw * 0.5, bhDraw, bhDraw);
    } else {
      ctx.fillStyle = '#01030a';
      ctx.beginPath(); ctx.arc(0, 0, ringR * 0.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // 3. Glowing Orbital Track Ring + subtle outer collectible guide ring
    ctx.save();
    ctx.strokeStyle = OState.lowGTimer > 0 ? 'rgba(159, 217, 224, 0.92)' : theme.line;
    ctx.lineWidth = 1.65;
    ctx.shadowColor = theme.accent;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(cx, cy, ringR, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(188, 210, 245, 0.12)';
    ctx.lineWidth = 0.8;
    ctx.setLineDash([4, 8]);
    ctx.beginPath();
    ctx.arc(cx, cy, ringR + 48, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // 4. Obstacles sitting radially along the ring
    for (let i = 0; i < OState.obstacles.length; i++) {
      const ob = OState.obstacles[i];
      const pos = getOrbitalPos(ob.angle, 0);
      drawObstacle(ctx, ob, pos.x, pos.y, ob.angle + Math.PI * 0.5);
    }

    // 5. Orbiting Collectibles
    for (let i = 0; i < OState.collectibles.length; i++) {
      const it = OState.collectibles[i];
      const pos = getOrbitalPos(it.angle, it.alt);
      drawCollectible(ctx, it, pos.x, pos.y, time);
    }

    // 6. Player Dinosaur running tangent around the ring (spirals inward on Game Over!)
    let drawAlt = OState.alt;
    let drawAng = OState.angle;
    let pScale = 1.02;
    if (phase === 'dying') {
      const u = 1 - Math.max(0, deathTimer / 0.72);
      drawAlt = drawAlt * (1 - u) - ringR * u;
      drawAng += u * 3.8;
      pScale = 1.02 * (1 - u * 0.85);
    }
    const p = getOrbitalPos(drawAng, drawAlt);
    const blink = OState.invuln > 0 && Math.floor(time * 18) % 2 === 0;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(drawAng + Math.PI * 0.5);
    drawDinoCanvas(ctx, selectedDino, 0, 0, pScale, duckHeld && OState.alt < 5, OState.totalRad * 14, theme.accent, blink, shieldActive);
    ctx.restore();
  }

  /* -----------------------------------------------------------------------
     10. MAIN 60FPS ANIMATION LOOP
     ----------------------------------------------------------------------- */
  let lastTs = performance.now();
  let t = 0;

  function loop(now) {
    const dt = Math.min((now - lastTs) / 1000, 0.045);
    lastTs = now;
    t += dt;

    if (phase === 'playing') {
      if (activeMode === 'horizon') updateHorizon(dt, t);
      else updateOrbital(dt, t);
    } else if (phase === 'dying') {
      deathTimer -= dt;
      if (deathTimer <= 0) showGameOverModal();
    } else {
      // Idle gentle preview animation
      HState.bhSwirl += dt * 0.75;
      OState.angle += dt * 0.35;
      OState.totalRad += dt * 0.35;
    }

    if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
    if (flashAlpha > 0) flashAlpha = Math.max(0, flashAlpha - dt * 1.4);

    // Clear & paint dynamic world sky gradient
    const theme = WORLD_THEMES[worldIdx];
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, theme.top);
    bg.addColorStop(1, theme.bot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    if (shakeTime > 0) {
      const mag = shakeTime * 14;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // Parallax stars (pulled softly toward black hole in Mode 1!)
    for (let i = 0; i < bgStars.length; i++) {
      const s = bgStars[i];
      if (phase === 'playing' && activeMode === 'horizon') {
        s.nx -= dt * s.spd * (0.24 + HState.speed * 0.0005);
        if (s.nx < 0) { s.nx = 1.02; s.ny = Math.random(); }
      }
      const sx = s.nx * W;
      const sy = s.ny * H;
      const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.8 + s.phase));
      ctx.fillStyle = s.gold ? theme.accent : '#dbe8ff';
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Render active mode
    if (activeMode === 'horizon') drawHorizon(t);
    else drawOrbital(t);

    // Render starlight particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const pt = particles[i];
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vx *= 0.94;
      pt.vy *= 0.94;
      pt.life -= dt * pt.decay;
      if (pt.life <= 0) { particles.splice(i, 1); continue; }
      ctx.save();
      ctx.font = `400 ${pt.size}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = pt.color;
      ctx.shadowColor = pt.color;
      ctx.shadowBlur = 8;
      ctx.globalAlpha = Math.max(0, pt.life);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pt.char, pt.x, pt.y);
      ctx.restore();
    }

    // Floating score / overtake toasts
    for (let i = toasts.length - 1; i >= 0; i--) {
      const ts = toasts[i];
      ts.y += ts.vy * dt;
      ts.life -= dt * 0.85;
      if (ts.life <= 0) { toasts.splice(i, 1); continue; }
      ctx.save();
      ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = ts.color;
      ctx.shadowColor = ts.color;
      ctx.shadowBlur = 10;
      ctx.globalAlpha = Math.max(0, ts.life);
      ctx.textAlign = 'center';
      ctx.fillText(ts.text, ts.x, ts.y);
      ctx.restore();
    }

    ctx.restore();

    if (flashAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = flashColor;
      ctx.globalAlpha = flashAlpha;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    requestAnimationFrame(loop);
  }

  // Support deep link ?mode=orbital
  const urlMode = new URLSearchParams(window.location.search).get('mode');
  if (urlMode === 'orbital') activeMode = 'orbital';

  applyLang(lang);
  resetToIdle();
  fetchLeaderboard('horizon');
  fetchLeaderboard('orbital');
  requestAnimationFrame(loop);
})();
