/* =========================================================================
   PORTAL TRANSITIONS — Lightweight GPU-accelerated world entrances
   - Literary Wing: Colossal towering divine doors rising above clouds
   - Research Conservatory: Warm golden conservatory archway aperture
   - Digital Culture Hub: Minimalist turquoise gaming portal
   Respects prefers-reduced-motion: reduce.
   ========================================================================= */
(() => {
  'use strict';

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const WORLD_BY_HREF = {
    'literary.html': 'literary',
    'research.html': 'research',
    'digital.html': 'digital'
  };

  let busy = false;

  function ensureOverlay(world) {
    let el = document.getElementById('world-portal');
    if (el) el.remove();

    el = document.createElement('div');
    el.id = 'world-portal';
    el.className = `world-portal portal-${world}`;
    el.setAttribute('aria-hidden', 'true');

    if (world === 'literary') {
      // Monumental, towering double doors lost upward beyond the viewport, resting over clouds
      el.innerHTML = `
        <div class="portal-light"></div>
        <div class="portal-door portal-door-left">
          <div class="door-arch-lines"></div>
          <div class="door-seam"></div>
        </div>
        <div class="portal-door portal-door-right">
          <div class="door-arch-lines"></div>
          <div class="door-seam"></div>
        </div>
        <div class="portal-clouds">
          <span class="pcloud pcloud-1"></span>
          <span class="pcloud pcloud-2"></span>
          <span class="pcloud pcloud-3"></span>
        </div>
      `;
    } else if (world === 'research') {
      el.innerHTML = `
        <div class="portal-light"></div>
        <div class="portal-door portal-door-left">
          <div class="res-arch-trim"></div>
        </div>
        <div class="portal-door portal-door-right">
          <div class="res-arch-trim"></div>
        </div>
      `;
    } else {
      el.innerHTML = `
        <div class="portal-light"></div>
        <div class="portal-grid"></div>
        <div class="portal-ring"></div>
      `;
    }

    document.body.appendChild(el);
    return el;
  }

  function enterWorld(href, world) {
    const target = WORLD_BY_HREF[href] ? href : null;
    if (!target) { window.location.href = href; return; }

    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (currentPage === target) return;

    if (prefersReduced) {
      window.location.href = target;
      return;
    }

    if (busy) return;
    busy = true;

    try { sessionStorage.setItem('mfg_portal_arrive', world); } catch {}
    if (window.SITE_AUDIO && window.SITE_AUDIO.playSfx) {
      window.SITE_AUDIO.playSfx('portal');
    }

    const overlay = ensureOverlay(world);
    requestAnimationFrame(() => {
      overlay.classList.add('is-active');
      requestAnimationFrame(() => {
        setTimeout(() => overlay.classList.add('is-opening'), 140);
      });
    });

    const delay = world === 'literary' ? 1050 : 920;
    setTimeout(() => {
      window.location.href = target;
    }, delay);
  }

  // Smooth arrival fade-in on the destination page
  try {
    const arrived = sessionStorage.getItem('mfg_portal_arrive');
    if (arrived) {
      sessionStorage.removeItem('mfg_portal_arrive');
      if (!prefersReduced) {
        document.documentElement.classList.add('portal-arriving');
        requestAnimationFrame(() => {
          setTimeout(() => document.documentElement.classList.remove('portal-arriving'), 60);
        });
      }
    }
  } catch {}

  // Intercept direct links to research.html, literary.html, digital.html
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank') return;
    const rawHref = (link.getAttribute('href') || '').trim();
    const world = WORLD_BY_HREF[rawHref];
    if (!world) return;
    const currentPage = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (currentPage === rawHref) return;
    e.preventDefault();
    enterWorld(rawHref, world);
  });

  window.SITE_PORTAL = { enterWorld };
})();
