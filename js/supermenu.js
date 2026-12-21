/* =========================================================================
   SHARED SUPER MENU CONTROLLER — Works across research, literary & contact
   ========================================================================= */
(() => {
  'use strict';

  const SM_COPY = {
    en: {
      menuBtn: 'MENU',
      menuClose: 'CLOSE ×',
      menuHome: 'HOME',
      menuResearch: 'RESEARCH CONSERVATORY',
      menuResearchSub: 'Academic Archive',
      menuLiterary: 'LITERARY WING',
      menuLiterarySub: 'S. Samuels',
      menuDigital: 'DIGITAL CULTURE HUB',
      menuDigitalSub: 'TuMaestra_',
      menuGame: 'ACADEMIC REX ARCADE',
      menuGameSub: 'Mini-Game · Global Leaderboard',
      menuContact: 'CONTACT',
      menuLocation: 'Mexico · Canada'
    },
    es: {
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
      menuLocation: 'México · Canadá'
    }
  };

  function syncMenuLang() {
    let lang = document.documentElement.lang;
    try {
      const saved = localStorage.getItem('mfg_lang');
      if (saved === 'es' || saved === 'en') lang = saved;
    } catch {}
    lang = lang === 'es' ? 'es' : 'en';
    const dict = SM_COPY[lang];
    document.querySelectorAll('[data-smcopy]').forEach(el => {
      const k = el.dataset.smcopy;
      if (dict[k]) el.textContent = dict[k];
    });
  }

  const trigger = document.getElementById('menu-trigger');
  const overlay = document.getElementById('super-menu');
  const closeBtn = document.getElementById('super-menu-close');

  function setMenu(open) {
    if (!overlay) return;
    overlay.classList.toggle('open', open);
    overlay.setAttribute('aria-hidden', String(!open));
    if (trigger) trigger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && closeBtn) closeBtn.focus();
  }

  if (trigger) trigger.addEventListener('click', () => { syncMenuLang(); setMenu(true); });
  if (closeBtn) closeBtn.addEventListener('click', () => setMenu(false));
  document.querySelectorAll('[data-close-menu]').forEach(el => {
    el.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay && overlay.classList.contains('open')) {
      setMenu(false);
    }
  });

  const obs = new MutationObserver(syncMenuLang);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  syncMenuLang();
})();
