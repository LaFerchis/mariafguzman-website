/* =========================================================================
   LIVING COSMIC RINGED PLANET — Real-Time 3D-Projected Orbital Ring Engine
   - Neutral velvety obsidian + pearl-ivory + champagne-gold default palette
     that harmonizes with every sky color (zero flat harsh blue).
   - 560+ moving Keplerian ring streams & sparkling ice/gold dust particles
     orbiting continuously behind and in front of the planet with real shadow.
   - 2 shaded moons orbiting in true 3D depth (behind & in front of planet).
   - Smooth RGB color morphing synced with Arcade Mode & smooth return to 0.
   ========================================================================= */
(() => {
  'use strict';

  const canvas = document.getElementById('dig-planet-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Harmonious cosmic palettes: [0] Default Obsidian & Champagne-Gold,
  // [1] Cosmic Amethyst & Rose-Gold, [2] Solar Coral & Molten Gold, [3] Aurora Mint & Champagne
  const PALETTES = [
    {
      bodyDark:  [6, 9, 17],
      bodyMid:   [26, 32, 46],
      bodyRim:   [238, 224, 198],
      ringWarm:  [238, 208, 146],
      ringCool:  [214, 222, 238],
      bounce:    [226, 174, 108],
      halo:      [235, 208, 140],
      moon1:     [244, 219, 162],
      moon2:     [218, 232, 246]
    },
    {
      bodyDark:  [12, 7, 24],
      bodyMid:   [46, 26, 68],
      bodyRim:   [240, 192, 236],
      ringWarm:  [244, 164, 214],
      ringCool:  [192, 166, 252],
      bounce:    [228, 134, 198],
      halo:      [204, 152, 255],
      moon1:     [248, 186, 226],
      moon2:     [196, 176, 255]
    },
    {
      bodyDark:  [18, 9, 12],
      bodyMid:   [62, 32, 28],
      bodyRim:   [255, 216, 176],
      ringWarm:  [255, 186, 122],
      ringCool:  [245, 148, 156],
      bounce:    [250, 154, 104],
      halo:      [255, 176, 128],
      moon1:     [255, 214, 152],
      moon2:     [248, 166, 174]
    },
    {
      bodyDark:  [5, 16, 18],
      bodyMid:   [18, 52, 54],
      bodyRim:   [198, 246, 232],
      ringWarm:  [238, 214, 148],
      ringCool:  [136, 234, 214],
      bounce:    [142, 224, 196],
      halo:      [142, 234, 212],
      moon1:     [242, 220, 158],
      moon2:     [152, 242, 224]
    }
  ];

  function clonePal(p) {
    const out = {};
    for (const k in p) out[k] = p[k].slice();
    return out;
  }

  let targetPalIdx = 0;
  let curPal = clonePal(PALETTES[0]);
  let speedBoost = 0;
  let pulseGlow = 0;
  let hoverLevel = 0;

  function rgb(arr, a = 1) {
    return `rgba(${Math.round(arr[0])}, ${Math.round(arr[1])}, ${Math.round(arr[2])}, ${a.toFixed(3)})`;
  }
  function mixRgb(a, b, t, alpha = 1) {
    const r = a[0] + (b[0] - a[0]) * t;
    const g = a[1] + (b[1] - a[1]) * t;
    const bl = a[2] + (b[2] - a[2]) * t;
    return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(bl)}, ${alpha.toFixed(3)})`;
  }

  // Deterministic PRNG so the ring structure is always impeccably balanced
  let seed = 202705;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  // Build authentic Cassini-like multi-band ring arcs & orbiting stardust particles
  const ringStreams = [];
  const ringParticles = [];
  const INNER_R = 1.26;
  const OUTER_R = 2.62;

  function ringDensity(r) {
    // Cassini Division (~1.92..2.02) and Encke Gap (~2.32..2.36)
    const cassini = 1 - 0.92 * Math.exp(-Math.pow((r - 1.97) / 0.052, 2));
    const encke   = 1 - 0.78 * Math.exp(-Math.pow((r - 2.34) / 0.022, 2));
    const edgeIn  = Math.min(Math.max((r - INNER_R) / 0.14, 0), 1);
    const edgeOut = Math.min(Math.max((OUTER_R - r) / 0.24, 0), 1);
    return cassini * encke * edgeIn * edgeOut;
  }

  // 135 orbiting glowing dust ribbons (arc segments) that visibly glide along the rings!
  for (let i = 0; i < 135; i++) {
    let r = INNER_R + rand() * (OUTER_R - INNER_R);
    let dens = ringDensity(r);
    if (dens < 0.22) {
      r = INNER_R + 0.12 + rand() * 0.56;
      dens = ringDensity(r);
    }
    // Keplerian angular speed: inner orbits noticeably faster!
    const omega = (0.34 / Math.pow(r, 1.35)) * (0.85 + rand() * 0.30);
    ringStreams.push({
      r,
      angle: rand() * Math.PI * 2,
      arcLen: 0.16 + rand() * 0.44,
      omega,
      width: 0.7 + rand() * 1.45,
      warmMix: rand(),
      alpha: (0.18 + rand() * 0.34) * dens,
      phase: rand() * Math.PI * 2
    });
  }

  // 420 glittering ice & gold micro-particles orbiting continuously
  for (let i = 0; i < 420; i++) {
    const r = INNER_R + 0.02 + rand() * (OUTER_R - INNER_R - 0.04);
    const dens = ringDensity(r);
    if (dens < 0.10 && rand() < 0.7) continue;
    const omega = (0.38 / Math.pow(r, 1.38)) * (0.82 + rand() * 0.36);
    ringParticles.push({
      r,
      angle: rand() * Math.PI * 2,
      omega,
      size: 0.65 + rand() * 1.55,
      warmMix: rand(),
      alpha: (0.28 + rand() * 0.68) * Math.max(0.28, dens),
      twinkleSpd: 1.4 + rand() * 2.8,
      phase: rand() * Math.PI * 2,
      isGlint: rand() < 0.11
    });
  }

  // 2 realistic shaded orbiting moons in true 3D depth
  const moons = [
    { r: 2.08, inclY: 0.44, tiltOffset: -0.06, angle: 0.45, omega:  0.42, size: 6.2, key: 'moon1' },
    { r: 2.74, inclY: 0.56, tiltOffset:  0.14, angle: 3.60, omega: -0.26, size: 4.4, key: 'moon2' }
  ];

  // Atmospheric cloud bands subtly drifting across the planet sphere
  const cloudBands = [
    { y: -0.44, h: 0.15, alpha: 0.13, phase: 0.4 },
    { y: -0.14, h: 0.18, alpha: 0.17, phase: 1.7 },
    { y:  0.16, h: 0.16, alpha: 0.15, phase: 3.1 },
    { y:  0.42, h: 0.14, alpha: 0.11, phase: 4.5 }
  ];

  let W = 440, H = 280;
  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(260, rect.width || 440);
    H = Math.max(200, rect.height || 280);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const btn = document.getElementById('dig-planet-btn');
  if (btn) {
    btn.addEventListener('mouseenter', () => { hoverLevel = 1; });
    btn.addEventListener('mouseleave', () => { hoverLevel = 0; });
    btn.addEventListener('focus', () => { hoverLevel = 1; });
    btn.addEventListener('blur', () => { hoverLevel = 0; });
  }

  // Shadow factor on back ring where planet blocks upper-right light
  function shadowFactor(rx, ry, R) {
    // Only affects back half (ry < 0)
    if (ry >= 0) return 1.0;
    // Shadow projects slightly toward back-left (-0.42, -0.90)
    const sx = -0.42, sy = -0.90;
    const proj = (rx * sx + ry * sy) / R;
    const perp = Math.abs(rx * (-sy) + ry * sx) / R;
    if (proj < 0.15 || perp > 1.08) return 1.0;
    const inCyl = Math.min(Math.max((1.06 - perp) / 0.24, 0), 1);
    const behind = Math.min(Math.max((proj - 0.15) / 0.45, 0), 1);
    return 1.0 - 0.78 * inCyl * behind;
  }

  function drawRingLayer(isFront, cx, cy, R, incl, tilt, time) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    const startA = isFront ? 0 : Math.PI;
    const endA   = isFront ? Math.PI : Math.PI * 2;

    // 1. Translucent silky concentric cosmic ring bands (soft continuous base)
    const bandSteps = [
      { r: 1.36, w: 7.5,  mix: 0.25, a: 0.12 },
      { r: 1.54, w: 12.0, mix: 0.85, a: 0.22 },
      { r: 1.72, w: 9.5,  mix: 0.55, a: 0.17 },
      { r: 1.85, w: 5.5,  mix: 0.92, a: 0.20 },
      // Cassini gap at ~1.97
      { r: 2.13, w: 10.5, mix: 0.35, a: 0.16 },
      { r: 2.26, w: 5.0,  mix: 0.78, a: 0.14 },
      // Encke gap at ~2.34
      { r: 2.47, w: 8.0,  mix: 0.20, a: 0.10 }
    ];

    const glowBoost = 1 + pulseGlow * 0.45 + hoverLevel * 0.15;
    for (let i = 0; i < bandSteps.length; i++) {
      const b = bandSteps[i];
      const rx = b.r * R;
      const ry = b.r * R * incl;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, startA, endA);
      ctx.lineWidth = b.w * (R / 62);
      ctx.strokeStyle = mixRgb(curPal.ringCool, curPal.ringWarm, b.mix, Math.min(0.45, b.a * glowBoost * (isFront ? 1.15 : 0.78)));
      ctx.stroke();
    }

    // 2. Continuously orbiting curved stardust streams (makes ring motion unmistakably alive!)
    ctx.lineCap = 'round';
    for (let i = 0; i < ringStreams.length; i++) {
      const s = ringStreams[i];
      const a0 = ((s.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      const midA = a0 + s.arcLen * 0.5;
      const inFront = Math.sin(midA) >= 0;
      if (inFront !== isFront) continue;

      const rx = s.r * R;
      const ry = s.r * R * incl;
      const px = Math.cos(midA) * rx;
      const py = Math.sin(midA) * rx; // un-squashed ring plane Y for shadow
      const sh = shadowFactor(px, py, R);
      const shimmer = 0.74 + 0.26 * Math.sin(time * 2.1 + s.phase);
      const alpha = Math.min(0.92, s.alpha * shimmer * sh * glowBoost * (isFront ? 1.12 : 0.85));
      if (alpha <= 0.02) continue;

      // Clamp arc smoothly inside front or back half so streams never cross over the wrong side
      const aStart = Math.max(startA, Math.min(endA, a0));
      const aEnd   = Math.max(startA, Math.min(endA, a0 + s.arcLen));
      if (aEnd - aStart < 0.02) continue;

      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, aStart, aEnd);
      ctx.lineWidth = s.width * (R / 62);
      ctx.strokeStyle = mixRgb(curPal.ringCool, curPal.ringWarm, s.warmMix, alpha);
      ctx.stroke();
    }

    // 3. Orbiting glittering ice & gold stardust particles
    for (let i = 0; i < ringParticles.length; i++) {
      const p = ringParticles[i];
      const sinA = Math.sin(p.angle);
      if ((sinA >= 0) !== isFront) continue;

      const rx = p.r * R;
      const px = Math.cos(p.angle) * rx;
      const pyRing = sinA * rx;
      const py = pyRing * incl;
      const sh = shadowFactor(px, pyRing, R);
      const tw = 0.52 + 0.48 * Math.sin(time * p.twinkleSpd + p.phase);
      const alpha = Math.min(1, p.alpha * tw * sh * glowBoost);
      if (alpha <= 0.04) continue;

      const sz = p.size * (R / 64);
      const col = mixRgb(curPal.ringCool, curPal.ringWarm, p.warmMix, alpha);

      if (p.isGlint && tw > 0.76) {
        ctx.strokeStyle = `rgba(255, 250, 238, ${(alpha * 0.88).toFixed(3)})`;
        ctx.lineWidth = 0.6;
        const gl = sz * 2.5;
        ctx.beginPath();
        ctx.moveTo(px - gl, py); ctx.lineTo(px + gl, py);
        ctx.moveTo(px, py - gl); ctx.lineTo(px, py + gl);
        ctx.stroke();
      }

      ctx.fillStyle = tw > 0.84 ? `rgba(255, 252, 244, ${alpha.toFixed(3)})` : col;
      ctx.beginPath();
      ctx.arc(px, py, sz, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawPlanetSphere(cx, cy, R, tilt, time) {
    ctx.save();
    ctx.translate(cx, cy);

    // Subtle atmospheric outer aura halo
    const auraR = R * (1.42 + pulseGlow * 0.16);
    const aura = ctx.createRadialGradient(R * 0.18, -R * 0.24, R * 0.72, 0, 0, auraR);
    aura.addColorStop(0, rgb(curPal.halo, 0.22 + pulseGlow * 0.16));
    aura.addColorStop(0.5, rgb(curPal.bodyRim, 0.07 + pulseGlow * 0.06));
    aura.addColorStop(1, rgb(curPal.halo, 0));
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, auraR, 0, Math.PI * 2);
    ctx.fill();

    // Clip to planet disc
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.clip();

    // 1. Deep velvety obsidian-to-pearl base lighting (lit from upper-right like reference)
    const bodyGrad = ctx.createRadialGradient(R * 0.42, -R * 0.48, R * 0.06, -R * 0.08, R * 0.10, R * 1.38);
    bodyGrad.addColorStop(0.00, rgb(curPal.bodyRim, 0.98));
    bodyGrad.addColorStop(0.28, mixRgb(curPal.bodyMid, curPal.bodyRim, 0.36, 1));
    bodyGrad.addColorStop(0.62, rgb(curPal.bodyMid, 1));
    bodyGrad.addColorStop(0.92, rgb(curPal.bodyDark, 1));
    bodyGrad.addColorStop(1.00, 'rgba(3, 5, 11, 1)');
    ctx.fillStyle = bodyGrad;
    ctx.fillRect(-R, -R, R * 2, R * 2);

    // 2. Soft rotating equatorial atmospheric cloud bands aligned with ring tilt
    ctx.save();
    ctx.rotate(tilt);
    for (let i = 0; i < cloudBands.length; i++) {
      const cb = cloudBands[i];
      const by = cb.y * R + Math.sin(time * 0.35 + cb.phase) * 1.4;
      const bh = cb.h * R;
      const bg = ctx.createLinearGradient(-R, by - bh, R, by + bh);
      bg.addColorStop(0.0, rgb(curPal.bodyDark, 0));
      bg.addColorStop(0.35, rgb(curPal.bodyRim, cb.alpha * 0.55));
      bg.addColorStop(0.75, rgb(curPal.ringWarm, cb.alpha));
      bg.addColorStop(1.0, rgb(curPal.bodyRim, 0));
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.ellipse(0, by, R * 1.15, bh, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 3. Warm reflected ring-shine glowing softly onto the lower hemisphere (like Cassini Saturn!)
    const bounceG = ctx.createRadialGradient(-R * 0.14, R * 0.52, R * 0.04, -R * 0.06, R * 0.44, R * 0.76);
    bounceG.addColorStop(0, rgb(curPal.bounce, 0.48 + pulseGlow * 0.18));
    bounceG.addColorStop(0.55, rgb(curPal.bounce, 0.16));
    bounceG.addColorStop(1, rgb(curPal.bounce, 0));
    ctx.fillStyle = bounceG;
    ctx.fillRect(-R, -R, R * 2, R * 2);

    // 4. Deep nocturnal crescent shadow on left-bottom limb for unmistakable 3D sphere volume
    const shadowG = ctx.createRadialGradient(-R * 0.52, R * 0.24, R * 0.10, -R * 0.38, R * 0.16, R * 1.05);
    shadowG.addColorStop(0, 'rgba(2, 4, 10, 0.72)');
    shadowG.addColorStop(0.55, 'rgba(2, 4, 10, 0.28)');
    shadowG.addColorStop(1, 'rgba(2, 4, 10, 0)');
    ctx.fillStyle = shadowG;
    ctx.fillRect(-R, -R, R * 2, R * 2);

    // 5. Crisp upper-right backlit atmospheric rim crescent
    ctx.strokeStyle = rgb(curPal.bodyRim, 0.58 + pulseGlow * 0.22);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, R - 0.8, -Math.PI * 0.62, Math.PI * 0.08);
    ctx.stroke();

    ctx.restore();
  }

  function drawMoon(m, isFront, cx, cy, R, tilt) {
    const sinA = Math.sin(m.angle);
    if ((sinA >= 0) !== isFront) return;

    const totalTilt = tilt + m.tiltOffset;
    const rx = m.r * R;
    const ry = m.r * R * m.inclY;
    const lx = Math.cos(m.angle) * rx;
    const ly = sinA * ry;
    const cosT = Math.cos(totalTilt);
    const sinT = Math.sin(totalTilt);
    const mx = cx + lx * cosT - ly * sinT;
    const my = cy + lx * sinT + ly * cosT;

    // Subtle perspective scale from depth
    const depthScale = 0.86 + 0.22 * ((sinA + 1) * 0.5);
    const mr = m.size * (R / 62) * depthScale;
    const col = curPal[m.key];

    ctx.save();
    // Delicate luminous orbital trail behind the moon
    ctx.translate(cx, cy);
    ctx.rotate(totalTilt);
    const trailSpan = m.omega > 0 ? -0.45 : 0.45;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, Math.min(m.angle, m.angle + trailSpan), Math.max(m.angle, m.angle + trailSpan));
    ctx.strokeStyle = rgb(col, 0.24);
    ctx.lineWidth = 0.9;
    ctx.stroke();
    ctx.restore();

    // 3D shaded moon orb
    ctx.save();
    ctx.translate(mx, my);
    ctx.shadowColor = rgb(col, 0.65);
    ctx.shadowBlur = 10;
    const mg = ctx.createRadialGradient(mr * 0.35, -mr * 0.35, mr * 0.1, 0, 0, mr);
    mg.addColorStop(0, '#fffdf7');
    mg.addColorStop(0.55, rgb(col, 0.96));
    mg.addColorStop(1, rgb(curPal.bodyDark, 0.95));
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(0, 0, mr, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  let lastNow = performance.now();
  let t = 0;

  function frame(now) {
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;
    if (!prefersReduced) t += dt;

    // Smoothly decay click burst speed & glow
    speedBoost *= Math.pow(0.28, dt);
    if (speedBoost < 0.005) speedBoost = 0;
    pulseGlow *= Math.pow(0.32, dt);
    if (pulseGlow < 0.005) pulseGlow = 0;

    // Smooth RGB interpolation toward target palette (including smooth return to normal!)
    const targetPal = PALETTES[targetPalIdx % PALETTES.length];
    const colorEase = Math.min(1, dt * 2.1);
    for (const k in curPal) {
      curPal[k][0] += (targetPal[k][0] - curPal[k][0]) * colorEase;
      curPal[k][1] += (targetPal[k][1] - curPal[k][1]) * colorEase;
      curPal[k][2] += (targetPal[k][2] - curPal[k][2]) * colorEase;
    }

    // Advance Keplerian orbits of ring streams, stardust & moons
    const speedMult = 1 + speedBoost * 4.4 + hoverLevel * 0.45;
    if (!prefersReduced) {
      for (let i = 0; i < ringStreams.length; i++) {
        ringStreams[i].angle += ringStreams[i].omega * speedMult * dt;
      }
      for (let i = 0; i < ringParticles.length; i++) {
        ringParticles[i].angle += ringParticles[i].omega * speedMult * dt;
      }
      for (let i = 0; i < moons.length; i++) {
        moons[i].angle += moons[i].omega * speedMult * dt;
      }
    }

    ctx.clearRect(0, 0, W, H);

    const cx = W * 0.5;
    const cy = H * 0.47 + Math.sin(t * 0.75) * 3.5;
    const R  = Math.min(W * 0.165, H * 0.255, 64);
    const incl = 0.29 + Math.sin(t * 0.45) * 0.015;
    const tilt = -0.34 + Math.sin(t * 0.32) * 0.035;

    // Depth-ordered 3D rendering:
    // 1) Back moons -> 2) Back half of moving rings -> 3) Planet sphere -> 4) Front half of moving rings -> 5) Front moons
    for (let i = 0; i < moons.length; i++) drawMoon(moons[i], false, cx, cy, R, tilt);
    drawRingLayer(false, cx, cy, R, incl, tilt, t);
    drawPlanetSphere(cx, cy, R, tilt, t);
    drawRingLayer(true, cx, cy, R, incl, tilt, t);
    for (let i = 0; i < moons.length; i++) drawMoon(moons[i], true, cx, cy, R, tilt);

    if (!prefersReduced) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);

  window.DIGITAL_PLANET = {
    pulse(paletteIdx) {
      targetPalIdx = (typeof paletteIdx === 'number') ? paletteIdx : 0;
      speedBoost = 1.65;
      pulseGlow = 1.0;
    },
    setPalette(paletteIdx) {
      targetPalIdx = (typeof paletteIdx === 'number') ? paletteIdx : 0;
    }
  };
})();
