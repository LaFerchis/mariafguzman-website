/* =========================================================================
   RESEARCH CONSERVATORY — Single-language EN / ES switch & view helpers
   ========================================================================= */
(() => {
  'use strict';

  const RCOPY = {
    en: {
      pageTitle: 'Research Conservatory — María F. Guzmán',
      backHome: '← Back Home',
      eyebrow: 'Academic Archive · Ph.D. in Spanish',
      title: 'Research Conservatory',
      subtitle: 'Doctoral Researcher in Spanish · Collaborative Specialization in Women & Gender Studies · University of Toronto (2026–2030)',
      meta: 'Supervisor: Dr. Susan Antebi · Updated December 2026',
      cvBtn: 'Download CV (PDF)',
      navAbout: 'About',
      navResearch: 'Research & Education',
      navPublications: 'Publications',
      navTeaching: 'Teaching',
      navAwards: 'Awards',
      secAbout: 'About',
      subInterests: 'Research Interests',
      aboutP1: 'María Fernanda Guzmán was born in Orizaba, Veracruz, Mexico, and has enjoyed writing since childhood. She studied Literature at the Universidad de las Américas Puebla and completed academic exchanges at Beijing City University (China) and the University of Salamanca (Spain). She earned an M.A. in Hispanic Studies from the University of British Columbia and is currently a <a href="https://www.spanport.utoronto.ca/people/directories/graduate-students/maria-fernanda-guzman-rodriguez" target="_blank" rel="noopener noreferrer" style="border-bottom: 1px solid var(--gold-hairline); color: var(--ivory);">Ph.D. student in Spanish at the University of Toronto</a>.',
      aboutP2: 'She has worked as General Editor for the Management of the Historic Center of Puebla and as a high school teacher at Prepa Anáhuac. Since 2021, she has also been a Twitch video game streamer and content creator (TuMaestra), connecting with her community around gaming and culture.',
      aboutP3: 'Her main research interests include Latina/o/x studies, Indigenous studies, digital humanities, and video game and digital media studies, with a particular focus on Mexican literature and the intersections of gender, literature, and media. In addition to her academic work, she writes fantasy and explores contemporary writing. She is the author of the novel Arcángel: los niños elegidos, has contributed "Autobiografía de una María" to De la Sierra Madre al universo boreal: Presencia de autores mexicanos en Canadá (2025), and has the peer-reviewed chapter "Latinas in the Line of Fire" forthcoming in Coded Latinx: Latinx Gaming and Game Studies in North America (University of Arizona Press).',
      interests: [
        'Mexican Literature and Culture',
        'Game Studies',
        'Indigenous Studies',
        'Digital Humanities',
        'Gender and Sexuality Studies',
        'Media Studies',
        'Latina/o/x Studies',
        'Visual and Material Culture',
        'Comics and Graphic Novels',
        'Race and Ethnicity Studies'
      ],
      secResearch: 'Research & Education',
      subEducation: 'Education',
      subCurrent: 'Current Projects & Conferences',
      subAffiliations: 'Professional Affiliations',
      subPresentations: 'Selected Presentations',
      subConferences: 'Conferences',
      yearForthcoming2027: '2027 (Forthcoming)',
      subInvited: 'Invited Talks',
      subBookPres: 'Book Presentations',
      subInterviews: 'Interviews',
      yearPresent: '2026–Present',
      thesisLabel: 'Thesis:',
      thesisTitle: 'From sex symbol to empowerment: representations of female agency from the Mexican Revolution to narco-modernity.',
      uoftRole: 'Graduate Teaching Assistant',
      ubcRole: 'Graduate Teaching Assistant',
      prepaRole: 'High School Teacher',
      secPublications: 'Publications',
      subBooks: 'Books',
      subChapters: 'Book Chapters',
      subArticles: 'Articles',
      subInProgress: 'Books in Progress',
      subEdited: 'Edited Works',
      secTeaching: 'Teaching Experience',
      secAwards: 'Grants, Fellowships & Prizes',
      subGrants: 'Grants, Fellowships & Awards',
      subPrizes: 'Prizes & Honours',
      tagAccepted: 'Accepted for publication',
      navDigitalProjects: 'Projects',
      navService: 'Service',
      navProficiencies: 'Digital Humanities',
      secDigitalProjects: 'Digital and Public Humanities Projects',
      year2027Present: '2027–Present',
      dphWebsite: '<strong><a href="https://mariafguzman.com" style="border-bottom: 1px solid var(--gold-hairline); color: var(--ivory);">mariafguzman.com</a></strong> — Bilingual Digital Humanities &amp; Academic Portfolio.<span class="cv-note">Conceived, designed, and built with AI-assisted development (HTML, CSS, JavaScript), deployed via GitHub and Vercel with a privacy-preserving Web3Forms contact workflow. An interactive bilingual (EN/ES) archive bringing together academic research in Hispanic Studies and Game Studies, creative fiction (S. Samuels), and public digital culture (TuMaestra_).</span>',
      year2025Present: '2025–Present',
      year2021Present: '2021–Present',
      dphAcademicRex: '<strong><a href="game.html" style="border-bottom: 1px solid var(--gold-hairline); color: var(--ivory);">Academic Rex Arcade</a></strong> — Interactive Website Guide &amp; Playable Mini-Game (<a href="game.html" style="color: var(--gold);">Play →</a>).<span class="cv-note">Dual-mode cosmic runner featuring 5 playable dinosaurs and a global Top 10 leaderboard, designed to invite visitors to explore academic and creative content.</span>',
      nebHint: '✦ Bloom',
      dph2025: '<strong>“Autobiografía de una María”</strong> — Audio recording.<span class="cv-note"><em>De la Sierra Madre al universo boreal: Presencia de autores mexicanos en Canadá</em>. Published by Embajada de México en Canadá and Asociación Civil Centro Liquidámbar, 2025.</span>',
      dphTikTok: '<strong>TuMaestra</strong> (@tumaestra_) — TikTok.',
      dphIgTwitch: '<strong>TuMaestra</strong> (@tumaestra_) — Instagram &amp; Twitch.',
      dphNoe: '<strong>Not Obsolescence Entrepreneurs</strong> — Co-founder (with Ana Cristina Villarreal Toral).<span class="cv-note">Network fostering solutions with academic and social impact in ecology and entrepreneurship; delivered several conferences at Talent Land (2018–2021).</span>',
      dphTekio: '<strong>Tekio</strong> — Talent Land Guadalajara at Home Hackathon.<span class="cv-note">Guadalajara, Mexico.</span>',
      dphCavana: '<strong>Cavána</strong> — Responsible Production and Consumption Hackathon, Talent Land Guadalajara.<span class="cv-note">Guadalajara, Mexico.</span>',
      dph2Helpers: '<strong>2Helpers</strong> — Health Track Hackathon, Talent Land Guadalajara.<span class="cv-note">Guadalajara, Mexico.</span>',
      secService: 'Professional and Community Service',
      srvJhsc: '<strong>Joint Health &amp; Safety Committee Member</strong> — Learning Disabilities Society.<span class="cv-note">Worker Health &amp; Safety Representative; elected by peers for a two-year term.</span>',
      srvLidera: '<strong>Student Advisor</strong> — Premio Lidera (2018, 2019), Preparatoria Anáhuac.<span class="cv-note">Literary Creation category (Grades 10–12).</span>',
      srv2Helpers: '<strong>Co-creator, 2Helpers</strong>.<span class="cv-note">Mobile app with games allowing girls from low-income rural areas to share sexual health information with doctors for case management.</span>',
      srvScholarships: '<strong>Scholarship Facilitator</strong> — Talent Land Guadalajara &amp; Campus Party 2018.<span class="cv-note">Secured 18 scholarships for Talent Land Guadalajara (16 for computer science students) and 15 for Campus Party 2018 (13 for computer scientists) through Not Obsolescence Entrepreneurs.</span>',
      srvNoe: '<strong>Co-founder, Not Obsolescence Entrepreneurs</strong>.<span class="cv-note">See Digital and Public Humanities Projects.</span>',
      srvJudge: '<strong>Judge</strong> — Preparatoria Anáhuac México Poetry Contest.',
      srvWiwika: '<strong>Business Incubation, Project Wiwika</strong>.<span class="cv-note">Led a team developing a mobile app to help middle- and lower-income Mexicans travel more affordably; project paused due to safety concerns related to cartel violence in Mexico.</span>',
      srvVillas: '<strong>Social Service Volunteer</strong> — Villas Juan Pablo A.C.<span class="cv-note">Community outreach and educational activities.</span>',
      secProficiencies: 'Digital Humanities Proficiencies',
      profProgrammingLabel: 'Programming',
      profProgrammingVal: 'HTML (mid-level), CSS (mid-level), AI-assisted JavaScript development.',
      profMediaLabel: 'Media Content',
      profMediaVal: 'Instagram, Facebook, TikTok, and YouTube.',
      profStreamingLabel: 'Streaming',
      profStreamingVal: 'Streamlabs, OBS Studio, Twitch, VTube Studio.',
      profDesignLabel: 'Design & Media',
      profDesignVal: 'Photoshop, Sketchbook Pro, CapCut, Clip Studio, Subtitle Edit.',
      profPublishingLabel: 'Web & Publishing',
      profPublishingVal: 'WordPress, GitHub, Vercel, Web3Forms (privacy-preserving contact forms without exposing email).',
      profToolsLabel: 'Productivity',
      profToolsVal: 'Asana, Google Suite, MS Office Suite.',
      profEduLabel: 'Educational',
      profEduVal: 'Teachworks.',
      profCommLabel: 'Communication',
      profCommVal: 'Discord.',
      contactHeading: 'Contact',
      roleResearch: 'Research',
      roleLiterary: 'S. Samuels',
      roleDigital: 'TuMaestra_',
      updated: 'Updated December 2026',
      footerContact: 'Contact',
      footerCredit: '© 2027 María F. Guzmán · Designed & built by the author',
      backToTop: 'Top',
      rexNotes: [
        'That little codex scroll? In Mesoamerican manuscripts, it draws the voice and the word.',
        'Monarch butterflies travel between Mexico and Canada—just like a few stories here.'
      ]
    },
    es: {
      pageTitle: 'Conservatorio de Investigación — María F. Guzmán',
      backHome: '← Inicio',
      eyebrow: 'Archivo Académico · Doctorado en Español',
      title: 'Research Conservatory',
      subtitle: 'Investigadora doctoral en Español · Especialización colaborativa en Estudios de la Mujer y de Género · University of Toronto (2026–2030)',
      meta: 'Supervisora: Dra. Susan Antebi · Actualizado en diciembre de 2026',
      cvBtn: 'Descargar CV (PDF)',
      navAbout: 'Acerca de',
      navResearch: 'Investigación y formación',
      navPublications: 'Publicaciones',
      navTeaching: 'Docencia',
      navAwards: 'Becas y premios',
      secAbout: 'Acerca de',
      subInterests: 'Intereses de investigación',
      aboutP1: 'María Fernanda Guzmán nació en Orizaba, Veracruz, México, y ha disfrutado escribir desde niña. Estudió Literatura en la Universidad de las Américas Puebla y realizó intercambios académicos en Beijing City University (China) y la Universidad de Salamanca (España). Obtuvo una maestría en Estudios Hispánicos en la University of British Columbia y actualmente es <a href="https://www.spanport.utoronto.ca/people/directories/graduate-students/maria-fernanda-guzman-rodriguez" target="_blank" rel="noopener noreferrer" style="border-bottom: 1px solid var(--gold-hairline); color: var(--ivory);">estudiante de doctorado en Español en la University of Toronto</a>.',
      aboutP2: 'Ha trabajado como editora general para la Gerencia del Centro Histórico de Puebla y como profesora de preparatoria en Prepa Anáhuac. Desde 2021, también es streamer de videojuegos y creadora de contenido en Twitch (TuMaestra), conectando con su comunidad en torno al gaming y la cultura.',
      aboutP3: 'Sus principales intereses de investigación incluyen estudios latina/o/x, estudios indígenas, humanidades digitales y estudios de videojuegos y medios digitales, con un enfoque particular en literatura mexicana y las intersecciones entre género, literatura y medios. Además de su trabajo académico, escribe fantasía y explora distintas formas de escritura contemporánea. Es autora de la novela Arcángel: los niños elegidos, colaboró con "Autobiografía de una María" en De la Sierra Madre al universo boreal: Presencia de autores mexicanos en Canadá (2025) y tiene próximo a publicarse el capítulo titulado "Latinas in the Line of Fire" en Coded Latinx: Latinx Gaming and Game Studies in North America (University of Arizona Press).',
      interests: [
        'Literatura y cultura mexicana',
        '<em>Game Studies</em>',
        'Estudios indígenas',
        'Humanidades digitales',
        'Estudios de género y sexualidad',
        'Estudios de medios',
        'Estudios latina/o/x',
        'Cultura visual y material',
        'Cómics y novelas gráficas',
        'Estudios de raza y etnicidad'
      ],
      secResearch: 'Investigación y formación',
      subEducation: 'Educación',
      subCurrent: 'Proyectos actuales y congresos',
      subAffiliations: 'Afiliaciones profesionales',
      subPresentations: 'Ponencias y presentaciones seleccionadas',
      subConferences: 'Congresos',
      yearForthcoming2027: '2027 (Próximamente)',
      subInvited: 'Charlas invitadas',
      subBookPres: 'Presentaciones de libro',
      subInterviews: 'Entrevistas',
      yearPresent: '2026–Presente',
      thesisLabel: 'Tesis:',
      thesisTitle: 'De símbolo sexual al empoderamiento: representaciones de la agencia femenina de la revolución mexicana a la narco-modernidad.',
      uoftRole: 'Asistente de docencia de posgrado (Graduate Teaching Assistant)',
      ubcRole: 'Asistente de docencia de posgrado (Graduate Teaching Assistant)',
      prepaRole: 'Profesora de preparatoria',
      secPublications: 'Publicaciones',
      subBooks: 'Libros',
      subChapters: 'Capítulos de libro',
      subArticles: 'Artículos',
      subInProgress: 'Libros en curso',
      subEdited: 'Edición de obra',
      secTeaching: 'Experiencia docente',
      secAwards: 'Becas, reconocimientos y premios',
      subGrants: 'Becas y reconocimientos',
      subPrizes: 'Premios y distinciones',
      tagAccepted: 'Aceptado para publicación',
      navDigitalProjects: 'Proyectos',
      navService: 'Servicio',
      navProficiencies: 'Humanidades Digitales',
      secDigitalProjects: 'Proyectos de Humanidades Digitales y Públicas',
      year2027Present: '2027–Presente',
      dphWebsite: '<strong><a href="https://mariafguzman.com" style="border-bottom: 1px solid var(--gold-hairline); color: var(--ivory);">mariafguzman.com</a></strong> — Portafolio bilingüe de humanidades digitales e investigación.<span class="cv-note">Concebido, diseñado y desarrollado con apoyo de inteligencia artificial (HTML, CSS, JavaScript), desplegado en GitHub y Vercel con un sistema de contacto privado mediante Web3Forms (sin exponer el correo personal). Archivo interactivo bilingüe (EN/ES) que reúne investigación académica en Estudios Hispánicos y <em>Game Studies</em>, escritura creativa (S. Samuels) y cultura digital pública (TuMaestra_).</span>',
      year2025Present: '2025–Presente',
      year2021Present: '2021–Presente',
      dphAcademicRex: '<strong><a href="game.html" style="border-bottom: 1px solid var(--gold-hairline); color: var(--ivory);">Academic Rex Arcade</a></strong> — Guía interactiva del sitio web y mini-juego jugable (<a href="game.html" style="color: var(--gold);">Jugar →</a>).<span class="cv-note">Mini-juego cósmico con dos modos, 5 dinosaurios jugables y marcador global Top 10, diseñado para animar a los visitantes a explorar el archivo académico y creativo.</span>',
      nebHint: '✦ Expandir',
      dph2025: '<strong>“Autobiografía de una María”</strong> — Grabación de audio.<span class="cv-note"><em>De la Sierra Madre al universo boreal: Presencia de autores mexicanos en Canadá</em>. Publicado por la Embajada de México en Canadá y Asociación Civil Centro Liquidámbar, 2025.</span>',
      dphTikTok: '<strong>TuMaestra</strong> (@tumaestra_) — TikTok.',
      dphIgTwitch: '<strong>TuMaestra</strong> (@tumaestra_) — Instagram y Twitch.',
      dphNoe: '<strong>Not Obsolescence Entrepreneurs</strong> — Cofundadora (con Ana Cristina Villarreal Toral).<span class="cv-note">Red enfocada en soluciones con impacto académico y social en ecología y emprendimiento; impartió varias conferencias en Talent Land (2018–2021).</span>',
      dphTekio: '<strong>Tekio</strong> — Hackathon Talent Land Guadalajara at Home.<span class="cv-note">Guadalajara, México.</span>',
      dphCavana: '<strong>Cavána</strong> — Hackathon de Producción y Consumo Responsable, Talent Land Guadalajara.<span class="cv-note">Guadalajara, México.</span>',
      dph2Helpers: '<strong>2Helpers</strong> — Hackathon de Salud, Talent Land Guadalajara.<span class="cv-note">Guadalajara, México.</span>',
      secService: 'Servicio Profesional y Comunitario',
      srvJhsc: '<strong>Integrante del Comité Conjunto de Salud y Seguridad</strong> — Learning Disabilities Society.<span class="cv-note">Representante de salud y seguridad laboral; elegida por votación de pares para un periodo de dos años.</span>',
      srvLidera: '<strong>Asesora de estudiantes</strong> — Premio Lidera (2018, 2019), Preparatoria Anáhuac.<span class="cv-note">Categoría de Creación Literaria (10.º a 12.º grado).</span>',
      srv2Helpers: '<strong>Cocreadora, 2Helpers</strong>.<span class="cv-note">Aplicación móvil con juegos para que niñas de zonas rurales de bajos recursos compartan información sobre su salud sexual con médicos para su atención.</span>',
      srvScholarships: '<strong>Facilitadora de becas</strong> — Talent Land Guadalajara y Campus Party 2018.<span class="cv-note">Gestión de 18 becas para Talent Land Guadalajara (16 para estudiantes de ciencias de la computación) y 15 para Campus Party 2018 (13 para informáticos) a través de Not Obsolescence Entrepreneurs.</span>',
      srvNoe: '<strong>Cofundadora, Not Obsolescence Entrepreneurs</strong>.<span class="cv-note">Véase Proyectos de Humanidades Digitales y Públicas.</span>',
      srvJudge: '<strong>Jueza</strong> — Concurso de poesía de Preparatoria Anáhuac México.',
      srvWiwika: '<strong>Incubación de negocio, Proyecto Wiwika</strong>.<span class="cv-note">Lideró un equipo en el desarrollo de una aplicación móvil para facilitar viajes más accesibles en México; proyecto pausado por motivos de seguridad relacionados con la violencia del crimen organizado.</span>',
      srvVillas: '<strong>Voluntaria de servicio social</strong> — Villas Juan Pablo A.C.<span class="cv-note">Apoyo en vinculación comunitaria y actividades educativas.</span>',
      secProficiencies: 'Competencias en Humanidades Digitales',
      profProgrammingLabel: 'Programación',
      profProgrammingVal: 'HTML (nivel intermedio), CSS (nivel intermedio), desarrollo en JavaScript asistido por inteligencia artificial.',
      profMediaLabel: 'Contenido digital',
      profMediaVal: 'Instagram, Facebook, TikTok y YouTube.',
      profStreamingLabel: 'Streaming',
      profStreamingVal: 'Streamlabs, OBS Studio, Twitch, VTube Studio.',
      profDesignLabel: 'Diseño y multimedia',
      profDesignVal: 'Photoshop, Sketchbook Pro, CapCut, Clip Studio, Subtitle Edit.',
      profPublishingLabel: 'Web y publicación',
      profPublishingVal: 'WordPress, GitHub, Vercel, Web3Forms (formularios de contacto privados sin exponer el correo).',
      profToolsLabel: 'Productividad',
      profToolsVal: 'Asana, Google Suite, MS Office Suite.',
      profEduLabel: 'Software educativo',
      profEduVal: 'Teachworks.',
      profCommLabel: 'Comunicación',
      profCommVal: 'Discord.',
      contactHeading: 'Contacto',
      roleResearch: 'Investigación',
      roleLiterary: 'S. Samuels',
      roleDigital: 'TuMaestra_',
      updated: 'Actualizado en diciembre de 2026',
      footerContact: 'Contacto',
      footerCredit: '© 2027 María F. Guzmán · Diseñado y programado por la autora',
      backToTop: 'Subir',
      rexNotes: [
        '¿Ves esa voluta? En los códices mesoamericanos dibuja la palabra y la voz.',
        'Las monarcas viajan entre México y Canadá, igual que varias historias de este archivo.'
      ]
    }
  };

  // Expose custom Rex notes to js/sky.js
  window.SITE_COPY = window.SITE_COPY || {};
  window.SITE_COPY.en = Object.assign(window.SITE_COPY.en || {}, { rexNotes: RCOPY.en.rexNotes });
  window.SITE_COPY.es = Object.assign(window.SITE_COPY.es || {}, { rexNotes: RCOPY.es.rexNotes });

  const STATE = window.SITE_STATE || (window.SITE_STATE = {
    currentLang: 'en',
    activeRealm: 'research',
    targetScrollRatio: 0,
    rexNoteIndex: 0
  });
  STATE.activeRealm = 'research';

  function renderInterests(lang) {
    const ul = document.getElementById('interests-list');
    if (!ul) return;
    ul.innerHTML = RCOPY[lang].interests.map(item => `<li>${item}</li>`).join('');
  }

  function updateGamepadToggleLabel(lang) {
    const link = document.getElementById('gamepad-toggle');
    if (!link) return;
    const isHidden = new URLSearchParams(window.location.search).get('gamepad') === '0';
    link.textContent = isHidden ? RCOPY[lang].toggleGamepadOff : RCOPY[lang].toggleGamepadOn;
    link.href = isHidden ? 'research.html' : 'research.html?gamepad=0';
  }

  function getSavedLang() {
    try { return localStorage.getItem('mfg_lang') === 'es' ? 'es' : 'en'; } catch { return 'en'; }
  }
  function saveLang(lang) {
    try { localStorage.setItem('mfg_lang', lang); } catch {}
  }

  function renderLang(lang) {
    STATE.currentLang = lang;
    document.documentElement.lang = lang;
    document.title = RCOPY[lang].pageTitle;

    const HTML_KEYS = new Set([
      'aboutP1', 'dphWebsite', 'dphAcademicRex', 'dph2025', 'dphTikTok', 'dphIgTwitch', 'dphNoe',
      'dphTekio', 'dphCavana', 'dph2Helpers',
      'srvJhsc', 'srvLidera', 'srv2Helpers', 'srvScholarships',
      'srvNoe', 'srvJudge', 'srvWiwika', 'srvVillas'
    ]);
    document.querySelectorAll('[data-rcopy]').forEach(el => {
      const key = el.dataset.rcopy;
      if (RCOPY[lang][key]) {
        if (HTML_KEYS.has(key)) el.innerHTML = RCOPY[lang][key];
        else el.textContent = RCOPY[lang][key];
      }
    });

    renderInterests(lang);
    updateGamepadToggleLabel(lang);
    document.querySelectorAll('.res-rail-dot[data-rlabel]').forEach(dot => {
      const key = dot.dataset.rlabel;
      if (RCOPY[lang][key]) {
        dot.setAttribute('data-label', RCOPY[lang][key]);
        dot.setAttribute('aria-label', RCOPY[lang][key]);
      }
    });

    const enEl = document.getElementById('lang-en');
    const esEl = document.getElementById('lang-es');
    if (enEl) enEl.classList.toggle('lang-active', lang === 'en');
    if (esEl) esEl.classList.toggle('lang-active', lang === 'es');

    if (window.SITE_SKY && window.SITE_SKY.syncRexNoteLang) {
      window.SITE_SKY.syncRexNoteLang();
    }
  }

  function applyLang(lang) {
    if (!RCOPY[lang]) return;
    saveLang(lang);
    document.body.classList.add('lang-fading');
    setTimeout(() => {
      renderLang(lang);
      document.body.classList.remove('lang-fading');
    }, 110);
  }

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      applyLang(STATE.currentLang === 'en' ? 'es' : 'en');
    });
  }

  // Initial render respecting saved language
  const initialLang = getSavedLang();
  if (initialLang !== 'en') {
    renderLang(initialLang);
  } else {
    renderInterests('en');
    updateGamepadToggleLabel('en');
  }

  // Graceful fallback if assets/maria-profile.png is not added yet
  const img = document.getElementById('res-photo-img');
  if (img) {
    img.addEventListener('error', () => {
      const fig = document.getElementById('res-portrait');
      const grid = document.getElementById('res-hero-grid');
      if (fig) fig.classList.add('is-hidden');
      if (grid) grid.classList.remove('has-photo');
    });
  }

  // Highlight current section in subnav on scroll
  const subLinks = Array.from(document.querySelectorAll('.res-subnav a'));
  const sections = subLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          subLinks.forEach(a => a.classList.toggle('is-current', a.getAttribute('href') === id));
          document.querySelectorAll('.res-rail-dot').forEach(d => d.classList.toggle('is-current', d.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-25% 0px -65% 0px' });
    sections.forEach(s => io.observe(s));
  }

  // Header scroll state + feed scroll ratio into the dynamic sky engine
  const header = document.getElementById('site-header');
  function syncScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    STATE.targetScrollRatio = Math.min(Math.max(y / maxScroll, 0), 1);
    if (header) header.classList.toggle('scrolled', y > 24);
    const topBtn = document.getElementById('back-to-top');
    if (topBtn) topBtn.classList.toggle('is-visible', y > 320);

    // Progressive left-to-right golden fill for section divider lines on scroll
    const goldDividers = document.querySelectorAll('.res-subnav, .res-section:not(:last-of-type)');
    const vh = window.innerHeight || 800;
    const vhLine = vh * 0.86;
    goldDividers.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.bottom <= vhLine) {
        sec.classList.add('is-gold-lit');
      } else if (rect.bottom > vh + 60) {
        sec.classList.remove('is-gold-lit');
      }
    });
  }
  window.addEventListener('scroll', syncScroll, { passive: true });
  syncScroll();

  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Interactive Chromatic Nebula button handler
  const nebBtn = document.getElementById('res-neb-trigger');
  if (nebBtn) {
    nebBtn.addEventListener('click', e => {
      e.stopPropagation();
      const r = nebBtn.getBoundingClientRect();
      if (window.SITE_SKY && window.SITE_SKY.triggerResearchNebulaPulse) {
        window.SITE_SKY.triggerResearchNebulaPulse(r.left + r.width * 0.5, r.top + r.height * 0.5);
      }
    });
  }

  // Interactive Volcano hotspot button handler
  const volcBtn = document.getElementById('res-volcano-btn');
  if (volcBtn) {
    volcBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (window.SITE_SKY && window.SITE_SKY.triggerVolcanoEruption) {
        window.SITE_SKY.triggerVolcanoEruption();
      }
    });
  }

  // Boot the living canvas sky!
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
