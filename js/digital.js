/* =========================================================================
   DIGITAL CULTURE HUB — TuMaestra_ (Bilingual EN / ES + editable metrics)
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

  // Easy-to-edit community figures (leave stat empty '' if you prefer not to show a number)
  const METRICS = [
    { id: 'twitch', num: '3,300+', en: 'Twitch Followers', es: 'Seguidores en Twitch' },
    { id: 'since',  num: '2021',   en: 'Streaming Since',  es: 'En vivo desde' },
    { id: 'spaces', num: '7',      en: 'Community Spaces', es: 'Espacios digitales' }
  ];

  const PLATFORMS = [
    {
      name: 'Twitch',
      handle: '@tumaestra_',
      stat: '3,300+',
      url: 'https://www.twitch.tv/tumaestra_',
      en: 'Live gaming, community nights, and conversations on digital culture.',
      es: 'Streams de videojuegos, noches en comunidad y charlas sobre cultura digital.'
    },
    {
      name: 'Instagram',
      handle: '@tumaestra_',
      stat: '',
      url: 'https://www.instagram.com/tumaestra_/',
      en: 'Daily highlights, clips, setups, and creative updates.',
      es: 'Destacados, clips, momentos del setup y novedades creativas.'
    },
    {
      name: 'TikTok',
      handle: '@tumaestra_',
      stat: '',
      url: 'https://www.tiktok.com/@tumaestra_',
      en: 'Short-form videos on gaming, anime, and Latin American digital culture.',
      es: 'Videos cortos sobre videojuegos, anime y cultura digital latinoamericana.'
    },
    {
      name: 'YouTube',
      handle: '@tumaestra177',
      stat: '',
      url: 'https://youtube.com/@tumaestra177?si=Wy2n77svaE3K-li4',
      en: 'Archive of videos, game essays, and extended stream moments.',
      es: 'Archivo de videos, reseñas y momentos extendidos del canal.'
    },
    {
      name: 'Facebook',
      handle: 'TuMaestra_',
      stat: '',
      url: 'https://tr.ee/3lT3JN-zGh',
      en: 'Community announcements, live schedules, and shared posts.',
      es: 'Avisos para la comunidad, horarios de stream y publicaciones.'
    },
    {
      name: 'Discord',
      handle: 'Community Server',
      stat: '',
      url: 'https://discord.gg/jTGheqNzK',
      en: 'Inclusive hangout space for players, anime fans, and fellow creators.',
      es: 'Espacio inclusivo para jugar, comentar anime y convivir entre comunidad.'
    },
    {
      name: 'Linktree',
      handle: 'linktr.ee/tumaestra',
      stat: '',
      url: 'https://linktr.ee/tumaestra?utm_source=linktree_profile_share&ltsid=3818dfa8-48c1-433b-bd90-993eaf73011e',
      en: 'All TuMaestra_ links gathered in one quick hub.',
      es: 'Todos los enlaces de TuMaestra_ reunidos en un solo lugar.'
    }
  ];

  const DCOPY = {
    en: {
      pageTitle: 'Digital Culture Hub — TuMaestra_',
      backHome: '← Home',
      eyebrow: 'Digital Culture Hub · TuMaestra_',
      title: 'TuMaestra_',
      tagline: 'Gaming • Streaming • Anime • Digital Culture',
      lead: 'An inclusive corner of the night sky for video games, live streams, anime, and Latin American digital communities.',
      navTop: 'Hub',
      navCommunity: 'Community',
      navPlatforms: 'Platforms',
      navTopics: 'Gaming & Culture',
      navGame: 'Mini-Game',
      secCommunity: 'Community & Numbers',
      communityIntro: 'Since 2021, TuMaestra_ has built a welcoming Spanish-speaking community across live streaming, short-form video, and Discord.',
      secPlatforms: 'Where to Find Me',
      secTopics: 'Gaming, Anime & Digital Culture',
      topicsP1: 'From cozy nights and Souls-like challenges to conversations on anime, representation, and storytelling inside games, TuMaestra_ bridges playful fandom with thoughtful cultural reflection.',
      topicsP2: 'This space is actively growing—new highlights, featured game lists, and community notes will be added here soon.',
      secGame: 'AcademicRex Mini-Game',
      gameKicker: 'In preparation · Coming soon',
      gameText: 'A quiet, playable mini-game starring AcademicRex is on the way for this corner of the universe.',
      footerCredit: '© 2027 TuMaestra_ · Digital Culture Hub',
      footerContact: 'Contact',
      rexNotes: [
        'Mic check, one two! Welcome to the Digital Culture Hub of TuMaestra_.',
        'I put on my streamer headphones just for this corner of the sky.',
        'A playable mini-game starring yours truly is coming soon!'
      ]
    },
    es: {
      pageTitle: 'Digital Culture Hub — TuMaestra_',
      backHome: '← Inicio',
      eyebrow: 'Digital Culture Hub · TuMaestra_',
      title: 'TuMaestra_',
      tagline: 'Videojuegos • Streaming • Anime • Cultura Digital',
      lead: 'Un rincón inclusivo del cielo nocturno dedicado a los videojuegos, el streaming, el anime y las comunidades digitales latinoamericanas.',
      navTop: 'Hub',
      navCommunity: 'Comunidad',
      navPlatforms: 'Plataformas',
      navTopics: 'Gaming y Cultura',
      navGame: 'Mini-juego',
      secCommunity: 'Comunidad en cifras',
      communityIntro: 'Desde 2021, TuMaestra_ ha construido una comunidad cercana e inclusiva de habla hispana entre streams en vivo, video corto y Discord.',
      secPlatforms: 'Dónde encontrarme',
      secTopics: 'Videojuegos, Anime y Cultura Digital',
      topicsP1: 'Desde noches tranquilas y retos tipo Souls-like hasta charlas sobre anime, representación y narrativa en los videojuegos, TuMaestra_ une el juego en comunidad con la reflexión cultural.',
      topicsP2: 'Este espacio sigue en construcción: pronto se sumarán los textos definitivos, títulos destacados y novedades de la comunidad.',
      secGame: 'Mini-juego de AcademicRex',
      gameKicker: 'En preparación · Próximamente',
      gameText: 'Un mini-juego discreto y jugable protagonizado por AcademicRex está en camino para este rincón del universo.',
      footerCredit: '© 2027 TuMaestra_ · Digital Culture Hub',
      footerContact: 'Contacto',
      rexNotes: [
        '¡Probando micrófono, uno dos! Bienvenido al Digital Culture Hub de TuMaestra_.',
        'Me puse mis audífonos de streamer solo para recibirte en este rincón del cielo.',
        '¡Pronto llegará aquí mi propio mini-juego jugable!'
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

  function renderMetrics(lang) {
    const wrap = document.getElementById('dig-metrics');
    if (!wrap) return;
    wrap.innerHTML = METRICS.map(m => `
      <div class="dig-metric">
        <span class="dig-metric-num">${m.num}</span>
        <span class="dig-metric-label">${m[lang]}</span>
      </div>
    `).join('');
  }

  function renderPlatforms(lang) {
    const wrap = document.getElementById('dig-platforms');
    if (!wrap) return;
    wrap.innerHTML = PLATFORMS.map(p => `
      <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="dig-platform">
        <div class="dig-platform-top">
          <span class="dig-platform-name">${p.name}</span>
          ${p.stat ? `<span class="dig-platform-stat">${p.stat}</span>` : ''}
        </div>
        <span class="dig-platform-handle">${p.handle} ↗</span>
        <p class="dig-platform-desc">${p[lang]}</p>
      </a>
    `).join('');
  }

  function renderLang(lang) {
    STATE.currentLang = lang;
    document.documentElement.lang = lang;
    document.title = DCOPY[lang].pageTitle;

    document.querySelectorAll('[data-dcopy]').forEach(el => {
      const k = el.dataset.dcopy;
      if (DCOPY[lang][k] !== undefined) el.textContent = DCOPY[lang][k];
    });

    renderMetrics(lang);
    renderPlatforms(lang);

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

    const dividers = document.querySelectorAll('.dig-hero, .dig-subnav, .res-section:not(:last-of-type)');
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
