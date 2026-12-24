/* =========================================================================
   ACADEMIC REX ARCADE — 6-Mode Orizaba & Cosmic Pro Engine (v66)
   - 6 Dedicated Soundtracks with smooth crossfade + 3-state audio
   - Mode 01: Event Horizon Escape (Runner · Black Hole)
   - Mode 02: Save the Semester! (Space Shooter · Dino Spaceships · Bosses)
   - Mode 03: Corredor Orbital (360° Black Hole · Super Cosmic · Orizaba Vectors)
   - Mode 04: Rompe la Piñata (Orizaba Plaza · 3 Layers · Estirón · Fastest Time)
   - Mode 05: Examen Relámpago (Ajolote Profe · Arrow-by-Arrow Memory · 3 Hearts)
   - Mode 06: Escudo de Obsidiana (Dino vs. Meteors · Pico de Orizaba · Parry)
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
    const MODES = ['horizon', 'shooter', 'orbital', 'pinata', 'exam', 'obsidian', 'gancho'];
    const DIFF_MULT = { easy: 1.0, medium: 1.25, hard: 1.55 };

    // Authentic Mexican & Orizaba Items!
    const MEX_ITEMS = {
      pambazo:        { es: 'Pambazo Orizaba', en: 'Orizaba Pambazo', hintEs: '+Vida / Impulso', hintEn: '+Life / Boost', col: '#fde68a' },
      gordita:        { es: 'Gordita Orizaba', en: 'Orizaba Gordita', hintEs: 'Escudo +50',      hintEn: 'Shield +50',    col: '#fb923c' },
      garnacha:       { es: 'Garnacha',        en: 'Orizaba Garnacha',hintEs: 'Turbo +65',       hintEn: 'Boost +65',     col: '#f43f5e' },
      chileatole:     { es: 'Chileatole Verde',en: 'Green Chileatole',hintEs: 'Escudo / Turbo',  hintEn: 'Shield / Boost',col: '#84cc16' },
      jinicuil:       { es: 'Jinicuil',        en: 'Sweet Jinicuil',  hintEs: 'Bono +75',        hintEn: 'Bonus +75',     col: '#a3e635' },
      coctel:         { es: 'Cóctel Camarón',  en: 'Shrimp Cocktail', hintEs: '+Vida y +70',     hintEn: '+Life & +70',   col: '#fb7185' },
      cobija:         { es: 'Cobija Tigre',    en: 'Tiger Blanket',   hintEs: 'Invencible',      hintEn: 'Invincible',    col: '#fb923c' },
      elote:          { es: 'Elote',           en: 'Street Elote',    hintEs: 'Turbo / ×3',      hintEn: 'Boost / ×3',    col: '#facc15' },
      huarache:       { es: 'Huarache',        en: 'Huarache',        hintEs: 'Lanza al frente', hintEn: 'Throw ahead',   col: '#f59e0b' },
      sanjuan:        { es: 'Huevos S.Juana',  en: 'San Juana Eggs',  hintEs: 'Escudo',          hintEn: 'Shield',        col: '#fef3c7' },
      bolsa:          { es: 'Bolsa Mandado',   en: 'Market Bag',      hintEs: 'Bono +80',        hintEn: 'Bonus +80',     col: '#fb7185' },
      balero:         { es: 'Balero',          en: 'Wooden Balero',   hintEs: 'Órbita escudo',   hintEn: 'Orbit shield',  col: '#38bdf8' },
      tortillas:      { es: 'Tortillas',       en: 'Tortillas',       hintEs: '+Vida / Impulso', hintEn: '+Life / Boost', col: '#fde68a' },
      loteria:        { es: 'Lotería',         en: 'Lotería Card',    hintEs: 'Puntos ×2',       hintEn: 'Double PTS',    col: '#c084fc' },
      coco:           { es: 'Agua de Coco',    en: 'Coconut Water',   hintEs: '+Vida y Turbo',   hintEn: '+Life & Boost', col: '#38bdf8' },
      ajolote:        { es: 'Ajolote',         en: 'Axolotl Ally',    hintEs: 'Aliado cósmico',  hintEn: 'Cosmic ally',   col: '#f472b6' },
      tamal_jarocho:  { es: 'Tamal Jarocho',   en: 'Jarocho Tamal',   hintEs: 'Escudo / +Vida',  hintEn: 'Shield / +Life',col: '#84cc16' },
      tamal_amarillo: { es: 'Tamalito',        en: 'Corn Husk Tamal', hintEs: 'Turbo / +90',     hintEn: 'Boost / +90',   col: '#facc15' }
    };

    const GCOPY = {
      en: {
        pageTitle: 'Academic Rex Arcade — María F. Guzmán',
        backHome: '← Home',
        eyebrow: 'Interactive Universe · 7 Modes · Original Soundtracks',
        title: 'Academic Rex Arcade',
        modeHorizonTitle: 'Event Horizon Escape',
        modeHorizonSub: 'Runner · Outrun the black hole',
        modeShooterTitle: 'Save the Semester!',
        modeShooterSub: 'Space Shooter · Dino Spaceships',
        modeOrbitalTitle: 'Corredor Orbital',
        modeOrbitalSub: '360° Black Hole · Orizaba Vectors',
        modePinataTitle: 'Rompe la Piñata',
        modePinataSub: 'Orizaba Plaza · 3 Layers · Speedrun',
        modeExamTitle: 'Examen Relámpago',
        modeExamSub: 'Axolotl Prof · Arrow Memory · 3 ♥',
        modeObsidianTitle: 'Escudo de Obsidiana',
        modeObsidianSub: 'Dino vs. Meteors · Parry & Survive',
        modeGanchoTitle: 'La Garra del Abuelo',
        modeGanchoSub: 'Orizaba Tunnels · Relics & Family',
        pauseKicker: 'Paused',
        pauseTitle: 'Take a breath',
        pauseSub: 'Press P or click Resume to keep playing',
        resumeBtn: 'Resume ▸',
        restartBtn: 'Restart ↻',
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
        hallFootnote: 'Beat any score to claim your spot on the global board.',
        legendTitle: '✦ Visual Guide · Auto-Items',
        legendAutoPill: 'AUTO ITEMS',
        footerCredit: '© 2027 María F. Guzmán · Academic Rex Arcade',
        footerContact: 'Contact',
        nickPlaceholder: 'Your nickname...',
        previewLabels: {
          horizon:  'LIVE PREVIEW · 01 EVENT HORIZON ESCAPE',
          shooter:  'LIVE PREVIEW · 02 SAVE THE SEMESTER! (SPACE)',
          orbital:  'LIVE PREVIEW · 03 CORREDOR ORBITAL (360°)',
          pinata:   'LIVE PREVIEW · 04 ROMPE LA PIÑATA (ORIZABA)',
          exam:     'LIVE PREVIEW · 05 EXAMEN RELÁMPAGO (3 ♥)',
          obsidian: 'LIVE PREVIEW · 06 ESCUDO DE OBSIDIANA (METEORS)',
          gancho:   'LIVE PREVIEW · 07 LA GARRA DEL ABUELO (ORIZABA)'
        },
        trackNames: {
          horizon:  '♪ The Perfect Run',
          shooter:  '♪ Tactical Overdrive',
          orbital:  '♪ Gravity Defied',
          pinata:   '♪ Plaza at High Noon',
          exam:     '♪ Golden Hour Lessons',
          obsidian: '♪ Beneath the Falling Sky',
          gancho:   '♪ Marimba · La Garra del Abuelo'
        },
        guides: {
          horizon: {
            avoid: 'Jump red-glow books, Chipi Shipi train, Quetzalcóatl & DUE DATE',
            collect: 'Grab Stars (★) & Piñatas — all Orizaba items activate AUTO!',
            trick: 'Space/↑ or Tap to jump · ↓ to fast drop'
          },
          shooter: {
            avoid: 'Dodge red-glow 5.0s, DUE DATE, Report & Boss blasts',
            collect: 'Grab Stars, Hearts & Piñatas — all items activate AUTO!',
            trick: '← → / A D / Drag to pilot your Dino Spaceship'
          },
          orbital: {
            avoid: '1 LIFE! Jump Orizaba snacks & landmarks (check the Visual Guide →)',
            collect: 'Grab high floating Stars & Piñatas — all items activate AUTO!',
            trick: 'Bigger black hole, wider gaps · watch Low-Gravity surges!'
          },
          pinata: {
            avoid: 'Watch the Axolotl pulling the rope — don’t swing on ¡JALÓN!',
            collect: 'Chase (← →), JUMP (↑) to reach higher & smash 3 tough layers!',
            trick: 'Mid-air hits deal BONUS damage (+6) · Space/Click to swing!'
          },
          exam: {
            avoid: '3 Hearts! Watch the Axolotl Prof point at arrows on the board',
            collect: 'Repeat the arrows one-by-one to earn 10 / A+ rounds',
            trick: 'Use Arrow keys, WASD or the D-Pad below!'
          },
          obsidian: {
            avoid: 'Meteors rain from Pico de Orizaba! Unshielded hits hurt big',
            collect: 'Holding Obsidian Shield drains a little HP — time it right!',
            trick: 'Shield right before impact for PERFECT PARRY (+HP & Combo)!'
          },
          gancho: {
            avoid: 'Watch out for cockroaches (-22s to -30s!)',
            collect: 'Hook Grandpa’s 6 relics + Tamal Jarocho (+10s), Clocks (+8s) & Nieves (+5s)!',
            trick: 'One tap / Space / Click launches the golden hook · clear 6 relics to unlock La Parroquia!'
          }
        },
        goKicker: {
          horizon:  'Swallowed by the Event Horizon!',
          shooter:  'The Semester Got Away!',
          orbital:  'Knocked into the Cosmic Abyss!',
          pinata:   'Piñata Shattered!',
          exam:     'Class Dismissed · Exam Complete!',
          obsidian: 'The Meteor Storm Overwhelmed You!',
          gancho:   'Time’s Up in Orizaba!'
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
        worlds: {
          shooter:  'Deep Space Orbit',
          orbital:  'Cosmic Black Hole · Orizaba',
          pinata:   'Cholula · Popocatépetl · Fiesta',
          exam:     'Salón de Clases · Orizaba',
          obsidian: 'Pico de Orizaba · Citlaltépetl',
          gancho:   'Orizaba · La Casa del Abuelo'
        },
        dinos: {
          rex:       { name: 'AcademicRex',     tag: '×2–×4 Combo', ability: 'Golden Streak — Faster ×2–×4 star combos with golden aura.' },
          ptero:     { name: 'Dr. Pterodactyl', tag: 'Smooth Glide', ability: 'Smooth Glide — Hold jump while falling to glide cleanly.' },
          biblio:    { name: 'Bibliosaurus',    tag: 'Star Magnet',  ability: 'Star Magnet — Visible aqua aura pulls nearby stars.' },
          glosa:     { name: 'Glosatops',       tag: 'Gloss Shield', ability: 'Gloss Shield — Starts with a bubble shield (recharges every 15 ★).' },
          narraptor: { name: 'Narraptor',       tag: 'Fast Agility', ability: 'Narrative Agility — Tiny hands, sickle claws & snappy jumps.' }
        },
        trivia: [
          { q: 'Which Pokémon is TuMaestra_’s favorite?', opts: ['Charmander', 'Mudkip', 'Chikorita', 'Gengar'], ans: 1 },
          { q: 'Under what pen name does the Literary Wing publish?', opts: ['M. Guzmán', 'Miss Fernanda', 'S. Samuels', 'R. Rodríguez'], ans: 2 },
          { q: 'What is the title of the published fantasy novel?', opts: ['Arcángel', 'Códice Sur', 'El cielo del alba', 'Niebla'], ans: 0 },
          { q: 'What are the names of @tumaestra_’s two stream dogs?', opts: ['Marta & Patricia', 'Mía & Kira', 'Laia & Firulais', 'Hana & Matilda'], ans: 3 },
          { q: 'Where was María Fernanda born?', opts: ['Orizaba, Veracruz', 'Guadalajara, Jalisco', 'Mérida, Yucatán', 'Monterrey, Nuevo León'], ans: 0 },
          { q: 'In which city did María Fernanda grow up?', opts: ['Oaxaca', 'Puebla', 'Querétaro', 'León'], ans: 1 },
          { q: 'Which country does María Fernanda currently live in?', opts: ['Spain', 'Chile', 'Canada', 'Japan'], ans: 2 },
          { q: 'Which motto accompanies her gaming & digital culture community?', opts: ['Game First.', 'Press Start.', 'Play Brown. Play Loud.', 'Neon Dawn.'], ans: 2 },
          { q: 'Where is María Fernanda currently studying?', opts: ['University of British Columbia', 'University of Toronto', 'Universidad de las Américas Puebla', 'Universidad de Salamanca'], ans: 1 }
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
        eyebrow: 'Universo Interactivo · 7 Modos · Soundtracks Originales',
        title: 'Academic Rex Arcade',
        modeHorizonTitle: 'Fuga del Horizonte',
        modeHorizonSub: 'Runner · Escapa del hoyo negro',
        modeShooterTitle: '¡Salva el Semestre!',
        modeShooterSub: 'Shooter Espacial · Naves Dino',
        modeOrbitalTitle: 'Corredor Orbital',
        modeOrbitalSub: '360° De cabeza · Vectores Orizaba',
        modePinataTitle: 'Rompe la Piñata',
        modePinataSub: 'Plaza Orizaba · 3 Capas · Menor Tiempo',
        modeExamTitle: 'Examen Relámpago',
        modeExamSub: 'Ajolote Profe · Memoria · 3 ♥',
        modeObsidianTitle: 'Escudo de Obsidiana',
        modeObsidianSub: 'Dinos vs. Meteoritos · Parry y Vida',
        modeGanchoTitle: 'La Garra del Abuelo',
        modeGanchoSub: 'Túneles de Orizaba · Reliquias',
        pauseKicker: 'Pausa',
        pauseTitle: 'Respira tantito',
        pauseSub: 'Presiona P o dale Seguir para continuar',
        resumeBtn: 'Seguir ▸',
        restartBtn: 'Reiniciar ↻',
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
        hallFootnote: 'Supera cualquier récord para subir al marcador global.',
        legendTitle: '✦ Guía Visual · Ítems Auto',
        legendAutoPill: 'ÍTEMS AUTO',
        footerCredit: '© 2027 María F. Guzmán · Academic Rex Arcade',
        footerContact: 'Contacto',
        nickPlaceholder: 'Tu apodo...',
        previewLabels: {
          horizon:  'VISTA PREVIA · 01 FUGA DEL HORIZONTE',
          shooter:  'VISTA PREVIA · 02 ¡SALVA EL SEMESTRE! (ESPACIO)',
          orbital:  'VISTA PREVIA · 03 CORREDOR ORBITAL (360°)',
          pinata:   'VISTA PREVIA · 04 ROMPE LA PIÑATA (ORIZABA)',
          exam:     'VISTA PREVIA · 05 EXAMEN RELÁMPAGO (3 ♥)',
          obsidian: 'VISTA PREVIA · 06 ESCUDO DE OBSIDIANA (VOLCÁN)',
          gancho:   'VISTA PREVIA · 07 LA GARRA DEL ABUELO (ORIZABA)'
        },
        trackNames: {
          horizon:  '♪ The Perfect Run',
          shooter:  '♪ Tactical Overdrive',
          orbital:  '♪ Gravity Defied',
          pinata:   '♪ Plaza at High Noon',
          exam:     '♪ Golden Hour Lessons',
          obsidian: '♪ Beneath the Falling Sky',
          gancho:   '♪ Marimba · La Garra del Abuelo'
        },
        guides: {
          horizon: {
            avoid: 'Salta obstáculos rojos: libros, tren Chipi Shipi, Quetzalcóatl y FECHA LÍMITE',
            collect: 'Agarra Estrellas (★) y Piñatas — ¡todos los ítems son AUTOMÁTICOS!',
            trick: 'Espacio/↑ o Toca para saltar · ↓ para bajar rápido'
          },
          shooter: {
            avoid: 'Esquiva enemigos rojos: 5.0, FECHA LÍMITE, Reporte y Jefes',
            collect: 'Agarra Estrellas, Corazones y Piñatas — ¡ítems AUTOMÁTICOS!',
            trick: '← → / A D / Arrastrar para pilotear tu Nave Dino'
          },
          orbital: {
            avoid: '¡1 VIDA! Salta antojitos y monumentos (mira la Guía Visual →)',
            collect: 'Agarra Estrellas y Piñatas flotantes — ¡ítems AUTOMÁTICOS!',
            trick: 'Hoyo negro más grande y terreno amplio · ¡ojo con Baja Gravedad!'
          },
          pinata: {
            avoid: '¡Ojo con el Ajolote jalando la cuerda! No pegues cuando la sube',
            collect: 'Persigue (← →), ¡BRINCA (↑) para alcanzarla y rompe 3 capas!',
            trick: '¡Pegar en el aire da daño EXTRA (+6)! · Espacio/Clic pega'
          },
          exam: {
            avoid: '¡3 Corazones! Observa al Ajolote Profe señalar las flechas',
            collect: 'Repite las flechas una por una para sacar 10 / A+',
            trick: 'Usa flechas del teclado, WASD o el D-Pad de abajo'
          },
          obsidian: {
            avoid: '¡Caen meteoritos del Pico de Orizaba! Sin escudo bajan mucha vida',
            collect: 'Mantener el escudo drena poquita vida — ¡actívalo justo a tiempo!',
            trick: 'Endurece al impacto = ¡PARRY PERFECTO! (+Vida y Combo)'
          },
          gancho: {
            avoid: '¡Evita las cucarachas (-22s a -30s)!',
            collect: 'Saca las 6 reliquias del abuelo + Tamal Jarocho (+10s), Relojes (+8s) y Nieves (+5s)',
            trick: 'Un toque / Espacio / Clic lanza el gancho · ¡junta las 6 para abrir La Parroquia!'
          }
        },
        goKicker: {
          horizon:  '¡Te tragó el Horizonte de Eventos!',
          shooter:  '¡Se fue el semestre!',
          orbital:  '¡Te tragó el abismo cósmico!',
          pinata:   '¡Piñata rota!',
          exam:     '¡Fin de la clase · Examen terminado!',
          obsidian: '¡La lluvia de meteoritos te venció!',
          gancho:   '¡Se acabó el tiempo en Orizaba!'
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
        worlds: {
          shooter:  'Espacio Profundo',
          orbital:  'Hoyo Negro Cósmico · Orizaba',
          pinata:   'Cholula · Popocatépetl · Fiesta',
          exam:     'Salón de Clases · Orizaba',
          obsidian: 'Pico de Orizaba · Citlaltépetl',
          gancho:   'Orizaba · La Casa del Abuelo'
        },
        dinos: {
          rex:       { name: 'AcademicRex',     tag: 'Combo ×2–×4', ability: 'Racha dorada — Sube más rápido el combo ×2–×4 con aura dorada.' },
          ptero:     { name: 'Dr. Pterodáctilo', tag: 'Planeo suave', ability: 'Planeo suave — Sostén salto al caer para planear con estela índigo.' },
          biblio:    { name: 'Bibliosaurio',    tag: 'Imán ★',       ability: 'Imán de estrellas — Aro aguamarina visible que jala estrellas.' },
          glosa:     { name: 'Glosatops',       tag: 'Escudo',       ability: 'Escudo de glosa — Empieza con burbuja protectora (recarga cada 15 ★).' },
          narraptor: { name: 'Narraptor',       tag: 'Agilidad',     ability: 'Agilidad narrativa — Manitas chiquitas, doble garra y saltos ágiles.' }
        },
        trivia: [
          { q: '¿Cuál es el Pokémon favorito de TuMaestra_?', opts: ['Charmander', 'Mudkip', 'Chikorita', 'Gengar'], ans: 1 },
          { q: '¿Con qué seudónimo firma en Literary Wing?', opts: ['M. Guzmán', 'Miss Fernanda', 'S. Samuels', 'R. Rodríguez'], ans: 2 },
          { q: '¿Cómo se llama su novela publicada de fantasía?', opts: ['Arcángel', 'Códice Sur', 'El cielo del alba', 'Niebla'], ans: 0 },
          { q: '¿Cómo se llaman las dos perritas de @tumaestra_ en el stream?', opts: ['Marta y Patricia', 'Mía y Kira', 'Laia y Firulais', 'Hana y Matilda'], ans: 3 },
          { q: '¿Dónde nació María Fernanda?', opts: ['Orizaba, Veracruz', 'Guadalajara, Jalisco', 'Mérida, Yucatán', 'Monterrey, Nuevo León'], ans: 0 },
          { q: '¿En qué ciudad creció María Fernanda?', opts: ['Oaxaca', 'Puebla', 'Querétaro', 'León'], ans: 1 },
          { q: '¿En qué país vive actualmente María Fernanda?', opts: ['España', 'Chile', 'Canadá', 'Japón'], ans: 2 },
          { q: '¿Qué lema acompaña su comunidad gamer y de cultura digital?', opts: ['Game First.', 'Press Start.', 'Play Brown. Play Loud.', 'Neon Dawn.'], ans: 2 },
          { q: '¿Dónde estudia actualmente María Fernanda?', opts: ['University of British Columbia', 'University of Toronto', 'Universidad de las Américas Puebla', 'Universidad de Salamanca'], ans: 1 }
        ],
        discoveries: [
          { text: 'Capítulo próximo «Latinas in the Line of Fire» en Coded Latinx (University of Arizona Press).', url: 'research.html#publications', cta: 'Ver publicaciones →' },
          { text: 'Arcángel nació cuando S. Samuels tenía diez años y creció hasta ser una saga de cinco libros.', url: 'literary.html#saga', cta: 'Ir a Literary Wing →' },
          { text: '«Play Brown. Play Loud.» — Empezó haciendo streaming con Call of Duty Mobile y Genshin Impact.', url: 'digital.html#gaming-streaming', cta: 'Ir a Digital Hub →' }
        ]
      }
    };

    /* ---------------------------------------------------------------------
       DEDICATED 6-TRACK SMOOTH CROSSFADE AUDIO ENGINE (NO site ambient audio!)
       --------------------------------------------------------------------- */
    const ArcadeSound = (() => {
      const TRACK_URLS = {
        horizon:  'assets/arcade-horizon.m4a',
        shooter:  'assets/arcade-shooter.m4a',
        orbital:  'assets/arcade-orbital.m4a',
        pinata:   'assets/arcade-pinata.m4a',
        exam:     'assets/arcade-exam.m4a',
        obsidian: 'assets/arcade-obsidian.m4a',
        gancho:   'assets/arcade-gancho.m4a'
      };
      const TARGET_VOL = 0.34;
      const STORAGE_KEY = 'mfg_arcade_audio_v66';
      let audioMode = 'all';
      try {
        const s = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('mfg_arcade_audio_v60');
        if (s === 'all' || s === 'sfx' || s === 'off') audioMode = s;
      } catch {}

      const tracks = {}, fades = {};
      let activeMode = 'horizon', unlocked = false, ac = null;

      function getTrack(m) {
        if (!tracks[m] && TRACK_URLS[m]) {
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
        MODES.forEach(k => { if (k !== m && tracks[k]) fadeTrack(k, 0, 340, true); });
        if (audioMode !== 'all') { if (tracks[m]) fadeTrack(m, 0, 260, true); return; }
        const a = getTrack(m);
        if (!a) return;
        const p = a.play();
        if (p && p.then) {
          p.then(() => { unlocked = true; if (audioMode === 'all' && activeMode === m) fadeTrack(m, TARGET_VOL, 640, false); }).catch(() => {});
        } else {
          fadeTrack(m, TARGET_VOL, 640, false);
        }
      }

      function setAudioMode(next) {
        if (next !== 'all' && next !== 'sfx' && next !== 'off') next = 'all';
        audioMode = next;
        try { localStorage.setItem(STORAGE_KEY, audioMode); } catch {}
        if (audioMode === 'all') playModeTrack(activeMode);
        else MODES.forEach(k => { if (tracks[k]) fadeTrack(k, 0, 300, true); });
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
        const p = 1 + Math.min(comboLvl - 1, 4) * 0.10;
        if (kind === 'jump')        { tone(310, 620, 0.10, 0.075, 'triangle'); }
        else if (kind === 'slam')   { tone(280, 110, 0.09, 0.065, 'sine'); }
        else if (kind === 'star')   { tone(784 * p, 1046 * p, 0.08, 0.065, 'sine'); tone(1046 * p, 1318 * p, 0.10, 0.055, 'triangle', 0.045); }
        else if (kind === 'pinata') { [523, 659, 784, 1046].forEach((f, i) => tone(f, f * 1.05, 0.11, 0.065, 'triangle', i * 0.04)); }
        else if (kind === 'whack')  { tone(240, 110, 0.09, 0.085, 'triangle'); tone(480, 680, 0.07, 0.055, 'sine', 0.02); }
        else if (kind === 'crit')   { tone(523, 880, 0.11, 0.085, 'triangle'); tone(784, 1318, 0.14, 0.075, 'sine', 0.04); }
        else if (kind === 'whiff')  { tone(320, 180, 0.12, 0.050, 'sine'); }
        else if (kind === 'parry')  { tone(880 * p, 1320 * p, 0.10, 0.085, 'sine'); tone(1320 * p, 1760 * p, 0.16, 0.075, 'triangle', 0.035); }
        else if (kind === 'harden') { tone(190, 290, 0.07, 0.055, 'triangle'); }
        else if (kind === 'dir_up')    { tone(523.25, 587.33, 0.12, 0.07, 'sine'); }
        else if (kind === 'dir_right') { tone(659.25, 698.46, 0.12, 0.07, 'sine'); }
        else if (kind === 'dir_down')  { tone(783.99, 880.00, 0.12, 0.07, 'sine'); }
        else if (kind === 'dir_left')  { tone(987.77, 1046.5, 0.12, 0.07, 'sine'); }
        else if (kind === 'gentleNo')  { tone(340, 260, 0.18, 0.055, 'sine'); }
        else if (kind === 'item')   { tone(440, 880, 0.14, 0.075, 'triangle'); tone(660, 1320, 0.16, 0.06, 'sine', 0.06); }
        else if (kind === 'pew')    { tone(920, 460, 0.055, 0.026, 'triangle'); }
        else if (kind === 'hit')    { tone(190, 85, 0.12, 0.082, 'sawtooth'); }
        else if (kind === 'bonk')   { tone(480, 140, 0.16, 0.085, 'triangle'); }
        else if (kind === 'shield') { tone(820, 260, 0.20, 0.075, 'triangle'); }
        else if (kind === 'overtake') { tone(587, 587, 0.09, 0.065, 'triangle', 0); tone(784, 784, 0.10, 0.065, 'triangle', 0.08); tone(1174, 1174, 0.24, 0.075, 'sine', 0.16); }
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
      orbital: [
        { id: 'o1', name: 'TuMaestra', score: 1580, dino: 'ptero' },
        { id: 'o2', name: 'S.Samuels', score: 1120, dino: 'rex' },
        { id: 'o3', name: 'Matilda',   score: 760,  dino: 'narraptor' },
        { id: 'o4', name: 'Hana',      score: 480,  dino: 'glosa' },
        { id: 'o5', name: 'Zuli',      score: 290,  dino: 'biblio' }
      ],
      pinata: [
        { id: 'p1', name: 'TuMaestra', score: 2950, dino: 'rex',       timeSec: 11.2 },
        { id: 'p2', name: 'S.Samuels', score: 2540, dino: 'narraptor', timeSec: 14.8 },
        { id: 'p3', name: 'Matilda',   score: 2180, dino: 'glosa',     timeSec: 18.4 },
        { id: 'p4', name: 'Hana',      score: 1820, dino: 'ptero',     timeSec: 22.1 },
        { id: 'p5', name: 'Zuli',      score: 1450, dino: 'biblio',    timeSec: 26.0 }
      ],
      exam: [
        { id: 'e1', name: 'TuMaestra', score: 1920, dino: 'biblio' },
        { id: 'e2', name: 'S.Samuels', score: 1410, dino: 'rex' },
        { id: 'e3', name: 'Matilda',   score: 960,  dino: 'ptero' },
        { id: 'e4', name: 'Hana',      score: 650,  dino: 'glosa' },
        { id: 'e5', name: 'Zuli',      score: 420,  dino: 'narraptor' }
      ],
      obsidian: [
        { id: 'ob1', name: 'TuMaestra', score: 2150, dino: 'glosa' },
        { id: 'ob2', name: 'S.Samuels', score: 1580, dino: 'rex' },
        { id: 'ob3', name: 'Matilda',   score: 1090, dino: 'narraptor' },
        { id: 'ob4', name: 'Hana',      score: 720,  dino: 'biblio' },
        { id: 'ob5', name: 'Zuli',      score: 460,  dino: 'ptero' }
      ],
      gancho: [
        { id: 'gn1', name: 'TuMaestra', score: 2450, dino: 'rex' },
        { id: 'gn2', name: 'S.Samuels', score: 1820, dino: 'narraptor' },
        { id: 'gn3', name: 'Matilda',   score: 1290, dino: 'biblio' },
        { id: 'gn4', name: 'Hana',      score: 860,  dino: 'glosa' },
        { id: 'gn5', name: 'Zuli',      score: 520,  dino: 'ptero' }
      ]
    };

    let lang = 'es';
    try {
      const sl = localStorage.getItem('mfg_lang');
      lang = sl === 'en' ? 'en' : (sl === 'es' ? 'es' : (document.documentElement.lang === 'es' ? 'es' : 'en'));
    } catch {}
    let mode = 'horizon', diff = 'medium', selectedDino = 'rex';
    try { const sd = localStorage.getItem('mfg_rex_dino'); if (sd && DINO_IDS.includes(sd)) selectedDino = sd; } catch {}

    let scoresByMode = {};
    MODES.forEach(m => { scoresByMode[m] = SEED_SCORES[m].slice(); });
    let storageKind = 'local';

    function loadLocal(m) {
      try {
        const raw = localStorage.getItem(`mfg_rex_lb_v66_${m}`) || localStorage.getItem(`mfg_rex_lb_v60_${m}`);
        if (raw) { const p = JSON.parse(raw); if (Array.isArray(p) && p.length) return p.slice(0, 10); }
      } catch {}
      return (SEED_SCORES[m] || []).map(x => ({ ...x }));
    }
    function saveLocal(m, list) { try { localStorage.setItem(`mfg_rex_lb_v66_${m}`, JSON.stringify(list.slice(0, 10))); } catch {} }

    async function fetchLB(m) {
      scoresByMode[m] = loadLocal(m);
      renderLB();
      try {
        const res = await fetch(`/api/scores?mode=${encodeURIComponent(m)}`, { cache: 'no-store' });
        const data = await res.json();
        if (res.ok && data && data.ok && data.storage === 'global') {
          storageKind = 'global';
          const serverList = Array.isArray(data.scores) ? data.scores : [];
          const localList = loadLocal(m).filter(x => String(x.id || '').startsWith('loc-'));
          const merged = serverList.concat(localList);
          merged.sort((a, b) => (b.score - a.score) || ((a.ts || 0) - (b.ts || 0)));
          const dedup = [];
          const seen = new Set();
          for (const item of merged) {
            const key = `${item.name}|${item.score}|${item.dino}`;
            if (seen.has(key)) continue;
            seen.add(key);
            dedup.push(item);
          }
          scoresByMode[m] = dedup.length ? dedup.slice(0, 10) : SEED_SCORES[m].slice();
          saveLocal(m, scoresByMode[m]);
          renderLB();
        }
      } catch {}
      const pill = document.getElementById('hall-storage-pill');
      if (pill) pill.textContent = storageKind === 'global' ? 'Global' : 'Local';
    }

    async function submitScore(m, name, sc, dino, world, durationMs, extraTimeSec = null) {
      const payload = { mode: m, name, score: sc, dino, world, durationMs };
      if (extraTimeSec !== null) payload.timeSec = extraTimeSec;
      try {
        const res = await fetch('/api/scores', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (res.ok && data && data.ok && data.storage === 'global') {
          storageKind = 'global';
          scoresByMode[m] = (data.scores && data.scores.length) ? data.scores : [];
          saveLocal(m, scoresByMode[m]);
          renderLB();
          return { ok: true, global: true, rank: data.rank };
        }
      } catch {}
      const entry = { id: 'loc-' + Date.now().toString(36), name, score: sc, dino, world, ts: Date.now() };
      if (extraTimeSec !== null) entry.timeSec = extraTimeSec;
      const list = (scoresByMode[m] || loadLocal(m)).slice();
      list.push(entry); list.sort((a, b) => b.score - a.score);
      const top10 = list.slice(0, 10);
      scoresByMode[m] = top10; saveLocal(m, top10); renderLB();
      return { ok: true, global: false, rank: top10.findIndex(x => x.id === entry.id) + 1 };
    }

    // DOM References
    const canvas = document.getElementById('game-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const itemBoxEl = document.getElementById('mk-item-box');
    const itemBoxCanvas = document.getElementById('item-box-canvas');
    const itemBoxCtx = itemBoxCanvas ? itemBoxCanvas.getContext('2d') : null;
    const itemBoxCaption = document.getElementById('mk-item-caption');
    const arenaFrame = document.getElementById('arena-frame');
    const modeTabs = {
      horizon:  document.getElementById('tab-horizon'),
      shooter:  document.getElementById('tab-shooter'),
      orbital:  document.getElementById('tab-orbital'),
      pinata:   document.getElementById('tab-pinata'),
      exam:     document.getElementById('tab-exam'),
      obsidian: document.getElementById('tab-obsidian'),
      gancho:   document.getElementById('tab-gancho')
    };
    const pauseBtn = document.getElementById('btn-pause');
    const pauseOverlay = document.getElementById('pause-overlay');
    const controlsCheat = document.getElementById('controls-cheat');
    const dinoStrip = document.getElementById('dino-strip');
    const dinoAbilityBar = document.getElementById('dino-ability-bar');
    const diffPills = document.getElementById('diff-pills');
    const hudWorld = document.getElementById('hud-world');
    const hudHearts = document.getElementById('hud-hearts');
    const hudRival = document.getElementById('hud-rival');
    const hudTrack = document.getElementById('hud-track');
    const hudFever = document.getElementById('hud-fever');
    const hudAxolotl = document.getElementById('hud-axolotl');
    const hudGravity = document.getElementById('hud-gravity');
    const hudShield = document.getElementById('hud-shield');
    const hudCombo = document.getElementById('hud-combo');
    const hudBest = document.getElementById('hud-best');
    const hudScore = document.getElementById('hud-score');
    const hudScoreWrap = document.getElementById('hud-score-wrap');
    const startOverlay = document.getElementById('start-overlay');
    const gameoverOverlay = document.getElementById('gameover-overlay');
    const touchControls = document.getElementById('touch-controls');
    const touchLeft = document.getElementById('touch-left');
    const touchJump = document.getElementById('touch-jump');
    const touchItem = document.getElementById('touch-item');
    const touchRight = document.getElementById('touch-right');
    const touchAction = document.getElementById('touch-action');
    const touchDpad = document.getElementById('touch-dpad');
    const audioBtn = document.getElementById('arcade-audio-btn');
    const fsBtn = document.getElementById('btn-fullscreen');

    // Existing intact external assets
    const bhImg = new Image(); bhImg.src = 'assets/black-hole.png'; let bhLoaded = false; bhImg.onload = () => { bhLoaded = true; };
    const matildaImg = new Image(); matildaImg.src = 'assets/digital/matilda-fly.png'; let matildaLoaded = false; matildaImg.onload = () => { matildaLoaded = true; };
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

    const refreshFsLayout = () => { resize(); syncTouchButtons(); };
    fsBtn.addEventListener('click', () => {
      if (document.fullscreenElement === arenaFrame) document.exitFullscreen().catch(() => {});
      else if (arenaFrame.requestFullscreen) arenaFrame.requestFullscreen().catch(() => { arenaFrame.classList.toggle('is-expanded'); refreshFsLayout(); });
      else { arenaFrame.classList.toggle('is-expanded'); refreshFsLayout(); }
      setTimeout(refreshFsLayout, 120);
    });
    document.addEventListener('fullscreenchange', () => setTimeout(refreshFsLayout, 80));
    window.addEventListener('orientationchange', () => setTimeout(refreshFsLayout, 180));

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
          hudShield.classList.toggle('is-hidden', !shield || (mode !== 'horizon' && mode !== 'shooter'));
          renderDinos(); ArcadeSound.unlockAndEnsure(); ArcadeSound.sfx('select');
        });
      });
      dinoAbilityBar.textContent = `✦ ${dict[selectedDino].ability}`;
    }

    function renderLB() {
      const list = scoresByMode[mode] || [], d = GCOPY[lang];
      const titleMap = {
        horizon:  d.modeHorizonTitle,
        shooter:  d.modeShooterTitle,
        orbital:  d.modeOrbitalTitle,
        pinata:   d.modePinataTitle,
        exam:     d.modeExamTitle,
        obsidian: d.modeObsidianTitle,
        gancho:   d.modeGanchoTitle
      };
      document.getElementById('hall-title').textContent = titleMap[mode];
      document.getElementById('hall-list').innerHTML = list.slice(0, 10).map((it, idx) => {
        const scTxt = (mode === 'pinata' && it.timeSec) ? `${it.timeSec}s · ${Math.floor(it.score)}` : `${Math.floor(it.score)}`;
        return `
        <li class="hall-row ${idx === 0 ? 'is-top1' : ''}">
          <span class="hall-rank">${idx === 0 ? '♛' : idx + 1}</span>
          <span class="hall-dino-ico">${ART.dinoSvg(it.dino || 'rex')}</span>
          <span class="hall-name">${String(it.name || 'Anon').replace(/[<>&]/g, '')}</span>
          <span class="hall-score">${scTxt}</span>
        </li>`;
      }).join('');
      hudBest.textContent = `HI ${String(list.length ? Math.floor(list[0].score) : 0).padStart(4, '0')}`;
      const pill = document.getElementById('hall-storage-pill');
      if (pill) pill.textContent = storageKind === 'global' ? 'Global' : 'Local';
    }

    function updateNextRivalHud() {
      if (mode === 'pinata') { hudRival.textContent = ''; return; }
      const list = (scoresByMode[mode] || []).slice().sort((a, b) => a.score - b.score);
      const next = list.find(x => x.score > score);
      if (next) {
        const desc = (scoresByMode[mode] || []).slice().sort((a, b) => b.score - a.score);
        hudRival.textContent = GCOPY[lang].nextRival(desc.findIndex(x => x.id === next.id) + 1, next.name, Math.floor(next.score));
      } else hudRival.textContent = GCOPY[lang].leadingRival;
    }

    function syncHeartsHud() {
      if ((mode === 'shooter' || mode === 'exam') && (phase === 'playing' || phase === 'paused')) {
        hudHearts.classList.remove('is-hidden');
        const hp = mode === 'shooter' ? sh.hp : ex.hp;
        const maxH = mode === 'exam' ? 3 : Math.max(3, hp);
        let s = '';
        for (let i = 0; i < maxH; i++) s += i < hp ? '♥' : '♡';
        hudHearts.textContent = s;
      } else {
        hudHearts.classList.add('is-hidden');
      }
    }

    function renderCheatSheet() {
      const isEs = lang === 'es';
      let html = '';
      if (mode === 'horizon' || mode === 'orbital') {
        html = `<span class="ctrl-pair"><kbd class="kc kc-wide">${isEs ? 'ESP' : 'SPC'}</kbd>/<kbd class="kc">↑</kbd> ${isEs ? 'Saltar' : 'Jump'}</span>`
             + `<span class="ctrl-pair"><kbd class="kc">↓</kbd> ${isEs ? 'Bajar' : 'Drop'}</span>`
             + `<span class="ctrl-pair">★ ${isEs ? 'Ítems Auto' : 'Auto Items'}</span>`
             + `<span class="ctrl-pair"><kbd class="kc kc-accent">P</kbd> ${isEs ? 'Pausa' : 'Pause'}</span>`;
      } else if (mode === 'shooter') {
        html = `<span class="ctrl-pair"><kbd class="kc">←</kbd><kbd class="kc">→</kbd> ${isEs ? 'Mover' : 'Move'}</span>`
             + `<span class="ctrl-pair">★ ${isEs ? 'Ítems Auto' : 'Auto Items'}</span>`
             + `<span class="ctrl-pair"><kbd class="kc kc-accent">P</kbd> ${isEs ? 'Pausa' : 'Pause'}</span>`;
      } else if (mode === 'pinata') {
        html = `<span class="ctrl-pair"><kbd class="kc">←</kbd><kbd class="kc">→</kbd> ${isEs ? 'Mover' : 'Move'}</span>`
             + `<span class="ctrl-pair"><kbd class="kc">↑</kbd> ${isEs ? 'Saltar' : 'Jump'}</span>`
             + `<span class="ctrl-pair"><kbd class="kc kc-wide">${isEs ? 'ESP' : 'SPC'}</kbd>/<kbd class="kc">CLIC</kbd> ${isEs ? '¡Pegar!' : 'Swing!'}</span>`
             + `<span class="ctrl-pair"><kbd class="kc kc-accent">P</kbd> ${isEs ? 'Pausa' : 'Pause'}</span>`;
      } else if (mode === 'exam') {
        html = `<span class="ctrl-pair"><kbd class="kc">↑</kbd><kbd class="kc">↓</kbd><kbd class="kc">←</kbd><kbd class="kc">→</kbd> / <kbd class="kc">WASD</kbd> ${isEs ? 'Responder' : 'Answer'}</span>`
             + `<span class="ctrl-pair"><kbd class="kc kc-accent">P</kbd> ${isEs ? 'Pausa' : 'Pause'}</span>`;
      } else if (mode === 'obsidian') {
        html = `<span class="ctrl-pair"><kbd class="kc kc-wide">${isEs ? 'ESP' : 'SPC'}</kbd>/<kbd class="kc">CLIC</kbd> ${isEs ? 'Mantener Escudo' : 'Hold Shield'}</span>`
             + `<span class="ctrl-pair"><kbd class="kc kc-accent">P</kbd> ${isEs ? 'Pausa' : 'Pause'}</span>`;
      } else {
        html = `<span class="ctrl-pair"><kbd class="kc kc-wide">${isEs ? 'ESP' : 'SPC'}</kbd>/<kbd class="kc">↓</kbd>/<kbd class="kc">CLIC</kbd> ${isEs ? 'Lanzar Gancho' : 'Launch Hook'}</span>`
             + `<span class="ctrl-pair"><kbd class="kc kc-accent">P</kbd> ${isEs ? 'Pausa' : 'Pause'}</span>`;
      }
      if (controlsCheat) controlsCheat.innerHTML = html;
      const hintEl = document.getElementById('ov-controls-hint');
      if (hintEl) hintEl.innerHTML = html;
    }

    function renderLegend() {
      const grabGrid = document.getElementById('legend-grab-grid');
      const avoidGrid = document.getElementById('legend-avoid-grid');
      const grabLbl = document.getElementById('legend-grab-lbl');
      const avoidLbl = document.getElementById('legend-avoid-lbl');
      if (!grabGrid || !avoidGrid) return;
      const isEs = lang === 'es';

      const specs = {
        orbital: {
          gLbl: isEs ? '✅ AGARRA (Ítem automático)' : '✅ GRAB (Auto-activates!)',
          aLbl: isEs ? '⚠️ BRINCA (Obstáculos)' : '⚠️ JUMP (Obstacles)',
          grab: [
            { label: isEs ? 'Estrella ★' : 'Star ★', draw: (c) => ART.drawStar(c, 44, 36, 0, 1.55) },
            { label: isEs ? 'Piñata Auto' : 'Auto Piñata', draw: (c) => ART.drawPinata(c, 44, 38, 0, 1.15) },
            { label: isEs ? 'Cobija/Bono' : 'Auto Buff', draw: (c) => ART.drawMexItem(c, 'cobija', 44, 38, 1.35) }
          ],
          avoid: [
            { label: 'Pambazo', draw: (c) => ART.drawOrizabaVector(c, 'pambazo', 44, 62, 0, { scale: 1.25, dangerBase: true }) },
            { label: 'Gordita', draw: (c) => ART.drawOrizabaVector(c, 'gordita', 44, 60, 0, { scale: 1.25, dangerBase: true }) },
            { label: 'Garnacha', draw: (c) => ART.drawOrizabaVector(c, 'garnacha', 44, 60, 0, { scale: 1.25, dangerBase: true }) },
            { label: 'Calaverita', draw: (c) => ART.drawOrizabaVector(c, 'calaverita', 44, 62, 0, { scale: 1.25, dangerBase: true }) },
            { label: 'Chileatole', draw: (c) => ART.drawOrizabaVector(c, 'chileatole', 44, 64, 0, { scale: 1.18, dangerBase: true }) },
            { label: 'Palacio', draw: (c) => ART.drawOrizabaVector(c, 'palacio_hierro', 44, 64, 0, { scale: 1.05, dangerBase: true }) }
          ]
        },
        horizon: {
          gLbl: isEs ? '✅ AGARRA (Ítem automático)' : '✅ GRAB (Auto-activates!)',
          aLbl: isEs ? '⚠️ BRINCA / AGACHA' : '⚠️ JUMP / DUCK',
          grab: [
            { label: isEs ? 'Estrella ★' : 'Star ★', draw: (c) => ART.drawStar(c, 44, 36, 0, 1.55) },
            { label: isEs ? 'Piñata Auto' : 'Auto Piñata', draw: (c) => ART.drawPinata(c, 44, 38, 0, 1.15) },
            { label: 'Ajolote', draw: (c) => ART.drawAxolotl(c, 44, 38, 0, 1.15) }
          ],
          avoid: [
            { label: isEs ? 'Libros' : 'Books', draw: (c) => ART.drawObstacle(c, 'books', 44, 62, 0, { scale: 1.15, lang, dangerBase: true }) },
            { label: 'Quetzalcóatl', draw: (c) => ART.drawObstacle(c, 'quetzal', 44, 62, 0, { scale: 1.05, lang, dangerBase: true }) },
            { label: isEs ? 'Fecha Límite' : 'Due Date', draw: (c) => ART.drawObstacle(c, 'duedate', 44, 60, 0, { scale: 0.95, lang, dangerBase: true }) },
            { label: 'Chipi Shipi', draw: (c) => ART.drawObstacle(c, 'chipi_shipi', 44, 60, 0, { scale: 0.72, lang, dangerBase: true }) }
          ]
        },
        shooter: {
          gLbl: isEs ? '✅ AGARRA (Ítem automático)' : '✅ GRAB (Auto-activates!)',
          aLbl: isEs ? '⚠️ DISPARA / ESQUIVA' : '⚠️ SHOOT / DODGE',
          grab: [
            { label: isEs ? 'Estrella ★' : 'Star ★', draw: (c) => ART.drawStar(c, 44, 36, 0, 1.55) },
            { label: isEs ? 'Piñata Auto' : 'Auto Piñata', draw: (c) => ART.drawPinata(c, 44, 38, 0, 1.15) },
            { label: isEs ? 'Vida ♥' : 'Life ♥', draw: (c) => { c.font = 'bold 34px sans-serif'; c.fillStyle = '#fb7185'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('♥', 44, 38); } }
          ],
          avoid: [
            { label: '5.0', draw: (c) => ART.drawObstacle(c, 'exam5', 44, 60, 0, { scale: 1.0, lang, hostile: true }) },
            { label: isEs ? 'Reporte' : 'Report', draw: (c) => ART.drawObstacle(c, 'reporte', 44, 60, 0, { scale: 0.95, lang, hostile: true }) },
            { label: isEs ? 'Fecha Límite' : 'Due Date', draw: (c) => ART.drawObstacle(c, 'duedate', 44, 60, 0, { scale: 0.95, lang, hostile: true }) }
          ]
        },
        pinata: {
          gLbl: isEs ? '✅ PERSIGUE Y PEGA' : '✅ CHASE & SMASH',
          aLbl: isEs ? '⚠️ OJO CON EL AJOLOTE' : '⚠️ WATCH THE AXOLOTL',
          grab: [
            { label: isEs ? '1· Crepé' : '1· Crepe', draw: (c) => ART.drawBreakablePinata(c, 44, 2, 44, 40, 0, 3, 0, 0, 0.56) },
            { label: isEs ? '2· Cartón' : '2· Cardbd', draw: (c) => ART.drawBreakablePinata(c, 44, 2, 44, 40, 0, 2, 0, 0, 0.56) },
            { label: isEs ? '3· Barro' : '3· Clay', draw: (c) => ART.drawBreakablePinata(c, 44, 2, 44, 40, 0, 1, 0, 0, 0.56) }
          ],
          avoid: [
            { label: isEs ? '¡Jalón!' : 'Rope Pull!', draw: (c) => ART.drawAxolotl(c, 44, 38, 0, 1.2) },
            { label: isEs ? '←↑→ Brinca' : '←↑→ Jump', draw: (c) => { c.font = '800 18px sans-serif'; c.fillStyle = '#62e6f0'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('← ↑ →', 44, 38); } },
            { label: isEs ? 'Crítico ★' : 'Crit ★', draw: (c) => ART.drawStar(c, 44, 36, 0, 1.55) }
          ]
        },
        exam: {
          gLbl: isEs ? '✅ REPITE LAS FLECHAS' : '✅ REPEAT ARROWS',
          aLbl: isEs ? '⚠️ CUIDA TUS 3 VIDAS' : '⚠️ PROTECT 3 HEARTS',
          grab: [
            { label: 'Ajolote', draw: (c) => ART.drawAxolotlTeacher(c, 44, 48, 0, { scale: 0.95 }) },
            { label: isEs ? 'Flechas' : 'Arrows', draw: (c) => { c.font = '800 22px sans-serif'; c.fillStyle = '#fef08a'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('↑→↓←', 44, 38); } },
            { label: '10 / A+', draw: (c) => { c.font = '800 24px sans-serif'; c.fillStyle = '#34d399'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('10★', 44, 38); } }
          ],
          avoid: [
            { label: isEs ? '3 Corazones' : '3 Hearts', draw: (c) => { c.font = 'bold 24px sans-serif'; c.fillStyle = '#fb7185'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('♥♥♥', 44, 38); } }
          ]
        },
        obsidian: {
          gLbl: isEs ? '✅ PARRY JUSTO A TIEMPO' : '✅ PERFECT PARRY TIMING',
          aLbl: isEs ? '⚠️ METEORITOS DEL PICO' : '⚠️ VOLCANO METEORS',
          grab: [
            { label: isEs ? 'Escudo' : 'Shield', draw: (c) => ART.drawObsidianShell(c, 44, 54, 0, 0.8, 0.72) },
            { label: 'Parry +HP', draw: (c) => ART.drawStar(c, 44, 36, 0, 1.55) }
          ],
          avoid: [
            { label: isEs ? 'Normal' : 'Normal', draw: (c) => ART.drawMeteor(c, { x: 44, y: 46, r: 14, kind: 'normal', rot: 0.3 }, 0) },
            { label: isEs ? 'Pesado ×2' : 'Heavy ×2', draw: (c) => ART.drawMeteor(c, { x: 44, y: 46, r: 17, kind: 'heavy', rot: 0.3 }, 0) },
            { label: isEs ? 'Amague' : 'Feint', draw: (c) => ART.drawMeteor(c, { x: 44, y: 46, r: 14, kind: 'feint', rot: 0.3 }, 0) }
          ]
        },
        gancho: {
          gLbl: isEs ? '✅ ENGANCHA (Reliquias + Orizaba)' : '✅ HOOK (Relics + Orizaba)',
          aLbl: isEs ? '⚠️ EVITA BICHOS (-4s)' : '⚠️ AVOID BUGS (-4s)',
          grab: [
            { label: isEs ? 'Casco' : 'Helmet', draw: (c) => ART.drawAbueloRelic(c, 'viking', 44, 40, 0, 0.95) },
            { label: isEs ? 'Cofre ★' : 'Chest ★', draw: (c) => ART.drawAbueloRelic(c, 'chest', 44, 40, 0, 0.95) },
            { label: isEs ? 'Jarocho +10s' : 'Jarocho +10s', draw: (c) => ART.drawAbueloRelic(c, 'tamal_boost', 44, 42, 0, 0.94) },
            { label: isEs ? 'Reloj +8s' : 'Clock +8s', draw: (c) => ART.drawAbueloRelic(c, 'reloj_tiempo', 44, 42, 0, 0.94) },
            { label: isEs ? 'Limón ⏱' : 'Lime ⏱', draw: (c) => ART.drawAbueloRelic(c, 'nieve_limon', 44, 40, 0, 0.95) },
            { label: isEs ? 'Coco 🛡' : 'Coco 🛡', draw: (c) => ART.drawAbueloRelic(c, 'nieve_coco', 44, 40, 0, 0.95) },
            { label: isEs ? 'Gema ★' : 'Gem ★', draw: (c) => ART.drawAbueloRelic(c, 'gem', 44, 40, 0, 1.05) }
          ],
          avoid: [
            { label: isEs ? 'Cucaracha -25s' : 'Roach -25s', draw: (c) => ART.drawAbueloRelic(c, 'bug', 44, 40, 0, 1.05) }
          ]
        }
      };

      const sp = specs[mode] || specs.orbital;
      if (grabLbl) grabLbl.textContent = sp.gLbl;
      if (avoidLbl) avoidLbl.textContent = sp.aLbl;

      function fillGrid(el, list, cls) {
        el.innerHTML = '';
        list.forEach(item => {
          const tile = document.createElement('div');
          tile.className = `legend-tile ${cls}`;
          const cv = document.createElement('canvas');
          cv.width = 88; cv.height = 72;
          const lc = cv.getContext('2d');
          try { item.draw(lc); } catch {}
          const spn = document.createElement('span');
          spn.textContent = item.label;
          tile.appendChild(cv);
          tile.appendChild(spn);
          el.appendChild(tile);
        });
      }

      fillGrid(grabGrid, sp.grab, 'is-grab');
      fillGrid(avoidGrid, sp.avoid, 'is-avoid');
    }

    function syncModeCopy() {
      const d = GCOPY[lang];
      MODES.forEach(m => {
        if (modeTabs[m]) {
          modeTabs[m].classList.toggle('is-active', mode === m);
          modeTabs[m].setAttribute('aria-selected', String(mode === m));
        }
      });
      document.getElementById('mp-preview-label').textContent = d.previewLabels[mode];
      hudTrack.textContent = d.trackNames[mode];
      const g = d.guides[mode];
      document.getElementById('guide-avoid-text').textContent = g.avoid;
      document.getElementById('guide-collect-text').textContent = g.collect;
      document.getElementById('guide-trick-text').textContent = g.trick;
      if (arenaFrame) {
        arenaFrame.classList.toggle('is-orbital-mode', mode === 'orbital'); arenaFrame.classList.toggle('is-gancho-mode', mode === 'gancho');
        resize();
      }
      renderCheatSheet();
      renderLegend();
      hudScoreWrap.style.display = '';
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
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      mode = MODES.includes(next) ? next : 'horizon';
      ArcadeSound.playModeTrack(mode); ArcadeSound.sfx('select');
      resetIdle(); syncModeCopy(); fetchLB(mode);
    }
    MODES.forEach(m => {
      if (modeTabs[m]) modeTabs[m].addEventListener('click', () => setMode(m));
    });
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
    resize(); window.addEventListener('resize', () => { resize(); syncTouchButtons(); });

    /* ---------------------------------------------------------------------
       SHARED STATE
       --------------------------------------------------------------------- */
    let phase = 'idle'; // 'idle' | 'playing' | 'paused' | 'sucking' | 'gameover'
    let score = 0, themeIdx = 0, combo = 1, streak = 0, starsCount = 0;
    let shield = false, invuln = 0, tigerTimer = 0, loteriaTimer = 0, baleroTimer = 0, tripleTimer = 0, turboTimer = 0, axolotlTimer = 0;
    let heldItem = null, rouletteTimer = 0, rouletteShow = null, honorShown = false;
    let runStart = 0, submitted = false, bhPulse = 0, suckAnim = 0, lastPinataTime = null, gameOverLockUntil = 0;
    let particles = [], toasts = [], passedIds = new Set(), screenShake = 0;

    // Mode 01: Event Horizon Escape
    const hz = { x: 0, y: 0, vy: 0, speed: 285, dist: 0, obs: [], items: [], sucked: [], gates: [], nextObs: 460, nextStar: 280, rim: false };
    // Mode 02: Save the Semester!
    const sh = { x: 0, vx: 0, hp: 3, fireCd: 0, axoCd: 0, bullets: [], eBullets: [], enemies: [], pickups: [], boss: null, wave: 1, spawnCd: 1.0, nextBossScore: 300, left: false, right: false, dragX: null };
    // Mode 03: Corredor Orbital (360° Orizaba vectors + wide fair gaps!)
    const ORB_POOL = ['pambazo', 'gordita', 'garnacha', 'picadita', 'chileatole', 'jinicuil', 'coctel', 'concha', 'puerquito', 'pan_muerto', 'calaverita', 'palacio_hierro', 'casa_abuelo', 'bici_tamalera', 'puesto_chileatole', 'tren_chipi'];
    const orb = { ang: 0, h: 0, vh: 0, speed: 1.05, obs: [], items: [], nextStar: 0.9, dist: 0, lowGrav: 0, nextGrav: 8.5, sucking: false, suckT: 0 };
    // Mode 04: Rompe la Piñata (Orizaba Plaza, 3 Layers, Estirón, Fastest Time!)
    const pi = { hp: 140, maxHp: 140, elapsed: 0, swingPhase: 0, driftPhase: 0, swingAmp: 0.78, swingSpeed: 2.35, pullState: 'idle', pullTimer: 2.8, pullLift: 0, swingAnim: 0, swingCd: 0, hitFlash: 0, cheerPulse: 0, candies: [], won: false, winT: 0, playerX: 430, facing: 1, left: false, right: false, dragX: null, hitTargetX: 430, hitTargetY: 220, didConnect: false, streakHits: 0, jumpH: 0, jumpVy: 0, axoHitTimer: 0 };
    // Mode 05: Examen Relámpago de la Maestra (Ajolote Profe + Arrow-by-Arrow Memory!)
    const DIRS = ['up', 'right', 'down', 'left'];
    const DIR_SYM = { up: '↑', right: '→', down: '↓', left: '←' };
    const ex = { hp: 3, round: 1, seq: [], state: 'watch', showIdx: 0, showTimer: 0, inputIdx: 0, activeDir: null, marks: [], mood: 'teach', feedbackTxt: '', feedbackCol: '#ffd87a', feedbackTimer: 0, dinoHop: 0, perfectStreak: 0, roundHadMistake: false };
    // Mode 06: Escudo de Obsidiana (Dino vs. Meteors · Pico de Orizaba · 1B Life-Cost + Parry!)
    const ob = { hp: 100, maxHp: 100, shielding: false, shieldStart: 0, parryFlash: 0, parryCount: 0, blocks: 0, wave: 1, elapsed: 0, meteors: [], spawnCd: 1.1, intensity: 0.25, flash: 0, hurtFlash: 0, pendingQueue: [] };
    // Mode 07: La Garra del Abuelo (Orizaba Pendulum Relics · Family + Toño + Don Juanito + La Parroquia!)
    const GANCHO_KEY_TYPES = ['viking', 'brujula', 'sword', 'rifle', 'cannon', 'chest'];
    const gn = {
      state: 'swing', angle: Math.PI * 0.5, swingDir: 1, len: 24, minLen: 24,
      caught: null, timeLeft: 60, level: 1, items: [], collectedKeys: new Set(),
      totalRelics: 0, cheerPulse: 0, steamBoost: 0, nievePulse: 0, parroquiaGlow: 0,
      turboReel: 0, slowSwing: 0, bugRepel: 0, bugShield: false, levelClearT: 0
    };

    let jumpHeld = false, duckHeld = false, coyote = 0, jumpBuf = 0;

    function addBurst(x, y, col, n = 10) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, s = 55 + Math.random() * 165;
        particles.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 28, life: 0.8 + Math.random() * 0.4, c: col });
      }
    }
    function addToast(txt, x, y, col = '#ffd87a') { toasts.push({ txt, x, y, vy: -34, life: 1.25, col }); }

    function drawItemBox() {
      // v67: ALL items across Horizon, Shooter & Orbital activate 100% AUTOMATICALLY on pickup!
      if (itemBoxEl) itemBoxEl.classList.add('is-hidden');
      if (touchItem) touchItem.classList.add('is-hidden');
    }

    function grantRandomMexItem(x, y) {
      const pools = {
        horizon: ['pambazo', 'gordita', 'garnacha', 'chileatole', 'jinicuil', 'coctel', 'cobija', 'ajolote', 'coco', 'sanjuan', 'elote', 'bolsa', 'tortillas', 'loteria', 'tamal_jarocho', 'tamal_amarillo'],
        shooter: ['pambazo', 'gordita', 'garnacha', 'chileatole', 'coctel', 'ajolote', 'coco', 'elote', 'cobija', 'huarache', 'sanjuan', 'balero', 'bolsa', 'loteria', 'tamal_jarocho'],
        orbital: ['pambazo', 'gordita', 'garnacha', 'chileatole', 'jinicuil', 'cobija', 'sanjuan', 'elote', 'bolsa', 'loteria', 'tamal_jarocho']
      };
      const pool = pools[mode] || pools.horizon;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      ArcadeSound.sfx('pinata');
      addBurst(x, y, '#ec4899', 16);
      // Instant automatic activation — zero manual E/Shift presses needed while jumping or dodging!
      activateMexItem(pick, x, y);
    }

    function activateMexItem(forceId = null, ox = null, oy = null) {
      if (phase !== 'playing') return;
      if (!forceId && rouletteTimer > 0) return;
      const id = forceId || heldItem;
      if (!id || !MEX_ITEMS[id]) return;
      if (!forceId) { heldItem = null; drawItemBox(); }

      const px = ox !== null ? ox : (mode === 'horizon' ? hz.x : (mode === 'shooter' ? sh.x : stageW * 0.5));
      const py = oy !== null ? oy : (mode === 'horizon' ? stageH * 0.78 - hz.y - 24 : stageH * 0.75);
      const label = MEX_ITEMS[id][lang];
      ArcadeSound.sfx('item');

      if (id === 'pambazo') {
        shield = true; hudShield.classList.remove('is-hidden');
        if (mode === 'horizon') hz.x = Math.min(stageW * 0.56, hz.x + 52);
        if (mode === 'shooter') { sh.hp = Math.min(4, sh.hp + 1); syncHeartsHud(); }
        score += Math.round(40 * DIFF_MULT[diff]);
        addToast(lang === 'es' ? '🥖 ¡PAMBAZO ORIZABEÑO! +40' : '🥖 ORIZABA PAMBAZO! +40', px, py - 24, '#fde68a');
      } else if (id === 'gordita') {
        shield = true; hudShield.classList.remove('is-hidden');
        score += Math.round(50 * DIFF_MULT[diff]);
        addToast(lang === 'es' ? '🫓 ¡GORDITA ORIZABEÑA! +50' : '🫓 ORIZABA GORDITA! +50', px, py - 24, '#fb923c');
      } else if (id === 'garnacha') {
        tripleTimer = Math.max(tripleTimer, 5.5); score += Math.round(65 * DIFF_MULT[diff]);
        addToast(lang === 'es' ? '🌶️ ¡GARNACHA DE ORIZABA! +65' : '🌶️ ORIZABA GARNACHA! +65', px, py - 24, '#f43f5e');
      } else if (id === 'chileatole') {
        shield = true; hudShield.classList.remove('is-hidden'); tripleTimer = Math.max(tripleTimer, 5.0);
        score += Math.round(55 * DIFF_MULT[diff]);
        addToast(lang === 'es' ? '🍵 ¡CHILEATOLE VERDE! +55' : '🍵 GREEN CHILEATOLE! +55', px, py - 24, '#84cc16');
      } else if (id === 'jinicuil') {
        score += Math.round(75 * DIFF_MULT[diff]); combo = Math.min(4, combo + 1);
        addToast(lang === 'es' ? '🌿 ¡JINICUIL DULCE! +75' : '🌿 SWEET JINICUIL! +75', px, py - 24, '#a3e635');
      } else if (id === 'coctel') {
        if (mode === 'shooter') { sh.hp = Math.min(4, sh.hp + 1); syncHeartsHud(); }
        if (mode === 'horizon') hz.x = Math.min(stageW * 0.56, hz.x + 50);
        score += Math.round(70 * DIFF_MULT[diff]);
        addToast(lang === 'es' ? '🦐 ¡CÓCTEL DE CAMARÓN! +70' : '🦐 SHRIMP COCKTAIL! +70', px, py - 24, '#fb7185');
      } else if (id === 'cobija') {
        tigerTimer = 5.5;
        addBurst(px, py, '#fb923c', 18);
        addToast(lang === 'es' ? '🐯 ¡COBIJA DE TIGRE!' : '🐯 TIGER BLANKET!', px, py - 24, '#fb923c');
      } else if (id === 'ajolote') {
        axolotlTimer = 9.0;
        addBurst(px, py, '#f472b6', 18);
        addToast(lang === 'es' ? '🩷 ¡AJOLOTE AL RESCATE!' : '🩷 AXOLOTL ALLY!', px, py - 24, '#f472b6');
      } else if (id === 'coco') {
        shield = true; hudShield.classList.remove('is-hidden');
        tripleTimer = Math.max(tripleTimer, 5.5);
        if (mode === 'shooter') { sh.hp = Math.min(4, sh.hp + 1); syncHeartsHud(); }
        if (mode === 'horizon') hz.x = Math.min(stageW * 0.56, hz.x + 56);
        addToast(lang === 'es' ? '🥥 ¡AGÜITA DE COCO!' : '🥥 COCONUT WATER!', px, py - 24, '#38bdf8');
      } else if (id === 'elote') {
        tripleTimer = 6.5;
        if (mode === 'horizon') hz.x = Math.min(stageW * 0.56, hz.x + 48);
        addToast(`🌽 ${label}!`, px, py - 24, '#facc15');
      } else if (id === 'huarache') {
        if (mode === 'shooter') sh.bullets.push({ x: sh.x, y: stageH * 0.80, vx: 0, vy: -520, dmg: 7, kind: 'huarache', rot: 0 });
        else score += 65;
        addToast(lang === 'es' ? '🩴 ¡Aguas con el huarache!' : '🩴 Flying Huarache!', px, py - 24, '#f59e0b');
      } else if (id === 'sanjuan') {
        shield = true; hudShield.classList.remove('is-hidden');
        addToast(lang === 'es' ? '🥚 ¡Escudo San Juana!' : '🥚 San Juana Shield!', px, py - 24, '#5eead4');
      } else if (id === 'bolsa') {
        score += Math.round(80 * DIFF_MULT[diff]);
        if (mode === 'shooter') sh.eBullets = [];
        addToast(`🛍️ ${label} +80!`, px, py - 24, '#fb7185');
      } else if (id === 'balero') {
        baleroTimer = 7.0;
        addToast(`🪀 ${label}!`, px, py - 24, '#38bdf8');
      } else if (id === 'tortillas') {
        shield = true; hudShield.classList.remove('is-hidden');
        if (mode === 'horizon') hz.x = Math.min(stageW * 0.56, hz.x + 48);
        if (mode === 'shooter') { sh.hp = Math.min(4, sh.hp + 1); syncHeartsHud(); }
        addToast(`🫓 ${label}!`, px, py - 24, '#fde68a');
      } else if (id === 'tamal_jarocho') {
        shield = true; hudShield.classList.remove('is-hidden');
        if (mode === 'shooter') { sh.hp = Math.min(4, sh.hp + 1); syncHeartsHud(); }
        addToast(lang === 'es' ? '🌿 ¡TAMAL JAROCHO! +Escudo' : '🌿 JAROCHO TAMAL! +Shield', px, py - 24, '#84cc16');
      } else if (id === 'tamal_amarillo') {
        score += Math.round(90 * DIFF_MULT[diff]);
        addToast(lang === 'es' ? '🌽 ¡TAMALITO! +90' : '🌽 TAMALITO! +90', px, py - 24, '#facc15');
      } else {
        loteriaTimer = 7.0; score += Math.round(80 * DIFF_MULT[diff]);
        addToast(lang === 'es' ? '🃏 ¡LOTERÍA! ×2 +80' : '🃏 LOTERÍA! ×2 +80', px, py - 24, '#c084fc');
      }
    }

    if (itemBoxEl) itemBoxEl.addEventListener('click', () => activateMexItem());

    /* ---------------------------------------------------------------------
       RESET & START RUN
       --------------------------------------------------------------------- */
    function resetIdle() {
      phase = 'idle'; score = 0; themeIdx = 0; combo = 1; streak = 0; starsCount = 0;
      shield = selectedDino === 'glosa';
      invuln = 0; tigerTimer = 0; loteriaTimer = 0; baleroTimer = 0; tripleTimer = 0; turboTimer = 0; axolotlTimer = 0;
      heldItem = null; rouletteTimer = 0; rouletteShow = null; honorShown = false; bhPulse = 0; suckAnim = 0; lastPinataTime = null; screenShake = 0;
      particles = []; toasts = []; passedIds = new Set();

      document.body.classList.remove('is-playing-arcade');
      arenaFrame.classList.remove('is-playing');
      dinoStrip.classList.remove('is-locked');
      diffPills.classList.remove('is-locked');

      // Mode 01 reset
      hz.x = stageW * 0.38; hz.y = 0; hz.vy = 0; hz.speed = 285; hz.dist = 0; hz.rim = false;
      hz.obs = []; hz.items = []; hz.sucked = []; hz.gates = []; hz.nextObs = 460; hz.nextStar = 280;

      // Mode 02 reset
      sh.x = stageW * 0.5; sh.vx = 0; sh.hp = 3; sh.fireCd = 0; sh.axoCd = 0;
      sh.bullets = []; sh.eBullets = []; sh.enemies = []; sh.pickups = [];
      sh.boss = null; sh.wave = 1; sh.spawnCd = 0.9; sh.nextBossScore = 300;

      // Mode 03 reset (fairer starting speed + bigger black hole runway!)
      orb.ang = -Math.PI * 0.5; orb.h = 0; orb.vh = 0;
      orb.speed = diff === 'easy' ? 0.76 : (diff === 'hard' ? 1.18 : 0.96);
      orb.obs = []; orb.items = []; orb.nextStar = 0.95; orb.dist = 0; orb.lowGrav = 0; orb.nextGrav = 8.5; orb.sucking = false; orb.suckT = 0;

      // Mode 04 reset (harder Medium & Hard + active chasing & dodging!)
      const pMax = diff === 'easy' ? 145 : (diff === 'hard' ? 345 : 245);
      pi.hp = pMax; pi.maxHp = pMax; pi.elapsed = 0; pi.swingPhase = 0; pi.driftPhase = 0;
      pi.swingAmp = diff === 'easy' ? 0.62 : (diff === 'hard' ? 1.00 : 0.84);
      pi.swingSpeed = diff === 'easy' ? 2.05 : (diff === 'hard' ? 3.15 : 2.60);
      pi.pullState = 'idle'; pi.pullTimer = diff === 'easy' ? 3.5 : (diff === 'hard' ? 1.85 : 2.45);
      pi.pullLift = 0; pi.swingAnim = 0; pi.swingCd = 0; pi.hitFlash = 0; pi.cheerPulse = 0;
      pi.candies = []; pi.won = false; pi.winT = 0;
      pi.playerX = stageW * 0.50; pi.facing = 1; pi.left = false; pi.right = false; pi.dragX = null;
      pi.hitTargetX = stageW * 0.50; pi.hitTargetY = stageH * 0.45; pi.didConnect = false; pi.streakHits = 0; pi.jumpH = 0; pi.jumpVy = 0; pi.axoHitTimer = 0;

      // Mode 05 reset
      ex.hp = 3; ex.round = 1; ex.seq = []; ex.state = 'watch'; ex.showIdx = 0; ex.showTimer = 0;
      ex.inputIdx = 0; ex.activeDir = null; ex.marks = []; ex.mood = 'teach';
      ex.feedbackTxt = ''; ex.feedbackTimer = 0; ex.dinoHop = 0; ex.perfectStreak = 0; ex.roundHadMistake = false;

      // Mode 06 reset
      ob.hp = 100; ob.maxHp = 100; ob.shielding = false; ob.shieldStart = 0; ob.parryFlash = 0;
      ob.parryCount = 0; ob.blocks = 0; ob.wave = 1; ob.elapsed = 0;
      ob.meteors = []; ob.pendingQueue = []; ob.spawnCd = 1.0; ob.intensity = 0.25; ob.flash = 0; ob.hurtFlash = 0;

      // Mode 07 reset
      gn.state = 'swing'; gn.angle = Math.PI * 0.5; gn.swingDir = 1; gn.len = 24; gn.caught = null;
      gn.timeLeft = diff === 'easy' ? 78 : (diff === 'hard' ? 58 : 68);
      gn.level = 1; gn.collectedKeys = new Set(); gn.totalRelics = 0;
      gn.cheerPulse = 0; gn.steamBoost = 0; gn.nievePulse = 0; gn.parroquiaGlow = 0;
      gn.turboReel = 0; gn.slowSwing = 0; gn.bugRepel = 0;
      gn.bugShield = selectedDino === 'glosa'; gn.levelClearT = 0;
      spawnGanchoBoard(1);

      if (pauseBtn) { pauseBtn.classList.add('is-hidden'); pauseBtn.textContent = '⏸'; }
      if (pauseOverlay) { pauseOverlay.classList.remove('is-visible'); pauseOverlay.setAttribute('aria-hidden', 'true'); }

      hudScore.textContent = mode === 'pinata' ? '0.0s' : '0000';
      hudScoreWrap.style.display = '';
      hudWorld.textContent = mode === 'horizon'
        ? (lang === 'es' ? ART.SKY_THEMES[0].nameEs : ART.SKY_THEMES[0].nameEn)
        : (GCOPY[lang].worlds[mode] || 'Orizaba');
      hudShield.classList.toggle('is-hidden', !shield || (mode !== 'horizon' && mode !== 'shooter'));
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
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      ArcadeSound.unlockAndEnsure();
      ArcadeSound.playModeTrack(mode);
      resetIdle();
      phase = 'playing';
      runStart = performance.now();
      submitted = false;
      if (mode === 'exam') startExamRound(true);
      document.body.classList.add('is-playing-arcade');
      arenaFrame.classList.add('is-playing');
      dinoStrip.classList.add('is-locked');
      diffPills.classList.add('is-locked');
      hudScoreWrap.style.display = '';
      if (pauseBtn) pauseBtn.classList.remove('is-hidden');
      renderCheatSheet();
      startOverlay.classList.remove('is-visible');
      gameoverOverlay.classList.remove('is-visible');
      syncHeartsHud();
      drawItemBox();
      syncTouchButtons();
      ArcadeSound.sfx('jump');
    }

    const touchHomeParent = touchControls ? touchControls.parentElement : null;
    function syncTouchButtons() {
      const isEs = lang === 'es';
      const isFs = document.fullscreenElement === arenaFrame || arenaFrame.classList.contains('is-expanded');
      const isTouchDevice = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) || ('ontouchstart' in window) || window.innerWidth <= 900;

      if (touchDpad) {
        const showDpad = (mode === 'exam' && phase === 'playing');
        touchDpad.classList.toggle('is-hidden', !showDpad);
        touchDpad.classList.toggle('is-floating-fs', showDpad && isFs);
        if (isFs && touchDpad.parentElement !== arenaFrame) arenaFrame.appendChild(touchDpad);
        else if (!isFs && touchDpad.parentElement === arenaFrame && touchHomeParent) touchHomeParent.appendChild(touchDpad);
      }

      const fsPad = document.getElementById('fs-quick-pad');
      if (fsPad) {
        const showPad = isFs && phase === 'playing' && (mode === 'horizon' || mode === 'orbital');
        fsPad.classList.toggle('is-hidden', !showPad);
      }

      const isObsidian = (mode === 'obsidian');
      const isGancho = (mode === 'gancho');
      const isPinata = (mode === 'pinata');
      const isLandscapeMobileFs = isFs && window.innerWidth > window.innerHeight && (window.innerHeight <= 560 || (isTouchDevice && window.innerWidth <= 1050));

      if (touchControls) {
        const useFsQuick = isFs && (mode === 'horizon' || mode === 'orbital');
        const hideInFsIdle = isFs && phase !== 'playing';
        const hideBar = hideInFsIdle || (mode === 'exam' && phase === 'playing') || phase === 'gameover' || useFsQuick || (isFs && !isTouchDevice && mode !== 'pinata' && mode !== 'obsidian' && mode !== 'gancho');
        if (isFs && !hideBar && touchControls.parentElement !== arenaFrame) arenaFrame.appendChild(touchControls);
        else if ((!isFs || hideBar) && touchControls.parentElement === arenaFrame && touchHomeParent) {
          if (touchDpad && touchDpad.parentElement === touchHomeParent) touchHomeParent.insertBefore(touchControls, touchDpad);
          else touchHomeParent.appendChild(touchControls);
        }
        touchControls.classList.toggle('is-hidden', hideBar);
        touchControls.classList.toggle('is-pinata-bar', isPinata);
        touchControls.classList.toggle('is-gancho-bar', isGancho);
        touchControls.classList.toggle('is-compact-claw', isGancho && isLandscapeMobileFs);
      }
      if (touchLeft) touchLeft.classList.toggle('is-hidden', isObsidian || isGancho);
      if (touchRight) touchRight.classList.toggle('is-hidden', isObsidian || isGancho);
      if (touchJump) {
        touchJump.classList.toggle('is-hidden', !isPinata);
        touchJump.textContent = isEs ? '↑ Saltar' : '↑ Jump';
        if (!touchJump.dataset.bound) {
          touchJump.dataset.bound = '1';
          touchJump.addEventListener('pointerdown', e => {
            e.preventDefault();
            if (phase !== 'playing' || mode !== 'pinata') return;
            startPinataJump();
          });
        }
      }

      if (touchAction) {
        touchAction.classList.toggle('is-hidden', !isObsidian && !isPinata && !isGancho);
        if (isPinata) {
          touchAction.textContent = isEs ? '🪅 ¡DALE!' : '🪅 SWING!';
          touchAction.setAttribute('aria-label', isEs ? 'Golpear piñata' : 'Swing at piñata');
        } else if (isObsidian) {
          touchAction.textContent = isEs ? '🛡️ ESCUDO (MANTENER)' : '🛡️ SHIELD (HOLD)';
          touchAction.setAttribute('aria-label', isEs ? 'Mantener escudo' : 'Hold shield');
        } else if (isGancho) {
          const lbl = isEs ? '¡LANZAR GARRA!' : 'LAUNCH CLAW!';
          touchAction.setAttribute('aria-label', lbl);
          touchAction.innerHTML = `<svg class="gancho-claw-svg" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><line x1="18" y1="3" x2="18" y2="12" stroke="#ebd08c" stroke-width="2.6" stroke-linecap="round"/><circle cx="18" cy="14" r="3.4" fill="#d97706" stroke="#fffbeb" stroke-width="1.5"/><path d="M15.5 16.5 C8.5 19.5 7.5 27.5 13 31.5" stroke="#ffd87a" stroke-width="2.8" stroke-linecap="round"/><path d="M20.5 16.5 C27.5 19.5 28.5 27.5 23 31.5" stroke="#ffd87a" stroke-width="2.8" stroke-linecap="round"/><path d="M18 19 L18 27 M15 24.5 L18 27.5 L21 24.5" stroke="#fff8db" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="touch-action-lbl">${lbl}</span>`;
        }
      }
      if (mode === 'horizon' || mode === 'orbital') {
        if (touchLeft) touchLeft.textContent = isEs ? '↓ Bajar' : '↓ Drop';
        if (touchRight) touchRight.textContent = isEs ? '↑ Saltar' : '↑ Jump';
      } else if (mode === 'shooter' || isPinata) {
        if (touchLeft) touchLeft.textContent = isEs ? '← Izq' : '← Left';
        if (touchRight) touchRight.textContent = isEs ? 'Der →' : 'Right →';
      }
      if (touchRight) touchRight.classList.remove('is-rematch');
    }

    function showGameOver(customKicker = null) {
      phase = 'gameover';
      gameOverLockUntil = performance.now() + 1200;
      ob.shielding = false;
      if (touchAction) touchAction.classList.remove('is-held');
      document.body.classList.remove('is-playing-arcade');
      arenaFrame.classList.remove('is-playing');
      dinoStrip.classList.remove('is-locked');
      diffPills.classList.remove('is-locked');
      hudScoreWrap.style.display = '';
      if (pauseBtn) pauseBtn.classList.add('is-hidden');
      if (pauseOverlay) { pauseOverlay.classList.remove('is-visible'); pauseOverlay.setAttribute('aria-hidden', 'true'); }
      syncHeartsHud();
      drawItemBox();
      ArcadeSound.sfx(mode === 'pinata' && pi.won ? 'overtake' : 'gameover');

      const finalScore = Math.min(999999, Math.floor(score));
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
      const res = await submitScore(mode, nick, Math.min(999999, Math.floor(score)), selectedDino, themeIdx + 1, Math.max(1000, Math.round(performance.now() - runStart)), lastPinataTime);
      if (res.ok) {
        submitted = true;
        document.getElementById('go-submit-form').classList.add('is-hidden');
        document.getElementById('go-submit-status').textContent = res.global ? GCOPY[lang].savedOk(res.rank) : GCOPY[lang].savedLocal;
      }
    });

    /* ---------------------------------------------------------------------
       INPUT HANDLERS (ALL 6 MODES — KEYBOARD, MOUSE & MOBILE TOUCH!)
       --------------------------------------------------------------------- */
    function startHorizonJump() {
      if (phase !== 'playing') return;
      if (hz.y <= 3 || coyote > 0) {
        hz.vy = selectedDino === 'narraptor' ? 780 : 755;
        hz.y = Math.max(hz.y, 3); coyote = 0;
        ArcadeSound.sfx('jump'); addBurst(hz.x, stageH * 0.78, '#ffd87a', 6);
      } else jumpBuf = 0.16;
    }

    function togglePause() {
      if (phase === 'playing') {
        phase = 'paused'; ob.shielding = false;
        if (pauseOverlay) { pauseOverlay.classList.add('is-visible'); pauseOverlay.setAttribute('aria-hidden', 'false'); }
        if (pauseBtn) pauseBtn.textContent = '▶';
      } else if (phase === 'paused') {
        phase = 'playing';
        if (pauseOverlay) { pauseOverlay.classList.remove('is-visible'); pauseOverlay.setAttribute('aria-hidden', 'true'); }
        if (pauseBtn) pauseBtn.textContent = '⏸';
        loop.last = performance.now();
      }
    }
    if (pauseBtn) pauseBtn.addEventListener('click', togglePause);
    const resumeBtn = document.getElementById('btn-resume');
    if (resumeBtn) resumeBtn.addEventListener('click', togglePause);
    const pauseRestartBtn = document.getElementById('btn-pause-restart');
    if (pauseRestartBtn) pauseRestartBtn.addEventListener('click', startRun);

    function setObsidianShield(on) {
      if (phase !== 'playing' || mode !== 'obsidian') { ob.shielding = false; return; }
      if (on && !ob.shielding) {
        ob.shielding = true;
        ob.shieldStart = performance.now() * 0.001;
        ob.hp = Math.max(1, ob.hp - 1.8);
        ArcadeSound.sfx('harden');
        if (touchAction) touchAction.classList.add('is-held');
      } else if (!on && ob.shielding) {
        ob.shielding = false;
        if (touchAction) touchAction.classList.remove('is-held');
      }
    }

    window.addEventListener('keydown', e => {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      if (e.code === 'KeyP' || e.code === 'Escape') {
        if (phase === 'playing' || phase === 'paused') { e.preventDefault(); togglePause(); }
        return;
      }
      if (phase === 'paused') return;

      if (mode === 'exam' && phase === 'playing') {
        if (!e.repeat) {
          if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); handleExamInput('up'); return; }
          if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); handleExamInput('right'); return; }
          if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); handleExamInput('down'); return; }
          if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); handleExamInput('left'); return; }
        }
      }

      // On gameover, NEVER auto-restart with Space/Enter/Up so players can ALWAYS save their score!
      if (phase === 'gameover') return;

      if (e.code === 'Space' || e.code === 'Enter') {
        if (e.code === 'Space') e.preventDefault();
        if (phase === 'idle') { if (performance.now() >= gameOverLockUntil) startRun(); return; }
        if (!e.repeat) {
          if (mode === 'horizon') { jumpHeld = true; startHorizonJump(); }
          else if (mode === 'orbital') { startOrbitalJump(); }
          else if (mode === 'pinata') { swingPinata(); }
          else if (mode === 'obsidian') { setObsidianShield(true); }
          else if (mode === 'gancho') { launchGancho(); }
        }
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        if (phase === 'idle') { if (performance.now() >= gameOverLockUntil) startRun(); return; }
        if (!e.repeat) {
          if (mode === 'horizon') { jumpHeld = true; startHorizonJump(); }
          else if (mode === 'orbital') { startOrbitalJump(); }
          else if (mode === 'pinata') { startPinataJump(); }
          else if (mode === 'obsidian') { setObsidianShield(true); }
          else if (mode === 'gancho') { launchGancho(); }
        }
      } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        e.preventDefault(); duckHeld = true;
        if (mode === 'horizon' && hz.y > 4) { hz.vy = Math.min(hz.vy, -940); ArcadeSound.sfx('slam'); }
        else if (mode === 'orbital' && orb.h > 4) { orb.vh = Math.min(orb.vh, -760); ArcadeSound.sfx('slam'); }
        else if (mode === 'gancho' && !e.repeat) { launchGancho(); }
      } else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        if (mode === 'shooter') sh.left = true;
        else if (mode === 'pinata') pi.left = true;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        if (mode === 'shooter') sh.right = true;
        else if (mode === 'pinata') pi.right = true;
      }
    });

    window.addEventListener('keyup', e => {
      if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (mode === 'horizon') jumpHeld = false;
        if (mode === 'obsidian') setObsidianShield(false);
      }
      if (e.code === 'ArrowDown' || e.code === 'KeyS') duckHeld = false;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') { sh.left = false; pi.left = false; }
      if (e.code === 'ArrowRight' || e.code === 'KeyD') { sh.right = false; pi.right = false; }
    });

    if (touchLeft) {
      touchLeft.addEventListener('pointerdown', e => {
        e.preventDefault();
        if (phase !== 'playing') return;
        if (mode === 'horizon') { duckHeld = true; if (hz.y > 4) { hz.vy = Math.min(hz.vy, -940); ArcadeSound.sfx('slam'); } }
        else if (mode === 'orbital') { duckHeld = true; if (orb.h > 4) { orb.vh = Math.min(orb.vh, -760); ArcadeSound.sfx('slam'); } }
        else if (mode === 'shooter') sh.left = true;
        else if (mode === 'pinata') pi.left = true;
      });
      touchLeft.addEventListener('pointerup', () => { duckHeld = false; sh.left = false; pi.left = false; });
      touchLeft.addEventListener('pointercancel', () => { duckHeld = false; sh.left = false; pi.left = false; });
    }

    if (touchRight) {
      touchRight.addEventListener('pointerdown', e => {
        e.preventDefault();
        if (phase === 'idle') { if (performance.now() >= gameOverLockUntil) startRun(); return; }
        if (phase !== 'playing') return;
        if (mode === 'horizon') { jumpHeld = true; startHorizonJump(); }
        else if (mode === 'orbital') { startOrbitalJump(); }
        else if (mode === 'shooter') sh.right = true;
        else if (mode === 'pinata') pi.right = true;
      });
      touchRight.addEventListener('pointerup', () => { jumpHeld = false; sh.right = false; pi.right = false; });
      touchRight.addEventListener('pointercancel', () => { jumpHeld = false; sh.right = false; pi.right = false; });
    }

    if (touchAction) {
      touchAction.addEventListener('pointerdown', e => {
        e.preventDefault();
        if (phase === 'idle') { if (performance.now() >= gameOverLockUntil) startRun(); return; }
        if (phase !== 'playing') return;
        if (mode === 'pinata') swingPinata();
        else if (mode === 'obsidian') setObsidianShield(true);
        else if (mode === 'gancho') launchGancho();
      });
      touchAction.addEventListener('pointerup', () => { if (mode === 'obsidian') setObsidianShield(false); });
      touchAction.addEventListener('pointercancel', () => { if (mode === 'obsidian') setObsidianShield(false); });
      touchAction.addEventListener('pointerleave', () => { if (mode === 'obsidian') setObsidianShield(false); });
    }

    if (touchDpad) {
      touchDpad.querySelectorAll('.dpad-btn').forEach(btn => {
        btn.addEventListener('pointerdown', e => {
          e.preventDefault();
          const dir = btn.dataset.dir;
          btn.classList.add('is-flash');
          setTimeout(() => btn.classList.remove('is-flash'), 140);
          handleExamInput(dir);
        });
      });
    }

    let swipeStartX = 0, swipeStartY = 0, swipeFired = false, swipeActive = false;
    canvas.addEventListener('pointerdown', e => {
      swipeStartX = e.clientX; swipeStartY = e.clientY; swipeFired = false; swipeActive = true;
      if (phase !== 'playing' || mode === 'exam') return;
      if (mode === 'horizon') { jumpHeld = true; startHorizonJump(); }
      else if (mode === 'orbital') { startOrbitalJump(); }
      else if (mode === 'shooter') { sh.dragX = e.clientX; }
      else if (mode === 'pinata') {
        // Clicking/tapping canvas moves slightly toward tap, jumps if tapped high, & swings!
        const rect = canvas.getBoundingClientRect();
        const tx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * stageW;
        const ty = ((e.clientY - rect.top) / Math.max(1, rect.height)) * stageH;
        pi.dragX = e.clientX;
        if (Math.abs(tx - pi.playerX) > 32) {
          pi.playerX = Math.max(stageW * 0.14, Math.min(stageW * 0.78, pi.playerX + Math.sign(tx - pi.playerX) * 44));
        }
        if (ty < stageH * 0.62) startPinataJump();
        swingPinata();
      }
      else if (mode === 'obsidian') { setObsidianShield(true); }
      else if (mode === 'gancho') { launchGancho(); }
    });
    canvas.addEventListener('pointerup', () => { swipeActive = false; });
    canvas.addEventListener('pointercancel', () => { swipeActive = false; });
    canvas.addEventListener('pointermove', e => {
      if (phase === 'playing' && mode === 'exam' && swipeActive && !swipeFired) {
        const dx = e.clientX - swipeStartX;
        const dy = e.clientY - swipeStartY;
        if (Math.hypot(dx, dy) > 26) {
          swipeFired = true;
          if (Math.abs(dx) > Math.abs(dy)) handleExamInput(dx > 0 ? 'right' : 'left');
          else handleExamInput(dy > 0 ? 'down' : 'up');
          return;
        }
      }
      if (phase !== 'playing') return;
      if (mode === 'shooter' && sh.dragX !== null) {
        sh.x = Math.max(32, Math.min(stageW - 32, sh.x + (e.clientX - sh.dragX) * 1.15));
        sh.dragX = e.clientX;
      } else if (mode === 'pinata' && pi.dragX !== null) {
        pi.playerX = Math.max(stageW * 0.16, Math.min(stageW * 0.78, pi.playerX + (e.clientX - pi.dragX) * 1.15));
        pi.dragX = e.clientX;
      }
    });
    window.addEventListener('pointerup', () => {
      if (jumpHeld) jumpHeld = false;
      sh.dragX = null; pi.dragX = null;
      if (mode === 'obsidian' && ob.shielding) setObsidianShield(false);
    });

    /* ---------------------------------------------------------------------
       MODE 01: EVENT HORIZON ESCAPE
       --------------------------------------------------------------------- */
    function updateHorizon(dt) {
      const groundY = stageH * 0.78;
      const bhX = stageW * 0.08, bhY = groundY - 40;
      const deathX = stageW * 0.145, rimX = stageW * 0.255;
      const diffSpd = diff === 'easy' ? 0.88 : (diff === 'hard' ? 1.18 : 1.0);

      const startSpd = diff === 'easy' ? 245 : (diff === 'hard' ? 355 : 295);
      const rampRate = diff === 'easy' ? 0.14 : (diff === 'hard' ? 0.28 : 0.20);
      hz.speed = Math.min(720, startSpd + score * rampRate) * (tigerTimer > 0 ? 1.14 : 1);
      const dx = hz.speed * dt;
      hz.dist += dx;

      const scaleX = Math.max(0.55, stageW / 840);
      const pull = (7.2 + score * 0.0024) * scaleX * diffSpd * (selectedDino === 'narraptor' ? 0.82 : 1);
      if (tigerTimer <= 0 && hz.y <= 2) hz.x = Math.max(deathX - 4, hz.x - pull * dt);
      hz.rim = hz.x < rimX;
      hudGravity.classList.toggle('is-hidden', !hz.rim);
      if (hz.rim) hudGravity.textContent = '×3 RIM';

      const mult = (hz.rim ? 3 : 1) * (loteriaTimer > 0 ? 2 : 1) * DIFF_MULT[diff];
      score += dt * 11 * mult;

      (scoresByMode.horizon || []).forEach((r, i) => {
        if (!passedIds.has(r.id) && score >= r.score - 15 && score < r.score + 35 && !hz.gates.some(g => g.id === r.id)) {
          hz.gates.push({ id: r.id, name: r.name, score: r.score, rank: i + 1, x: stageW + 60, passed: false });
        }
      });

      if (hz.y <= 1) coyote = 0.12; else coyote = Math.max(0, coyote - dt);
      if (jumpBuf > 0) { jumpBuf -= dt; if (hz.y <= 1) { jumpBuf = 0; startHorizonJump(); } }
      const gliding = selectedDino === 'ptero' && jumpHeld && hz.vy < 0 && hz.y > 14;
      const grav = gliding ? 620 : (duckHeld && hz.y > 2 ? 4200 : (hz.vy < 0 ? 2280 : 2020));
      hz.vy -= grav * dt; hz.y += hz.vy * dt;
      if (hz.y <= 0) { hz.y = 0; hz.vy = 0; }

      hz.nextObs -= dx;
      if (hz.nextObs <= 0) {
        const pool = diff === 'easy'
          ? ['books', 'pyramid', 'volcano', 'duedate', 'chipi_shipi']
          : ['books', 'quetzal', 'pyramid', 'volcano', 'duedate', 'exam5', 'gaming_tv', 'chipi_shipi', 'chipi_shipi'];
        const kind = pool[Math.floor(Math.random() * pool.length)];
        const flyingChance = diff === 'easy' ? 0 : (diff === 'hard' ? 0.42 : 0.30);
        const flying = (diff !== 'easy') && kind !== 'chipi_shipi' && (kind === 'quetzal' || Math.random() < flyingChance * 0.42);
        hz.obs.push({ x: stageW + 70, kind: flying ? 'quetzal' : kind, flying, hit: false });
        const pairChance = diff === 'hard' ? 0.26 : (diff === 'medium' ? 0.14 : 0);
        if (!flying && kind !== 'chipi_shipi' && Math.random() < pairChance) hz.obs.push({ x: stageW + 112, kind: 'books', flying: false, hit: false });
        const baseGap = diff === 'easy' ? 500 : (diff === 'hard' ? 340 : 410);
        const minGap  = diff === 'easy' ? 275 : (diff === 'hard' ? 225 : 245);
        const gapShrink = diff === 'easy' ? 0.10 : (diff === 'hard' ? 0.22 : 0.15);
        const variance = (Math.random() < 0.35 ? 45 : 140) + Math.random() * 140;
        hz.nextObs = Math.max(minGap, baseGap - score * gapShrink) + variance;
      }

      hz.nextStar -= dx;
      if (hz.nextStar <= 0) {
        if (Math.random() < 0.24) hz.items.push({ x: stageW + 50, yOff: 96, pinata: true });
        else for (let k = 0; k < 3; k++) hz.items.push({ x: stageW + 50 + k * 36, yOff: 74 + (k === 1 ? 34 : 0), pinata: false });
        hz.nextStar = 290 + Math.random() * 170;
      }

      const pLeft = hz.x - 16, pRight = hz.x + 16, pBot = groundY - hz.y, pTop = pBot - (duckHeld && hz.y < 6 ? 18 : 30);
      for (let i = hz.obs.length - 1; i >= 0; i--) {
        const o = hz.obs[i]; o.x -= dx;
        if (o.x < bhX + 122) {
          hz.sucked.push({ kind: o.kind, x: o.x, y: o.flying ? groundY - 26 : groundY, t: 0, dur: 0.52, isStar: false });
          bhPulse = 0.85; hz.obs.splice(i, 1); continue;
        }
        const oHalfW = o.kind === 'chipi_shipi' ? 28 : 18;
        const oTop = o.flying ? groundY - 52 : (o.kind === 'chipi_shipi' ? groundY - 30 : groundY - 34);
        const oBot = o.flying ? groundY - 22 : groundY;
        if (!o.hit && pRight > o.x - oHalfW && pLeft < o.x + oHalfW && pBot > oTop && pTop < oBot) {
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
              hz.x -= Math.round(92 * scaleX);
              addBurst(hz.x, pTop, '#fb7185', 14); ArcadeSound.sfx('hit');
              if (hz.x <= deathX) { phase = 'sucking'; suckAnim = 0; bhPulse = 1.2; return; }
            }
          }
        }
      }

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
          if (it.pinata) { grantRandomMexItem(it.x, iy); hz.x = Math.min(stageW * 0.54, hz.x + 30 * scaleX); }
          else {
            starsCount++; streak += selectedDino === 'rex' ? 2 : 1; combo = Math.min(4, 1 + Math.floor(streak / 3));
            const pts = Math.round(18 * combo * mult); score += pts;
            hz.x = Math.min(stageW * 0.54, hz.x + 15 * scaleX);
            if (selectedDino === 'glosa' && !shield && starsCount % 15 === 0) {
              shield = true; hudShield.classList.remove('is-hidden'); addToast('✦ ESCUDO!', hz.x, pTop - 16, '#5eead4');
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
       MODE 02: ¡SALVA EL SEMESTRE! (Space Shooter)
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
      if (sh.left) sh.vx = -speed; else if (sh.right) sh.vx = speed; else sh.vx *= 0.80;
      sh.x = Math.max(34, Math.min(stageW - 34, sh.x + sh.vx * dt));
      const py = stageH * 0.87;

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

      if (axolotlTimer > 0) {
        sh.axoCd -= dt;
        if (sh.axoCd <= 0) { sh.axoCd = 0.42; sh.bullets.push({ x: sh.x + 48, y: py - 22, vx: 0, vy: -540, dmg: 2, kind: 'axo' }); }
      }

      if (!sh.boss) {
        sh.spawnCd -= dt;
        const waveFactor = Math.max(0.55, 1.0 - (sh.wave - 1) * 0.10);
        const baseRate = diff === 'easy' ? 1.40 : (diff === 'hard' ? 0.82 : 1.12);
        if (sh.spawnCd <= 0) {
          sh.spawnCd = baseRate * waveFactor;
          const pool = sh.wave === 1 ? ['exam5', 'duedate', 'speech', 'popquiz'] : ['exam5', 'duedate', 'speech', 'popquiz', 'reporte', 'expulsion'];
          const kind = pool[Math.floor(Math.random() * pool.length)];
          const hp = (kind === 'expulsion' || kind === 'reporte') ? 3 : (kind === 'duedate' ? 2 : 1);
          const spd = (diff === 'easy' ? 48 : (diff === 'hard' ? 84 : 62)) + (sh.wave - 1) * 11;
          sh.enemies.push({ kind, x: 48 + Math.random() * (stageW - 96), y: -24, vy: spd, phase: Math.random() * 6.28, hp, maxHp: hp, shootCd: 1.9 + Math.random() * 1.6 });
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
            const reward = Math.round(220 * mult); score += reward;
            addBurst(sh.boss.x, sh.boss.y, '#ec4899', 26);
            addToast(sh.boss.which === 2 ? `🐾 +${reward} PTS!` : `♛ +${reward} PTS!`, sh.boss.x, sh.boss.y, '#ffd87a');
            sh.pickups.push({ x: sh.boss.x - 26, y: sh.boss.y, vy: 105, pinata: true });
            sh.pickups.push({ x: sh.boss.x + 28, y: sh.boss.y, vy: 118, heart: true });
            sh.boss = null; sh.wave++; ArcadeSound.sfx('overtake');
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
        en.y += en.vy * dt; en.x += Math.sin(en.y * 0.022 + en.phase) * 38 * dt;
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
        const eb = sh.eBullets[i]; eb.x += eb.vx * dt; eb.y += eb.vy * dt;
        if (eb.kind === 'megaball') {
          eb.fuse -= dt;
          if (eb.fuse <= 0) {
            addBurst(eb.x, eb.y, '#a3e635', 14); ArcadeSound.sfx('bonk');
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
          if (pk.heart) {
            sh.hp = Math.min(5, sh.hp + 1); syncHeartsHud();
            addBurst(pk.x, pk.y, '#fb7185', 14); addToast('♥ +1 VIDA', pk.x, pk.y - 12, '#fb7185');
            ArcadeSound.sfx('overtake');
          } else if (pk.pinata) grantRandomMexItem(pk.x, pk.y);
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
       MODE 03: CORREDOR ORBITAL (v67: Bigger Luminous Black Hole + Fair Wide Runway!)
       --------------------------------------------------------------------- */
    function startOrbitalJump() {
      if (phase !== 'playing' || orb.sucking) return;
      if (orb.h <= 6) {
        const gravBoost = orb.lowGrav > 0 ? 1.12 : 1.0;
        orb.vh = (selectedDino === 'narraptor' ? 730 : 705) * gravBoost;
        orb.h = 6;
        ArcadeSound.sfx('jump');
      }
    }

    function updateOrbital(dt) {
      if (orb.sucking) {
        orb.suckT += dt / 0.95;
        if (orb.suckT >= 1) { orb.sucking = false; showGameOver(); }
        return;
      }

      // Much fairer, enjoyable pace & wider gaps on the giant black hole!
      const startSpd = diff === 'easy' ? 0.76 : (diff === 'hard' ? 1.18 : 0.96);
      const ramp = diff === 'easy' ? 0.00038 : (diff === 'hard' ? 0.00088 : 0.00060);
      orb.speed = Math.min(2.15, startSpd + score * ramp) * (tigerTimer > 0 ? 1.10 : 1);
      orb.ang += orb.speed * dt;
      orb.dist += orb.speed * 120 * dt;
      score += dt * 16 * (loteriaTimer > 0 ? 2 : 1) * DIFF_MULT[diff];

      if (orb.lowGrav > 0) {
        orb.lowGrav = Math.max(0, orb.lowGrav - dt);
        hudGravity.classList.remove('is-hidden');
        hudGravity.textContent = lang === 'es' ? '✦ BAJA GRAVEDAD' : '✦ LOW GRAVITY';
      } else {
        hudGravity.classList.add('is-hidden');
        orb.nextGrav -= dt;
        if (orb.nextGrav <= 0) {
          orb.lowGrav = 4.4 + Math.random() * 1.4;
          orb.nextGrav = 9.5 + Math.random() * 4.5;
          addToast(lang === 'es' ? '✦ ¡BAJA GRAVEDAD!' : '✦ LOW GRAVITY!', stageW * 0.5, stageH * 0.20, '#62e6f0');
          ArcadeSound.sfx('item');
        }
      }

      const grav = duckHeld && orb.h > 2 ? 3400 : (orb.lowGrav > 0 ? 960 : 1840);
      orb.vh -= grav * dt; orb.h += orb.vh * dt;
      if (orb.h <= 0) { orb.h = 0; orb.vh = 0; }

      // Generous wide landing runway between obstacles around the bigger planet!
      const targetCount = diff === 'easy' ? 4 : (diff === 'hard' ? 5 : 4);
      if (orb.obs.length < targetCount) {
        const lastA = orb.obs.length ? Math.max(...orb.obs.map(o => o.a)) : orb.ang + 1.48;
        const baseGap = diff === 'easy' ? 1.72 : (diff === 'hard' ? 1.18 : 1.42);
        const gap = baseGap + Math.random() * 0.36;
        const kind = ORB_POOL[Math.floor(Math.random() * ORB_POOL.length)];
        orb.obs.push({ a: Math.max(orb.ang + 1.48, lastA + gap), kind, hit: false });
      }

      orb.nextStar -= dt;
      if (orb.nextStar <= 0) {
        orb.items.push({ a: orb.ang + Math.PI * 0.65 + Math.random() * 0.45, hOff: 56 + Math.random() * 38, pinata: Math.random() < 0.30 });
        orb.nextStar = 0.95 + Math.random() * 0.55;
      }

      // Fair forgiving hitbox!
      for (let i = orb.obs.length - 1; i >= 0; i--) {
        const o = orb.obs[i];
        const da = o.a - orb.ang;
        if (da < -0.75) { orb.obs.splice(i, 1); continue; }
        if (!o.hit && Math.abs(da) < 0.068 && orb.h < 25) {
          o.hit = true;
          if (tigerTimer > 0) {
            score += 60; ArcadeSound.sfx('bonk'); orb.obs.splice(i, 1);
            addToast('+60 🐯', stageW * 0.5, stageH * 0.28, '#fb923c');
          } else if (shield) {
            shield = false; hudShield.classList.add('is-hidden');
            addBurst(stageW * 0.5, stageH * 0.32, '#5eead4', 16);
            addToast(lang === 'es' ? '✦ ¡ESCUDO SALVÓ!' : '✦ SHIELD SAVED!', stageW * 0.5, stageH * 0.26, '#5eead4');
            ArcadeSound.sfx('shield'); orb.obs.splice(i, 1);
          } else {
            orb.sucking = true; orb.suckT = 0;
            ArcadeSound.sfx('gameover');
            addToast(lang === 'es' ? '☠ ¡AL ABISMO!' : '☠ INTO THE ABYSS!', stageW * 0.5, stageH * 0.28, '#fb7185');
            return;
          }
        }
      }

      for (let i = orb.items.length - 1; i >= 0; i--) {
        const it = orb.items[i];
        const da = it.a - orb.ang;
        if (da < -0.75) { orb.items.splice(i, 1); continue; }
        if (Math.abs(da) < 0.17 && Math.abs(orb.h - it.hOff) < 48) {
          if (it.pinata) grantRandomMexItem(stageW * 0.5, stageH * 0.30);
          else { starsCount++; score += 35; ArcadeSound.sfx('star'); }
          orb.items.splice(i, 1);
        }
      }
    }

    function drawOrbitalScene(time) {
      ART.drawOrbitalCosmicBackdrop(ctx, stageW, stageH, time);
      const isMobile = stageW < 640;
      const px = stageW * 0.5, py = stageH * (isMobile ? 0.52 : 0.53);
      // GIANT Cosmic Black Hole planet -> wide spacious 360° jumping runway!
      const R  = Math.min(stageW * (isMobile ? 0.34 : 0.29), stageH * (isMobile ? 0.31 : 0.365), 210);

      // Luminous back gravitational accretion disk (golden-amber + violet cosmic glow!)
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.22);
      const diskBack = ctx.createRadialGradient(0, 0, R * 0.85, 0, 0, R * 2.15);
      diskBack.addColorStop(0, 'rgba(255, 224, 140, 0.55)');
      diskBack.addColorStop(0.35, 'rgba(249, 115, 22, 0.32)');
      diskBack.addColorStop(0.68, 'rgba(139, 92, 246, 0.26)');
      diskBack.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = diskBack;
      ctx.beginPath(); ctx.ellipse(0, 0, R * 2.15, R * 0.54, 0, Math.PI, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 220, 130, 0.52)'; ctx.lineWidth = isMobile ? 4.5 : 7;
      ctx.beginPath(); ctx.ellipse(0, 0, R * 1.72, R * 0.44, 0, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = 'rgba(98, 230, 240, 0.38)'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(0, 0, R * 1.98, R * 0.52, 0, Math.PI, Math.PI * 2); ctx.stroke();
      ctx.restore();

      // Gorgeous Gargantua-style Cosmic Black Hole Core!
      ctx.save();
      const voidR = R * 0.68;
      // Outer lensing halo
      const aura = ctx.createRadialGradient(px, py, voidR * 0.65, px, py, R * 1.32);
      aura.addColorStop(0, '#000000');
      aura.addColorStop(0.55, orb.lowGrav > 0 ? 'rgba(56, 189, 248, 0.55)' : 'rgba(255, 190, 92, 0.44)');
      aura.addColorStop(0.76, 'rgba(168, 85, 247, 0.34)');
      aura.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = aura; ctx.beginPath(); ctx.arc(px, py, R * 1.32, 0, Math.PI * 2); ctx.fill();

      // Planet orbital surface & deep dark singularity interior
      const pg = ctx.createRadialGradient(px, py, voidR * 0.52, px, py, R);
      pg.addColorStop(0, '#000000');
      pg.addColorStop(0.58, '#020309');
      pg.addColorStop(0.74, '#1b113a');
      pg.addColorStop(0.90, '#3b1d6e');
      pg.addColorStop(1, '#5b2b8a');
      ctx.fillStyle = pg; ctx.beginPath(); ctx.arc(px, py, R, 0, Math.PI * 2); ctx.fill();

      // Optional real black-hole texture blended gently inside singularity!
      if (bhLoaded) {
        ctx.save();
        ctx.beginPath(); ctx.arc(px, py, R * 0.94, 0, Math.PI * 2); ctx.clip();
        ctx.translate(px, py); ctx.rotate(time * 0.25);
        ctx.globalAlpha = 0.52;
        ctx.drawImage(bhImg, -R * 0.98, -R * 0.98, R * 1.96, R * 1.96);
        ctx.restore();
      }

      // Inner swirling golden & violet vortex ribbons + bright photon ring
      for (let k = 0; k < 5; k++) {
        const rr = voidR * (0.28 + k * 0.17);
        ctx.strokeStyle = k % 2 === 0 ? 'rgba(255, 224, 130, 0.42)' : 'rgba(192, 132, 252, 0.36)';
        ctx.lineWidth = k === 4 ? 2.6 : 1.6;
        ctx.beginPath();
        ctx.arc(px, py, rr, time * (1.2 + k * 0.35), time * (1.2 + k * 0.35) + Math.PI * 1.35);
        ctx.stroke();
      }
      // Crisp golden runway rim (event horizon track)
      ctx.shadowColor = orb.lowGrav > 0 ? '#62e6f0' : '#ffd87a';
      ctx.shadowBlur = 14;
      ctx.strokeStyle = orb.lowGrav > 0 ? '#67e8f9' : '#ffe08a';
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.arc(px, py, R, 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.restore();

      // Front translucent accretion sweep
      ctx.save(); ctx.translate(px, py); ctx.rotate(-0.22);
      ctx.strokeStyle = 'rgba(255, 224, 140, 0.34)'; ctx.lineWidth = isMobile ? 3.5 : 5.5;
      ctx.beginPath(); ctx.ellipse(0, 0, R * 1.72, R * 0.44, 0, 0, Math.PI); ctx.stroke();
      ctx.restore();

      const activeObs = phase === 'idle'
        ? [
            { a: 0.0,  kind: 'pambazo' },
            { a: 1.25, kind: 'gordita' },
            { a: 2.50, kind: 'calaverita' },
            { a: 3.75, kind: 'chileatole' },
            { a: 5.00, kind: 'palacio_hierro' }
          ]
        : orb.obs;

      const obsScale = isMobile ? 0.64 : 0.78;
      activeObs.forEach(o => {
        ctx.save();
        ctx.translate(px + Math.cos(o.a) * R, py + Math.sin(o.a) * R);
        ctx.rotate(o.a + Math.PI * 0.5);
        ART.drawOrizabaVector(ctx, o.kind, 0, 0, time, { scale: obsScale, dangerBase: true });
        ctx.restore();
      });

      if (phase !== 'idle') {
        orb.items.forEach(it => {
          const r = R + it.hOff;
          if (it.pinata) ART.drawPinata(ctx, px + Math.cos(it.a) * r, py + Math.sin(it.a) * r, time, isMobile ? 0.78 : 0.90);
          else ART.drawStar(ctx, px + Math.cos(it.a) * r, py + Math.sin(it.a) * r, time, isMobile ? 0.78 : 0.90);
        });
      }

      const dAng = phase === 'idle' ? -Math.PI * 0.5 + time * 0.92 : orb.ang;
      const dH   = phase === 'idle' ? Math.abs(Math.sin(time * 2.6)) * 34 : Math.min(76, orb.h * (isMobile ? 0.64 : 0.72));
      const uSuck = orb.sucking ? Math.min(1, orb.suckT) : 0;
      const dinoR = orb.sucking ? (R + dH) * (1 - uSuck * 0.95) : (R + dH);
      ctx.save();
      ctx.translate(px + Math.cos(dAng) * dinoR, py + Math.sin(dAng) * dinoR);
      ctx.rotate(dAng + Math.PI * 0.5 + uSuck * 10.5);
      const sc = orb.sucking ? (1.0 - uSuck * 0.88) : (isMobile ? 0.80 : 0.94);
      ART.drawDino(ctx, selectedDino, 0, 0, {
        scale: sc, legPhase: (phase === 'idle' ? time * 13 : orb.dist * 0.09),
        hasShield: shield, tigerAura: tigerTimer > 0, alpha: 1 - uSuck
      });
      ctx.restore();
    }

    /* ---------------------------------------------------------------------
       MODE 04: ROMPE LA PIÑATA (v68: Pure Vector Cholula + Popo, CRI-KRÍ
                Statue, Dino Jumping + Air Smash, Axolotl Rope Pull!)
       --------------------------------------------------------------------- */
    function startPinataJump() {
      if (phase !== 'playing' || pi.won) return;
      if (pi.jumpH <= 4) {
        pi.jumpVy = selectedDino === 'narraptor' ? 760 : 715;
        pi.jumpH = 4;
        ArcadeSound.sfx('jump');
        addBurst(pi.playerX, stageH * 0.89, '#fde68a', 6);
      }
    }

    function getPinataPos() {
      const driftAmp = stageW * (diff === 'easy' ? 0.12 : (diff === 'hard' ? 0.22 : 0.18));
      const anchorX = stageW * 0.48 + Math.sin(pi.driftPhase) * driftAmp;
      const anchorY = 22;
      // Hang slightly higher on Medium/Hard so JUMPING lets the dino reach & smash mid-air!
      const baseRope = Math.min(stageH * (diff === 'easy' ? 0.56 : 0.50), stageH - (diff === 'easy' ? 168 : 196));
      const liftDist = Math.min(138, baseRope * 0.56);
      const ropeLen = Math.max(70, baseRope - pi.pullLift * liftDist);
      const angle = Math.sin(pi.swingPhase) * pi.swingAmp;
      return {
        anchorX, anchorY, angle,
        px: Math.max(stageW * 0.15, Math.min(stageW * 0.77, anchorX + Math.sin(angle) * ropeLen * 0.92)),
        py: anchorY + Math.cos(angle) * ropeLen
      };
    }

    function swingPinata() {
      if (phase !== 'playing' || pi.won || pi.swingCd > 0) return;
      pi.swingAnim = 1.0;
      pi.swingCd = diff === 'hard' ? 0.29 : 0.24;
      pi.didConnect = false;

      const { px, py } = getPinataPos();
      const playerY = stageH * 0.89 - pi.jumpH;
      const dx = px - pi.playerX;
      if (Math.abs(dx) > 6) pi.facing = dx >= 0 ? 1 : -1;

      const handX = pi.playerX + pi.facing * 14;
      const handY = playerY - 28;
      const distX = Math.abs(px - handX);
      const dist2D = Math.hypot(px - handX, py - handY);
      const reach2D = stageW < 540 ? 118 : 134;

      // 1) Axolotl pulled way up out of even jump range -> WHIFF!
      if (pi.pullLift > 0.76 && dist2D > reach2D) {
        ArcadeSound.sfx('whiff');
        pi.swingCd = 0.46;
        pi.streakHits = 0;
        addToast(lang === 'es' ? '💨 ¡AIRE! El Ajolote la jaló alto' : '💨 WHIFF! Pulled too high!', pi.playerX, playerY - 76, '#94a3b8');
        return;
      }

      // 2) Out of real 2D stick reach -> prompt to chase OR jump!
      if (dist2D > reach2D) {
        ArcadeSound.sfx('whiff');
        pi.swingCd = 0.34;
        pi.streakHits = 0;
        if (handY - py > 92) {
          addToast(lang === 'es' ? '↑ ¡BRINCA PARA ALCANZARLA!' : '↑ JUMP TO REACH IT!', pi.playerX, playerY - 76, '#62e6f0');
        } else {
          addToast(lang === 'es' ? '← → ¡ACÉRCATE MÁS!' : '← → CHASE IT CLOSER!', pi.playerX, playerY - 76, '#fde047');
        }
        return;
      }

      // 3) SOLID PHYSICAL CONTACT! Stick hits the exact piñata center (px, py)!
      pi.didConnect = true;
      pi.hitTargetX = px;
      pi.hitTargetY = py;
      pi.streakHits++;

      const airborne = pi.jumpH > 22;
      const critZone = diff === 'easy' ? 36 : (diff === 'hard' ? 22 : 28);
      const isCrit = distX <= critZone;
      const isSolid = dist2D <= reach2D * 0.68;
      const dmg = (isCrit ? 20 : (isSolid ? 13 : 8)) + (airborne ? 6 : 0);

      const prevLayer = pi.hp > pi.maxHp * 0.66 ? 3 : (pi.hp > pi.maxHp * 0.33 ? 2 : 1);
      pi.hp = Math.max(0, pi.hp - dmg);
      const nextLayer = pi.hp > pi.maxHp * 0.66 ? 3 : (pi.hp > pi.maxHp * 0.33 ? 2 : 1);

      pi.hitFlash = 1.0;
      pi.cheerPulse = 1.0;
      pi.axoHitTimer = 0.45;
      screenShake = (isCrit || airborne) ? 9.5 : 4.5;

      // Reactive kick on the swinging piñata
      pi.swingPhase += (dx >= 0 ? 0.44 : -0.44);

      // Sneaky Axolotl counter-pull on Medium/Hard after consecutive hits!
      if (diff !== 'easy' && pi.streakHits >= (diff === 'hard' ? 2 : 3) && pi.pullState === 'idle') {
        pi.streakHits = 0;
        pi.pullState = 'warn';
        pi.pullTimer = diff === 'hard' ? 0.42 : 0.54;
        addToast(lang === 'es' ? '⬆ ¡JALÓN DEL AJOLOTE!' : '⬆ AXOLOTL YANK!', px, py - 52, '#fb7185');
      }

      const cols = ['#ec4899', '#06b6d4', '#facc15', '#10b981', '#a855f7', '#ffd87a'];
      for (let i = 0; i < (isCrit || airborne ? 18 : 10); i++) addBurst(px, py, cols[i % cols.length], 1);

      if (airborne) {
        ArcadeSound.sfx('crit');
        addToast(lang === 'es' ? `★ ¡GOLPE AÉREO! +${dmg}` : `★ AIR SMASH! +${dmg}`, px, py - 38, '#62e6f0');
      } else if (isCrit) {
        ArcadeSound.sfx('crit');
        addToast(lang === 'es' ? '★ ¡GOLPE CRÍTICO!' : '★ CRITICAL HIT!', px, py - 34, '#ffd87a');
      } else if (isSolid) {
        ArcadeSound.sfx('whack');
        addToast(lang === 'es' ? '¡DALE!' : 'SMASH!', px, py - 28, '#f9a8d4');
      } else {
        ArcadeSound.sfx('whack');
        addToast(lang === 'es' ? '¡ROCE!' : 'GRAZE!', px, py - 26, '#9fd9e0');
      }

      if (nextLayer < prevLayer && pi.hp > 0) {
        ArcadeSound.sfx('pinata');
        const msg = nextLayer === 2
          ? (lang === 'es' ? '✦ ¡CAPA DE CARTÓN!' : '✦ CARDBOARD LAYER!')
          : (lang === 'es' ? '🔥 ¡OLLA DE BARRO!' : '🔥 CLAY POT EXPOSED!');
        addToast(msg, stageW * 0.5, stageH * 0.28, '#fde047');
      }

      if (pi.hp <= 0) {
        pi.won = true; pi.winT = 0;
        lastPinataTime = Math.round(pi.elapsed * 10) / 10;
        score = Math.round(Math.max(300, 4800 - pi.elapsed * 62) * DIFF_MULT[diff]);
        ArcadeSound.sfx('overtake');
        screenShake = 13;
        const treats = ['pambazo', 'gordita', 'garnacha', 'chileatole', 'jinicuil', 'coctel', 'concha', 'calaverita', 'puerquito'];
        for (let k = 0; k < 26; k++) {
          const a = -Math.PI * 0.9 + Math.random() * Math.PI * 0.8;
          const sp = 140 + Math.random() * 240;
          pi.candies.push({
            x: px, y: py, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 80,
            rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 6,
            kind: k % 2 === 0 ? treats[k % treats.length] : 'star'
          });
        }
        addToast(lang === 'es' ? `🪅 ¡ROTA EN ${lastPinataTime}s!` : `🪅 BROKEN IN ${lastPinataTime}s!`, stageW * 0.5, stageH * 0.34, '#ffd87a');
      }
    }

    function updatePinata(dt) {
      if (pi.swingAnim > 0) pi.swingAnim = Math.max(0, pi.swingAnim - dt * 5.0);
      if (pi.swingCd > 0) pi.swingCd = Math.max(0, pi.swingCd - dt);
      if (pi.hitFlash > 0) pi.hitFlash = Math.max(0, pi.hitFlash - dt * 5.5);
      if (pi.cheerPulse > 0) pi.cheerPulse = Math.max(0, pi.cheerPulse - dt * 2.4);
      if (pi.axoHitTimer > 0) pi.axoHitTimer = Math.max(0, pi.axoHitTimer - dt);

      // Jump gravity physics!
      if (pi.jumpH > 0 || pi.jumpVy > 0) {
        pi.jumpVy -= 1960 * dt;
        pi.jumpH += pi.jumpVy * dt;
        if (pi.jumpH <= 0) { pi.jumpH = 0; pi.jumpVy = 0; }
      }

      if (pi.won) {
        pi.winT += dt;
        pi.candies.forEach(cd => {
          cd.vy += 420 * dt; cd.x += cd.vx * dt; cd.y += cd.vy * dt; cd.rot += cd.vr * dt;
        });
        if (pi.winT >= 1.65) {
          const kicker = lang === 'es' ? `🪅 ¡Piñata rota en ${lastPinataTime}s!` : `🪅 Piñata shattered in ${lastPinataTime}s!`;
          showGameOver(kicker);
        }
        return;
      }

      // Move Player Dino left/right to chase the evasive piñata!
      const moveSpd = (selectedDino === 'narraptor' || selectedDino === 'ptero') ? 395 : 340;
      if (pi.left) { pi.playerX -= moveSpd * dt; pi.facing = -1; }
      if (pi.right) { pi.playerX += moveSpd * dt; pi.facing = 1; }
      pi.playerX = Math.max(stageW * 0.14, Math.min(stageW * 0.78, pi.playerX));

      pi.elapsed += dt;
      const layerBoost = pi.hp < pi.maxHp * 0.33 ? 1.38 : (pi.hp < pi.maxHp * 0.66 ? 1.18 : 1.0);
      pi.swingPhase += dt * pi.swingSpeed * layerBoost;
      pi.driftPhase += dt * (diff === 'easy' ? 0.75 : (diff === 'hard' ? 1.55 : 1.15)) * layerBoost;

      // Axolotl pulling the rope up & down dynamically!
      pi.pullTimer -= dt;
      if (pi.pullState === 'idle' && pi.pullTimer <= 0) {
        pi.pullState = 'warn'; pi.pullTimer = diff === 'hard' ? 0.44 : 0.56;
        addToast(lang === 'es' ? '⬆ ¡ESTIRÓN!' : '⬆ ROPE PULL!', stageW * 0.5, stageH * 0.22, '#fb7185');
        ArcadeSound.sfx('select');
      } else if (pi.pullState === 'warn' && pi.pullTimer <= 0) {
        pi.pullState = 'up'; pi.pullTimer = diff === 'hard' ? 0.96 : 0.78;
      } else if (pi.pullState === 'up' && pi.pullTimer <= 0) {
        pi.pullState = 'idle'; pi.pullTimer = (diff === 'easy' ? 3.2 : (diff === 'hard' ? 1.45 : 2.15)) + Math.random() * 1.1;
      }

      const targetLift = pi.pullState === 'up' ? 1 : (pi.pullState === 'warn' ? 0.25 : 0);
      pi.pullLift += (targetLift - pi.pullLift) * Math.min(1, dt * 12);
      hudScore.textContent = `${pi.elapsed.toFixed(1)}s`;
    }

    function drawPinataScene(time) {
      const isIdle = phase === 'idle';
      const demoPull = Math.max(0, Math.sin(time * 1.3) - 0.55) * 2;
      const axoMood = isIdle
        ? (demoPull > 0.35 ? 'pull' : 'idle')
        : (pi.won ? 'defeat' : (pi.axoHitTimer > 0 ? 'hit' : (pi.pullState === 'up' ? 'pull' : (pi.pullState === 'warn' ? 'warn' : 'idle'))));
      const pulleyInfo = ART.drawPinataPlazaBackdrop(ctx, stageW, stageH, time, selectedDino, pi.cheerPulse, lang, isIdle ? demoPull : pi.pullLift, axoMood);

      const demoAnchorX = stageW * 0.48 + Math.sin(time * 0.9) * (stageW * 0.12);
      const demoAng = Math.sin(time * 2.2) * 0.65;
      const demoRope = Math.min(stageH * 0.52, stageH - 180) - demoPull * 66;
      const pos = isIdle
        ? { anchorX: demoAnchorX, anchorY: pulleyInfo.beamY, angle: demoAng, px: demoAnchorX + Math.sin(demoAng) * demoRope * 0.88, py: pulleyInfo.beamY + Math.cos(demoAng) * demoRope }
        : getPinataPos();

      if (!pi.won) {
        const layer = isIdle ? 3 : (pi.hp > pi.maxHp * 0.66 ? 3 : (pi.hp > pi.maxHp * 0.33 ? 2 : 1));
        ART.drawBreakablePinata(ctx, pos.anchorX, pos.anchorY, pos.px, pos.py, pos.angle, layer, pi.hitFlash, time, stageW < 540 ? 0.86 : 1.02, pulleyInfo);
      }

      pi.candies.forEach(cd => {
        ctx.save(); ctx.translate(cd.x, cd.y); ctx.rotate(cd.rot);
        if (cd.kind === 'star') ART.drawStar(ctx, 0, 0, time, 0.9);
        else ART.drawOrizabaVector(ctx, cd.kind, 0, 12, time, { scale: 0.68 });
        ctx.restore();
      });

      const playerX = isIdle ? (stageW * 0.46 + Math.sin(time * 1.2) * 55) : pi.playerX;
      const groundY = stageH * 0.89;
      const jumpOff = isIdle ? Math.abs(Math.sin(time * 2.6)) * 38 : pi.jumpH;
      const playerY = groundY - jumpOff;
      const faceDir = isIdle ? (pos.px >= playerX ? 1 : -1) : (Math.abs(pos.px - playerX) > 10 ? (pos.px >= playerX ? 1 : -1) : pi.facing);

      // Soft ground contact shadow that shrinks as the dino jumps higher!
      const shScale = Math.max(0.45, 1 - jumpOff / 190);
      ctx.fillStyle = `rgba(12, 6, 4, ${(0.34 * shScale).toFixed(2)})`;
      ctx.beginPath(); ctx.ellipse(playerX, groundY + 2, 24 * shScale, 6 * shScale, 0, 0, Math.PI * 2); ctx.fill();

      ctx.save();
      ctx.translate(playerX, playerY);
      if (faceDir < 0) ctx.scale(-1, 1);
      ART.drawDino(ctx, selectedDino, 0, 0, {
        scale: stageW < 540 ? 0.96 : 1.12,
        legPhase: (pi.left || pi.right || isIdle) && jumpOff < 4 ? time * 14 : pi.swingAnim * 10
      });
      ctx.restore();

      // REAL PHYSICAL CONTACT STICK from dino's (possibly airborne!) hand straight into the piñata!
      const handX = playerX + faceDir * 14;
      const handY = playerY - 28;
      let tipX, tipY;
      if (!isIdle && pi.swingAnim > 0) {
        const arc = Math.sin(pi.swingAnim * Math.PI);
        const tgtX = pi.didConnect ? pi.hitTargetX : (handX + faceDir * 82);
        const tgtY = pi.didConnect ? pi.hitTargetY : (handY - 76);
        const restX = handX - faceDir * 24, restY = handY - 62;
        tipX = restX + (tgtX - restX) * arc;
        tipY = restY + (tgtY - restY) * arc;
      } else {
        const aimAng = Math.atan2(pos.py - handY, pos.px - handX);
        const readyLen = 68;
        const wobble = Math.sin(time * 4.5) * 0.10;
        tipX = handX + Math.cos(aimAng - faceDir * 0.55 + wobble) * readyLen;
        tipY = handY + Math.sin(aimAng - faceDir * 0.55 + wobble) * readyLen;
      }

      const stickLen = Math.hypot(tipX - handX, tipY - handY);
      const stickAng = Math.atan2(tipY - handY, tipX - handX);
      ctx.save();
      ctx.translate(handX, handY);
      ctx.rotate(stickAng);
      const stickCols = ['#ec4899', '#facc15', '#06b6d4', '#10b981', '#a855f7'];
      const segL = stickLen / 5;
      for (let s = 0; s < 5; s++) {
        ctx.fillStyle = stickCols[s];
        ctx.fillRect(s * segL, -4.2, segL + 0.5, 8.4);
      }
      ctx.strokeStyle = '#fffbeb'; ctx.lineWidth = 1.4;
      ctx.strokeRect(0, -4.2, stickLen, 8.4);
      if (!isIdle && pi.didConnect && pi.swingAnim > 0.45) {
        ctx.fillStyle = '#fef08a'; ctx.shadowColor = '#ffd87a'; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.arc(stickLen, 0, 11 * pi.swingAnim, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      if (!isIdle && !pi.won) {
        const bw = Math.min(250, stageW * 0.55), bx = stageW * 0.5 - bw * 0.5, by = 52;
        const frac = Math.max(0, pi.hp / pi.maxHp);
        const layerLabel = pi.hp > pi.maxHp * 0.66
          ? (lang === 'es' ? 'CAPA 1/3 · PAPEL CREPÉ' : 'LAYER 1/3 · CREPE PAPER')
          : (pi.hp > pi.maxHp * 0.33
            ? (lang === 'es' ? 'CAPA 2/3 · CARTÓN' : 'LAYER 2/3 · CARDBOARD')
            : (lang === 'es' ? 'CAPA 3/3 · OLLA DE BARRO' : 'LAYER 3/3 · CLAY POT'));
        ctx.fillStyle = 'rgba(4, 10, 24, 0.78)'; ctx.strokeStyle = '#ffd87a'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(bx, by, bw, 14, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = frac > 0.66 ? '#ec4899' : (frac > 0.33 ? '#f59e0b' : '#fde047');
        ctx.beginPath(); ctx.roundRect(bx + 2, by + 2, Math.max(0, (bw - 4) * frac), 10, 5); ctx.fill();
        ctx.fillStyle = '#fff8eb'; ctx.font = '700 10px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(layerLabel, stageW * 0.5, by + 26);
      }
    }

    /* ---------------------------------------------------------------------
       MODE 05: EXAMEN RELÁMPAGO DE LA MAESTRA (Ajolote Profe + Arrow Memory!)
       --------------------------------------------------------------------- */
    function startExamRound(generateNew = true) {
      if (generateNew) {
        const baseLen = diff === 'easy' ? 3 : (diff === 'hard' ? 5 : 4);
        const seqLen = Math.min(9, baseLen + Math.floor((ex.round - 1) * 0.8));
        ex.seq = [];
        for (let i = 0; i < seqLen; i++) ex.seq.push(DIRS[Math.floor(Math.random() * 4)]);
        ex.roundHadMistake = false;
      }
      ex.state = 'watch'; ex.showIdx = -1; ex.showTimer = 0.65;
      ex.inputIdx = 0; ex.activeDir = null; ex.marks = ex.seq.map(() => 'pending'); ex.mood = 'teach';
    }

    function handleExamInput(dir) {
      if (phase !== 'playing' || mode !== 'exam' || ex.state !== 'input') return;
      const expected = ex.seq[ex.inputIdx];
      if (dir === expected) {
        ex.marks[ex.inputIdx] = 'ok'; ex.inputIdx++; ex.dinoHop = 1.0; ex.mood = 'happy';
        score += Math.round((25 + ex.round * 5) * DIFF_MULT[diff]);
        ArcadeSound.sfx(`dir_${dir}`);
        addBurst(stageW * 0.46, stageH * 0.36, '#ffd87a', 8);

        if (ex.inputIdx >= ex.seq.length) {
          const bonus = Math.round((95 + ex.round * 30) * DIFF_MULT[diff]);
          score += bonus; ex.state = 'roundclear'; ex.showTimer = 1.25;
          ex.feedbackTxt = lang === 'es' ? `★ ¡10 / A+! +${bonus} PTS` : `★ 10 / A+! +${bonus} PTS`;
          ex.feedbackCol = '#ffd87a'; ex.feedbackTimer = 1.25;
          if (!ex.roundHadMistake) {
            ex.perfectStreak++;
            if (ex.perfectStreak % 3 === 0 && ex.hp < 3) {
              ex.hp++; syncHeartsHud();
              addToast('♥ +1 CORAZÓN', stageW * 0.5, stageH * 0.28, '#fb7185');
            }
          } else ex.perfectStreak = 0;
          ArcadeSound.sfx('overtake');
          addBurst(stageW * 0.46, stageH * 0.34, '#34d399', 18);
        }
      } else {
        ex.marks[ex.inputIdx] = 'wrong'; ex.hp--; ex.roundHadMistake = true; ex.perfectStreak = 0;
        syncHeartsHud(); ex.mood = 'gentle';
        ex.feedbackTxt = lang === 'es' ? '✕ ¡Casi! Inténtalo otra vez' : '✕ Almost! Try again';
        ex.feedbackCol = '#f9a8d4'; ex.feedbackTimer = 1.15;
        ArcadeSound.sfx('gentleNo');
        addBurst(stageW * 0.46, stageH * 0.38, '#f8fafc', 12);
        if (ex.hp <= 0) { ex.state = 'done'; ex.showTimer = 0.85; }
        else { ex.state = 'retry'; ex.showTimer = 1.15; }
      }
    }

    function updateExam(dt) {
      if (ex.dinoHop > 0) ex.dinoHop = Math.max(0, ex.dinoHop - dt * 4.5);
      if (ex.feedbackTimer > 0) ex.feedbackTimer = Math.max(0, ex.feedbackTimer - dt);

      if (ex.state === 'watch') {
        ex.showTimer -= dt;
        if (ex.showTimer <= 0) {
          ex.showIdx++;
          if (ex.showIdx < ex.seq.length) {
            ex.activeDir = ex.seq[ex.showIdx];
            ArcadeSound.sfx(`dir_${ex.activeDir}`);
            const baseStep = diff === 'easy' ? 0.78 : (diff === 'hard' ? 0.48 : 0.62);
            ex.showTimer = Math.max(0.32, baseStep - (ex.round - 1) * 0.035);
          } else {
            ex.activeDir = null; ex.state = 'input';
            ex.feedbackTxt = lang === 'es' ? '✦ ¡TU TURNO!' : '✦ YOUR TURN!';
            ex.feedbackCol = '#62e6f0'; ex.feedbackTimer = 0.9;
          }
        }
      } else if (ex.state === 'roundclear') {
        ex.showTimer -= dt;
        if (ex.showTimer <= 0) { ex.round++; startExamRound(true); }
      } else if (ex.state === 'retry') {
        ex.showTimer -= dt;
        if (ex.showTimer <= 0) startExamRound(false);
      } else if (ex.state === 'done') {
        ex.showTimer -= dt;
        if (ex.showTimer <= 0) showGameOver();
      }
    }

    function drawExamScene(time) {
      const board = ART.drawExamClassroomBackdrop(ctx, stageW, stageH, time);
      const isIdle = phase === 'idle';
      const seq = isIdle ? ['up', 'right', 'down', 'left'] : ex.seq;
      const demoIdx = Math.floor(time * 1.8) % 4;

      ctx.save();
      ctx.fillStyle = '#ebd08c'; ctx.font = '700 11px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center';
      const headerTxt = isIdle
        ? (lang === 'es' ? 'EXAMEN RELÁMPAGO · OBSERVA Y REPITE' : 'POP QUIZ · WATCH & REPEAT')
        : (ex.state === 'watch'
          ? (lang === 'es' ? `RONDA ${ex.round} · ¡OBSERVA AL AJOLOTE!` : `ROUND ${ex.round} · WATCH THE AXOLOTL!`)
          : (lang === 'es' ? `RONDA ${ex.round} · ¡TU TURNO! (${ex.inputIdx}/${seq.length})` : `ROUND ${ex.round} · YOUR TURN! (${ex.inputIdx}/${seq.length})`));
      ctx.fillText(headerTxt, board.bx + board.bw * 0.5, board.by + 24);

      const n = Math.max(1, seq.length);
      const maxSlotW = Math.min(54, (board.bw - 36) / n);
      const totalW = n * maxSlotW;
      const startX = board.bx + (board.bw - totalW) * 0.5 + maxSlotW * 0.5;
      const slotY = board.by + board.bh * 0.54;
      let pointTargetX = null, pointTargetY = null;

      seq.forEach((dir, idx) => {
        const sx = startX + idx * maxSlotW;
        const isLitWatch = isIdle ? (idx === demoIdx) : (ex.state === 'watch' && idx === ex.showIdx);
        const mark = isIdle ? 'pending' : (ex.marks[idx] || 'pending');
        const isCurrentInput = !isIdle && ex.state === 'input' && idx === ex.inputIdx;
        if (isLitWatch) { pointTargetX = sx; pointTargetY = slotY; }

        const boxR = Math.min(20, maxSlotW * 0.42);
        ctx.save(); ctx.translate(sx, slotY);
        if (isLitWatch) {
          ctx.fillStyle = 'rgba(235, 208, 140, 0.30)'; ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2.6;
          ctx.shadowColor = '#ffd87a'; ctx.shadowBlur = 14;
        } else if (mark === 'ok') {
          ctx.fillStyle = 'rgba(52, 211, 153, 0.24)'; ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.0;
        } else if (mark === 'wrong') {
          ctx.fillStyle = 'rgba(244, 114, 182, 0.24)'; ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 2.0;
        } else if (isCurrentInput) {
          ctx.fillStyle = 'rgba(98, 230, 240, 0.14)'; ctx.strokeStyle = '#62e6f0'; ctx.lineWidth = 2.0;
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.05)'; ctx.strokeStyle = 'rgba(255, 248, 235, 0.28)'; ctx.lineWidth = 1.4;
        }
        ctx.beginPath(); ctx.roundRect(-boxR, -boxR, boxR * 2, boxR * 2, 8); ctx.fill(); ctx.stroke();
        ctx.shadowBlur = 0;

        const reveal = isIdle || ex.state === 'watch' || ex.state === 'roundclear' || ex.state === 'retry' || mark === 'ok' || mark === 'wrong';
        ctx.fillStyle = isLitWatch ? '#ffffff' : (mark === 'ok' ? '#a7f3d0' : (mark === 'wrong' ? '#fbcfe8' : 'rgba(248, 250, 252, 0.72)'));
        ctx.font = `800 ${Math.round(boxR * 1.15)}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(reveal ? DIR_SYM[dir] : '?', 0, 1);

        if (mark === 'ok' || mark === 'wrong') {
          ctx.font = '800 12px sans-serif';
          ctx.fillStyle = mark === 'ok' ? '#34d399' : '#f472b6';
          ctx.fillText(mark === 'ok' ? '✓' : '✕', 0, boxR + 13);
        }
        ctx.restore();
      });

      if (ex.feedbackTimer > 0 && ex.feedbackTxt) {
        ctx.fillStyle = ex.feedbackCol; ctx.font = '800 15px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(ex.feedbackTxt, board.bx + board.bw * 0.5, board.by + board.bh - 18);
      }
      ctx.restore();

      // Ajolote Profe standing at the teacher's station right beside the chalkboard!
      const isMob = stageW < 540;
      const axoX = Math.min(stageW - (isMob ? 34 : 58), board.bx + board.bw + (isMob ? 30 : 48));
      const axoY = (board.deskY || (stageH * 0.60)) - (isMob ? 4 : 8);
      ART.drawAxolotlTeacher(ctx, axoX, axoY, time, {
        mood: isIdle ? 'teach' : ex.mood, pointX: pointTargetX, pointY: pointTargetY,
        scale: isMob ? 0.86 : 1.08
      });

      // YOUR selected Dino standing UP FRONT on the classroom stage rug in front of the chalkboard!
      const standX = board.bx + board.bw * 0.50;
      const standFloorY = (board.rugY || stageH * 0.65) + (board.rugH || 34) * 0.72;
      const hopY = Math.sin(ex.dinoHop * Math.PI) * 18;
      // Soft floor shadow right beneath the standing student dino
      const shSc = Math.max(0.55, 1 - hopY / 75);
      ctx.fillStyle = `rgba(20, 10, 4, ${(0.34 * shSc).toFixed(2)})`;
      ctx.beginPath(); ctx.ellipse(standX, standFloorY + 2, 22 * shSc, 5.5 * shSc, 0, 0, Math.PI * 2); ctx.fill();
      ART.drawDino(ctx, selectedDino, standX, standFloorY - hopY, {
        scale: isMob ? 0.82 : 0.98,
        facing: 1,
        legPhase: ex.state === 'roundclear' ? time * 12 : time * 3.5
      });

      // Foreground Row: 4 Classmate Dinos seated in wooden school desks ("bancas escolares") actively learning!
      ART.drawExamClassroomDesks(ctx, stageW, stageH, time, selectedDino, isIdle ? 'watch' : ex.state, lang);
    }

    /* ---------------------------------------------------------------------
       MODE 06: ESCUDO DE OBSIDIANA (Dino vs. Meteors · Pico de Orizaba!)
       --------------------------------------------------------------------- */
    function queueObsidianWave() {
      const dinoX = stageW * 0.5;
      const spdBase = (diff === 'easy' ? 275 : (diff === 'hard' ? 405 : 335)) + Math.min(180, ob.wave * 15);
      const roll = Math.random();

      if (ob.wave >= 3 && roll < 0.34) {
        const gap = diff === 'hard' ? 0.42 : 0.52;
        for (let k = 0; k < 3; k++) ob.pendingQueue.push({ delay: k * gap, kind: 'normal', x: dinoX + (k - 1) * 8, r: 20, vy: spdBase * 1.05 });
        addToast(lang === 'es' ? '☄️ ¡RÁFAGA ×3!' : '☄️ TRIPLE BURST!', dinoX, stageH * 0.24, '#fb923c');
      } else if (ob.wave >= 2 && roll < 0.66) {
        const gap = diff === 'hard' ? 0.44 : 0.55;
        for (let k = 0; k < 2; k++) ob.pendingQueue.push({ delay: k * gap, kind: 'normal', x: dinoX + (k === 0 ? -6 : 6), r: 21, vy: spdBase });
      } else if (ob.wave >= 2 && roll < 0.84) {
        ob.pendingQueue.push({ delay: 0, kind: 'heavy', x: dinoX, r: 30, vy: spdBase * 0.78 });
      } else if (diff !== 'easy' && ob.wave >= 2) {
        ob.pendingQueue.push({ delay: 0, kind: 'feint', x: dinoX, r: 22, vy: spdBase * 1.08, feintStopY: stageH * 0.44, feintHold: 0.46 });
      } else {
        ob.pendingQueue.push({ delay: 0, kind: 'normal', x: dinoX, r: 21, vy: spdBase });
      }
    }

    function updateObsidian(dt) {
      const nowSec = performance.now() * 0.001;
      const groundY = stageH * 0.83, hitY = groundY - 36, dinoX = stageW * 0.5;

      ob.elapsed += dt;
      ob.wave = 1 + Math.floor(ob.elapsed / 9.5);
      ob.intensity = Math.min(1, 0.25 + ob.elapsed * 0.015);
      if (ob.parryFlash > 0) ob.parryFlash = Math.max(0, ob.parryFlash - dt * 3.2);
      if (ob.hurtFlash > 0) ob.hurtFlash = Math.max(0, ob.hurtFlash - dt * 3.8);
      if (ob.flash > 0) ob.flash = Math.max(0, ob.flash - dt * 3.5);
      else if (Math.random() < dt * 0.22) ob.flash = 0.85;

      score += dt * 14 * Math.min(5, combo) * DIFF_MULT[diff];

      if (ob.shielding) {
        const drainRate = diff === 'easy' ? 8.5 : (diff === 'hard' ? 13.0 : 10.5);
        ob.hp = Math.max(0, ob.hp - drainRate * dt);
        if (ob.hp <= 0) {
          ob.shielding = false;
          showGameOver(lang === 'es' ? '¡Te agotaste sosteniendo la coraza!' : 'Drained out holding the shell!');
          return;
        }
      }

      for (let i = ob.pendingQueue.length - 1; i >= 0; i--) {
        const q = ob.pendingQueue[i]; q.delay -= dt;
        if (q.delay <= 0) {
          ob.meteors.push({ x: q.x, y: -36, vy: q.vy, r: q.r, kind: q.kind, rot: 0, feintStopY: q.feintStopY || 0, feintHold: q.feintHold || 0, feinted: false });
          ob.pendingQueue.splice(i, 1);
        }
      }

      if (ob.pendingQueue.length === 0) {
        ob.spawnCd -= dt;
        if (ob.spawnCd <= 0) {
          queueObsidianWave();
          const baseCd = diff === 'easy' ? 1.85 : (diff === 'hard' ? 1.18 : 1.48);
          ob.spawnCd = Math.max(0.75, baseCd - ob.wave * 0.06) + Math.random() * 0.35;
        }
      }

      for (let i = ob.meteors.length - 1; i >= 0; i--) {
        const m = ob.meteors[i]; m.rot += dt * 4.5;
        if (m.kind === 'feint' && !m.feinted && m.y >= m.feintStopY) {
          m.feintHold -= dt;
          if (m.feintHold <= 0) { m.feinted = true; m.vy *= 1.38; }
          continue;
        }
        m.y += m.vy * dt;
        if (m.y + m.r >= hitY) {
          if (ob.shielding) {
            const heldDur = nowSec - ob.shieldStart;
            const parryWin = diff === 'easy' ? 0.28 : (diff === 'hard' ? 0.20 : 0.24);
            ob.blocks++;
            if (heldDur <= parryWin) {
              ob.parryCount++; combo = Math.min(6, combo + 1); ob.parryFlash = 1.0;
              ob.hp = Math.min(ob.maxHp, ob.hp + 4.5);
              const pts = Math.round((m.kind === 'heavy' ? 110 : 65) * combo * DIFF_MULT[diff]);
              score += pts; screenShake = 6; ArcadeSound.sfx('parry', combo);
              addBurst(dinoX, hitY - 12, '#ffd87a', 20);
              addToast(lang === 'es' ? `✦ ¡PARRY PERFECTO! +${pts}` : `✦ PERFECT PARRY! +${pts}`, dinoX, hitY - 46, '#fef08a');
            } else {
              const pts = Math.round((m.kind === 'heavy' ? 40 : 22) * DIFF_MULT[diff]);
              score += pts; ArcadeSound.sfx('shield');
              addBurst(dinoX, hitY - 10, '#a855f7', 10);
              addToast(lang === 'es' ? `🛡️ BLOQUEO +${pts}` : `🛡️ BLOCK +${pts}`, dinoX, hitY - 38, '#c4b5fd');
            }
          } else {
            const dmg = m.kind === 'heavy' ? 36 : 22;
            ob.hp = Math.max(0, ob.hp - dmg); ob.hurtFlash = 1.0; combo = 1;
            screenShake = m.kind === 'heavy' ? 14 : 9; ArcadeSound.sfx('hit');
            addBurst(dinoX, hitY, '#ef4444', 18);
            addToast(`-${dmg} HP!`, dinoX, hitY - 40, '#fb7185');
            if (ob.hp <= 0) { ob.meteors.splice(i, 1); showGameOver(); return; }
          }
          ob.meteors.splice(i, 1);
        }
      }
    }

    function drawObsidianScene(time) {
      const groundY = ART.drawObsidianVolcanoBackdrop(ctx, stageW, stageH, time, ob.intensity, ob.flash, selectedDino, lang);
      const isIdle = phase === 'idle', dinoX = stageW * 0.5;

      ctx.save();
      ctx.strokeStyle = ob.shielding ? 'rgba(235, 208, 140, 0.72)' : 'rgba(251, 146, 60, 0.25)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(dinoX, groundY + 2, 44, 10, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();

      if (isIdle) {
        const demoY = ((time * 210) % (groundY - 40)) - 20;
        ART.drawMeteor(ctx, { x: dinoX, y: demoY, r: 22, kind: 'normal', rot: time * 4 }, time);
        ART.drawDino(ctx, selectedDino, dinoX, groundY, { scale: 1.18, legPhase: time * 5 });
        if (demoY > groundY - 125) ART.drawObsidianShell(ctx, dinoX, groundY, time, 0.4, 1.15);
      } else {
        ob.meteors.forEach(m => ART.drawMeteor(ctx, m, time));
        ART.drawDino(ctx, selectedDino, dinoX, groundY, {
          scale: 1.18, legPhase: ob.shielding ? 0 : time * 6,
          blink: ob.hurtFlash > 0 && Math.floor(time * 22) % 2 === 0
        });
        if (ob.shielding || ob.parryFlash > 0.2) ART.drawObsidianShell(ctx, dinoX, groundY, time, ob.parryFlash, 1.18);

        const bw = Math.min(260, stageW * 0.58), bx = dinoX - bw * 0.5, by = groundY + 22;
        const frac = Math.max(0, ob.hp / ob.maxHp);
        ctx.fillStyle = 'rgba(4, 8, 20, 0.86)'; ctx.strokeStyle = ob.shielding ? '#ebd08c' : 'rgba(251, 146, 60, 0.65)'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(bx, by, bw, 16, 8); ctx.fill(); ctx.stroke();
        ctx.fillStyle = frac > 0.5 ? '#34d399' : (frac > 0.25 ? '#facc15' : '#fb7185');
        ctx.beginPath(); ctx.roundRect(bx + 2, by + 2, Math.max(0, (bw - 4) * frac), 12, 6); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = '800 10px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`HP ${Math.ceil(ob.hp)} / ${ob.maxHp}  ·  ${lang === 'es' ? 'OLEADA' : 'WAVE'} ${ob.wave}`, dinoX, by + 8);
      }
    }


    /* ---------------------------------------------------------------------
       MODE 07: LA GARRA DEL ABUELO (v78 — Unified 1000×580 Logical World!)
       100% consistent proportions across Desktop, Fullscreen, Mobile Portrait
       and Mobile Landscape — zero overlapping, zero floating items on resize!
       --------------------------------------------------------------------- */
    const GN_W = 1000, GN_H = 580, GN_GROUND_Y = 268, GN_WINCH_X = 500, GN_WINCH_Y = 290;

    function getGanchoViewport() {
      const scale = Math.min(stageW / GN_W, stageH / GN_H);
      const ox = (stageW - GN_W * scale) * 0.5;
      const oy = (stageH - GN_H * scale) * 0.5;
      return { scale, ox, oy };
    }

    function gnToScreen(lx, ly) {
      const vp = getGanchoViewport();
      return { x: vp.ox + lx * vp.scale, y: vp.oy + ly * vp.scale };
    }

    function spawnGanchoBoard(lvl = 1) {
      const topY = 368;
      const botY = 548;
      const minX = 142;
      const maxX = 832;
      const items = [];
      let nextId = 1;

      function placeItem(spec, zone = 'any') {
        const ySpan = botY - topY;
        const zMinY = zone === 'deep' ? (topY + ySpan * 0.44) : (zone === 'mid' ? (topY + ySpan * 0.14) : topY);
        const zMaxY = zone === 'shallow' ? (topY + ySpan * 0.42) : botY;
        for (let attempt = 0; attempt < 70; attempt++) {
          const x = minX + Math.random() * (maxX - minX);
          const y = zMinY + Math.random() * Math.max(20, zMaxY - zMinY);
          if (Math.hypot(x - GN_WINCH_X, y - GN_WINCH_Y) < 88) continue;
          const ok = items.every(it => Math.hypot(it.x - x, it.y - y) >= (it.r + spec.r + 16));
          if (ok) {
            items.push({
              id: nextId++, kind: spec.kind, x, y, baseX: x, r: spec.r,
              weight: spec.weight, pts: spec.pts, isKey: !!spec.isKey,
              vx: spec.vx || 0, patrol: spec.patrol || 0, phase: Math.random() * 6.28, caught: false
            });
            return;
          }
        }
      }

      const relicSpecs = [
        { kind: 'viking',  r: 20, weight: 2.0, pts: 240, isKey: true, zone: 'deep' },
        { kind: 'brujula', r: 19, weight: 1.8, pts: 220, isKey: true, zone: 'deep' },
        { kind: 'sword',   r: 19, weight: 1.5, pts: 210, isKey: true, zone: 'mid'  },
        { kind: 'rifle',   r: 20, weight: 1.7, pts: 230, isKey: true, zone: 'mid'  },
        { kind: 'cannon',  r: 23, weight: 2.7, pts: 340, isKey: true, zone: 'deep' },
        { kind: 'chest',   r: 22, weight: 2.5, pts: 380, isKey: true, zone: 'deep' }
      ];
      relicSpecs.forEach(s => placeItem(s, s.zone));

      placeItem({ kind: 'tamal_boost', r: 17, weight: 0.85, pts: 110 }, 'mid');
      placeItem({ kind: 'tamal_boost', r: 17, weight: 0.85, pts: 110 }, 'shallow');
      placeItem({ kind: 'reloj_tiempo', r: 16, weight: 0.78, pts: 100 }, 'mid');
      placeItem({ kind: 'reloj_tiempo', r: 16, weight: 0.78, pts: 100 }, 'deep');
      placeItem({ kind: 'nieve_limon', r: 16, weight: 0.85, pts: 90 }, 'mid');
      placeItem({ kind: 'nieve_coco',  r: 16, weight: 0.85, pts: 90 }, 'shallow');

      for (let i = 0; i < 3; i++) placeItem({ kind: 'gem',  r: 14, weight: 0.72, pts: 110 }, 'any');
      for (let i = 0; i < 3; i++) placeItem({ kind: 'bone', r: 15, weight: 0.85, pts: 65  }, 'shallow');

      const bugCount = (diff === 'easy' ? 1 : (diff === 'hard' ? 3 : 2)) + Math.min(6, (lvl - 1) * 2);
      const bugSpd = (diff === 'easy' ? 42 : (diff === 'hard' ? 84 : 60)) + (lvl - 1) * 12;
      for (let b = 0; b < bugCount; b++) {
        placeItem({ kind: 'bug', r: 15, weight: 1.3, pts: 0, vx: (b % 2 === 0 ? 1 : -1) * bugSpd, patrol: 80 + Math.random() * 55 }, 'mid');
      }

      gn.items = items;
    }

    function launchGancho() {
      if (phase !== 'playing' || mode !== 'gancho' || gn.state !== 'swing' || gn.levelClearT > 0) return;
      gn.state = 'extend';
      ArcadeSound.sfx('jump');
    }

    function updateGancho(dt) {
      if (gn.cheerPulse > 0) gn.cheerPulse = Math.max(0, gn.cheerPulse - dt * 1.4);
      if (gn.steamBoost > 0) gn.steamBoost = Math.max(0, gn.steamBoost - dt * 1.2);
      if (gn.nievePulse > 0) gn.nievePulse = Math.max(0, gn.nievePulse - dt * 1.2);
      if (gn.parroquiaGlow > 0) gn.parroquiaGlow = Math.max(0, gn.parroquiaGlow - dt * 0.85);
      if (gn.turboReel > 0) gn.turboReel = Math.max(0, gn.turboReel - dt);
      if (gn.slowSwing > 0) gn.slowSwing = Math.max(0, gn.slowSwing - dt);
      if (gn.bugRepel > 0) gn.bugRepel = Math.max(0, gn.bugRepel - dt);

      if (gn.levelClearT > 0) {
        gn.levelClearT -= dt;
        gn.parroquiaGlow = 1.0;
        gn.cheerPulse = 1.0;
        if (gn.levelClearT <= 0) {
          gn.level++;
          gn.collectedKeys = new Set();
          gn.bugShield = selectedDino === 'glosa';
          gn.state = 'swing'; gn.len = gn.minLen; gn.caught = null;
          spawnGanchoBoard(gn.level);
          const sc = gnToScreen(500, 200);
          addToast(lang === 'es' ? `⛪ ¡NIVEL ${gn.level} · TÚNEL PROFUNDO!` : `⛪ LEVEL ${gn.level} · DEEPER TUNNEL!`, sc.x, sc.y, '#fef08a');
        }
        return;
      }

      gn.timeLeft = Math.max(0, gn.timeLeft - dt);
      if (gn.timeLeft <= 0) {
        showGameOver();
        return;
      }

      const minX = 126, maxX = 846;
      for (let i = 0; i < gn.items.length; i++) {
        const it = gn.items[i];
        if (it.caught || it.kind !== 'bug' || gn.bugRepel > 0) continue;
        it.x += it.vx * dt;
        if (it.x < Math.max(minX, it.baseX - it.patrol) || it.x > Math.min(maxX, it.baseX + it.patrol)) {
          it.vx *= -1;
          it.x = Math.max(minX, Math.min(maxX, it.x));
        }
      }

      const baseSwing = (diff === 'easy' ? 1.45 : (diff === 'hard' ? 2.02 : 1.72)) + Math.min(0.45, (gn.level - 1) * 0.09);
      const swingSpd = baseSwing * (gn.slowSwing > 0 ? 0.45 : 1.0) * (selectedDino === 'ptero' ? 0.88 : 1.0);
      const extSpd = (selectedDino === 'ptero' ? 620 : 525) * (gn.turboReel > 0 ? 1.24 : 1.0);
      const maxReach = 590;

      if (gn.state === 'swing') {
        gn.angle += gn.swingDir * swingSpd * dt;
        if (gn.angle >= Math.PI - 0.18) { gn.angle = Math.PI - 0.18; gn.swingDir = -1; }
        else if (gn.angle <= 0.18) { gn.angle = 0.18; gn.swingDir = 1; }
      } else if (gn.state === 'extend') {
        gn.len += extSpd * dt;
        const hx = GN_WINCH_X + Math.cos(gn.angle) * gn.len;
        const hy = GN_WINCH_Y + Math.sin(gn.angle) * gn.len;

        for (let i = 0; i < gn.items.length; i++) {
          const it = gn.items[i];
          if (it.caught) continue;
          if (it.kind === 'bug' && gn.bugRepel > 0) continue;
          const extraR = (selectedDino === 'biblio' && (it.kind === 'gem' || it.kind === 'bone')) ? 14 : 6;
          if (Math.hypot(hx - it.x, hy - it.y) <= it.r + extraR) {
            it.caught = true;
            gn.caught = it;
            gn.state = 'retract';
            const sc = gnToScreen(it.x, it.y);
            if (it.kind === 'bug') {
              ArcadeSound.sfx('hit');
              screenShake = 6;
            } else {
              ArcadeSound.sfx('whack');
              addBurst(sc.x, sc.y, '#ffd87a', 9);
            }
            break;
          }
        }

        if (gn.state === 'extend' && (hx < 24 || hx > GN_W - 24 || hy > GN_H - 16 || gn.len > maxReach)) {
          gn.state = 'retract';
          combo = 1; streak = 0;
          ArcadeSound.sfx('whiff');
        }
      } else if (gn.state === 'retract') {
        const w = gn.caught ? gn.caught.weight : 0.62;
        const dinoReel = selectedDino === 'narraptor' ? 1.32 : 1.0;
        const turboMult = gn.turboReel > 0 ? 1.85 : 1.0;
        const retSpd = (430 / Math.max(0.65, w)) * dinoReel * turboMult;
        gn.len -= retSpd * dt;

        if (gn.caught) {
          gn.caught.x = GN_WINCH_X + Math.cos(gn.angle) * (gn.len + 10);
          gn.caught.y = GN_WINCH_Y + Math.sin(gn.angle) * (gn.len + 10);
        }

        if (gn.len <= gn.minLen) {
          gn.len = gn.minLen;
          gn.state = 'swing';
          if (gn.caught) {
            const it = gn.caught;
            gn.caught = null;
            gn.items = gn.items.filter(x => x.id !== it.id);
            resolveGanchoCatch(it);
          }
        }
      }

      hudFever.classList.toggle('is-hidden', gn.turboReel <= 0);
      if (gn.turboReel > 0) hudFever.textContent = lang === 'es' ? '🌿 TAMAL JAROCHO' : '🌿 TAMAL JAROCHO';
      hudGravity.classList.toggle('is-hidden', gn.slowSwing <= 0);
      if (gn.slowSwing > 0) hudGravity.textContent = lang === 'es' ? '🍋 NIEVE LIMÓN' : '🍋 LIME SLOW';
      hudAxolotl.classList.toggle('is-hidden', gn.bugRepel <= 0);
      if (gn.bugRepel > 0) hudAxolotl.textContent = lang === 'es' ? '🥥 NIEVE COCO' : '🥥 COCO SHIELD';
      hudShield.classList.toggle('is-hidden', !gn.bugShield);
    }

    function resolveGanchoCatch(it) {
      const lvlMult = 1 + (gn.level - 1) * 0.25;
      const diffMult = DIFF_MULT[diff];
      const sc = gnToScreen(GN_WINCH_X, GN_WINCH_Y);
      const ox = sc.x, oy = sc.y;

      if (it.kind === 'bug') {
        if (gn.bugShield) {
          gn.bugShield = false;
          hudShield.classList.add('is-hidden');
          addBurst(ox, oy, '#5eead4', 14);
          addToast(lang === 'es' ? '🛡️ ¡GLOSATOPS TE PROTEGIÓ!' : '🛡️ GLOSATOPS SHIELDED YOU!', ox, oy - 24, '#5eead4');
          ArcadeSound.sfx('shield');
        } else {
          const pen = diff === 'easy' ? 22 : (diff === 'hard' ? 30 : 26);
          gn.timeLeft = Math.max(0, gn.timeLeft - pen);
          combo = 1; streak = 0; screenShake = 12;
          addBurst(ox, oy, '#fb7185', 16);
          addToast(lang === 'es' ? `🪳 ¡CUCARACHA! -${pen}s` : `🪳 ROACH! -${pen}s`, ox, oy - 24, '#fb7185');
          ArcadeSound.sfx('bonk');
        }
        return;
      }

      streak += (selectedDino === 'rex' ? 2 : 1);
      combo = Math.min(5, 1 + Math.floor(streak / 2));
      const rexMult = selectedDino === 'rex' ? 1.25 : 1.0;

      if (it.kind === 'tamal_boost') {
        gn.timeLeft = Math.min(120, gn.timeLeft + 10);
        gn.turboReel = 8.5;
        gn.steamBoost = 1.6;
        gn.cheerPulse = 0.9;
        const pts = Math.round(it.pts * lvlMult * diffMult);
        score += pts;
        addBurst(ox, oy, '#84cc16', 16);
        addToast(lang === 'es' ? '🌿 ¡TAMAL JAROCHO! +10s · TURBO' : '🌿 TAMAL JAROCHO! +10s · TURBO', ox, oy - 26, '#bef264');
        ArcadeSound.sfx('item');
      } else if (it.kind === 'reloj_tiempo') {
        gn.timeLeft = Math.min(120, gn.timeLeft + 8);
        gn.cheerPulse = 0.8;
        const pts = Math.round(it.pts * lvlMult * diffMult);
        score += pts;
        addBurst(ox, oy, '#fde047', 16);
        addToast(lang === 'es' ? '⏱ ¡RELOJ EXTRA! +8s' : '⏱ EXTRA CLOCK! +8s', ox, oy - 26, '#fde047');
        ArcadeSound.sfx('item');
      } else if (it.kind === 'nieve_limon') {
        gn.timeLeft = Math.min(120, gn.timeLeft + 5);
        gn.slowSwing = 8.0;
        gn.nievePulse = 1.5;
        gn.cheerPulse = 0.8;
        const pts = Math.round(it.pts * lvlMult * diffMult);
        score += pts;
        addBurst(ox, oy, '#a3e635', 14);
        addToast(lang === 'es' ? '🍋 ¡NIEVE DE LIMÓN! +5s · LENTO' : '🍋 LIME NIEVE! +5s · SLOW', ox, oy - 26, '#a3e635');
        ArcadeSound.sfx('item');
      } else if (it.kind === 'nieve_coco') {
        gn.timeLeft = Math.min(120, gn.timeLeft + 5);
        gn.bugRepel = 9.0;
        gn.nievePulse = 1.5;
        gn.cheerPulse = 0.8;
        const pts = Math.round(120 * lvlMult * diffMult);
        score += pts;
        addBurst(ox, oy, '#e0f2fe', 16);
        addToast(lang === 'es' ? '🥥 ¡NIEVE DE COCO! +5s · SIN BICHOS' : '🥥 COCO NIEVE! +5s · BUGS GONE', ox, oy - 26, '#e0f2fe');
        ArcadeSound.sfx('item');
      } else {
        const pts = Math.round(it.pts * combo * lvlMult * diffMult * rexMult);
        score += pts;
        gn.totalRelics++;
        gn.cheerPulse = it.isKey ? 1.0 : 0.55;
        addBurst(ox, oy, '#ffd87a', it.isKey ? 18 : 10);
        if (it.isKey) {
          gn.collectedKeys.add(it.kind);
          const relicNames = {
            viking:  lang === 'es' ? 'CASCO VIKINGO' : 'VIKING HELM',
            brujula: lang === 'es' ? 'BRÚJULA' : 'COMPASS',
            sword:   lang === 'es' ? 'ESPADA ANTIGUA' : 'ANCIENT SWORD',
            rifle:   lang === 'es' ? 'RIFLE HISTÓRICO' : 'HISTORIC RIFLE',
            cannon:  lang === 'es' ? 'CAÑÓN DEL ABUELO' : 'GRANDPA’S CANNON',
            chest:   lang === 'es' ? 'COFRE SECRETO' : 'SECRET CHEST'
          };
          addToast(`✦ ${relicNames[it.kind] || 'RELIQUIA'} +${pts}!`, ox, oy - 26, '#fef08a');
          ArcadeSound.sfx('crit', combo);
        } else {
          addToast(`+${pts} ★ (×${combo})`, ox, oy - 22, '#ffd87a');
          ArcadeSound.sfx('star', combo);
        }
      }

      const remainingKeys = gn.items.filter(x => x.isKey).length;
      if (remainingKeys === 0) {
        const clearBonus = Math.round(300 * gn.level * diffMult);
        score += clearBonus;
        const bonusSec = Math.min(32, 22 + (gn.level - 1) * 2);
        gn.timeLeft = Math.min(120, gn.timeLeft + bonusSec);
        gn.levelClearT = 1.65;
        gn.parroquiaGlow = 1.0;
        gn.cheerPulse = 1.0;
        ArcadeSound.sfx('overtake');
        const pSc = gnToScreen(900, 320);
        const cSc = gnToScreen(500, 210);
        addBurst(pSc.x, pSc.y, '#ffd87a', 26);
        addToast(lang === 'es' ? `⛪ ¡SALIDA A LA PARROQUIA! +${clearBonus} · +${bonusSec}s` : `⛪ LA PARROQUIA EXIT! +${clearBonus} · +${bonusSec}s`, cSc.x, cSc.y, '#fef08a');
      }
    }

    function drawGanchoScene(time) {
      const isIdle = phase === 'idle';
      const vp = getGanchoViewport();

      // Seamless full-bleed sky & soil backdrop outside logical 1000x580 frame (ZERO black bars!)
      const splitY = vp.oy + GN_GROUND_Y * vp.scale;
      const fullSky = ctx.createLinearGradient(0, 0, 0, Math.max(40, splitY));
      fullSky.addColorStop(0.0, '#0c1230');
      fullSky.addColorStop(0.55, '#2b1846');
      fullSky.addColorStop(1.0, '#8a3d58');
      ctx.fillStyle = fullSky; ctx.fillRect(0, 0, stageW, Math.max(0, splitY + 4));
      const fullSoil = ctx.createLinearGradient(0, splitY, 0, stageH);
      fullSoil.addColorStop(0.0, '#8f522c');
      fullSoil.addColorStop(0.55, '#4a2410');
      fullSoil.addColorStop(1.0, '#2a1207');
      ctx.fillStyle = fullSoil; ctx.fillRect(0, splitY, stageW, Math.max(0, stageH - splitY));

      // Render entire Orizaba world & gameplay in exact 1000x580 logical space!
      ctx.save();
      ctx.translate(vp.ox, vp.oy);
      ctx.scale(vp.scale, vp.scale);

      const geo = ART.drawAbueloBackdrop(ctx, GN_W, GN_H, time, {
        cheerPulse: isIdle ? (Math.sin(time * 2.2) > 0.7 ? 0.5 : 0) : gn.cheerPulse,
        steamBoost: isIdle ? 0.2 : gn.steamBoost,
        nievePulse: isIdle ? 0.1 : gn.nievePulse,
        parroquiaGlow: isIdle ? 0.15 : gn.parroquiaGlow,
        selectedDino
      });

      gn.items.forEach(it => {
        if (it.kind === 'bug' && gn.bugRepel > 0 && !it.caught) {
          ctx.save(); ctx.globalAlpha = 0.28;
          ART.drawAbueloRelic(ctx, it.kind, it.x, it.y, time, 0.96, false);
          ctx.restore();
        } else {
          ART.drawAbueloRelic(ctx, it.kind, it.x, it.y, time, 0.96, it.caught);
        }
      });

      const ox = geo.winchX, oy = geo.winchY;
      let ang = gn.angle, len = gn.len, openAmt = gn.caught ? 0.15 : 1.0;
      if (isIdle) {
        ang = Math.PI * 0.5 + Math.sin(time * 1.55) * 1.15;
        len = 36 + Math.abs(Math.sin(time * 1.1)) * 78;
      }
      const hx = ox + Math.cos(ang) * len;
      const hy = oy + Math.sin(ang) * len;
      ART.drawAbueloHook(ctx, ox, oy, hx, hy, ang, openAmt, !isIdle && gn.turboReel > 0);

      if (!isIdle && gn.state === 'swing') {
        ctx.save();
        ctx.strokeStyle = gn.slowSwing > 0 ? 'rgba(163, 230, 53, 0.58)' : 'rgba(255, 216, 122, 0.36)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(ox + Math.cos(ang) * (len + 96), oy + Math.sin(ang) * (len + 96));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      if (!isIdle) {
        const barY = geo.groundY + 38;
        const urgent = gn.timeLeft <= 10;
        const clkTxt = `⏱ ${Math.ceil(gn.timeLeft)}s · ${lang === 'es' ? 'NV' : 'LV'} ${gn.level}`;
        ctx.save();
        ctx.font = '800 12.5px "Plus Jakarta Sans", sans-serif';
        const cw = ctx.measureText(clkTxt).width + 24;
        const cx = 232;
        ctx.fillStyle = urgent ? 'rgba(159, 18, 57, 0.92)' : 'rgba(10, 16, 36, 0.88)';
        ctx.strokeStyle = urgent ? '#fb7185' : '#ebd08c'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(cx - cw * 0.5, barY - 13, cw, 26, 13); ctx.fill(); ctx.stroke();
        ctx.fillStyle = urgent ? '#ffe4e6' : '#fef08a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(clkTxt, cx, barY);

        const slotW = 28;
        const trayW = GANCHO_KEY_TYPES.length * slotW + 24;
        const tx = 615;
        ctx.fillStyle = 'rgba(10, 16, 36, 0.88)';
        ctx.strokeStyle = '#ebd08c'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(tx, barY - 14, trayW, 28, 14); ctx.fill(); ctx.stroke();
        GANCHO_KEY_TYPES.forEach((k, idx) => {
          const sx = tx + 12 + idx * slotW + slotW * 0.5;
          const got = gn.collectedKeys.has(k);
          ctx.save();
          ctx.globalAlpha = got ? 1.0 : 0.25;
          ART.drawAbueloRelic(ctx, k, sx, barY, 0, 0.46, true);
          ctx.restore();
        });
        ctx.restore();
      }

      // Radiant golden memorial dedication in the clear twilight sky (ALWAYS legible, never covered!)
      ctx.save();
      const memText = '✦ En memoria de mis abuelitas Elbita y Rosita, y de mi hermana, Sayrita ✦';
      ctx.font = 'italic 600 17px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const skyBandY = isIdle ? 104 : 62;
      ctx.fillStyle = '#ffe9a8';
      ctx.shadowColor = 'rgba(255, 216, 122, 0.92)';
      ctx.shadowBlur = 14;
      ctx.fillText(memText, 500, skyBandY);
      ctx.restore();

      ctx.restore();
    }

    function drawCallout(text, x, y, strokeCol) {
      ctx.save();
      ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
      const tw = ctx.measureText(text).width + 16;
      const cx = Math.max(tw * 0.5 + 8, Math.min(stageW - tw * 0.5 - 8, x));
      ctx.fillStyle = 'rgba(4, 10, 24, 0.85)'; ctx.strokeStyle = strokeCol; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(cx - tw * 0.5, y - 12, tw, 22, 11); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, cx, y - 1);
      ctx.restore();
    }

    function drawLivePreview(time) {
      const isEs = lang === 'es';
      if (mode === 'horizon') {
        const groundY = stageH * 0.68;
        ctx.strokeStyle = '#ffd87a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(stageW * 0.06, groundY); ctx.lineTo(stageW, groundY); ctx.stroke();
        ART.drawBlackHole(ctx, stageW * 0.09, groundY - 38, time, bhImg, bhLoaded, 0.2);

        const speed = 115, kinds = ['books', 'chipi_shipi', 'quetzal', 'duedate'];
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
      if (screenShake > 0) screenShake = Math.max(0, screenShake - dt * 28);

      if (rouletteTimer > 0) {
        rouletteTimer = Math.max(0, rouletteTimer - dt);
        const keys = Object.keys(MEX_ITEMS);
        rouletteShow = keys[Math.floor(time * 18) % keys.length];
        drawItemBox();
      }

      if (phase === 'playing') {
        if (mode === 'horizon') updateHorizon(dt);
        else if (mode === 'shooter') updateShooter(dt);
        else if (mode === 'orbital') updateOrbital(dt);
        else if (mode === 'pinata') updatePinata(dt);
        else if (mode === 'exam') updateExam(dt);
        else if (mode === 'obsidian') updateObsidian(dt);
        else updateGancho(dt);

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
        if (mode !== 'pinata') hudScore.textContent = String(Math.floor(score)).padStart(4, '0');
        if (mode !== 'gancho') {
          hudFever.classList.toggle('is-hidden', tigerTimer <= 0);
          hudAxolotl.classList.toggle('is-hidden', axolotlTimer <= 0);
        }
        hudCombo.classList.toggle('is-hidden', combo <= 1 && loteriaTimer <= 0);
        hudCombo.textContent = loteriaTimer > 0 ? `×${combo * 2} 🃏` : `×${combo}`;
        updateNextRivalHud();
      } else if (phase === 'sucking') {
        suckAnim += dt / 0.65;
        if (suckAnim >= 1) showGameOver();
      }

      ctx.save();
      if (screenShake > 0.2) {
        ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
      }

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
            if (pk.heart) {
              ctx.save(); ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillStyle = '#fb7185'; ctx.shadowColor = '#fb7185'; ctx.shadowBlur = 12;
              ctx.fillText('♥', pk.x, pk.y); ctx.restore();
            } else if (pk.pinata) ART.drawPinata(ctx, pk.x, pk.y, time, 0.95);
            else ART.drawStar(ctx, pk.x, pk.y, time, 0.9);
          }
          for (const en of sh.enemies) ART.drawObstacle(ctx, en.kind, en.x, en.y, time, { lang, hostile: true, charging: en.shootCd < 0.55 });
          if (sh.boss) {
            const b = sh.boss;
            ctx.save();
            if (b.which === 0) ART.drawObstacle(ctx, 'exam5', b.x, b.y + 26, time, { scale: 1.75, lang, hostile: true, charging: b.fireCd < 0.45 });
            else if (b.which === 1 && maestraLoaded) {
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
          for (const eb of sh.eBullets) {
            if (eb.kind === 'megaball') {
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
              ctx.save(); ctx.shadowColor = '#ff2a55'; ctx.shadowBlur = 12;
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
      } else if (mode === 'orbital') {
        drawOrbitalScene(time);
      } else if (mode === 'pinata') {
        drawPinataScene(time);
      } else if (mode === 'exam') {
        drawExamScene(time);
      } else if (mode === 'obsidian') {
        drawObsidianScene(time);
      } else {
        drawGanchoScene(time);
      }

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
      ctx.restore();

      requestAnimationFrame(loop);
    }

    applyLang(lang);
    resetIdle();
    if (arenaFrame) { arenaFrame.classList.toggle('is-orbital-mode', mode === 'orbital'); arenaFrame.classList.toggle('is-gancho-mode', mode === 'gancho'); resize(); }
    const fsDropBtn = document.getElementById('fs-drop-btn');
    const fsJumpBtn = document.getElementById('fs-jump-btn');
    if (fsDropBtn) {
      fsDropBtn.addEventListener('pointerdown', e => {
        e.preventDefault(); e.stopPropagation();
        if (phase !== 'playing') return;
        duckHeld = true;
        if (mode === 'horizon' && hz.y > 4) { hz.vy = Math.min(hz.vy, -940); ArcadeSound.sfx('slam'); }
        else if (mode === 'orbital' && orb.h > 4) { orb.vh = Math.min(orb.vh, -760); ArcadeSound.sfx('slam'); }
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => fsDropBtn.addEventListener(ev, () => { duckHeld = false; }));
    }
    if (fsJumpBtn) {
      fsJumpBtn.addEventListener('pointerdown', e => {
        e.preventDefault(); e.stopPropagation();
        if (phase !== 'playing') return;
        if (mode === 'horizon') { jumpHeld = true; startHorizonJump(); }
        else if (mode === 'orbital') startOrbitalJump();
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => fsJumpBtn.addEventListener(ev, () => { jumpHeld = false; }));
    }
    MODES.forEach(m => fetchLB(m));
    requestAnimationFrame(loop);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootArcade, { once: true });
  else bootArcade();
})();
