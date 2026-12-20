/* =========================================================================
   DIGITAL CULTURE HUB — TuMaestra_
   Exact definitive ES/EN copy, accessible galleries & AcademicRex hook.
   Zero invented stats, bios, schedules, or third-party images.
   ========================================================================= */
(() => {
  'use strict';

  const STATE = window.SITE_STATE || (window.SITE_STATE = {
    currentLang: 'en',
    activeRealm: 'digital',
    targetScrollRatio: 0,
    rexNoteIndex: 0
  });
  STATE.activeRealm = 'digital';

  const ANIME_SCENES = [
    {
      src: 'assets/digital/scene-naruto-sasuke.jpg',
      work: 'Naruto',
      alt: {
        es: 'Escena de Naruto: Naruto y Sasuke con sus collares.',
        en: 'Scene from Naruto: Naruto and Sasuke with their necklaces.'
      },
      pending: {
        es: 'Naruto y Sasuke con sus collares · Imagen pendiente',
        en: 'Naruto and Sasuke with their necklaces · Image pending'
      }
    },
    {
      src: 'assets/digital/scene-edward-alphonse.jpg',
      work: 'Fullmetal Alchemist: Brotherhood',
      alt: {
        es: 'Escena de Fullmetal Alchemist: Brotherhood: Edward y Alphonse de espaldas.',
        en: 'Scene from Fullmetal Alchemist: Brotherhood: Edward and Alphonse from behind.'
      },
      pending: {
        es: 'Edward y Alphonse de espaldas · Imagen pendiente',
        en: 'Edward and Alphonse from behind · Image pending'
      }
    },
    {
      src: 'assets/digital/scene-edward-flowers.jpg',
      work: 'Fullmetal Alchemist: Brotherhood',
      alt: {
        es: 'Escena de Fullmetal Alchemist: Brotherhood: la mano de Edward entre las flores.',
        en: 'Scene from Fullmetal Alchemist: Brotherhood: Edward’s hand among the flowers.'
      },
      pending: {
        es: 'La mano de Edward entre las flores · Imagen pendiente',
        en: 'Edward’s hand among the flowers · Image pending'
      }
    },
    {
      src: 'assets/digital/scene-meruem-komugi.jpg',
      work: 'Hunter × Hunter',
      alt: {
        es: 'Escena de Hunter × Hunter: Meruem y Komugi jugando Gungi.',
        en: 'Scene from Hunter × Hunter: Meruem and Komugi playing Gungi.'
      },
      pending: {
        es: 'Meruem y Komugi jugando Gungi · Imagen pendiente',
        en: 'Meruem and Komugi playing Gungi · Image pending'
      }
    }
  ];

  const FEMALE_CHARACTERS = [
    {
      name: 'Yoruichi Shihōin',
      work: 'Bleach',
      src: 'assets/digital/char-yoruichi.jpg',
      alt: { es: 'Yoruichi Shihōin de Bleach.', en: 'Yoruichi Shihōin from Bleach.' }
    },
    {
      name: 'Mirko (Rumi Usagiyama)',
      work: 'My Hero Academia',
      src: 'assets/digital/char-mirko.jpg',
      alt: { es: 'Mirko (Rumi Usagiyama) de My Hero Academia.', en: 'Mirko (Rumi Usagiyama) from My Hero Academia.' }
    },
    {
      name: 'Casca',
      work: 'Berserk',
      src: 'assets/digital/char-casca.jpg',
      alt: { es: 'Casca de Berserk.', en: 'Casca from Berserk.' }
    },
    {
      name: 'Olivier Mira Armstrong',
      work: 'Fullmetal Alchemist: Brotherhood',
      src: 'assets/digital/char-olivier.jpg',
      alt: { es: 'Olivier Mira Armstrong de Fullmetal Alchemist: Brotherhood.', en: 'Olivier Mira Armstrong from Fullmetal Alchemist: Brotherhood.' }
    },
    {
      name: 'Soi Fon',
      work: 'Bleach',
      src: 'assets/digital/char-soifon.jpg',
      alt: { es: 'Soi Fon de Bleach.', en: 'Soi Fon from Bleach.' }
    },
    {
      name: 'Oscar François de Jarjayes',
      work: 'The Rose of Versailles',
      src: 'assets/digital/char-oscar.jpg',
      alt: { es: 'Oscar François de Jarjayes de The Rose of Versailles.', en: 'Oscar François de Jarjayes from The Rose of Versailles.' }
    },
    {
      name: 'San',
      work: 'Princess Mononoke',
      src: 'assets/digital/char-san.jpg',
      alt: { es: 'San de Princess Mononoke.', en: 'San from Princess Mononoke.' }
    }
  ];

  const STREAM_MEDIA = [
    {
      kind: 'image',
      src: 'assets/digital/vtuber-1.png',
      alt: { es: 'Avatar VTuber de TuMaestra_.', en: 'VTuber avatar of TuMaestra_.' },
      caption: { es: 'Avatar VTuber', en: 'VTuber Avatar' },
      pending: { es: 'VTuber · Imagen pendiente', en: 'VTuber · Image pending' }
    },
    {
      kind: 'image',
      src: 'assets/digital/vtuber-2.png',
      alt: { es: 'Avatar VTuber alternativo de TuMaestra_.', en: 'Alternate VTuber avatar of TuMaestra_.' },
      caption: { es: 'Avatar VTuber', en: 'VTuber Avatar' },
      pending: { es: 'VTuber · Imagen pendiente', en: 'VTuber · Image pending' }
    },
    {
      kind: 'video',
      src: 'assets/digital/twitch-clip-1.mp4',
      alt: { es: 'Clip de transmisión en Twitch de TuMaestra_.', en: 'Twitch stream clip from TuMaestra_.' },
      caption: { es: 'Clip de Twitch', en: 'Twitch Clip' },
      pending: { es: 'Clip de Twitch · Video pendiente', en: 'Twitch Clip · Video pending' }
    }
  ];

  const PROJECTS = [
    {
      name: 'Wiwika',
      year: '2017–2019',
      es: 'Proyecto de incubación de una aplicación móvil destinada a facilitar viajes más económicos para personas de ingresos medios y bajos en México. Lideré el equipo de desarrollo. Proyecto suspendido.',
      en: 'An incubated mobile app project designed to make travel more affordable for middle- and lower-income people in Mexico. I led the development team. Project suspended.'
    },
    {
      name: '2Helpers',
      year: '2018',
      es: 'Propuesta de aplicación móvil que incorporaba dinámicas de juego para facilitar que niñas de comunidades rurales compartieran información sobre salud sexual con profesionales especializados. Segundo lugar en el Health Track Hackathon de Talent Land Guadalajara.',
      en: 'A proposed mobile application incorporating game-based interactions to help girls in rural communities share sexual health information with specialized professionals. Second place at the Health Track Hackathon, Talent Land Guadalajara.'
    },
    {
      name: 'Cavána',
      year: '2019',
      es: 'Proyecto desarrollado durante el Responsible Production and Consumption Hackathon de Talent Land Guadalajara. Tercer lugar.',
      en: 'Project developed during the Responsible Production and Consumption Hackathon at Talent Land Guadalajara. Third place.'
    },
    {
      name: 'Tekio',
      year: '2020',
      es: 'Proyecto presentado durante el Talent Land Guadalajara at Home Hackathon. Tercer lugar.',
      en: 'Project presented during the Talent Land Guadalajara at Home Hackathon. Third place.'
    },
    {
      name: 'Not Obsolescence Entrepreneurs',
      year: '2018–2021',
      es: 'Comunidad que cofundé junto con Ana Cristina Villarreal Toral, dedicada a impulsar iniciativas con impacto académico y social en ecología, tecnología y emprendimiento.',
      en: 'A community I co-founded with Ana Cristina Villarreal Toral, dedicated to supporting initiatives with academic and social impact in ecology, technology, and entrepreneurship.'
    }
  ];

  const DCOPY = {
    en: {
      pageTitle: 'Digital Culture Hub — TuMaestra_',
      backHome: '← Home',
      title: 'Digital Culture Hub',
      tagline: 'TuMaestra_ · Gaming, Animation & Digital Culture',
      lead: 'Video games, anime, and digital culture have been part of my life since the nights I spent watching Inuyasha and Samurai X during elementary and middle school. I also grew up playing PlayStation and Nintendo, especially Pokémon and The Legend of Zelda. Over time, these interests have become spaces for creating, learning, and sharing with others. Through my livestreams, online content, and digital projects, I continue exploring new ways to play, imagine, and build communities.',
      manifestoTitle: 'Play Brown. Play Loud.',
      manifestoBody: 'Play Brown, Play Loud comes from my belief that equity must also exist within video games, the communities surrounding them, and the spaces where we share our experiences as players and content creators. I want women and racialized people to be able to participate, express themselves, and find representations that reflect the diversity of their experiences.',
      navGaming: 'Gaming & Streaming',
      navAnime: 'Anime & Pop Culture',
      navCommunity: 'TuMaestra & Community',
      navProjects: 'Digital Projects',
      navExperiments: 'Digital Experiments',
      secGaming: 'Gaming & Streaming',
      gamingP1: 'I have always loved playing video games, long before I started streaming on Twitch. I currently stream Overwatch, Fortnite, ARC Raiders, and Age of Empires, although my streams often go far beyond the games themselves.',
      gamingP2: 'Between matches, conversations about anime, personal stories, and everyday experiences, streaming has become a space where I enjoy both playing and spending time with the people who join me. I also occasionally use different VTuber avatars, which I change over time, ranging from anime characters to a duck.',
      twitchCta: 'Twitch (@tumaestra_) ↗',
      secAnime: 'Anime & Pop Culture',
      animeP1: 'I grew up watching Inuyasha, Rurouni Kenshin, Ranma ½, Beyblade, Pokémon, and Digimon. Over the years, my interest in anime expanded across different genres and storytelling traditions, from shōnen and shōjo to seinen and josei. I keep up with new anime seasons and always try to find time to enjoy at least one episode. I also love manga, webtoons, and Korean, Japanese, and Chinese dramas.',
      animeP2: 'Fullmetal Alchemist: Brotherhood and Hunter × Hunter hold a special place among my favorites, particularly the Chimera Ant arc of the latter. I also enjoy series such as Naruto, whose protagonist is my favorite anime character, Frieren, Bleach, Code Geass, Vinland Saga, Attack on Titan, and many others.',
      animeP3: 'My interests also extend to toys, collectibles, and other forms of animation. I am interested in how these cultural expressions continue to be part of our adult lives, our memories, and the communities we build around them.',
      scenesLabel: 'Favorite Scenes',
      prevSceneAria: 'Previous scene',
      nextSceneAria: 'Next scene',
      subFemaleChars: 'Female Characters I Admire',
      femaleCharsIntro: 'I also admire female characters who have their own convictions, independence, and the determination to act according to what they believe is right. I am particularly drawn to those who stand out for their strength, intelligence, or autonomy, but also for the complexity of their stories and the roles they play within them. I value portrayals in which women have meaningful character development and play an important part in the narrative.',
      charPending: 'Image pending',
      subObsessions: 'Little Obsessions',
      mudkipTitle: 'Mudkip',
      mudkipText: 'My favorite Pokémon is Mudkip. It was the first Pokémon I chose in Pokémon Sapphire, and I named it Zuli because of its blue color. Even today, my friends know that a Mudkip plushie is always a welcome gift.',
      mudkipPending: 'Mudkip · Image pending',
      dinoTitle: 'Dinosaurs',
      dinoText: 'Dinosaurs have fascinated me for as long as I can remember. It is an interest I have never outgrown, and one that continues to appear in my collections, decorations, and small personal projects.',
      dinoPending: 'Dinosaur Christmas tree · Photo pending',
      rexRefBtn: 'Say hello to Academic Rex →',
      secCommunity: 'TuMaestra & Community',
      commP1: 'The name TuMaestra grew out of my experience as a teacher and a curiosity for learning that has always stayed with me. Over time, I discovered that I enjoyed sharing what I knew just as much as continuing to learn from others.',
      commP2: 'That same curiosity shapes the content I share today. On Instagram and TikTok, I combine moments from my streams, humor, references to Mexican and Latin American culture, video games, anime, and educational content. I am particularly interested in opening conversations about representations of gender and race in popular culture and about who is able to find a place within gaming communities.',
      commP3: 'Through Twitch and Discord, I have built a community with whom I share much more than gaming sessions. We talk about anime, work, studies, personal experiences, and whatever else comes up. I value having a space where we can speak openly and comfortably, regardless of our different backgrounds or stages of life.',
      secProjects: 'Digital Projects',
      researchBridge: 'For my complete academic trajectory, visit <a href="research.html">Research Conservatory</a>.',
      secExperiments: 'Digital Experiments',
      expSiteTitle: 'This Website',
      expSiteBody: 'This website is also one of my digital projects. I conceived, designed, and coded it using HTML, CSS, and JavaScript, bringing together different aspects of my work in a bilingual space that continues to evolve.',
      expRexStatus: 'Coming Soon',
      expRexTitle: 'Academic Rex',
      expRexBody: 'An interactive experiment currently in development.',
      footerCredit: '© 2027 TuMaestra_ · Digital Culture Hub',
      footerContact: 'Contact',
      rexNotes: [
        'Welcome to TuMaestra_’s Digital Culture Hub—where video games, anime, and dinosaurs live together.',
        'Play Brown. Play Loud.',
        'Academic Rex is an interactive experiment in development—coming soon!'
      ]
    },
    es: {
      pageTitle: 'Digital Culture Hub — TuMaestra_',
      backHome: '← Inicio',
      title: 'Digital Culture Hub',
      tagline: 'TuMaestra_ · Gaming, Animation & Digital Culture',
      lead: 'Los videojuegos, el anime y la cultura digital forman parte de mi vida desde que veía Inuyasha y Samurai X durante las madrugadas de mis años de primaria y secundaria. También crecí jugando PlayStation y Nintendo, especialmente Pokémon y The Legend of Zelda. Con el tiempo, estos intereses se han convertido en espacios para crear, aprender y compartir con otras personas. A través de mis transmisiones en vivo, mis publicaciones y mis proyectos digitales, continúo explorando nuevas formas de jugar, imaginar y construir comunidades.',
      manifestoTitle: 'Play Brown. Play Loud.',
      manifestoBody: 'Play Brown, Play Loud nace de mi convicción de que la equidad también debe existir dentro de los videojuegos, en las comunidades que los rodean y en los espacios donde compartimos nuestras experiencias como jugadores y creadores de contenido. Me interesa que las mujeres y las personas racializadas puedan participar, expresarse y encontrar representaciones que reflejen la diversidad de sus experiencias.',
      navGaming: 'Gaming & Streaming',
      navAnime: 'Anime & Pop Culture',
      navCommunity: 'TuMaestra & Community',
      navProjects: 'Digital Projects',
      navExperiments: 'Digital Experiments',
      secGaming: 'Gaming & Streaming',
      gamingP1: 'Siempre me ha encantado jugar videojuegos, mucho antes de comenzar a transmitir en Twitch. Actualmente comparto partidas de Overwatch, Fortnite, ARC Raiders y Age of Empires, aunque mis transmisiones suelen ir mucho más allá del juego.',
      gamingP2: 'Entre partidas, conversaciones sobre anime, historias personales y experiencias cotidianas, el stream se ha convertido en un espacio donde disfruto tanto jugar como pasar tiempo con quienes me acompañan. En ocasiones también utilizo distintos avatares VTuber, que cambio con el tiempo, desde personajes de anime hasta un pato.',
      twitchCta: 'Twitch (@tumaestra_) ↗',
      secAnime: 'Anime & Pop Culture',
      animeP1: 'Crecí viendo Inuyasha, Rurouni Kenshin, Ranma ½, Beyblade, Pokémon y Digimon. Con los años, mi interés por el anime se extendió a distintos géneros y formas de narrar, desde el shōnen y el shōjo hasta el seinen y el josei. Actualmente sigo las nuevas temporadas y siempre intento encontrar un momento para disfrutar al menos un episodio. También me gustan el manga, los webtoons y los dramas coreanos, japoneses y chinos.',
      animeP2: 'Fullmetal Alchemist: Brotherhood y Hunter × Hunter ocupan un lugar especial entre mis favoritos, particularmente el arco de las Hormigas Quimera de este último. También disfruto historias como Naruto, cuyo protagonista es mi personaje favorito del anime, Frieren, Bleach, Code Geass, Vinland Saga, Attack on Titan y muchas otras.',
      animeP3: 'Mis intereses también se extienden a los juguetes, los coleccionables y otras formas de animación. Me interesa cómo estas expresiones continúan formando parte de nuestras vidas adultas, de nuestros recuerdos y de las comunidades que construimos alrededor de ellas.',
      scenesLabel: 'Escenas favoritas',
      prevSceneAria: 'Escena anterior',
      nextSceneAria: 'Escena siguiente',
      subFemaleChars: 'Personajes femeninos que admiro',
      femaleCharsIntro: 'También admiro a los personajes femeninos que tienen convicciones propias, independencia y la determinación de actuar conforme a lo que consideran correcto. Me gustan especialmente aquellos que destacan por su fortaleza, inteligencia o autonomía, pero también por la complejidad de sus historias y el lugar que ocupan dentro de ellas. Valoro las representaciones en las que las mujeres tienen un desarrollo propio y desempeñan un papel importante en la narración.',
      charPending: 'Imagen pendiente',
      subObsessions: 'Pequeñas obsesiones',
      mudkipTitle: 'Mudkip',
      mudkipText: 'Mi Pokémon favorito es Mudkip. Fue el primero que elegí en Pokémon Zafiro y lo llamé Zuli, por su color azul. Hasta el día de hoy, mis amigos saben que siempre pueden regalarme un peluche de Mudkip.',
      mudkipPending: 'Mudkip · Imagen pendiente',
      dinoTitle: 'Dinosaurios',
      dinoText: 'Los dinosaurios me fascinan desde que tengo memoria. Es un interés que nunca he dejado atrás y que continúa apareciendo en mis colecciones, decoraciones y pequeños proyectos personales.',
      dinoPending: 'Árbol de Navidad con dinosaurios · Foto pendiente',
      rexRefBtn: 'Saludar a Academic Rex →',
      secCommunity: 'TuMaestra & Community',
      commP1: 'El nombre TuMaestra nació de mi experiencia como docente y de una curiosidad por aprender que siempre me ha acompañado. Con el tiempo descubrí que disfrutaba tanto compartir mis conocimientos como seguir aprendiendo de otras personas.',
      commP2: 'Esa misma curiosidad forma parte del contenido que comparto actualmente. En Instagram y TikTok combino momentos de mis transmisiones, humor, referencias a la cultura mexicana y latinoamericana, videojuegos, anime y contenido de divulgación. Me interesa especialmente abrir conversaciones sobre las representaciones de género y raza en la cultura popular y sobre quiénes encuentran espacio dentro de las comunidades de videojuegos.',
      commP3: 'En Twitch y Discord he construido una comunidad con la que comparto mucho más que partidas. Hablamos de anime, trabajo, estudios, experiencias personales y cualquier tema que surja. Me gusta que sea un espacio donde podamos conversar con confianza, sin importar nuestras distintas trayectorias o etapas de vida.',
      secProjects: 'Digital Projects',
      researchBridge: 'Para consultar mi trayectoria académica completa, visita <a href="research.html">Research Conservatory</a>.',
      secExperiments: 'Digital Experiments',
      expSiteTitle: 'This Website',
      expSiteBody: 'Este sitio web es también uno de mis proyectos digitales. Lo concebí, diseñé y programé utilizando HTML, CSS y JavaScript, reuniendo mis distintas facetas en un espacio bilingüe que continúa evolucionando.',
      expRexStatus: 'Próximamente',
      expRexTitle: 'Academic Rex',
      expRexBody: 'Un experimento interactivo en desarrollo.',
      footerCredit: '© 2027 TuMaestra_ · Digital Culture Hub',
      footerContact: 'Contacto',
      rexNotes: [
        'Bienvenido al Digital Culture Hub de TuMaestra_, donde conviven videojuegos, anime y dinosaurios.',
        'Play Brown. Play Loud.',
        'Academic Rex es un experimento interactivo en desarrollo. ¡Próximamente!'
      ]
    }
  };

  window.SITE_COPY = window.SITE_COPY || {};
  window.SITE_COPY.en = Object.assign(window.SITE_COPY.en || {}, { rexNotes: DCOPY.en.rexNotes });
  window.SITE_COPY.es = Object.assign(window.SITE_COPY.es || {}, { rexNotes: DCOPY.es.rexNotes });

  function getSavedLang() {
    try { return localStorage.getItem('mfg_lang') === 'es' ? 'es' : 'en'; } catch { return 'en'; }
  }
  function saveLang(lang) {
    try { localStorage.setItem('mfg_lang', lang); } catch {}
  }

  // Wire clean fallback if an asset has not been provided yet
  function attachMediaFallback(frame, pendingLabel) {
    const media = frame.querySelector('img, video');
    if (!media) return;
    const onMissing = () => {
      media.remove();
      frame.classList.add('is-pending');
      const span = document.createElement('span');
      span.className = 'dig-media-placeholder';
      span.textContent = pendingLabel;
      frame.appendChild(span);
    };
    media.addEventListener('error', onMissing, { once: true });
    if (media.tagName === 'VIDEO') {
      const srcEl = media.querySelector('source');
      if (srcEl) srcEl.addEventListener('error', onMissing, { once: true });
    }
  }

  function renderStreamMedia(lang) {
    const wrap = document.getElementById('dig-stream-media');
    if (!wrap) return;
    wrap.innerHTML = '';
    STREAM_MEDIA.forEach(item => {
      const card = document.createElement('figure');
      card.className = 'dig-media-card';
      const frame = document.createElement('div');
      frame.className = 'dig-media-frame';

      if (item.kind === 'video') {
        frame.innerHTML = `<video controls playsinline preload="metadata" aria-label="${item.alt[lang]}"><source src="${item.src}" type="video/mp4" /></video>`;
      } else {
        frame.innerHTML = `<img src="${item.src}" alt="${item.alt[lang]}" loading="lazy" />`;
      }
      attachMediaFallback(frame, item.pending[lang]);

      const cap = document.createElement('figcaption');
      cap.className = 'dig-media-caption';
      cap.textContent = item.caption[lang];
      card.appendChild(frame);
      card.appendChild(cap);
      wrap.appendChild(card);
    });
  }

  function renderScenes(lang) {
    const track = document.getElementById('dig-scenes-track');
    if (!track) return;
    track.innerHTML = '';
    ANIME_SCENES.forEach(sc => {
      const fig = document.createElement('figure');
      fig.className = 'dig-scene-slide';
      const frame = document.createElement('div');
      frame.className = 'dig-scene-frame';
      frame.innerHTML = `<img src="${sc.src}" alt="${sc.alt[lang]}" loading="lazy" />`;
      attachMediaFallback(frame, sc.pending[lang]);

      const cap = document.createElement('figcaption');
      cap.className = 'dig-scene-title';
      cap.textContent = sc.work;
      fig.appendChild(frame);
      fig.appendChild(cap);
      track.appendChild(fig);
    });
  }

  function renderCharacters(lang) {
    const grid = document.getElementById('dig-chars-grid');
    if (!grid) return;
    grid.innerHTML = '';
    FEMALE_CHARACTERS.forEach(ch => {
      const fig = document.createElement('figure');
      fig.className = 'dig-char-card';
      const frame = document.createElement('div');
      frame.className = 'dig-char-frame';
      frame.innerHTML = `<img src="${ch.src}" alt="${ch.alt[lang]}" loading="lazy" />`;
      attachMediaFallback(frame, `${ch.name} · ${DCOPY[lang].charPending}`);

      const cap = document.createElement('figcaption');
      cap.className = 'dig-char-info';
      cap.innerHTML = `<div class="dig-char-name">${ch.name}</div><div class="dig-char-work">${ch.work}</div>`;
      fig.appendChild(frame);
      fig.appendChild(cap);
      grid.appendChild(fig);
    });
  }

  function renderObsessionImages(lang) {
    const slots = [
      { id: 'obs-mudkip-frame', src: 'assets/digital/obsession-mudkip.jpg', alt: lang === 'es' ? 'Mudkip, Pokémon favorito.' : 'Mudkip, favorite Pokémon.', pending: DCOPY[lang].mudkipPending },
      { id: 'obs-dino-frame', src: 'assets/digital/obsession-dino-tree.jpg', alt: lang === 'es' ? 'Árbol de Navidad decorado con dinosaurios.' : 'Christmas tree decorated with dinosaurs.', pending: DCOPY[lang].dinoPending }
    ];
    slots.forEach(s => {
      const frame = document.getElementById(s.id);
      if (!frame) return;
      frame.className = 'dig-media-frame';
      frame.innerHTML = `<img src="${s.src}" alt="${s.alt}" loading="lazy" />`;
      attachMediaFallback(frame, s.pending);
    });
  }

  function renderProjects(lang) {
    const grid = document.getElementById('dig-projects-grid');
    if (!grid) return;
    grid.innerHTML = PROJECTS.map(p => `
      <article class="dig-project-card">
        <div class="dig-project-head">
          <h3 class="dig-project-name">${p.name}</h3>
          <span class="dig-project-year">${p.year}</span>
        </div>
        <p class="dig-project-desc">${p[lang]}</p>
      </article>
    `).join('');
  }

  const HTML_KEYS = new Set(['researchBridge']);

  function renderLang(lang) {
    STATE.currentLang = lang;
    document.documentElement.lang = lang;
    document.title = DCOPY[lang].pageTitle;

    document.querySelectorAll('[data-dcopy]').forEach(el => {
      const k = el.dataset.dcopy;
      if (DCOPY[lang][k] !== undefined) {
        if (HTML_KEYS.has(k)) el.innerHTML = DCOPY[lang][k];
        else el.textContent = DCOPY[lang][k];
      }
    });

    const prevBtn = document.getElementById('scenes-prev');
    const nextBtn = document.getElementById('scenes-next');
    if (prevBtn) prevBtn.setAttribute('aria-label', DCOPY[lang].prevSceneAria);
    if (nextBtn) nextBtn.setAttribute('aria-label', DCOPY[lang].nextSceneAria);

    renderStreamMedia(lang);
    renderScenes(lang);
    renderCharacters(lang);
    renderObsessionImages(lang);
    renderProjects(lang);

    const enEl = document.getElementById('lang-en');
    const esEl = document.getElementById('lang-es');
    if (enEl) enEl.classList.toggle('lang-active', lang === 'en');
    if (esEl) esEl.classList.toggle('lang-active', lang === 'es');

    if (window.SITE_SKY && window.SITE_SKY.syncRexNoteLang) {
      window.SITE_SKY.syncRexNoteLang();
    }
  }

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = STATE.currentLang === 'en' ? 'es' : 'en';
      saveLang(next);
      document.body.classList.add('lang-fading');
      setTimeout(() => {
        renderLang(next);
        document.body.classList.remove('lang-fading');
      }, 110);
    });
  }

  // Accessible horizontal carousel controls (buttons + keyboard arrows)
  const scenesTrack = document.getElementById('dig-scenes-track');
  const prevSceneBtn = document.getElementById('scenes-prev');
  const nextSceneBtn = document.getElementById('scenes-next');
  function stepCarousel(dir) {
    if (!scenesTrack) return;
    const slide = scenesTrack.querySelector('.dig-scene-slide');
    const step = slide ? slide.getBoundingClientRect().width + 20 : 320;
    scenesTrack.scrollBy({ left: dir * step, behavior: 'smooth' });
  }
  if (prevSceneBtn) prevSceneBtn.addEventListener('click', () => stepCarousel(-1));
  if (nextSceneBtn) nextSceneBtn.addEventListener('click', () => stepCarousel(1));
  if (scenesTrack) {
    scenesTrack.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); stepCarousel(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepCarousel(-1); }
    });
  }

  // Discreet AcademicRex reference button in Little Obsessions -> triggers existing Rex
  const rexRef = document.getElementById('dig-rex-ref');
  if (rexRef) {
    rexRef.addEventListener('click', () => {
      const rexBtn = document.getElementById('rex-btn');
      if (rexBtn) rexBtn.click();
    });
  }

  const siteHeader = document.getElementById('site-header');
  const subnavLinks = Array.from(document.querySelectorAll('.dig-subnav a'));
  const sections = subnavLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    STATE.targetScrollRatio = Math.min(Math.max(y / maxScroll, 0), 1);
    if (siteHeader) siteHeader.classList.toggle('scrolled', y > 24);

    let currentId = sections[0] ? sections[0].id : '';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 165) currentId = sec.id;
    }
    subnavLinks.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === `#${currentId}`));

    const dividers = document.querySelectorAll('.dig-hero, .dig-manifesto, .dig-subnav, .res-section:not(:last-of-type)');
    const vh = window.innerHeight || 800;
    const vhLine = vh * 0.86;
    dividers.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.bottom <= vhLine) sec.classList.add('is-gold-lit');
      else if (rect.bottom > vh + 60) sec.classList.remove('is-gold-lit');
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  renderLang(getSavedLang());

  if (window.SITE_SKY && window.SITE_SKY.start) {
    window.SITE_SKY.start();
  }

  // Subtle 1px scroll progress bar at top of viewport
  let progBar = document.getElementById('scroll-progress-bar');
  if (!progBar) {
    progBar = document.createElement('div');
    progBar.id = 'scroll-progress-bar';
    progBar.className = 'scroll-progress-bar';
    progBar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(progBar);
  }
  function updateProgBar() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    progBar.style.width = `${Math.min(Math.max((y / maxScroll) * 100, 0), 100).toFixed(2)}%`;
  }
  window.addEventListener('scroll', updateProgBar, { passive: true });
  updateProgBar();
})();
