/* =========================================================================
   AMBIENT AUDIO ENGINE — 3-State Audio (Mute / SFX Only / Music + SFX)
   - Default: strictly silent ('off') until visitor chooses.
   - Modes: 'off' (silent), 'sfx' (interactive clicks only), 'all' (music + SFX).
   - Gentle soundtrack volume (0.13) with smooth dynamic ducking whenever
     interactive SFX play (just like leading interactive web experiences).
   - Shooting stars remain strictly silent.
   ========================================================================= */
(() => {
  'use strict';

  const STORAGE_KEY = 'mfg_audio_mode';
  const TIME_KEY = 'mfg_audio_time';
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const BGM_NORMAL = 0.13;
  const BGM_DUCKED = 0.04;

  let bgm = null;
  let fadeRaf = null;
  let duckTimer = null;
  let ctx = null;
  let noiseBuf = null;
  let mode = 'off'; // 'off' | 'sfx' | 'all'

  function getSavedMode() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === 'all' || v === 'sfx' || v === 'off') return v;
      return null;
    } catch { return null; }
  }

  function saveMode(m) {
    try { localStorage.setItem(STORAGE_KEY, m); } catch {}
  }

  function getLang() {
    try {
      const saved = localStorage.getItem('mfg_lang');
      if (saved === 'es' || saved === 'en') return saved;
    } catch {}
    return document.documentElement.lang === 'es' ? 'es' : 'en';
  }

  function ensureBgm() {
    if (bgm) return bgm;
    try {
      bgm = new Audio('assets/soundtrack.mp4');
      bgm.loop = true;
      bgm.preload = 'auto';
      bgm.volume = 0;
      try {
        const savedT = parseFloat(sessionStorage.getItem(TIME_KEY) || '0');
        if (!Number.isNaN(savedT) && savedT > 0) {
          bgm.addEventListener('loadedmetadata', () => {
            if (bgm.duration && savedT < bgm.duration - 1) {
              try { bgm.currentTime = savedT; } catch {}
            }
          }, { once: true });
        }
      } catch {}
      window.addEventListener('pagehide', () => {
        if (bgm && !bgm.paused) {
          try { sessionStorage.setItem(TIME_KEY, String(bgm.currentTime || 0)); } catch {}
        }
      });
      return bgm;
    } catch {
      return null;
    }
  }

  function fadeBgmTo(targetVol, durationMs = 550, onDone = null) {
    if (!bgm) return;
    if (fadeRaf) cancelAnimationFrame(fadeRaf);
    const startVol = bgm.volume;
    const t0 = performance.now();
    function step(now) {
      const u = Math.min(1, (now - t0) / Math.max(durationMs, 1));
      bgm.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * u));
      if (u < 1) fadeRaf = requestAnimationFrame(step);
      else {
        fadeRaf = null;
        if (onDone) onDone();
      }
    }
    fadeRaf = requestAnimationFrame(step);
  }

  function duckBgm(holdMs = 1500) {
    if (mode !== 'all' || !bgm || bgm.paused) return;
    fadeBgmTo(BGM_DUCKED, 140);
    clearTimeout(duckTimer);
    duckTimer = setTimeout(() => {
      if (mode === 'all' && bgm && !bgm.paused) {
        fadeBgmTo(BGM_NORMAL, 700);
      }
    }, holdMs);
  }

  function startAmbience() {
    ensureContext();
    const a = ensureBgm();
    if (!a) return;
    const p = a.play();
    if (p && p.then) {
      p.then(() => fadeBgmTo(BGM_NORMAL, 750)).catch(() => {});
    } else {
      fadeBgmTo(BGM_NORMAL, 750);
    }
  }

  function stopAmbience() {
    clearTimeout(duckTimer);
    if (!bgm) return;
    fadeBgmTo(0, 320, () => {
      if (mode !== 'all' && bgm) {
        try { bgm.pause(); } catch {}
      }
    });
  }

  function ensureContext() {
    if (ctx) return true;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      ctx = new AudioCtx();
      const sr = ctx.sampleRate;
      noiseBuf = ctx.createBuffer(1, sr * 2, sr);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      return true;
    } catch {
      return false;
    }
  }

  function playSfx(kind = 'chime') {
    if (kind === 'star') return; // Shooting stars are strictly silent
    if (mode === 'off' || prefersReduced) return;
    if (!ensureContext()) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime + 0.01;

    function tone(freq, endFreq, dur, vol, type = 'sine', delay = 0) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now + delay);
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + delay + dur);
      }
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(vol, now + delay + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.03);
    }

    if (kind === 'rex') {
      duckBgm(800);
      tone(540, 740, 0.12, 0.085, 'sine', 0);
      tone(740, 880, 0.11, 0.068, 'sine', 0.08);
    } else if (kind === 'kart') {
      duckBgm(1600);
      tone(190, 320, 0.22, 0.072, 'triangle', 0);
      tone(320, 480, 0.28, 0.065, 'triangle', 0.18);
      tone(587.33, 783.99, 0.20, 0.055, 'sine', 0.42);
    } else if (kind === 'arcade') {
      // Fun playful 8-bit chiptune video game jingle!
      duckBgm(2600);
      const melody = [
        [523.25, 0.00, 0.11], // C5
        [659.25, 0.12, 0.11], // E5
        [783.99, 0.24, 0.11], // G5
        [1046.50, 0.36, 0.18], // C6
        [783.99, 0.56, 0.10], // G5
        [880.00, 0.68, 0.10], // A5
        [987.77, 0.80, 0.11], // B5
        [1046.50, 0.94, 0.28], // C6
        [783.99, 1.24, 0.10], // G5
        [1046.50, 1.36, 0.34]  // C6!
      ];
      melody.forEach(([f, d, len]) => {
        tone(f, f, len, 0.052, 'square', d);
        tone(f * 0.5, f * 0.5, len, 0.040, 'triangle', d);
      });
    } else if (kind === 'typewriter') {
      if (!noiseBuf) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.value = 3.0;
      bp.frequency.setValueAtTime(1950 + Math.random() * 650, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.085, now + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(now, Math.random() * 0.4, 0.045);
      tone(230 + Math.random() * 60, 110, 0.028, 0.045, 'triangle', 0);
    } else if (kind === 'typewriterReturn') {
      tone(1568, 1560, 0.44, 0.045, 'sine', 0);
      tone(3136, 3120, 0.22, 0.018, 'sine', 0);
    } else if (kind === 'blackhole') {
      duckBgm(4900);
      if (noiseBuf) {
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        src.loop = true;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.value = 2.1;
        bp.frequency.setValueAtTime(720, now);
        bp.frequency.exponentialRampToValueAtTime(82, now + 4.3);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.155, now + 0.55);
        g.gain.setValueAtTime(0.145, now + 3.1);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 4.65);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(now);
        src.stop(now + 4.75);
      }
      tone(118, 38, 4.3, 0.135, 'sine', 0);
      tone(176, 52, 3.8, 0.075, 'triangle', 0.18);
    } else if (kind === 'volcano') {
      duckBgm(1100);
      if (noiseBuf) {
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(560, now);
        lp.frequency.exponentialRampToValueAtTime(150, now + 0.5);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.10, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
        src.connect(lp);
        lp.connect(g);
        g.connect(ctx.destination);
        src.start(now, 0, 0.58);
      }
      tone(135, 65, 0.45, 0.075, 'triangle', 0);
    } else if (kind === 'monarch') {
      duckBgm(1000);
      tone(523.25, 523.25, 0.45, 0.055, 'sine', 0);
      tone(659.25, 659.25, 0.50, 0.050, 'sine', 0.09);
      tone(783.99, 783.99, 0.55, 0.045, 'sine', 0.18);
    } else if (kind === 'nebula') {
      duckBgm(2600);
      if (noiseBuf) {
        const src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.Q.value = 1.5;
        bp.frequency.setValueAtTime(340, now);
        bp.frequency.exponentialRampToValueAtTime(1650, now + 1.3);
        bp.frequency.exponentialRampToValueAtTime(480, now + 2.6);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.075, now + 0.55);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.7);
        src.connect(bp);
        bp.connect(g);
        g.connect(ctx.destination);
        src.start(now);
        src.stop(now + 2.75);
      }
      tone(130.81, 130.81, 2.3, 0.068, 'sine', 0);
      [261.63, 329.63, 392.00, 493.88, 587.33].forEach((f, idx) => {
        tone(f, f, 1.45, 0.048, 'sine', idx * 0.09);
      });
    } else if (kind === 'mail') {
      duckBgm(1000);
      tone(1568, 1560, 0.36, 0.052, 'sine', 0);
      tone(587.33, 587.33, 0.55, 0.048, 'sine', 0.12);
    } else if (kind === 'jump') {
      tone(340, 620, 0.11, 0.068, 'triangle', 0);
    } else if (kind === 'doubleJump') {
      tone(520, 880, 0.12, 0.068, 'sine', 0);
      tone(740, 1080, 0.10, 0.045, 'triangle', 0.05);
    } else if (kind === 'collect') {
      tone(784, 1046.5, 0.09, 0.060, 'sine', 0);
      tone(1046.5, 1318.5, 0.12, 0.050, 'sine', 0.05);
    } else if (kind === 'shieldBreak') {
      duckBgm(900);
      tone(880, 320, 0.24, 0.075, 'triangle', 0);
      tone(660, 220, 0.26, 0.060, 'sine', 0.06);
    } else if (kind === 'overtake') {
      duckBgm(1100);
      tone(587.33, 587.33, 0.10, 0.060, 'triangle', 0);
      tone(783.99, 783.99, 0.11, 0.060, 'triangle', 0.09);
      tone(1174.66, 1174.66, 0.24, 0.065, 'sine', 0.18);
    } else if (kind === 'worldShift') {
      duckBgm(1200);
      tone(440, 659.25, 0.22, 0.055, 'sine', 0);
      tone(659.25, 880, 0.30, 0.052, 'sine', 0.12);
    } else if (kind === 'stumble') {
      tone(220, 95, 0.22, 0.082, 'sawtooth', 0);
    } else if (kind === 'gameover') {
      duckBgm(1800);
      tone(320, 92, 0.45, 0.085, 'triangle', 0);
      tone(190, 56, 0.58, 0.080, 'sine', 0.12);
    }
  }

  function updateToggleUI() {
    const btn = document.getElementById('audio-toggle');
    if (!btn) return;
    const lang = getLang();
    btn.classList.toggle('is-on', mode === 'all');
    btn.classList.toggle('is-sfx', mode === 'sfx');
    btn.setAttribute('data-mode', mode);
    btn.setAttribute('aria-pressed', String(mode !== 'off'));

    const lbl = btn.querySelector('.audio-mode-lbl');
    if (lbl) {
      if (mode === 'all') lbl.textContent = lang === 'es' ? 'MÚS' : 'ALL';
      else if (mode === 'sfx') lbl.textContent = 'SFX';
      else lbl.textContent = 'OFF';
    }

    const titles = {
      en: {
        off: 'Audio: Muted (click for SFX only)',
        sfx: 'Audio: Click SFX only (click for Music + SFX)',
        all: 'Audio: Music + SFX (click to mute)'
      },
      es: {
        off: 'Audio: Silenciado (clic para solo efectos)',
        sfx: 'Audio: Solo efectos al picar (clic para música + efectos)',
        all: 'Audio: Música + efectos (clic para silenciar)'
      }
    };
    btn.setAttribute('aria-label', titles[lang][mode]);
    btn.title = titles[lang][mode];
  }

  function setMode(nextMode) {
    if (nextMode !== 'off' && nextMode !== 'sfx' && nextMode !== 'all') nextMode = 'off';
    mode = nextMode;
    saveMode(mode);
    updateToggleUI();
    if (mode === 'all') {
      startAmbience();
    } else {
      stopAmbience();
      if (mode === 'sfx') {
        ensureContext();
        if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      }
    }
  }

  function cycleMode() {
    // off -> sfx -> all -> off
    if (mode === 'off') setMode('sfx');
    else if (mode === 'sfx') setMode('all');
    else setMode('off');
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
      <svg class="audio-icon" width="13" height="13" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2.5 7.2H5.8L9.6 3.8V14.2L5.8 10.8H2.5Z" />
        <path class="audio-wave" d="M12.4 6.2C13.8 7.5 13.8 10.5 12.4 11.8" />
        <path class="audio-wave audio-wave-2" d="M14.7 4.2C16.9 6.7 16.9 11.3 14.7 13.8" />
        <line class="audio-mute-line" x1="12.5" y1="6.8" x2="16.2" y2="11.2" />
        <line class="audio-mute-line" x1="16.2" y1="6.8" x2="12.5" y2="11.2" />
      </svg>
      <span class="audio-mode-lbl">OFF</span>
    `;
    btn.addEventListener('click', cycleMode);
    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) navRight.insertBefore(btn, langBtn);
    else navRight.prepend(btn);
    updateToggleUI();
  }

  const saved = getSavedMode();
  if (saved === 'all') {
    mode = 'all';
    const unlock = () => {
      if (mode === 'all') startAmbience();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    startAmbience();
    window.addEventListener('pointerdown', unlock, { passive: true, once: true });
    window.addEventListener('keydown', unlock, { passive: true, once: true });
  } else if (saved === 'sfx') {
    mode = 'sfx';
  }

  function boot() {
    injectHeaderButton();
    const obs = new MutationObserver(updateToggleUI);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.SITE_AUDIO = {
    enable: () => setMode('all'),
    enableSfxOnly: () => setMode('sfx'),
    disable: () => setMode('off'),
    setMode,
    getMode: () => mode,
    toggle: cycleMode,
    isEnabled: () => mode !== 'off',
    playSfx,
    hasChoice: () => getSavedMode() !== null
  };
})();
