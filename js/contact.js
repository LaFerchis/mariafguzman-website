/* =========================================================================
   CONTACT PAGE — Bilingual EN / ES switch, sky boot & Web3Forms handler
   No personal email addresses are exposed in this file.
   ========================================================================= */
(() => {
  'use strict';

  const CCOPY = {
    en: {
      pageTitle: 'Contact — María F. Guzmán',
      backHome: '← Back Home',
      eyebrow: 'Write a note',
      title: 'Contact',
      subtitle: 'Academic inquiries, literary collaborations, or streaming messages—choose the world below and write your note.',
      labelTopic: 'World / Subject',
      optResearch: 'Research & Academia',
      optLiterary: 'S. Samuels / Literary',
      optDigital: 'TuMaestra_ / Streaming',
      labelName: 'Your name',
      phName: 'Your name or affiliation',
      labelEmail: 'Your email',
      phEmail: 'you@example.com',
      labelMessage: 'Message',
      phMessage: 'Write your message here...',
      submitBtn: 'Send message →',
      footerContact: 'Contact',
      footerCredit: '© 2027 María F. Guzmán · Designed & built by the author',
      sendingMsg: 'Sending your note…',
      sentMsg: 'Message sent! Thank you for writing—I will get back to you soon.',
      errorMsg: 'Something went wrong while sending. Please try again in a moment.',
      missingKeyMsg: 'Form not configured yet: paste your Web3Forms Access Key in contact.html.',
      rexNotes: [
        'Choose among the three options Research & Academia, S. Samuels, or TuMaestra_ so your note arrives with the right subject.',
        'Your personal email addresses stay private behind this form.'
      ]
    },
    es: {
      pageTitle: 'Contacto — María F. Guzmán',
      backHome: '← Inicio',
      eyebrow: 'Escribe una nota',
      title: 'Contacto',
      subtitle: 'Consultas académicas, colaboraciones literarias o mensajes sobre streaming—elige el mundo y escribe tu mensaje.',
      labelTopic: 'Mundo / Asunto',
      optResearch: 'Investigación y academia',
      optLiterary: 'S. Samuels / Literatura',
      optDigital: 'TuMaestra_ / Streaming',
      labelName: 'Tu nombre',
      phName: 'Tu nombre o institución',
      labelEmail: 'Tu correo',
      phEmail: 'tu@correo.com',
      labelMessage: 'Mensaje',
      phMessage: 'Escribe tu mensaje aquí...',
      submitBtn: 'Enviar mensaje →',
      footerContact: 'Contacto',
      footerCredit: '© 2027 María F. Guzmán · Diseñado y programado por la autora',
      sendingMsg: 'Enviando tu mensaje…',
      sentMsg: '¡Mensaje enviado! Gracias por escribir; te responderé pronto.',
      errorMsg: 'Hubo un problema al enviar. Inténtalo de nuevo en un momento.',
      missingKeyMsg: 'El formulario aún no está configurado: pega tu Access Key de Web3Forms en contact.html.',
      rexNotes: [
        'Elige entre las tres opciones Investigación y academia, S. Samuels o TuMaestra_ para que tu nota llegue con el asunto correcto.',
        'Tus correos personales permanecen ocultos detrás de este formulario.'
      ]
    }
  };

  window.SITE_COPY = window.SITE_COPY || {};
  window.SITE_COPY.en = Object.assign(window.SITE_COPY.en || {}, { rexNotes: CCOPY.en.rexNotes });
  window.SITE_COPY.es = Object.assign(window.SITE_COPY.es || {}, { rexNotes: CCOPY.es.rexNotes });

  const STATE = window.SITE_STATE || (window.SITE_STATE = {
    currentLang: 'en',
    activeRealm: 'research',
    targetScrollRatio: 0,
    rexNoteIndex: 0
  });

  function getSavedLang() {
    try { return localStorage.getItem('mfg_lang') === 'es' ? 'es' : 'en'; } catch { return 'en'; }
  }
  function saveLang(lang) {
    try { localStorage.setItem('mfg_lang', lang); } catch {}
  }

  function renderLang(lang) {
    STATE.currentLang = lang;
    document.documentElement.lang = lang;
    document.title = CCOPY[lang].pageTitle;

    document.querySelectorAll('[data-rcopy]').forEach(el => {
      const k = el.dataset.rcopy;
      if (CCOPY[lang][k]) el.textContent = CCOPY[lang][k];
    });
    document.querySelectorAll('[data-rph]').forEach(el => {
      const k = el.dataset.rph;
      if (CCOPY[lang][k]) el.placeholder = CCOPY[lang][k];
    });

    const enEl = document.getElementById('lang-en');
    const esEl = document.getElementById('lang-es');
    if (enEl) enEl.classList.toggle('lang-active', lang === 'en');
    if (esEl) esEl.classList.toggle('lang-active', lang === 'es');

    if (window.SITE_SKY && window.SITE_SKY.syncRexNoteLang) {
      window.SITE_SKY.syncRexNoteLang();
    }
  }

  function applyLang(lang, immediate = false) {
    if (!CCOPY[lang]) return;
    saveLang(lang);
    if (immediate) {
      renderLang(lang);
      return;
    }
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

  renderLang(getSavedLang());

  // Contact form submission via Web3Forms (no mailto:, no exposed emails)
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('contact-feedback');
  const submitBtn = document.getElementById('contact-submit');

  if (form) {
    form.addEventListener('input', e => {
      if (window.SITE_SKY && window.SITE_SKY.boostTypewriter) {
        window.SITE_SKY.boostTypewriter(e.target);
      }
      if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) {
        window.SITE_AUDIO.playSfx('typewriter');
      }
    });
    form.addEventListener('keydown', e => {
      if (e.key === 'Enter' && window.SITE_AUDIO && window.SITE_AUDIO.playSfx) {
        window.SITE_AUDIO.playSfx('typewriterReturn');
      }
    });
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const lang = STATE.currentLang || 'en';
      const keyInput = document.getElementById('web3forms-key');
      const accessKey = keyInput ? keyInput.value.trim() : '';

      if (!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        if (feedback) feedback.textContent = CCOPY[lang].missingKeyMsg;
        return;
      }

      const topicSelect = document.getElementById('contact-topic');
      const topicLabel = topicSelect && topicSelect.options[topicSelect.selectedIndex]
        ? topicSelect.options[topicSelect.selectedIndex].text
        : 'General';
      const name = document.getElementById('contact-name').value.trim();

      const formData = new FormData(form);
      formData.set('subject', `[mariafguzman.com · ${topicLabel}] Message from ${name || 'Visitor'}`);

      if (submitBtn) submitBtn.disabled = true;
      if (feedback) feedback.textContent = CCOPY[lang].sendingMsg;

      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const data = await res.json();

        if (res.ok && data.success) {
          form.reset();
          if (feedback) feedback.textContent = CCOPY[lang].sentMsg;
          if (window.SITE_SKY && window.SITE_SKY.launchSentLetter) {
            window.SITE_SKY.launchSentLetter();
          }
        } else {
          if (feedback) feedback.textContent = CCOPY[lang].errorMsg;
        }
      } catch {
        if (feedback) feedback.textContent = CCOPY[lang].errorMsg;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  // Keep fixed header legible over form fields when scrolling
  const siteHeader = document.getElementById('site-header');
  function onContactScroll() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (siteHeader) siteHeader.classList.toggle('scrolled', y > 20);
  }
  window.addEventListener('scroll', onContactScroll, { passive: true });
  onContactScroll();

  // Boot the living canvas sky
  if (window.SITE_SKY && window.SITE_SKY.start) {
    window.SITE_SKY.start();
  }
})();
