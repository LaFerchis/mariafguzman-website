/* =========================================================================
   AMBIENT AUDIO ENGINE — Web Audio API (Calm Nocturnal Felt-Piano + SFX)
   - Silent by default unless visitor explicitly enables sound.
   - Sparse, gentle warm notes (no continuous harsh synth buzz).
   - Realistic micro-SFX (shooting star "shuash", mechanical typewriter keys,
     black hole suction vortex, AcademicRex chirp) ONLY when sound is ON.
   ========================================================================= */
(() => {
  'use strict';

  const STORAGE_KEY = 'mfg_audio';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const world = document.body.dataset.sky || 'default';

  // Gentle warm nocturnal pentatonic / add9 note pools (Hz) per world
  const WORLD_SCALES = {
    default:  [220.00, 246.94, 293.66, 329.63, 392.00, 440.00, 493.88, 587.33],
    research: [196.00, 220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25],
    literary: [174.61, 220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25],
    digital:  [246.94, 293.66, 329.63, 369.99, 440.00, 493.88, 587.33, 659.25],
    contact:  [220.00, 261.63, 293.66, 329.63, 392.00, 440.00, 523.25]
  };

  let ctx = null;
  let master = null;
  let echoIn = null;
  let noiseBuf = null;
  let noteTimer = null;
  let enabled = false;
  let lastNoteIdx = -1;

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

      // Soft warm stereo-feel tape echo for sparse felt-piano notes
      const delay = ctx.createDelay(1.2);
      delay.delayTime.value = 0.42;
      const fb = ctx.createGain();
      fb.gain.value = 0.28;
      const damp = ctx.createBiquadFilter();
      damp.type = 'lowpass';
      damp.frequency.value = 1100;

      echoIn = ctx.createGain();
      echoIn.gain.value = 0.36;
      echoIn.connect(delay);
      delay.connect(damp);
      damp.connect(fb);
      fb.connect(delay);
      damp.connect(master);

      // Reusable 2s white noise buffer for shooting star "shuash", typewriter click & black hole
      const sr = ctx.sampleRate;
      noiseBuf = ctx.createBuffer(1, sr * 2, sr);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

      return true;
    } catch {
      return false;
    }
  }

  function playCalmNote(freq, vol = 0.036, dur = 3.2) {
    if (!ctx || !master || !enabled) return;
    const now = ctx.currentTime;

    // Warm felt-piano tone: soft fundamental + delicate damped 2nd harmonic
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.08, now);
    g2.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1450, now);
    lp.frequency.exponentialRampToValueAtTime(420, now + dur);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(vol, now + 0.055);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc1.connect(lp);
    osc2.connect(g2);
    g2.connect(lp);
    lp.connect(env);
    env.connect(master);
    if (echoIn) env.connect(echoIn);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur + 0.08);
    osc2.stop(now + dur + 0.08);
  }

  function scheduleNextNote() {
    if (!enabled) return;
    const scale = WORLD_SCALES[world] || WORLD_SCALES.default;
    let idx = Math.floor(Math.random() * scale.length);
    if (idx === lastNoteIdx) idx = (idx + 1 + Math.floor(Math.random() * 2)) % scale.length;
    lastNoteIdx = idx;

    const freq = scale[idx];
    playCalmNote(freq, 0.034 + Math.random() * 0.012, 3.0 + Math.random() * 1.4);

    // Occasional soft gentle fifth/octave companion note
    if (Math.random() < 0.34) {
      const pairIdx = (idx + 2) % scale.length;
      setTimeout(() => {
        if (enabled) playCalmNote(scale[pairIdx], 0.022, 2.8);
      }, 420 + Math.random() * 260);
    }

    const gapMs = 2300 + Math.random() * 2100;
    noteTimer = setTimeout(scheduleNextNote, gapMs);
  }

  function startAmbience() {
    if (!ensureContext()) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.exponentialRampToValueAtTime(1.0, now + 0.65);

    if (!noteTimer) {
      const scale = WORLD_SCALES[world] || WORLD_SCALES.default;
      playCalmNote(scale[0], 0.032, 3.2);
      setTimeout(() => { if (enabled) playCalmNote(scale[3], 0.026, 3.4); }, 520);
      noteTimer = setTimeout(scheduleNextNote, 2400);
    }
  }

  function stopAmbience() {
    if (noteTimer) {
      clearTimeout(noteTimer);
      noteTimer = null;
    }
    if (!ctx || !master) return;
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
  }

  function playSfx(kind = 'chime') {
    if (!enabled || prefersReduced) return;
    if (!ensureContext()) return;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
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
      g.gain.exponentialRampToValueAtTime(vol, now + delay + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.03);
    }

    if (kind === 'rex') {
      // Cute soft tiny chirp (approved by user!)
      tone(520, 680, 0.11, 0.024, 'sine', 0);
      tone(680, 760, 0.09, 0.017, 'sine', 0.07);
    } else if (kind === 'star') {
      // Ultra-fast, subtle, realistic wispy "shuash" (~180ms) — no bell chime
      if (!noiseBuf) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 2.6;
      bp.frequency.setValueAtTime(3400, now);
      bp.frequency.exponentialRampToValueAtTime(920, now + 0.17);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.026, now + 0.035);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.185);
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.21);
    } else if (kind === 'typewriter') {
      // Crisp, delicate mechanical typewriter key clack
      if (!noiseBuf) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 3.2;
      bp.frequency.setValueAtTime(1900 + Math.random() * 650, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.042, now + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(now, Math.random() * 0.4, 0.04);
      // Tiny mechanical hammer thud
      tone(220 + Math.random() * 60, 110, 0.026, 0.018, 'triangle', 0);
    } else if (kind === 'typewriterReturn') {
      // Vintage soft carriage return bell ding
      tone(1568, 1560, 0.42, 0.018, 'sine', 0);
      tone(3136, 3120, 0.22, 0.007, 'sine', 0);
    } else if (kind === 'blackhole') {
      // Gravitational suction vortex: deep inward rumble + sweeping air pull (~2.8s)
      if (noiseBuf) {
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        src.loop = true;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.value = 2.2;
        bp.frequency.setValueAtTime(640, now);
        bp.frequency.exponentialRampToValueAtTime(95, now + 2.4);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.068, now + 0.45);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.85);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(now);
        src.stop(now + 2.9);
      }
      // Sub-bass gravitational pull
      tone(110, 42, 2.5, 0.055, 'sine', 0);
      tone(165, 58, 2.1, 0.028, 'triangle', 0.12);
    } else if (kind === 'volcano') {
      if (noiseBuf) {
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(520, now);
        lp.frequency.exponentialRampToValueAtTime(160, now + 0.45);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.045, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
        src.connect(lp);
        lp.connect(g);
        g.connect(ctx.destination);
        src.start(now, 0, 0.52);
      }
      tone(130, 68, 0.42, 0.032, 'triangle', 0);
    } else if (kind === 'monarch' || kind === 'nebula') {
      // Soft shimmering stardust swell
      playCalmNote(523.25, 0.024, 1.8);
      setTimeout(() => { if (enabled) playCalmNote(659.25, 0.020, 2.0); }, 110);
      setTimeout(() => { if (enabled) playCalmNote(783.99, 0.016, 2.2); }, 230);
    } else if (kind === 'mail') {
      tone(1568, 1560, 0.35, 0.016, 'sine', 0);
      setTimeout(() => { if (enabled) playCalmNote(587.33, 0.022, 1.8); }, 120);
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

  function setAudio(on) {
    enabled = Boolean(on);
    saveAudio(enabled);
    updateToggleUI();
    if (enabled) startAmbience();
    else stopAmbience();
  }

  function toggle() {
    setAudio(!enabled);
  }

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

  // Only restore sound if user explicitly chose 'on'; default is strictly silent.
  const saved = getSavedAudio();
  if (saved === true) {
    enabled = true;
    const unlock = () => {
      if (enabled) startAmbience();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    startAmbience();
    window.addEventListener('pointerdown', unlock, { passive: true, once: true });
    window.addEventListener('keydown', unlock, { passive: true, once: true });
  }

  function boot() {
    injectHeaderButton();
    const obs = new MutationObserver(updateToggleUI);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.SITE_AUDIO = {
    enable: () => setAudio(true),
    disable: () => setAudio(false),
    toggle,
    isEnabled: () => enabled,
    playSfx,
    hasChoice: () => getSavedAudio() !== null
  };
})();
