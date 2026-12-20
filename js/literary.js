/* =========================================================================
   LITERARY WING — Bilingual EN/ES switch, header scroll & AcademicRex notes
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

  const LCOPY = {
    en: {
      pageTitle: 'Literary Wing — S. Samuels · María F. Guzmán',
      backHome: '← Back Home',
      eyebrow: 'S. Samuels · Fiction & Fantasy Universe',
      lead: 'A universe begun at age ten—where fallen skies, hidden archangels, and ordinary human hearts collide across generations.',
      navArcangel: 'Arcángel',
      navUniverse: 'The World',
      navCharacters: 'Characters',
      navSaga: 'The Saga',
      navIan: 'Arcángel: Ian',
      navAuthor: 'S. Samuels',
      navOther: 'More Works',
      bookKicker: 'Published Novel · Book I',
      bookMeta: 'S. Samuels · Libros del Marqués (Mexico City, 2019) · ISBN 978-607-8409-98-3',
      synopsisP1: 'Malevolent beings threaten the peace of the universe, and their imminent return compels a legion of archangels to train in order to restore harmony. Laia, a young orphaned girl, is accompanied on this journey by Ian, an archangel entrusted with guarding her. Along the way, both will face trials that test their strength, courage, and above all, their friendship—while crossing paths with other archangels and their protégés, not all of whom will prove to be allies.',
      synopsisP2: 'Arcángel: Los niños elegidos is S. Samuels’s debut novel, unveiling an arresting voice for portraying devotion, heartbreak, and resilience. Every emotion becomes the reader’s own, defying archetypes to reveal archangels shaped by both triumph and flaw—and, through them, the enduring values of humanity.',
      buyTextofilia: 'Order at Textofilia →',
      buyAmazon: 'Amazon México →',
      bookAvailability: 'Also available across bookstores throughout Mexico — ask for it at your favorite bookshop.',
      secUniverse: 'The World of Arcángel',
      loreP1: 'It begins with the oldest story we know: Heaven casts Satan into Hell. Yet ages later, darkness returns to confront Heaven once more. One archangel—Ian—stands to defend it. The battle ends when both Satan and Ian vanish, presumed dead, and Ian is revered as the Savior of Heaven.',
      loreP2: 'That is where <em>Arcángel: Los niños elegidos</em> opens. Heaven mourns Ian—unaware that he is hidden on Earth by God’s own command, sent to serve as a protector. Archangels are rare; unlike ordinary angels, they are assigned only to humans destined for extraordinary suffering. Ian’s protégée is Laia. One day, the chosen children begin to see their archangels and are summoned to train against the returning darkness.',
      loreP3: 'Across a vast, interwoven canvas—from royal courts to magnates’ estates to the orphanages Laia grew up in—humans grow up as their archangels slowly become more human beside them. There is love, vengeance, blood, and grace; no figure is static, and every thread eventually collides.',
      secCharacters: 'Figures in the Constellation',
      char1Tag: 'Protagonists',
      char1Desc: 'The Savior of Heaven, hidden on Earth while his world mourns him, and the orphaned girl he is sworn to protect. As darkness returns, their bond becomes the quiet axis of an entire war.',
      char2Tag: 'Co-Protagonists',
      char2Desc: 'Margot is the only archangel who cannot fly—still a child in an order reserved for adults. Unbeknownst even to herself, she is the sole archangel in Heaven holding the power of Death, paired with a human who bears the power of Life. Who truly protects whom?',
      char3Tag: 'Heaven’s Court',
      char3Desc: 'The Secretary of God—one of the rarest ordinary angels to possess a power: pure genius intelligence. Intricate, enigmatic, and never easy to read, he moves quietly behind the architecture of Heaven.',
      char4Tag: 'The Unseen Architect',
      char4Name: 'God',
      char4Desc: 'Always present, yet never directly seen. Always one step ahead of both characters and readers, manifesting through dreams, shifting faces, the toll of bells, colors, and scents—hidden in plain sight for attentive readers to uncover.',
      secSaga: 'Architecture of the Saga',
      sagaIntro: 'Conceived as a five-book universe with a deliberate non-linear structure: three consecutive volumes follow the Chosen Children, braided with two prefaces that illuminate the origins of Ian and the creation of the cosmos.',
      saga1Status: 'Published · 2019',
      saga1Note: 'First volume of the consecutive trilogy (Books I, III & V) following the Chosen Children and their archangels.',
      saga2Status: 'Currently Writing · Preface',
      saga2Note: 'The first preface: Ian’s childhood and early years alongside Judy and Jason before the battle that reshaped Heaven.',
      saga3Status: 'In Development · Consecutive',
      saga3Title: 'The Chosen Children — Part II',
      saga3Note: 'Direct continuation of the events following <em>Arcángel: Los niños elegidos</em>.',
      saga4Status: 'In Development · Preface',
      saga4Title: 'Creation & The Fall',
      saga4Note: 'The second preface: the creation of the universe and the untold story of the Devil.',
      saga5Status: 'In Development · Finale',
      saga5Title: 'The Chosen Children — Finale',
      saga5Note: 'The culmination of the saga, where every prophecy, preface, and hidden thread converges.',
      ianKicker: 'Work in Progress · Book II',
      ianP1: 'Before he was hailed as the Savior of Heaven, before he vanished into exile on Earth to watch over Laia, Ian was simply a child learning what it meant to carry wings. <em>Arcángel: Ian</em> is the second book of the saga—a lyrical, intimate preface that returns to Ian’s childhood alongside his companions Judy and Jason, tracing the friendships, loyalties, and quiet fractures that forged the archangel readers meet in <em>Los niños elegidos</em>.',
      ianP2: 'Currently being written, this volume is also being shared with readers on <strong>Wattpad</strong> as the story unfolds—an open window into the making of the saga’s most beloved figure.',
      secAuthor: 'On S. Samuels',
      authorP1: 'María F. Guzmán began writing the world of <em>Arcángel</em> at the age of ten. Over the years, what started as a childhood story grew into a multilayered literary universe—crafted to be enjoyed on a first reading for its central fantasy plot, and revisited by both young adults and adult readers for the mysteries, symbols, and hidden clues woven beneath the surface.',
      authorP2: 'Why the pen name <strong>S. Samuels</strong>? Like the quiet signs scattered across the saga, that secret is left for readers to discover inside the text itself.',
      secOther: 'Selected Literary Works',
      other1Title: '“Autobiografía de una María”',
      other1Note: 'Featured in <em>De la Sierra Madre al universo boreal: Presencia de autores mexicanos en Canadá</em> (2025).',
      other2Note: 'Libros del Marqués, Mexico City. Indexed in the <em>Enciclopedia de la Literatura en México</em> (Fundación para las Letras Mexicanas).',
      other3Year: 'Ongoing',
      other3Title: 'Poetry, Autoethnographic Fiction & Collaborative Works',
      other3Note: 'Experimental narratives blending family memory, regional oral histories from Veracruz, and multisensory storytelling.',
      footerContact: 'Contact',
      rexNotes: [
        'Listen closely for bells, colors, and scents in Arcángel—nothing in Heaven’s design is accidental.',
        'Margot holds the power of Death; Justin holds the power of Life. Still wondering who protects whom?',
        'Why S. Samuels? Even I am sworn to secrecy—you will have to read the book to find out.',
        'In Book II, Arcángel: Ian, we meet Ian before the legend—just a child beside Judy and Jason.'
      ]
    },
    es: {
      pageTitle: 'Literary Wing — S. Samuels · María F. Guzmán',
      backHome: '← Inicio',
      eyebrow: 'S. Samuels · Universo Literario y Fantasía',
      lead: 'Un universo iniciado a los diez años, donde cielos en duelo, arcángeles ocultos y corazones humanos se entrelazan a lo largo de generaciones.',
      navArcangel: 'Arcángel',
      navUniverse: 'El universo',
      navCharacters: 'Personajes',
      navSaga: 'La saga',
      navIan: 'Arcángel: Ian',
      navAuthor: 'S. Samuels',
      navOther: 'Más obra',
      bookKicker: 'Novela publicada · Libro I',
      bookMeta: 'S. Samuels · Libros del Marqués (Ciudad de México, 2019) · ISBN 978-607-8409-98-3',
      synopsisP1: 'Seres malignos amenazan la paz en el universo y su inminente aparición provoca que una legión de arcángeles se entrene para reanudar la armonía. Laia, una pequeña niña huérfana, es acompañada en esta aventura por Ian, un arcángel que tiene el propósito de resguardarla. Durante su travesía, ambos enfrentarán situaciones que pondrán a prueba su fuerza, valentía y, sobre todo, su amistad. Al mismo tiempo, congeniarán con un grupo de arcángeles y sus protegidos, quienes no siempre se mostrarán como aliados.',
      synopsisP2: 'Arcángel: Los niños elegidos es la primera novela de S. Samuels, y en ella nos expone un inusitado estilo para retratar el enamoramiento y la tenacidad a través de sobrecogedores capítulos que delatan la profundidad del sufrimiento y la intensidad del amor. Al leerla, cada emoción de los personajes se hace propia, desafiando estereotipos para presentar arcángeles que se conducen con aciertos y errores y revelan los valores inherentes de la humanidad.',
      buyTextofilia: 'Comprar en Textofilia →',
      buyAmazon: 'Amazon México →',
      bookAvailability: 'También disponible en librerías de todo México — encuéntralo en tu librería favorita.',
      secUniverse: 'El universo de Arcángel',
      loreP1: 'Todo parte de la historia que ya conocemos: el Cielo expulsa a Satanás al Infierno. Sin embargo, tiempo después el mal regresa a enfrentarse con el Cielo. Un arcángel —Ian— se levanta para defenderlo. La batalla culmina cuando ambos desaparecen y son dados por muertos, y Ian es nombrado el Salvador del Cielo.',
      loreP2: 'Allí comienza <em>Arcángel: Los niños elegidos</em>. El Cielo guarda luto por Ian, sin saber que él se encuentra escondido en la Tierra por órdenes de Dios, enviado como protector. Existen muy pocos arcángeles y solo son asignados a humanos destinados a una vida de inmenso sufrimiento. La protegida de Ian se llama Laia. Cierto día, los niños elegidos comienzan a ver a sus arcángeles y son convocados a entrenarse para enfrentar al mal que ha regresado.',
      loreP3: 'En un mundo vasto y entrelazado —desde palacios reales y fortunas hasta los orfanatos en los que creció Laia— los humanos maduran mientras sus arcángeles se humanizan a la par de ellos. Hay amor, venganza, sangre y felicidad; ningún personaje es estático y todas las historias terminan cruzándose.',
      secCharacters: 'Figuras en la constelación',
      char1Tag: 'Protagonistas',
      char1Desc: 'El Salvador del Cielo, oculto en la Tierra mientras su mundo lo llora, y la niña huérfana a la que debe proteger. Cuando la oscuridad regresa, su vínculo se convierte en el eje silencioso de toda una guerra.',
      char2Tag: 'Coprotagonistas',
      char2Desc: 'Margot es la única arcángel que no puede volar porque aún es una niña en una orden reservada para adultos. Sin saberlo siquiera ella misma, es la única en todo el Cielo que posee el poder de la muerte, mientras su protegido guarda el poder de la vida. Entonces, ¿quién protege a quién?',
      char3Tag: 'Corte celestial',
      char3Desc: 'El Secretario de Dios: uno de los poquísimos ángeles que posee un poder —la inteligencia pura de un genio—. Complejo, enigmático e impredecible, mueve hilos invisibles detrás de la arquitectura del Cielo.',
      char4Tag: 'La presencia invisible',
      char4Name: 'Dios',
      char4Desc: 'Siempre presente, pero nunca visible de frente. Va siempre un paso adelante de los personajes y del propio lector, manifestándose en sueños, distintos rostros, campanas, colores y olores que solo los ojos más atentos logran descifrar.',
      secSaga: 'Arquitectura de la saga',
      sagaIntro: 'Concebida como una saga de cinco libros con una estructura deliberadamente no lineal: tres tomos consecutivos siguen a los niños elegidos, entrelazados con dos prefacios que revelan el pasado de Ian y el origen del universo.',
      saga1Status: 'Publicado · 2019',
      saga1Note: 'Primer volumen de la trilogía consecutiva (libros I, III y V) dedicada a la historia de los niños elegidos.',
      saga2Status: 'En escritura · Prefacio',
      saga2Note: 'Primer prefacio: la infancia y juventud de Ian junto a sus compañeros Judy y Jason antes de la batalla que marcó al Cielo.',
      saga3Status: 'En desarrollo · Consecutivo',
      saga3Title: 'Los niños elegidos — Parte II',
      saga3Note: 'Continuación directa de los acontecimientos de <em>Arcángel: Los niños elegidos</em>.',
      saga4Status: 'En desarrollo · Prefacio',
      saga4Title: 'La creación y la caída',
      saga4Note: 'Segundo prefacio: la creación del universo y la historia del diablo.',
      saga5Status: 'En desarrollo · Desenlace',
      saga5Title: 'Los niños elegidos — Desenlace',
      saga5Note: 'El cierre de la saga, donde convergen cada profecía, prefacio e hilo oculto.',
      ianKicker: 'En escritura · Libro II',
      ianP1: 'Antes de ser nombrado el Salvador del Cielo, antes de ocultarse en la Tierra para resguardar a Laia, Ian fue simplemente un niño aprendiendo lo que significaba cargar con alas. <em>Arcángel: Ian</em> es el segundo libro de la saga: un prefacio íntimo que explora la niñez de Ian junto a sus compañeros Judy y Jason, revelando las amistades, lealtades y heridas silenciosas que forjaron al arcángel que conocimos en <em>Los niños elegidos</em>.',
      ianP2: 'Actualmente en proceso de escritura, esta historia también se encuentra disponible en <strong>Wattpad</strong> para quienes deseen acompañar su nacimiento capítulo a capítulo.',
      secAuthor: 'Sobre S. Samuels',
      authorP1: 'María F. Guzmán comenzó a escribir el mundo de <em>Arcángel</em> a los diez años. Con el tiempo, aquella historia de infancia creció hasta convertirse en un universo literario lleno de misterio y capas de lectura: disfrutable desde su trama central de fantasía y pensado tanto para jóvenes como para lectores adultos dispuestos a volver sobre sus páginas.',
      authorP2: '¿Por qué el seudónimo <strong>S. Samuels</strong>? Como las señales ocultas a lo largo de la saga, la respuesta espera a los lectores dentro del propio texto.',
      secOther: 'Otras obras literarias',
      other1Title: '«Autobiografía de una María»',
      other1Note: 'Incluida en <em>De la Sierra Madre al universo boreal: Presencia de autores mexicanos en Canadá</em> (2025).',
      other2Note: 'Libros del Marqués, Ciudad de México. Registrada en la <em>Enciclopedia de la Literatura en México</em> (Fundación para las Letras Mexicanas).',
      other3Year: 'En curso',
      other3Title: 'Poesía, ficción autoetnográfica y proyectos colaborativos',
      other3Note: 'Narrativas experimentales que entrelazan memoria familiar, historias orales de Veracruz y escritura multisensorial.',
      footerContact: 'Contacto',
      rexNotes: [
        'Pon atención a las campanas, los colores y los olores en Arcángel: en el diseño del Cielo nada es casualidad.',
        'Margot tiene el poder de la muerte; Justin, el de la vida. ¿Ya descubriste quién protege a quién?',
        '¿Por qué S. Samuels? Hasta yo tengo prohibido contarlo: el secreto está escondido en el libro.',
        'En el segundo libro, Arcángel: Ian, conocemos la niñez de Ian junto a Judy y Jason antes de convertirse en leyenda.'
      ]
    }
  };

  function applyLanguage(lang) {
    STATE.currentLang = lang;
    document.documentElement.lang = lang;
    document.title = LCOPY[lang].pageTitle;
    document.querySelectorAll('[data-lcopy]').forEach(el => {
      const key = el.dataset.lcopy;
      if (LCOPY[lang][key] !== undefined) {
        el.innerHTML = LCOPY[lang][key];
      }
    });
    const enEl = document.getElementById('lang-en');
    const esEl = document.getElementById('lang-es');
    if (enEl) enEl.classList.toggle('lang-active', lang === 'en');
    if (esEl) esEl.classList.toggle('lang-active', lang === 'es');

    const rexText = document.getElementById('rex-note-text');
    const rexNote = document.getElementById('rex-note');
    if (rexNote && rexNote.classList.contains('open') && rexText) {
      const notes = LCOPY[lang].rexNotes;
      rexText.textContent = notes[STATE.rexNoteIndex % notes.length];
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

  // Solid frosted header on scroll + subtle subnav active highlight
  const siteHeader = document.getElementById('site-header');
  const subnavLinks = Array.from(document.querySelectorAll('.lit-subnav a'));
  const sections = subnavLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    STATE.targetScrollRatio = Math.min(Math.max(y / maxScroll, 0), 1);
    if (siteHeader) siteHeader.classList.toggle('scrolled', y > 24);

    let currentId = sections[0] ? sections[0].id : '';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= 160) currentId = sec.id;
    }
    subnavLinks.forEach(a => {
      a.classList.toggle('is-current', a.getAttribute('href') === `#${currentId}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Literary AcademicRex notes
  const rexBtn = document.getElementById('rex-btn');
  const rexNote = document.getElementById('rex-note');
  const rexClose = document.getElementById('rex-note-close');
  const rexText = document.getElementById('rex-note-text');

  if (rexBtn && rexNote && rexText) {
    rexBtn.addEventListener('click', e => {
      e.stopImmediatePropagation();
      const notes = LCOPY[STATE.currentLang].rexNotes;
      rexText.textContent = notes[STATE.rexNoteIndex % notes.length];
      STATE.rexNoteIndex = (STATE.rexNoteIndex + 1) % notes.length;
      rexNote.classList.add('open');
      rexBtn.setAttribute('aria-expanded', 'true');
    }, true);
  }
  if (rexClose && rexNote && rexBtn) {
    rexClose.addEventListener('click', () => {
      rexNote.classList.remove('open');
      rexBtn.setAttribute('aria-expanded', 'false');
    });
  }

  applyLanguage('en');

  if (window.SITE_SKY && window.SITE_SKY.start) {
    window.SITE_SKY.start();
  }
})();
