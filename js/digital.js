/* =========================================================================
   DIGITAL CULTURE HUB — TuMaestra_ (v49)
   Open-sky box-free layout, streamlined Anime & Pop Culture,
   frameless cutouts & transparent VTuber GIFs, Ringed Planet + Tetris!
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

  const SOCIAL_REELS = [
    {
      gif: 'assets/digital/social-reel-1.gif',
      caption: { es: 'Clase #3 — ¿Y por qué vemos anime?', en: 'Class #3 — And why do we watch anime?' },
      alt: { es: 'GIF de TuMaestra_: Mi primer crush — Clase #3 sobre anime.', en: 'TuMaestra_ GIF: My first crush — Class #3 on anime.' }
    },
    {
      gif: 'assets/digital/social-reel-2.gif',
      caption: { es: 'Mi primer Ditto · @tumaestra_', en: 'My first Ditto · @tumaestra_' },
      alt: { es: 'GIF de TuMaestra_ mostrando su peluche de Ditto.', en: 'TuMaestra_ GIF revealing her Ditto plushie.' }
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
      gamingP1: 'I have always loved playing video games, long before I started streaming on Twitch—I started streaming with Call of Duty Mobile and Genshin Impact, and I really love shooters and RPGs. I currently stream Overwatch, Fortnite, ARC Raiders, and Age of Empires, although my streams often go far beyond the games themselves.',
      gamingP2: 'Between matches, conversations about anime, personal stories, and everyday experiences, streaming has become a space where I enjoy both playing and spending time with the people who join me. I also occasionally use different VTuber avatars, which I change over time, ranging from anime characters to a duck.',
      gamingP3: 'My two dogs, Hana and her daughter Matilda, are also part of the stream and are well known by my followers—I started streaming with them, and they still make regular appearances on stream.',
      twitchCta: 'Twitch (@tumaestra_) ↗',
      vtuberLabel: 'TuMaestra_ · VTuber Avatars',
      vtuberCap1: 'TuMaestra_ · Anime Avatar',
      vtuberCap2: 'TuMaestra_ · Duck Avatar',
      secAnime: 'Anime & Pop Culture',
      animeP1: 'I grew up watching Inuyasha, Rurouni Kenshin, Ranma ½, Beyblade, Pokémon, and Digimon. Over the years, my interest in anime expanded across different genres and storytelling traditions, from shōnen and shōjo to seinen and josei. I keep up with new anime seasons and always try to find time to enjoy at least one episode. I also love manga, webtoons, and Korean, Japanese, and Chinese dramas.',
      animeP2: 'Within these stories, I am particularly drawn to female characters with their own convictions, independence, and complexity—such as San (<em>Princess Mononoke</em>), Olivier Mira Armstrong (<em>Fullmetal Alchemist: Brotherhood</em>), Casca (<em>Berserk</em>), and Mirko (<em>My Hero Academia</em>)—who stand out for their strength, autonomy, and meaningful role in the narrative.',
      animeP3: 'My interests also extend to toys, collectibles, and other forms of animation. I am interested in how these cultural expressions continue to be part of our adult lives, our memories, and the communities we build around them.',
      subObsessions: 'Little Obsessions',
      mudkipTitle: 'Mudkip',
      mudkipText: 'My favorite Pokémon is Mudkip. It was the first Pokémon I chose in Pokémon Sapphire, and I named it Zuli because of its blue color. Even today, my friends know that a Mudkip plushie is always a welcome gift.',
      dinoTitle: 'Dinosaurs',
      dinoText: 'Dinosaurs have fascinated me for as long as I can remember. It is an interest I have never outgrown, and one that continues to appear in my collections, decorations, and small personal projects.',
      rexRefBtn: 'Race with Academic Rex →',
      secCommunity: 'TuMaestra & Community',
      commP1: 'The name TuMaestra grew out of my experience as a teacher and a curiosity for learning that has always stayed with me. Over time, I discovered that I enjoyed sharing what I knew just as much as continuing to learn from others.',
      commP2: 'That same curiosity shapes the content I share today. On Instagram and TikTok, I combine moments from my streams, humor, references to Mexican and Latin American culture, video games, anime, and educational content. I am particularly interested in opening conversations about representations of gender and race in popular culture and about who is able to find a place within gaming communities.',
      commP3: 'Through Twitch and Discord, I have built a community with whom I share much more than gaming sessions. We talk about anime, work, studies, personal experiences, and whatever else comes up. I value having a space where we can speak openly and comfortably, regardless of our different backgrounds or stages of life.',
      watchIg: 'Watch on @tumaestra_ ↗',
      secProjects: 'Digital Projects',
      researchBridge: 'For my complete academic trajectory, visit <a href="research.html">Research Conservatory</a>.',
      secExperiments: 'Digital Experiments',
      expSiteTitle: 'This Website',
      expSiteBody: 'Self-designed and developed with AI-assisted coding, featuring academic research, creative writing, and digital projects.',
      expRexStatus: 'Playable · 3 Modes',
      expRexTitle: 'Academic Rex',
      expRexBody: 'Interactive website guide and playable cosmic mini-game featuring 5 academic dinosaurs and a global Top 10 leaderboard.',
      expRexPlayBtn: 'Play Academic Rex Arcade →',
      planetHint: '✦ Play Arcade Planet',
      vtuberCredits: 'VTuber models: 松酒 · <a href="https://x.com/7Apoi_ovo" target="_blank" rel="noopener noreferrer">7Apoi (@7Apoi_ovo)</a> · <a href="https://x.com/Err_gugu" target="_blank" rel="noopener noreferrer">Erara_艾拉拉 (@Err_gugu)</a> · <a href="https://nizima.com/Item/DetailItem/50505" target="_blank" rel="noopener noreferrer">でで* (@dedekome)</a>',
      footerCredit: '© 2027 TuMaestra_ · Digital Culture Hub',
      footerContact: 'Contact',
      rexNotes: [
        'Vroooom! Hop on—Academic Rex is cruising across the Digital Culture Hub!',
        'Play Brown. Play Loud.',
        'Look up! Hana, Matilda, and a little golden Mudkip are floating across the stream sky!'
      ]
    },
    es: {
      pageTitle: 'Digital Culture Hub — TuMaestra_',
      backHome: '← Inicio',
      title: 'Digital Culture Hub',
      tagline: 'TuMaestra_ · Videojuegos, Animación y Cultura Digital',
      lead: 'Los videojuegos, el anime y la cultura digital forman parte de mi vida desde que veía Inuyasha y Samurai X durante las madrugadas de mis años de primaria y secundaria. También crecí jugando PlayStation y Nintendo, especialmente Pokémon y The Legend of Zelda. Con el tiempo, estos intereses se han convertido en espacios para crear, aprender y compartir con otras personas. A través de mis transmisiones en vivo, mis publicaciones y mis proyectos digitales, continúo explorando nuevas formas de jugar, imaginar y construir comunidades.',
      manifestoTitle: 'Play Brown. Play Loud.',
      manifestoBody: 'Play Brown, Play Loud nace de mi convicción de que la equidad también debe existir dentro de los videojuegos, en las comunidades que los rodean y en los espacios donde compartimos nuestras experiencias como jugadores y creadores de contenido. Me interesa que las mujeres y las personas racializadas puedan participar, expresarse y encontrar representaciones que reflejen la diversidad de sus experiencias.',
      navGaming: 'Videojuegos y Streaming',
      navAnime: 'Anime y Cultura Pop',
      navCommunity: 'TuMaestra y Comunidad',
      navProjects: 'Proyectos Digitales',
      navExperiments: 'Experimentos Digitales',
      secGaming: 'Videojuegos y Streaming',
      gamingP1: 'Siempre me ha encantado jugar videojuegos, mucho antes de comenzar a transmitir en Twitch —empecé haciendo streaming con Call of Duty Mobile y Genshin Impact, y me gustan mucho los shooters y los RPG—. Actualmente comparto partidas de Overwatch, Fortnite, ARC Raiders y Age of Empires, aunque mis transmisiones suelen ir mucho más allá del juego.',
      gamingP2: 'Entre partidas, conversaciones sobre anime, historias personales y experiencias cotidianas, el stream se ha convertido en un espacio donde disfruto tanto jugar como pasar tiempo con quienes me acompañan. En ocasiones también utilizo distintos avatares VTuber, que cambio con el tiempo, desde personajes de anime hasta un pato.',
      gamingP3: 'Mis dos perritas, Hana y su hija Matilda, también forman parte del stream y son bien conocidas por mis seguidores; con ellas inicié mis transmisiones y aún siguen apareciendo en vivo.',
      twitchCta: 'Twitch (@tumaestra_) ↗',
      vtuberLabel: 'TuMaestra_ · Avatares VTuber',
      vtuberCap1: 'TuMaestra_ · Avatar Anime',
      vtuberCap2: 'TuMaestra_ · Avatar Pato',
      secAnime: 'Anime y Cultura Pop',
      animeP1: 'Crecí viendo Inuyasha, Rurouni Kenshin, Ranma ½, Beyblade, Pokémon y Digimon. Con los años, mi interés por el anime se extendió a distintos géneros y formas de narrar, desde el shōnen y el shōjo hasta el seinen y el josei. Actualmente sigo las nuevas temporadas y siempre intento encontrar un momento para disfrutar al menos un episodio. También me gustan el manga, los webtoons y los dramas coreanos, japoneses y chinos.',
      animeP2: 'Dentro de estas historias admiro especialmente a personajes femeninos con convicciones propias, independencia y complejidad —como San (<em>Princess Mononoke</em>), Olivier Mira Armstrong (<em>Fullmetal Alchemist: Brotherhood</em>), Casca (<em>Berserk</em>) y Mirko (<em>My Hero Academia</em>)—, que destacan por su fortaleza, autonomía y el papel relevante que desempeñan en la narración.',
      animeP3: 'Mis intereses también se extienden a los juguetes, los coleccionables y otras formas de animación. Me interesa cómo estas expresiones continúan formando parte de nuestras vidas adultas, de nuestros recuerdos y de las comunidades que construimos alrededor de ellas.',
      subObsessions: 'Pequeñas obsesiones',
      mudkipTitle: 'Mudkip',
      mudkipText: 'Mi Pokémon favorito es Mudkip. Fue el primero que elegí en Pokémon Zafiro y lo llamé Zuli, por su color azul. Hasta el día de hoy, mis amigos saben que siempre pueden regalarme un peluche de Mudkip.',
      dinoTitle: 'Dinosaurios',
      dinoText: 'Los dinosaurios me fascinan desde que tengo memoria. Es un interés que nunca he dejado atrás y que continúa apareciendo en mis colecciones, decoraciones y pequeños proyectos personales.',
      rexRefBtn: 'Dar una vuelta con Academic Rex →',
      secCommunity: 'TuMaestra y Comunidad',
      commP1: 'El nombre TuMaestra nació de mi experiencia como docente y de una curiosidad por aprender que siempre me ha acompañado. Con el tiempo descubrí que disfrutaba tanto compartir mis conocimientos como seguir aprendiendo de otras personas.',
      commP2: 'Esa misma curiosidad forma parte del contenido que comparto actualmente. En Instagram y TikTok combino momentos de mis transmisiones, humor, referencias a la cultura mexicana y latinoamericana, videojuegos, anime y contenido de divulgación. Me interesa especialmente abrir conversaciones sobre las representaciones de género y raza en la cultura popular y sobre quiénes encuentran espacio dentro de las comunidades de videojuegos.',
      commP3: 'En Twitch y Discord he construido una comunidad con la que comparto mucho más que partidas. Hablamos de anime, trabajo, estudios, experiencias personales y cualquier tema que surja. Me gusta que sea un espacio donde podamos conversar con confianza, sin importar nuestras distintas trayectorias o etapas de vida.',
      watchIg: 'Ver en @tumaestra_ ↗',
      secProjects: 'Proyectos Digitales',
      researchBridge: 'Para consultar mi trayectoria académica completa, visita <a href="research.html">Research Conservatory</a>.',
      secExperiments: 'Experimentos Digitales',
      expSiteTitle: 'Este sitio web',
      expSiteBody: 'Diseñado y desarrollado por mí con programación asistida por IA, reuniendo investigación académica, escritura creativa y proyectos digitales.',
      expRexStatus: 'Jugable · 3 Modos',
      expRexTitle: 'Academic Rex',
      expRexBody: 'Guía interactiva y mini-juego cósmico jugable con 5 dinosaurios y marcador global Top 10.',
      expRexPlayBtn: 'Jugar Academic Rex Arcade →',
      planetHint: '✦ Activar Planeta Arcade',
      vtuberCredits: 'Modelos VTuber: 松酒 · <a href="https://x.com/7Apoi_ovo" target="_blank" rel="noopener noreferrer">7Apoi (@7Apoi_ovo)</a> · <a href="https://x.com/Err_gugu" target="_blank" rel="noopener noreferrer">Erara_艾拉拉 (@Err_gugu)</a> · <a href="https://nizima.com/Item/DetailItem/50505" target="_blank" rel="noopener noreferrer">でで* (@dedekome)</a>',
      footerCredit: '© 2027 TuMaestra_ · Digital Culture Hub',
      footerContact: 'Contacto',
      rexNotes: [
        '¡Brrruuum! ¡Súbete que Academic Rex sale a dar una vuelta por el Digital Culture Hub!',
        'Play Brown. Play Loud.',
        '¡Mira arriba! Hana, Matilda y un Mudkip dorado están flotando por el cielo del stream.'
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

  function renderSocialReels(lang) {
    const grid = document.getElementById('dig-reels-grid');
    if (!grid) return;
    grid.innerHTML = SOCIAL_REELS.map(item => `
      <figure class="dig-reel-card">
        <div class="dig-reel-frame">
          <a href="https://www.instagram.com/tumaestra_" target="_blank" rel="noopener noreferrer" class="dig-reel-fallback">
            <img src="${item.gif}" alt="${item.alt[lang]}" loading="lazy" />
            <span class="dig-reel-badge">${DCOPY[lang].watchIg}</span>
          </a>
        </div>
        <figcaption class="dig-reel-caption">${item.caption[lang]}</figcaption>
      </figure>
    `).join('');
  }

  function renderProjects(lang) {
    const list = document.getElementById('dig-projects-list');
    if (!list) return;
    list.innerHTML = PROJECTS.map(p => `
      <li class="dig-project-row">
        <span class="dig-project-year">${p.year}</span>
        <div>
          <h3 class="dig-project-name">${p.name}</h3>
          <p class="dig-project-desc">${p[lang]}</p>
        </div>
      </li>
    `).join('');
  }

  const HTML_KEYS = new Set(['animeP2', 'researchBridge', 'vtuberCredits']);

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

    renderSocialReels(lang);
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

  const rexRef = document.getElementById('dig-rex-ref');
  if (rexRef) {
    rexRef.addEventListener('click', () => {
      const rexBtn = document.getElementById('rex-btn');
      if (rexBtn) rexBtn.click();
    });
  }

  // Interactive Ringed Planet button
  const planetBtn = document.getElementById('dig-planet-btn');
  if (planetBtn) {
    planetBtn.addEventListener('click', e => {
      e.stopPropagation();
      planetBtn.classList.remove('is-pulsing');
      void planetBtn.offsetWidth;
      planetBtn.classList.add('is-pulsing');
      setTimeout(() => planetBtn.classList.remove('is-pulsing'), 1750);
      const r = planetBtn.getBoundingClientRect();
      if (window.SITE_SKY && window.SITE_SKY.triggerDigitalArcadePulse) {
        window.SITE_SKY.triggerDigitalArcadePulse(r.left + r.width * 0.5, r.top + r.height * 0.5);
      }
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
