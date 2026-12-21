/* =========================================================================
   COPY & ICONS — Centralized EN / ES texts & SVG emblems
   Shared across all pages of mariafguzman.com
   ========================================================================= */
(() => {
  'use strict';

  /* =======================================================================
     1. CENTRALIZED BILINGUAL COPY OBJECT (Easy to edit EN / ES)
     ======================================================================= */
  const COPY = {
    en: {
      pageTitle: 'María F. Guzmán \u2014 Researcher \u2022 Writer \u2022 Streamer',
      navResearch: 'Research',
      navWriting: 'Creative Writing',
      navDigital: 'Digital Culture',
      menuBtn: 'MENU',
      menuClose: 'CLOSE ×',
      menuHome: 'HOME',
      menuResearch: 'RESEARCH CONSERVATORY',
      menuLiterary: 'LITERARY WING',
      menuDigital: 'DIGITAL CULTURE HUB',
      menuContact: 'CONTACT',
      menuResearchSub: 'Academic Archive',
      menuLiterarySub: 'S. Samuels',
      menuDigitalSub: 'TuMaestra_',
      menuGame: 'ACADEMIC REX ARCADE',
      menuGameSub: 'Mini-Game · Global Leaderboard',
      menuLocation: 'Mexico · Canada',
      navContact: 'Contact',
      footerCredit: '© 2027 María F. Guzmán · Designed & built by the author',
      subtitle: 'Researcher \u2022 Writer \u2022 Streamer',
      tagline: 'Welcome to my universe.',
      cta: 'Explore \u2193',
      bridge: 'Every world begins with a story.',
      archiveEyebrow: 'The Archive',
      resSub: 'Research, teaching, publications, and conferences.',
      litSub: 'S. Samuels \u00b7 Arcángel, fiction, and poetry.',
      digSub: 'TuMaestra_, gaming, streaming, anime, and digital culture.',
      enterCta: 'Enter \u2192',
      modalStatus: 'In preparation \u00b7 Coming soon',
      rexNotes: [
        'Did you catch that shooting star? I wished for S. Samuels to finish her second book.',
        'Those little \u00a7 signs always remind me of S. Samuels hiding between pages.',
        'Try sweeping your cursor softly\u2014every star, letter, feather, and Game Boy drifts like stardust.',
        'Not every story lives in a book; some wait inside a Game Boy Advance.',
        'Keep scrolling\u2014somewhere down below, a single golden book opens.'
      ],
      modals: {
        research: {
          title: 'Research Conservatory',
          body: 'PhD student in Spanish in the Department of Italian, Spanish, Portuguese & Latin American Studies at the University of Toronto, focusing on Modern and Contemporary Hispanic Literatures and Cultures with a specialization in Women and Gender Studies. Forthcoming publications with University of Arizona Press and Bonilla Artigas Editores.',
          links: [
            { label: 'University of Toronto \u2197', url: 'https://www.spanport.utoronto.ca/people/directories/graduate-students/maria-fernanda-guzman-rodriguez' }
          ]
        },
        literary: {
          title: 'Literary Wing',
          body: 'Home of S. Samuels, author of Arcángel: Los niños elegidos (Libros del Marqués, 2019), Arcángel: Ian (in progress), short stories, poetry, and original visual artwork.',
          links: [
            { label: 'Arcángel \u00b7 Textofilia \u2197', url: 'https://textofilia.mx/pages/autor/s-samuels' }
          ]
        },
        digital: {
          title: 'Digital Culture Hub',
          body: 'Space for TuMaestra_, inclusive Latin American gaming communities, streaming, anime, and digital culture.',
          links: [
            { label: 'Twitch \u2197', url: 'https://www.twitch.tv/tumaestra_' },
            { label: 'Instagram \u2197', url: 'https://www.instagram.com/tumaestra_/' },
            { label: 'TikTok \u2197', url: 'https://www.tiktok.com/@tumaestra_' },
            { label: 'Linktree \u2197', url: 'https://linktr.ee/tumaestra' }
          ]
        }
      }
    },
    es: {
      pageTitle: 'María F. Guzmán \u2014 Investigadora \u2022 Escritora \u2022 Streamer',
      navResearch: 'Investigación',
      navWriting: 'Escritura creativa',
      navDigital: 'Cultura digital',
      menuBtn: 'MENÚ',
      menuClose: 'CERRAR ×',
      menuHome: 'INICIO',
      menuResearch: 'RESEARCH CONSERVATORY',
      menuResearchSub: 'Investigación y Academia',
      menuLiterary: 'LITERARY WING',
      menuLiterarySub: 'S. Samuels · Escritura Creativa',
      menuDigital: 'DIGITAL CULTURE HUB',
      menuDigitalSub: 'TuMaestra_ · Cultura Digital',
      menuGame: 'ACADEMIC REX ARCADE',
      menuGameSub: 'Mini-juego · Récord global',
      menuContact: 'CONTACTO',
      menuLocation: 'México · Canadá',
      navContact: 'Contacto',
      footerCredit: '© 2027 María F. Guzmán · Diseñado y programado por la autora',
      subtitle: 'Investigadora \u2022 Escritora \u2022 Streamer',
      tagline: 'Aquí comienza mi universo.',
      cta: 'EXPLORAR \u2193',
      bridge: 'Cada mundo nace de una historia.',
      archiveEyebrow: 'El Archivo',
      resSub: 'Investigación, docencia, publicaciones y conferencias.',
      litSub: 'S. Samuels \u00b7 Arcángel, narrativa y poesía.',
      digSub: 'TuMaestra_, videojuegos, streaming, anime y cultura digital.',
      enterCta: 'Entrar \u2192',
      modalStatus: 'En preparación \u00b7 Próximamente',
      rexNotes: [
        '\u00bfViste esa estrella fugaz? Pedí de deseo que S. Samuels termine su segundo libro.',
        'Esos signos \u00a7 siempre me recuerdan a S. Samuels escondida entre páginas.',
        'Pasa suave el cursor: cada estrella, letra, pluma y Game Boy flota como polvo estelar.',
        'No toda historia vive en un libro; algunas esperan dentro de un Game Boy Advance.',
        'Sigue bajando: más abajo se abre un único libro dorado.'
      ],
      modals: {
        research: {
          title: 'Research Conservatory',
          body: 'Estudiante de doctorado en Spanish en el Department of Italian, Spanish, Portuguese & Latin American Studies de la University of Toronto, enfocada en Literaturas y Culturas Hispánicas Modernas y Contemporáneas, con especialización en Women and Gender Studies. Publicaciones próximas en University of Arizona Press y Bonilla Artigas Editores.',
          links: [
            { label: 'University of Toronto \u2197', url: 'https://www.spanport.utoronto.ca/people/directories/graduate-students/maria-fernanda-guzman-rodriguez' }
          ]
        },
        literary: {
          title: 'Literary Wing',
          body: 'Hogar de S. Samuels, autora de Arcángel: Los niños elegidos (Libros del Marqués, 2019), Arcángel: Ian (en progreso), narrativa breve, poesía y obra visual original.',
          links: [
            { label: 'Arcángel \u00b7 Textofilia \u2197', url: 'https://textofilia.mx/pages/autor/s-samuels' }
          ]
        },
        digital: {
          title: 'Digital Culture Hub',
          body: 'Espacio para TuMaestra_, comunidades inclusivas de videojuegos en Latinoamérica, streaming, anime y cultura digital.',
          links: [
            { label: 'Twitch \u2197', url: 'https://www.twitch.tv/tumaestra_' },
            { label: 'Instagram \u2197', url: 'https://www.instagram.com/tumaestra_/' },
            { label: 'TikTok \u2197', url: 'https://www.tiktok.com/@tumaestra_' },
            { label: 'Linktree \u2197', url: 'https://linktr.ee/tumaestra' }
          ]
        }
      }
    }
  };
  
  const REALM_SVGS = {
    research: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.8L17.2 12.8L14.6 18.4H9.4L6.8 12.8L12 3.8Z"/><line x1="12" y1="3.8" x2="12" y2="11.2"/><circle cx="12" cy="12.6" r="1.15"/><line x1="8.8" y1="21" x2="15.2" y2="21"/><path d="M12 0.8V2.6M11.1 1.7H12.9" stroke-width="0.95"/></svg>`,
    literary: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 19.6C7.6 13.8 13.1 7.8 20.2 4.2"/><path d="M6.4 17.2C6.8 10.6 12.6 5.2 20.2 4.2C18.6 11.4 13.6 16.4 6.4 17.2Z"/><path d="M10.4 12.6L13.8 8.8" stroke-width="0.85"/><path d="M13.2 14.1L16.4 10.8" stroke-width="0.85"/></svg>`,
    digital:  `<svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><line x1="16" y1="10.8" x2="16" y2="13.2" stroke-width="0.95" opacity="0.55"/><line x1="16" y1="18.8" x2="16" y2="21.2" stroke-width="0.95" opacity="0.55"/><line x1="10.8" y1="16" x2="13.2" y2="16" stroke-width="0.95" opacity="0.55"/><line x1="18.8" y1="16" x2="21.2" y2="16" stroke-width="0.95" opacity="0.55"/><circle cx="16" cy="16" r="0.8" fill="currentColor" stroke="none" opacity="0.65"/><circle cx="16" cy="5.8" r="4.5" stroke-width="1.2" fill="rgba(235, 208, 140, 0.06)"/><text x="16" y="5.8" font-family="Plus Jakarta Sans, sans-serif" font-size="5.4" font-weight="500" fill="currentColor" stroke="none" text-anchor="middle" dominant-baseline="central">Y</text><circle cx="5.8" cy="16" r="4.5" stroke-width="1.2" fill="rgba(235, 208, 140, 0.06)"/><text x="5.8" y="16" font-family="Plus Jakarta Sans, sans-serif" font-size="5.4" font-weight="500" fill="currentColor" stroke="none" text-anchor="middle" dominant-baseline="central">X</text><circle cx="26.2" cy="16" r="4.5" stroke-width="1.2" fill="rgba(235, 208, 140, 0.06)"/><text x="26.2" y="16" font-family="Plus Jakarta Sans, sans-serif" font-size="5.4" font-weight="500" fill="currentColor" stroke="none" text-anchor="middle" dominant-baseline="central">B</text><circle cx="16" cy="26.2" r="4.5" stroke-width="1.2" fill="rgba(235, 208, 140, 0.06)"/><text x="16" y="26.2" font-family="Plus Jakarta Sans, sans-serif" font-size="5.4" font-weight="500" fill="currentColor" stroke="none" text-anchor="middle" dominant-baseline="central">A</text></svg>`
  };

  window.SITE_COPY = COPY;
  window.REALM_SVGS = REALM_SVGS;
})();
