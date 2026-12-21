/* =========================================================================
   LITERARY WING — Definitive Bilingual EN/ES, Wattpad Links & Header Scroll
   ========================================================================= */
(() => {
  'use strict';

  const STATE = window.SITE_STATE || (window.SITE_STATE = {
    currentLang: 'en',
    activeRealm: 'literary',
    targetScrollRatio: 0,
    rexNoteIndex: 0
  });
  STATE.activeRealm = 'literary';

  const WATTPAD_URLS = {
    en: 'https://www.wattpad.com/story/330181354-archangel-ian',
    es: 'https://www.wattpad.com/story/330288074-arc%C3%A1ngel-ian'
  };

  const LCOPY = {
    en: {
      pageTitle: 'Literary Wing — S. Samuels',
      backHome: '← Home',
      identity: 'Literary Worlds & Creative Writing',
      lead: 'I write from the worlds I have imagined and the places that have shaped me. Some have been with me for as long as I can remember; others have emerged through memory, through the stories I have heard, and through those I am still trying to tell.',
      navWing: 'Literary Wing',
      navArcangel: 'Archangel: The Chosen Children',
      navUniverse: 'The World of Archangel',
      navSaga: 'The Archangel Saga',
      navIan: 'Archangel: Ian',
      navAuthor: 'About S. Samuels',
      navOther: 'Other Literary Works',
      bookStatus: 'Published',
      bookTitle: 'Archangel: <em>The Chosen Children</em>',
      bookMeta: 'S. Samuels · Libros del Marqués (Mexico City, 2019) · ISBN 978-607-8409-98-3',
      synopsisP1: 'Sinister beings threaten the peace of the universe, and their impending arrival prompts a legion of archangels to begin training to restore harmony. Laia, a young orphan girl, embarks on this journey alongside Ian, the archangel entrusted with her protection. Throughout their journey, they face trials that test their strength, courage, and, above all, their friendship. Along the way, they form bonds with other archangels and the children under their care, though not all of them will prove to be allies.',
      synopsisP2: 'Archangel: The Chosen Children is S. Samuels’s debut novel, offering a distinctive portrayal of falling in love and perseverance through moving chapters that reveal the depths of suffering and the intensity of love. As the characters’ emotions become their own, readers are invited to look beyond familiar stereotypes and encounter archangels who are capable of both wisdom and error, revealing the values and contradictions inherent in humanity.',
      buyTextofilia: 'Order at Textofilia →',
      buyAmazon: 'Amazon México →',
      bookAvailability: 'Also available in bookstores throughout Mexico. Find it at your favorite&nbsp;bookstore.',
      secUniverse: 'The World of Archangel',
      loreP1: 'Archangel is a fantasy world I began imagining when I was ten years old, one that has grown alongside me into a five-book saga. Over time, its characters and their stories took on dimensions I had never anticipated, becoming intertwined in ways that also transformed how I imagine and understand the world.',
      loreP2: 'Within it, Heaven has its own laws, hierarchies, and forms of existence. Celestial beings are born, grow, and fulfill their roles within an order that seems to have remained unchanged for centuries. Among them are the archangels, entrusted with protecting certain humans from birth.',
      loreP3: 'The story begins when a group of children discovers the existence of their protectors and prepares to confront a threat that reaches far beyond Earth.',
      loreP4: 'Amid battles, affection, desire, and loss, childhood gives way to new ways of understanding the world and relating to those who inhabit it. The children grow alongside their protectors, while the experiences of each transform the lives of the others. As their stories become intertwined, what the characters believed they knew about their own lives begins to take on different meanings, shaped by decisions and events whose reach extends beyond even their own existence.',
      secSaga: 'The Archangel Saga',
      sagaIntro: 'The saga is conceived as five volumes whose publication order does not follow the story’s internal chronology. Three novels follow the lives of the chosen children, while two prequels return to earlier periods to explore the stories that shaped the world and its characters.',
      saga1Status: 'Published · 2019',
      saga1Title: 'Arcángel: Los niños elegidos',
      saga1Note: 'The first novel in the saga introduces Laia, Ian, and the other chosen children, along with their encounters with their celestial protectors.',
      saga2Status: 'In progress',
      saga2Title: 'Arcángel: Ian',
      saga2Note: 'The saga’s first prequel follows Ian through his childhood and youth, exploring his relationships and the experiences that preceded the events of The Chosen Children.',
      saga3Status: 'Planned · Writing not yet started',
      saga3Title: 'Archangel: Title to be announced',
      saga3Note: 'A continuation of the chosen children’s story.',
      saga4Status: 'Planned · Writing not yet started',
      saga4Title: 'Archangel: Mark',
      saga4Note: 'The second prequel and the earliest story in the world’s internal chronology. It explores the origins of the universe and Mark’s story.',
      saga5Status: 'Planned · Writing not yet started',
      saga5Title: 'Archangel: Title to be announced',
      saga5Note: 'The final volume of the saga.',
      ianStatus: 'In progress',
      ianTitle: 'Archangel: <em>Ian</em>',
      ianP1: 'Long before his name was remembered throughout Heaven, Ian was a child without a name and without a place he could call his own.',
      ianP2: 'Archangel: Ian returns to his earliest years, following his growth in a world governed by laws, hierarchies, and expectations he cannot always understand or meet. Through his childhood and youth, his encounters with other celestial beings, and the relationships he forms, the novel explores a life far more extensive than the story for which he will one day be remembered.',
      ianP3: 'The second novel in the saga. Currently in progress.',
      wattpadBtn: 'Read on Wattpad →',
      secAuthor: 'About S. Samuels',
      authorP1: 'Archangel has been part of my life since I was ten years old. I have grown alongside its characters, while their stories have taken on new dimensions and become intertwined in ways I could never have imagined. It is an intimate world, shaped throughout different stages of my life, in which I also recognize my own history as a writer and as a subject.',
      secOther: 'Other Literary Works',
      other1Kicker: '2025 · Publication',
      other1Title: 'Autobiography of a María',
      other1Meta: 'Published in <em>De la Sierra Madre al universo boreal: Presencia de autores mexicanos en Canadá</em> (2025).',
      other1Excerpt: 'I come from bare feet, from heels covered in mud, from children chasing mango and papaya trucks. I come from the smell of wet soil, from the chipi-chipi and the steam of morning bread. I come from the fog, from the night-blooming jasmine, from the "Sweet Mother, do not part from me" during early dawns with the night watchman. I come from the bustle, from the cri-cri, from the market, the jinicuil, and papas extranjeras. Like me.',
      other2Kicker: '2022 · Literary Recognition',
      other2Work: 'Work: “Anabel Flores.”',
      other2Btn: 'View publication →',
      other3Title: 'Creative Projects in Development',
      other3Body: 'Through poetry, autoethnographic fiction, and experimental writing, I explore the relationships between memory, territory, and different forms of existence. My projects draw on family histories and oral narratives, experiences of resistance, and questions of gender, race, and justice, engaging with Indigenous and multispecies perspectives that open up ways of thinking about coexistence beyond the boundaries of the human.',
      footerContact: 'Contact',
      bhHint: '✦ Pull',
      artCredit: 'Arcángel artwork (Laia & wings): Yeye',
      footerCredit: '© 2027 S. Samuels · Conceived, designed &amp; handcrafted by the author',
      rexPanicNotes: [
        'Heeelp! The black hole is pulling me in! Hold onto my little wings!',
        'Help! My wings can’t fight this much gravity!',
        'Somebody help! First the feathers, then the letters, and now me!'
      ],
      rexNotes: [
        'Welcome to Literary Wing—where feathers drift quietly and every book guards its own sky.',
        'Archangel began when its author was ten years old and has grown alongside her for many years.',
        'Book II, Archangel: Ian, is currently in progress and available on Wattpad.',
        'Don’t miss the excerpt from Autobiography of a María further down the page.'
      ]
    },
    es: {
      pageTitle: 'Literary Wing — S. Samuels',
      backHome: '← Inicio',
      identity: 'Universo literario y escritura creativa',
      lead: 'Escribo desde los mundos que he imaginado y los lugares que me han formado. Algunos nacieron conmigo; otros han ido apareciendo en la memoria, en las historias que escuché y en las que todavía intento contar.',
      navWing: 'Literary Wing',
      navArcangel: 'Arcángel: Los niños elegidos',
      navUniverse: 'El universo de Arcángel',
      navSaga: 'La saga de Arcángel',
      navIan: 'Arcángel: Ian',
      navAuthor: 'Sobre S. Samuels',
      navOther: 'Otras obras literarias',
      bookStatus: 'Publicado',
      bookTitle: 'Arcángel: <em>Los niños elegidos</em>',
      bookMeta: 'S. Samuels · Libros del Marqués (Ciudad de México, 2019) · ISBN 978-607-8409-98-3',
      synopsisP1: 'Seres malignos amenazan la paz en el universo y su inminente aparición provoca que una legión de arcángeles se entrene para reanudar la armonía. Laia, una pequeña niña huérfana, es acompañada en esta aventura por Ian, un arcángel que tiene el propósito de resguardarla. Durante su travesía, ambos enfrentarán situaciones que pondrán a prueba su fuerza, valentía y, sobre todo, su amistad. Al mismo tiempo, congeniarán con un grupo de arcángeles y sus protegidos, quienes no siempre se mostrarán como aliados.',
      synopsisP2: 'Arcángel: Los niños elegidos es la primera novela de S. Samuels, y en ella nos expone un inusitado estilo para retratar el enamoramiento y la tenacidad a través de sobrecogedores capítulos que delatan la profundidad del sufrimiento y la intensidad del amor. Al leerla, cada emoción de los personajes se hace propia, desafiando estereotipos para presentar arcángeles que se conducen con aciertos y errores y revelan los valores inherentes de la humanidad.',
      buyTextofilia: 'Comprar en Textofilia →',
      buyAmazon: 'Amazon México →',
      bookAvailability: 'También disponible en librerías de todo México. Encuéntralo en tu librería&nbsp;favorita.',
      secUniverse: 'El universo de Arcángel',
      loreP1: 'Arcángel es un universo de fantasía que comencé a imaginar a los diez años y que ha crecido conmigo hasta convertirse en una saga de cinco libros. Con el tiempo, sus personajes y sus historias fueron adquiriendo dimensiones que nunca había previsto, entrelazándose de maneras que también transformaron mi forma de imaginar y comprender el mundo.',
      loreP2: 'En él, el Cielo posee sus propias leyes, jerarquías y formas de existencia. Los seres celestiales nacen, crecen y cumplen funciones dentro de un orden que parece haber permanecido intacto durante siglos. Entre ellos se encuentran los arcángeles, destinados a proteger a ciertos humanos desde su nacimiento.',
      loreP3: 'La historia comienza cuando un grupo de niños descubre la existencia de sus protectores y se prepara para enfrentar una amenaza que se extiende más allá de la Tierra.',
      loreP4: 'Entre batallas, afectos, deseos y pérdidas, la infancia da paso a nuevas formas de comprender el mundo y de relacionarse con quienes lo habitan. Los niños crecen junto a sus protectores, mientras las experiencias de unos transforman también las vidas de los otros. Conforme sus historias se entrelazan, aquello que los personajes creían conocer de sus propias vidas comienza a adquirir otros significados, entre decisiones y acontecimientos cuyo alcance excede incluso su propia existencia.',
      secSaga: 'La saga de Arcángel',
      sagaIntro: 'La saga está concebida en cinco volúmenes cuya publicación no sigue el orden cronológico de la historia. Tres novelas desarrollan la vida de los niños elegidos, mientras que dos precuelas regresan a distintas etapas anteriores para explorar las historias que dieron forma al universo y a sus personajes.',
      saga1Status: 'Publicado · 2019',
      saga1Title: 'Arcángel: Los niños elegidos',
      saga1Note: 'Primera novela de la saga. Presenta a Laia, Ian y los demás niños elegidos, así como el encuentro con sus protectores celestiales.',
      saga2Status: 'En progreso',
      saga2Title: 'Arcángel: Ian',
      saga2Note: 'Primera precuela de la saga. Recorre la infancia y juventud de Ian, sus relaciones y las experiencias que precedieron a los acontecimientos de Los niños elegidos.',
      saga3Status: 'Planeado · Escritura no iniciada',
      saga3Title: 'Arcángel: Título por definir',
      saga3Note: 'Continuación de la historia de los niños elegidos.',
      saga4Status: 'Planeado · Escritura no iniciada',
      saga4Title: 'Arcángel: Mark',
      saga4Note: 'Segunda precuela y primera historia en la cronología interna del universo. Explora sus orígenes y la historia de Mark.',
      saga5Status: 'Planeado · Escritura no iniciada',
      saga5Title: 'Arcángel: Título por definir',
      saga5Note: 'Volumen final de la saga.',
      ianStatus: 'En progreso',
      ianTitle: 'Arcángel: <em>Ian</em>',
      ianP1: 'Mucho antes de que su nombre fuera recordado por todo el Cielo, Ian fue un niño sin nombre y sin un lugar que pudiera llamar suyo.',
      ianP2: 'Arcángel: Ian regresa a sus primeros años y sigue su crecimiento en un mundo regido por leyes, jerarquías y expectativas que no siempre consigue comprender ni cumplir. A través de su infancia y juventud, sus encuentros con otros seres celestiales y las relaciones que construye, la novela recorre una vida mucho más extensa que la historia por la que llegará a ser conocido.',
      ianP3: 'Segunda novela de la saga. Actualmente en progreso.',
      wattpadBtn: 'Leer en Wattpad →',
      secAuthor: 'Sobre S. Samuels',
      authorP1: 'Arcángel forma parte de mi vida desde que tenía diez años. He crecido junto a sus personajes, mientras sus historias adquirían nuevas dimensiones y comenzaban a entrelazarse de maneras que nunca había imaginado. Es un universo íntimo, construido a lo largo de distintas etapas de mi vida, en el que también reconozco mi propia historia como escritora y como sujeto.',
      secOther: 'Otras obras literarias',
      other1Kicker: '2025 · Publicación',
      other1Title: '«Autobiografía de una María»',
      other1Meta: 'Incluida en <em>De la Sierra Madre al universo boreal: Presencia de autores mexicanos en Canadá</em> (2025).',
      other1Excerpt: 'Vengo de pies descalzos, de talones con lodo, de niños persiguiendo camiones de mango y papaya. Vengo del olor a tierra mojada, del chipi chipi y del vapor del bolillo mañanero. Vengo de la neblina, del huele de noche, del "Dulce Madre no te alejes" de las madrugadas con el velador. Vengo del bullicio, del cri-cri, del mercado, el jinicuil y de las papas extranjeras. Como yo.',
      other2Kicker: '2022 · Reconocimiento literario',
      other2Work: 'Obra: «Anabel Flores».',
      other2Btn: 'Ver publicación →',
      other3Title: 'Proyectos creativos en desarrollo',
      other3Body: 'A través de la poesía, la ficción autoetnográfica y la escritura experimental, exploro las relaciones entre memoria, territorio y distintas formas de existencia. Mis proyectos recuperan historias familiares y orales, experiencias de resistencia y cuestiones de género, raza y justicia, en diálogo con perspectivas indígenas y multiespecie que permiten pensar la convivencia más allá de los límites de lo humano.',
      footerContact: 'Contacto',
      bhHint: '✦ Tocar',
      artCredit: 'Ilustración de Arcángel (Laia y las alas): Yeye',
      footerCredit: '© 2027 S. Samuels · Concebido, diseñado y tejido a mano por la autora',
      rexPanicNotes: [
        '¡Ayudaaa! ¡Me está jalando el hoyo negro! ¡Agárrenme las alitas!',
        '¡Ayuda! ¡Mis alitas no pueden contra tanta gravedad!',
        '¡Auxilio! ¡Primero las plumas, luego las letras y ahora yo!'
      ],
      rexNotes: [
        'Bienvenido a Literary Wing, donde flotan las plumas y cada historia guarda su propio cielo.',
        'Arcángel nació cuando su autora tenía diez años y ha crecido con ella durante muchos años.',
        'El segundo volumen, Arcángel: Ian, está actualmente en progreso y disponible en Wattpad.',
        'Más abajo puedes leer un fragmento de «Autobiografía de una María».'
      ]
    }
  };

  function getSavedLang() {
    try { return localStorage.getItem('mfg_lang') === 'es' ? 'es' : 'en'; } catch { return 'en'; }
  }
  function saveLang(lang) {
    try { localStorage.setItem('mfg_lang', lang); } catch {}
  }

  function applyLanguage(lang, persist = true) {
    if (persist) saveLang(lang);
    STATE.currentLang = lang;
    document.documentElement.lang = lang;
    document.title = LCOPY[lang].pageTitle;
    document.querySelectorAll('[data-lcopy]').forEach(el => {
      const key = el.dataset.lcopy;
      if (LCOPY[lang][key] !== undefined) {
        el.innerHTML = LCOPY[lang][key];
      }
    });
    const wattpadLink = document.getElementById('wattpad-link');
    if (wattpadLink) {
      wattpadLink.href = WATTPAD_URLS[lang] || WATTPAD_URLS.en;
    }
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
      document.body.classList.add('lang-fading');
      setTimeout(() => {
        applyLanguage(STATE.currentLang === 'en' ? 'es' : 'en');
        document.body.classList.remove('lang-fading');
      }, 120);
    });
  }

  const siteHeader = document.getElementById('site-header');
  const bookHairline = document.querySelector('.book-hairline');
  const subnavLinks = Array.from(document.querySelectorAll('.lit-subnav a'));
  const sections = subnavLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    STATE.targetScrollRatio = Math.min(Math.max(y / maxScroll, 0), 1);
    if (siteHeader) siteHeader.classList.toggle('scrolled', y > 24);

    if (bookHairline) {
      const rect = bookHairline.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        bookHairline.classList.add('is-animated');
      }
    }

    let currentId = sections[0] ? sections[0].id : '';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 165) currentId = sec.id;
    }
    subnavLinks.forEach(a => {
      a.classList.toggle('is-current', a.getAttribute('href') === `#${currentId}`);
    });

    // Progressive left-to-right golden fill for section divider lines as the reader scrolls down
    const goldDividers = document.querySelectorAll('.lit-hero, .lit-subnav, .res-section:not(:last-of-type)');
    const vhLine = (window.innerHeight || 800) * 0.86;
    goldDividers.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.bottom <= vhLine) {
        sec.classList.add('is-gold-lit');
      } else if (rect.bottom > (window.innerHeight || 800) + 60) {
        sec.classList.remove('is-gold-lit');
      }
    });

        // Progressive reading glow for Roman numerals I -> V as the reader scrolls through the saga
    const sagaSteps = document.querySelectorAll('.saga-step');
    if (sagaSteps.length) {
      const vh = window.innerHeight || 800;
      const litLine = vh * 0.76;
      const focusLine = vh * 0.44;
      let closestStep = null;
      let closestDist = Infinity;

      sagaSteps.forEach(step => {
        const rect = step.getBoundingClientRect();
        const isLit = rect.top <= litLine;
        step.classList.toggle('is-lit', isLit);
        const mid = rect.top + rect.height * 0.5;
        if (rect.bottom > 80 && rect.top < vh * 0.85) {
          const d = Math.abs(mid - focusLine);
          if (d < closestDist) {
            closestDist = d;
            closestStep = step;
          }
        }
      });
      sagaSteps.forEach(step => {
        step.classList.toggle('is-reading', step === closestStep);
      });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Expose literary AcademicRex notes to js/sky.js so Rex bounces, shoots sparkles & pops codex volutas
  window.SITE_COPY = window.SITE_COPY || {};
  window.SITE_COPY.en = Object.assign(window.SITE_COPY.en || {}, { rexNotes: LCOPY.en.rexNotes, rexPanicNotes: LCOPY.en.rexPanicNotes });
  window.SITE_COPY.es = Object.assign(window.SITE_COPY.es || {}, { rexNotes: LCOPY.es.rexNotes, rexPanicNotes: LCOPY.es.rexPanicNotes });

  // Interactive Black Hole click handler
  const bhTrigger = document.getElementById('lit-bh-trigger');
  if (bhTrigger) {
    bhTrigger.addEventListener('click', e => {
      e.stopPropagation();
      if (window.SITE_SKY && window.SITE_SKY.triggerBlackHoleSurge) {
        window.SITE_SKY.triggerBlackHoleSurge();
      }
    });
  }

  applyLanguage(getSavedLang(), false);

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
