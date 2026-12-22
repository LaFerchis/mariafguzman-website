/* =========================================================================
   MAIN UI — Bilingual switch, navigation, modals, scroll & boot
   ========================================================================= */
(() => {
  'use strict';

  const STATE = window.SITE_STATE || (window.SITE_STATE = {
    currentLang: 'en',
    activeRealm: 'default',
    targetScrollRatio: 0,
    rexNoteIndex: 0
  });

  let lastModalTrigger = null;
  const header = document.getElementById('site-header');
  const bridgeSection = document.getElementById('bridge');
  const railDots = document.querySelectorAll('.rail-dot');

  /* =======================================================================
     3. BILINGUAL SWITCH, NAVIGATION & CENTERED GLASS MODAL
     ======================================================================= */
  function getSavedLang() {
    try { return localStorage.getItem('mfg_lang') === 'es' ? 'es' : 'en'; } catch { return 'en'; }
  }
  function saveLang(lang) {
    try { localStorage.setItem('mfg_lang', lang); } catch {}
  }

  function renderLanguage(lang) {
    STATE.currentLang = lang;
    document.documentElement.lang = lang;
    document.title = window.SITE_COPY[lang].pageTitle;
    document.querySelectorAll('[data-copy]').forEach(el => {
      const k = el.dataset.copy;
      if (window.SITE_COPY[lang][k]) el.textContent = window.SITE_COPY[lang][k];
    });
    document.getElementById('lang-en').classList.toggle('lang-active', lang === 'en');
    document.getElementById('lang-es').classList.toggle('lang-active', lang === 'es');
    if (window.SITE_SKY) window.SITE_SKY.syncRexNoteLang();
    if (modalCard && modalCard.classList.contains('open') && lastModalTrigger) {
      populateModal(lastModalTrigger.dataset.realm);
    }
  }

  function applyLanguage(lang, immediate = false) {
    saveLang(lang);
    if (immediate) {
      renderLanguage(lang);
      return;
    }
    if (lang === STATE.currentLang) return;
    document.body.classList.add('lang-fading');
    setTimeout(() => {
      renderLanguage(lang);
      document.body.classList.remove('lang-fading');
    }, 120);
  }
  
  document.getElementById('lang-toggle').addEventListener('click', () => {
    applyLanguage(STATE.currentLang === 'en' ? 'es' : 'en');
  });
  
  document.getElementById('hero-cta-btn').addEventListener('click', () => {
    bridgeSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  
  railDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const el = document.getElementById(dot.dataset.scene);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: dot.dataset.scene === 'bridge' ? 'center' : 'start' });
    });
  });
  
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDropdown = document.getElementById('mobile-dropdown');
  const setMobileMenu = open => {
    if (mobileDropdown) mobileDropdown.classList.toggle('open', open);
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', String(open));
  };
  if (mobileMenuBtn && mobileDropdown) {
    mobileMenuBtn.addEventListener('click', () => setMobileMenu(!mobileDropdown.classList.contains('open')));
  }
  
  document.querySelectorAll('[data-jump-realm]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const key = link.dataset.jumpRealm;
      const targetRow = document.getElementById(`${key}-row`);
      setMobileMenu(false);
      if (targetRow) {
        targetRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.querySelectorAll('.realm-row').forEach(r => r.classList.remove('is-active'));
        targetRow.classList.add('is-active');
        STATE.activeRealm = key;
        setTimeout(() => {
          targetRow.classList.remove('is-active');
          if (STATE.activeRealm === key) STATE.activeRealm = 'default';
        }, 2400);
      }
    });
  });
  
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCard = document.getElementById('modal-card');
  const modalIcon = document.getElementById('modal-icon');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalLinks = document.getElementById('modal-links');
  const modalClose = document.getElementById('modal-close');
  
  function populateModal(key) {
    const data = window.SITE_COPY[STATE.currentLang].modals[key];
    if (!data) return;
    modalIcon.innerHTML = window.REALM_SVGS[key] || '';
    modalTitle.textContent = data.title;
    modalBody.textContent = data.body;
    modalLinks.innerHTML = '';
    data.links.forEach(item => {
      const a = document.createElement('a');
      a.href = item.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'modal-ext-link';
      a.textContent = item.label;
      modalLinks.appendChild(a);
    });
  }
  
  function openModal(key, trigger) {
    lastModalTrigger = trigger || null;
    populateModal(key);
    modalBackdrop.classList.add('open');
    modalCard.classList.add('open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    modalClose.focus();
  }
  
  function closeModal() {
    modalBackdrop.classList.remove('open');
    modalCard.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    if (lastModalTrigger) lastModalTrigger.focus();
  }
  
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);
  
  document.querySelectorAll('.realm').forEach(el => {
    const key = el.dataset.realm;
    const row = el.closest('.realm-row');
    const setActive = on => {
      if (row) row.classList.toggle('is-active', on);
      STATE.activeRealm = on ? key : 'default';
    };
    el.addEventListener('mouseenter', () => setActive(true));
    el.addEventListener('focus', () => setActive(true));
    el.addEventListener('mouseleave', () => setActive(false));
    el.addEventListener('blur', () => setActive(false));
    const goRealm = () => {
      const targetMap = { research: 'research.html', literary: 'literary.html', digital: 'digital.html' };
      const href = targetMap[key];
      if (!href) { openModal(key, el); return; }
      window.location.href = href;
    };
    el.addEventListener('click', goRealm);
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goRealm();
      }
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      setMobileMenu(false);
      if (window.SITE_SKY) window.SITE_SKY.closeRexNote();
    }
  });

  /* =======================================================================
     SCROLL & INIT
     ======================================================================= */
  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    STATE.targetScrollRatio = Math.min(Math.max(y / maxScroll, 0), 1);
    if (header) header.classList.toggle('scrolled', y > 60);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const initialLang = getSavedLang();
  if (initialLang !== 'en') renderLanguage(initialLang);

  if (window.SITE_SKY) {
    window.SITE_SKY.start();
  }

  /* =======================================================================
     v33 — Editorial Preloader & Full-Screen Super Menu
     ======================================================================= */
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  if (preloader && preloaderBar) {
    const seen = sessionStorage.getItem('mfg_preloader_seen');
    if (seen) {
      preloader.remove();
    } else {
      sessionStorage.setItem('mfg_preloader_seen', '1');
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          preloaderBar.style.width = '100%';
        });
      });

      const soundWrap = document.getElementById('preloader-sound');
      const soundQ = document.getElementById('preloader-sound-q');
      const btnOn = document.getElementById('preloader-sound-on');
      const btnSfx = document.getElementById('preloader-sound-sfx');
      const btnOff = document.getElementById('preloader-sound-off');
      const finishPreloader = () => {
        preloader.classList.add('is-done');
        setTimeout(() => preloader.remove(), 700);
      };

      const curLang = STATE.currentLang === 'es' ? 'es' : 'en';
      if (soundQ) soundQ.textContent = curLang === 'es' ? '¿Cómo prefieres entrar?' : 'Choose your sound experience';
      if (btnOn) btnOn.textContent = curLang === 'es' ? 'Música + efectos' : 'Music + SFX';
      if (btnSfx) btnSfx.textContent = curLang === 'es' ? 'Solo efectos' : 'SFX only';
      if (btnOff) btnOff.textContent = curLang === 'es' ? 'Silencio' : 'Silent';

      if (soundWrap && btnOn && btnOff) {
        let done = false;
        const closeOnce = () => {
          if (done) return;
          done = true;
          clearTimeout(autoSilentTimer);
          finishPreloader();
        };
        const autoSilentTimer = setTimeout(() => {
          if (window.SITE_AUDIO && !window.SITE_AUDIO.isEnabled()) {
            window.SITE_AUDIO.disable();
          }
          closeOnce();
        }, 3800);
        btnOn.addEventListener('click', () => {
          if (window.SITE_AUDIO && window.SITE_AUDIO.enable) window.SITE_AUDIO.enable();
          closeOnce();
        });
        if (btnSfx) {
          btnSfx.addEventListener('click', () => {
            if (window.SITE_AUDIO && window.SITE_AUDIO.enableSfxOnly) window.SITE_AUDIO.enableSfxOnly();
            closeOnce();
          });
        }
        btnOff.addEventListener('click', () => {
          if (window.SITE_AUDIO && window.SITE_AUDIO.disable) window.SITE_AUDIO.disable();
          closeOnce();
        });
      } else {
        setTimeout(finishPreloader, 1350);
      }
    }
  }

  const menuTrigger = document.getElementById('menu-trigger');
  const superMenu = document.getElementById('super-menu');
  const superMenuClose = document.getElementById('super-menu-close');

  function setSuperMenu(open) {
    if (!superMenu) return;
    superMenu.classList.toggle('open', open);
    superMenu.setAttribute('aria-hidden', String(!open));
    if (menuTrigger) menuTrigger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && superMenuClose) superMenuClose.focus();
  }

  if (menuTrigger) menuTrigger.addEventListener('click', () => setSuperMenu(true));
  if (superMenuClose) superMenuClose.addEventListener('click', () => setSuperMenu(false));
  document.querySelectorAll('[data-close-menu], [data-menu-action="home"]').forEach(el => {
    el.addEventListener('click', () => setSuperMenu(false));
  });
  document.querySelectorAll('.super-menu [data-jump-realm]').forEach(el => {
    el.addEventListener('click', () => setSuperMenu(false));
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && superMenu && superMenu.classList.contains('open')) {
      setSuperMenu(false);
    }
  });


  /* v57 Subtle Scroll Reveal for Bridge & Archive Realms */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revTargets = document.querySelectorAll('#bridge-statement, .archive-realms .realm-row');
    revTargets.forEach(el => el.classList.add('reveal-pending'));
    const revIO = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.remove('reveal-pending');
          en.target.classList.add('reveal-visible');
          revIO.unobserve(en.target);
        }
      });
    }, { threshold: 0.14 });
    revTargets.forEach(el => revIO.observe(el));
  }


  /* v59 Glow "The Archive / El Archivo" like Arcángel Roman numerals on scroll */
  const archiveHeaderEl = document.querySelector('.archive-header');
  if (archiveHeaderEl) {
    const syncArchiveGlow = () => {
      const r = archiveHeaderEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      archiveHeaderEl.classList.toggle('is-archive-lit', r.top <= vh * 0.82);
    };
    window.addEventListener('scroll', syncArchiveGlow, { passive: true });
    syncArchiveGlow();
  }

})();
