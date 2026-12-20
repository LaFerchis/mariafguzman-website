/* =========================================================================
   AMBIENT AUDIO ENGINE — Web Audio API (0 MB external assets)
   Unified nocturnal atmosphere with subtle per-world harmonic tint,
   persistent state (localStorage: mfg_audio), and delicate micro-sounds.
   ========================================================================= */
(() => {
  'use strict';

  const STORAGE_KEY = 'mfg_audio';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const world = document.body.dataset.sky || 'default';

  // One calm nocturnal atmosphere, slightly shifted per world
  const WORLD_PROFILES = {
    default:  { freqs: [110, 164.81, 220, 329.63], filter: 420, gain: 0.038 }, // A2 open ethereal
    research: { freqs: [130.81, 196, 261.63, 329.63], filter: 500, gain: 0.036 }, // C3 warm conservatory
    literary: { freqs: [98, 146.83, 196, 293.66], filter: 360, gain: 0.042 }, // G2 deep celestial / Arcángel
    digital:  { freqs: [123.47, 185, 246.94, 369.99], filter: 620, gain: 0.034 }, // B2 airy turquoise synth
    contact:  { freqs: [116.54, 174.61, 233.08, 293.66], filter: 440, gain: 0.033 } // Bb2 quiet letter-writing
  };

  let ctx = null;
  let master = null;
  let droneNodes = [];
  let running = false;
  let enabled = false;

  function getSavedAudio() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === 'on') return true;
      if (v === 'off') return false;
      return null;
    } catch { return null; }
  }

  function saveAudio(on) {
    try { localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off'); } catch {}
  }

  function getLang() {
    try {
      const saved = localStorage.getItem('mfg_lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch {}
    return document.documentElement.lang === 'es' ? 'es' : 'en';
  }

  function ensureContext() {
    if (ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      return true;
    } catch {
      return false;
    }
  }

  function startDrone() {
    if (running || !ensureContext()) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const prof = WORLD_PROFILES[world] || WORLD_PROFILES.default;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = prof.filter;
    lp.Q.value = 0.9;
    lp.connect(master);

    // Gentle LFO breathing on the low-pass filter
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = prof.filter * 0.22;
    lfo.connect(lfoGain);
    lfoGain.connect(lp.frequency);
    lfo.start();

    const oscList = prof.freqs.map((f, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (idx - 1.5) * 4.5;
      g.gain.value = idx === 0 ? 0.42 : (idx === 1 ? 0.24 : 0.14);
      osc.connect(g);
      g.connect(lp);
      osc.start();
      return { osc, g };
    });

    droneNodes = [{ lp, lfo, lfoGain, oscList }];
    running = true;

    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.exponentialRampToValueAtTime(prof.gain, now + 1.1);
  }

  function stopDrone() {
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
    setTimeout(() => {
      if (!enabled && running) {
        droneNodes.forEach(d => {
          try { d.lfo.stop(); } catch {}
          d.oscList.forEach(o => { try { o.osc.stop(); } catch {} });
          try { d.lp.disconnect(); } catch {}
        });
        droneNodes = [];
        running = false;
      }
    }, 520);
  }

  function playSfx(kind = 'chime') {
    if (!enabled || prefersReduced) return;
    if (!ensureContext()) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const now = ctx.currentTime;

    function tone(freq, endFreq, dur, vol, type = 'sine', delay = 0) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + delay + dur);
      }
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(vol, now + delay + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.03);
    }

    if (kind === 'portal') {
      // Deep airy shimmer as monumental doors / portals part
      tone(196, 146.83, 0.95, 0.045, 'sine', 0);
      tone(392, 587.33, 0.85, 0.025, 'triangle', 0.08);
      tone(587.33, 880, 0.75, 0.018, 'sine', 0.16);
    } else if (kind === 'rex') {
      // Cute soft tiny chirp
      tone(520, 680, 0.11, 0.022, 'sine', 0);
      tone(680, 760, 0.09, 0.016, 'sine', 0.07);
    } else if (kind === 'star') {
      // Delicate shooting star sparkle
      tone(880, 1320, 0.35, 0.018, 'sine', 0);
      tone(1174.66, 1760, 0.42, 0.012, 'sine', 0.06);
    } else if (kind === 'volcano') {
      // Warm soft puff + ember twinkle
      tone(140, 92, 0.42, 0.03, 'triangle', 0);
      tone(660, 990, 0.28, 0.014, 'sine', 0.1);
    } else if (kind === 'monarch') {
      tone(587.33, 880, 0.26, 0.014, 'sine', 0);
      tone(783.99, 1046.5, 0.3, 0.012, 'sine', 0.07);
    } else if (kind === 'mail') {
      tone(440, 554.37, 0.18, 0.02, 'sine', 0);
      tone(554.37, 659.25, 0.22, 0.018, 'sine', 0.09);
      tone(659.25, 880, 0.36, 0.016, 'sine', 0.18);
    } else {
      tone(659.25, 880, 0.22, 0.014, 'sine', 0);
    }
  }

  function updateToggleUI() {
    const btn = document.getElementById('audio-toggle');
    if (!btn) return;
    const lang = getLang();
    btn.classList.toggle('is-on', enabled);
    btn.setAttribute('aria-pressed', String(enabled));
    btn.setAttribute('aria-label', enabled
      ? (lang === 'es' ? 'Silenciar sonido ambiental' : 'Mute ambient sound')
      : (lang === 'es' ? 'Activar sonido ambiental' : 'Enable ambient sound'));
    btn.title = btn.getAttribute('aria-label');
  }

  function setAudio(on, playFeedback = true) {
    enabled = Boolean(on);
    saveAudio(enabled);
    updateToggleUI();
    if (enabled) {
      startDrone();
      if (playFeedback) playSfx('chime');
    } else {
      stopDrone();
    }
  }

  function toggle() {
    setAudio(!enabled, true);
  }

  // Inject subtle 1px circular audio toggle inside header .nav-right (next to EN|ES and MENU)
  function injectHeaderButton() {
    const navRight = document.querySelector('.site-header .nav-right');
    if (!navRight || document.getElementById('audio-toggle')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'audio-toggle';
    btn.className = 'audio-btn';
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = `
      <svg class="audio-icon" width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2.5 7.2H5.8L9.6 3.8V14.2L5.8 10.8H2.5Z" />
        <path class="audio-wave" d="M12.4 6.2C13.8 7.5 13.8 10.5 12.4 11.8" />
        <path class="audio-wave audio-wave-2" d="M14.7 4.2C16.9 6.7 16.9 11.3 14.7 13.8" />
        <line class="audio-mute-line" x1="12.5" y1="6.8" x2="16.2" y2="11.2" />
        <line class="audio-mute-line" x1="16.2" y1="6.8" x2="12.5" y2="11.2" />
      </svg>
    `;
    btn.addEventListener('click', toggle);
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) navRight.insertBefore(btn, langBtn);
    else navRight.prepend(btn);
    updateToggleUI();
  }

  // Restore saved preference seamlessly (if browser allows autoplay or on first gesture)
  const saved = getSavedAudio();
  if (saved === true) {
    enabled = true;
    const unlock = () => {
      if (enabled && !running) startDrone();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    startDrone();
    window.addEventListener('pointerdown', unlock, { passive: true, once: true });
    window.addEventListener('keydown', unlock, { passive: true, once: true });
  }

  function boot() {
    injectHeaderButton();
    const obs = new MutationObserver(updateToggleUI);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.SITE_AUDIO = {
    enable: () => setAudio(true, true),
    disable: () => setAudio(false, false),
    toggle,
    isEnabled: () => enabled,
    playSfx,
    hasChoice: () => getSavedAudio() !== null
  };
})();
