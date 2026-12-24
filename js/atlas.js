/* =========================================================================
   GOLDEN CONSTELLATION VISITOR ATLAS (v71)
   - Privacy-first global visitor counter & golden choropleth world map.
   - Connects automatically to /api/visits (Upstash Redis on Vercel) and
     gracefully runs in local mode before Redis is connected.
   - Lights up visited countries in brighter gold as visits grow, adds
     twinkling constellation stars + a pulsing star on the visitor's country!
   ========================================================================= */
(() => {
  'use strict';

  const SESSION_KEY = 'mfg_visit_counted_v1';
  const LOCAL_KEY = 'mfg_visits_local_v1';

  const TZ_TO_CC = {
    'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Montreal': 'CA', 'America/Edmonton': 'CA', 'America/Winnipeg': 'CA', 'America/Halifax': 'CA',
    'America/Mexico_City': 'MX', 'America/Monterrey': 'MX', 'America/Cancun': 'MX', 'America/Tijuana': 'MX', 'America/Merida': 'MX', 'America/Chihuahua': 'MX',
    'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US', 'America/Los_Angeles': 'US', 'America/Phoenix': 'US', 'Pacific/Honolulu': 'US',
    'Europe/Madrid': 'ES', 'Atlantic/Canary': 'ES', 'Europe/London': 'GB', 'Europe/Paris': 'FR', 'Europe/Berlin': 'DE', 'Europe/Rome': 'IT', 'Europe/Lisbon': 'PT',
    'America/Bogota': 'CO', 'America/Argentina/Buenos_Aires': 'AR', 'America/Santiago': 'CL', 'America/Lima': 'PE', 'America/Sao_Paulo': 'BR', 'America/Caracas': 'VE',
    'America/Costa_Rica': 'CR', 'America/Guatemala': 'GT', 'America/Panama': 'PA', 'America/Guayaquil': 'EC', 'America/Montevideo': 'UY',
    'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR', 'Asia/Shanghai': 'CN', 'Asia/Kolkata': 'IN', 'Australia/Sydney': 'AU', 'Pacific/Auckland': 'NZ'
  };

  const COPY = {
    en: {
      kicker: '✦ Live Constellation · mariafguzman.com',
      title: 'Visitor Atlas',
      tabMap: 'Map',
      tabStats: 'Statistics',
      pillGlobal: 'Global',
      pillLocal: 'Local',
      totalLbl: 'Total visits',
      countriesLbl: 'Countries',
      monthsLbl: 'Months active',
      rankHead: 'Top Countries',
      monthHead: 'Monthly Visits',
      monthCol: 'Month',
      viewsCol: 'Visits',
      visitsWord: (n) => n === 1 ? 'visit' : 'visits',
      footerBtn: (n) => n > 0 ? `${n.toLocaleString()} ${n === 1 ? 'visit' : 'visits'} · Map` : 'Visitor Map',
      noVisitsYet: 'No visits yet',
      yourStarFrom: (name, flag) => `✦ Your star shines today from ${flag ? flag + ' ' : ''}${name}`,
      yourStarAnon: '✦ Your star is shining in this universe today',
      privacyGlobal: 'Anonymous country counts only · zero IPs or personal data stored.',
      privacyLocal: 'Local preview mode · connect Upstash Redis in Vercel for live global counts.'
    },
    es: {
      kicker: '✦ Constelación en Vivo · mariafguzman.com',
      title: 'Atlas de Visitantes',
      tabMap: 'Mapa',
      tabStats: 'Estadísticas',
      pillGlobal: 'Global',
      pillLocal: 'Local',
      totalLbl: 'Visitas totales',
      countriesLbl: 'Países',
      monthsLbl: 'Meses activos',
      rankHead: 'Países que nos han visitado',
      monthHead: 'Visitas por mes',
      monthCol: 'Mes',
      viewsCol: 'Visitas',
      visitsWord: (n) => n === 1 ? 'visita' : 'visitas',
      footerBtn: (n) => n > 0 ? `${n.toLocaleString()} ${n === 1 ? 'visita' : 'visitas'} · Mapa` : 'Mapa de visitas',
      noVisitsYet: 'Sin visitas aún',
      yourStarFrom: (name, flag) => `✦ Tu estrella brilla hoy desde ${flag ? flag + ' ' : ''}${name}`,
      yourStarAnon: '✦ Tu estrella brilla hoy en este universo',
      privacyGlobal: 'Solo conteos anónimos por país · nunca se guardan IPs ni datos personales.',
      privacyLocal: 'Vista local · conecta Upstash Redis en Vercel para activar el mapa global en vivo.'
    }
  };

  function getLang() {
    let l = document.documentElement.lang;
    try {
      const s = localStorage.getItem('mfg_lang');
      if (s === 'es' || s === 'en') l = s;
    } catch {}
    return l === 'es' ? 'es' : 'en';
  }

  function guessLocalCountry() {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && TZ_TO_CC[tz]) return TZ_TO_CC[tz];
    } catch {}
    try {
      const nav = (navigator.language || '').toUpperCase();
      const parts = nav.split('-');
      if (parts.length > 1 && /^[A-Z]{2}$/.test(parts[1])) return parts[1];
    } catch {}
    return 'CA';
  }

  function flagEmoji(cc) {
    if (!cc || !/^[A-Z]{2}$/.test(cc)) return '';
    try {
      return String.fromCodePoint(...[...cc].map(ch => 0x1F1E6 + ch.charCodeAt(0) - 65));
    } catch { return ''; }
  }

  const dnCache = {};
  function countryName(cc, lang) {
    if (!cc) return '';
    try {
      if (!dnCache[lang] && typeof Intl !== 'undefined' && Intl.DisplayNames) {
        dnCache[lang] = new Intl.DisplayNames([lang], { type: 'region' });
      }
      if (dnCache[lang]) return dnCache[lang].of(cc) || cc;
    } catch {}
    return cc;
  }

  function formatMonth(ym, lang) {
    const [y, m] = String(ym).split('-');
    const mi = parseInt(m, 10) - 1;
    const enM = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const esM = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
    if (mi >= 0 && mi < 12 && y) return `${(lang === 'es' ? esM : enM)[mi]} ${y}`;
    return ym;
  }

  function currentMonthKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function goldFill(count, maxCount) {
    if (!count || count <= 0) return null;
    const t = maxCount <= 1 ? 0.72 : Math.pow(Math.log(1 + count) / Math.log(1 + maxCount), 0.82);
    const stops = [
      [0.0,  110, 87,  43],
      [0.35, 184, 144, 68],
      [0.72, 235, 208, 140],
      [1.0,  255, 244, 202]
    ];
    let s0 = stops[0], s1 = stops[stops.length - 1];
    for (let i = 0; i < stops.length - 1; i++) {
      if (t >= stops[i][0] && t <= stops[i + 1][0]) { s0 = stops[i]; s1 = stops[i + 1]; break; }
    }
    const u = (t - s0[0]) / Math.max(0.0001, s1[0] - s0[0]);
    return `rgb(${Math.round(s0[1] + (s1[1] - s0[1]) * u)}, ${Math.round(s0[2] + (s1[2] - s0[2]) * u)}, ${Math.round(s0[3] + (s1[3] - s0[3]) * u)})`;
  }

  let state = {
    storage: 'local',
    total: 0,
    countries: {},
    months: {},
    visitorCountry: guessLocalCountry()
  };
  let activeTab = 'map';
  let footerBtn = null;
  let backdrop = null;
  let modal = null;
  let built = false;

  function loadLocalStats() {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.total === 'number') return parsed;
      }
    } catch {}
    return { total: 0, countries: {}, months: {} };
  }

  function saveLocalStats(st) {
    try {
      localStorage.setItem(LOCAL_KEY, JSON.stringify({
        total: st.total, countries: st.countries, months: st.months
      }));
    } catch {}
  }

  const LAST_COUNT_KEY = 'mfg_visit_last_ts_v1';
  const COOLDOWN_MS = 30 * 60 * 1000; // 30 min per browser so reopening tabs won't double-count

  async function syncVisits() {
    const isAutomated = Boolean(navigator.webdriver) || document.visibilityState === 'prerender';
    let alreadyCounted = isAutomated;
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') alreadyCounted = true;
      const lastTs = parseInt(localStorage.getItem(LAST_COUNT_KEY) || '0', 10);
      if (Number.isFinite(lastTs) && (Date.now() - lastTs) < COOLDOWN_MS) alreadyCounted = true;
    } catch {}
    const method = alreadyCounted ? 'GET' : 'POST';

    try {
      const res = await fetch('/api/visits', { method, cache: 'no-store' });
      const data = await res.json();
      if (res.ok && data && data.ok) {
        if (data.visitorCountry) state.visitorCountry = data.visitorCountry;
        if (data.storage === 'global') {
          state.storage = 'global';
          state.total = data.total || 0;
          state.countries = data.countries || {};
          state.months = data.months || {};
          if (!alreadyCounted) {
            try {
              sessionStorage.setItem(SESSION_KEY, '1');
              localStorage.setItem(LAST_COUNT_KEY, String(Date.now()));
            } catch {}
          }
          updateUI();
          return;
        }
      }
    } catch {}

    const loc = loadLocalStats();
    const cc = state.visitorCountry || guessLocalCountry();
    if (!alreadyCounted || loc.total === 0) {
      const mk = currentMonthKey();
      loc.total = (loc.total || 0) + 1;
      loc.countries[cc] = (loc.countries[cc] || 0) + 1;
      loc.months[mk] = (loc.months[mk] || 0) + 1;
      saveLocalStats(loc);
      try { sessionStorage.setItem(SESSION_KEY, '1'); } catch {}
    }
    state.storage = 'local';
    state.total = loc.total;
    state.countries = loc.countries;
    state.months = loc.months;
    updateUI();
  }

  function ensureModal() {
    if (built) return;
    built = true;

    backdrop = document.createElement('div');
    backdrop.className = 'atlas-backdrop';
    backdrop.id = 'atlas-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');

    modal = document.createElement('aside');
    modal.className = 'atlas-modal';
    modal.id = 'atlas-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'atlas-title');
    modal.innerHTML = `
      <div class="atlas-head">
        <div class="atlas-head-left">
          <span class="atlas-kicker" id="atlas-kicker"></span>
          <h2 class="atlas-title" id="atlas-title"></h2>
        </div>
        <div class="atlas-head-right">
          <div class="atlas-tabs" role="tablist">
            <button type="button" class="atlas-tab is-active" data-atlas-tab="map" role="tab" aria-selected="true" id="atlas-tab-map"></button>
            <button type="button" class="atlas-tab" data-atlas-tab="stats" role="tab" aria-selected="false" id="atlas-tab-stats"></button>
          </div>
          <span class="atlas-storage-pill" id="atlas-storage-pill">Local</span>
          <button type="button" class="atlas-close" id="atlas-close" aria-label="Close">&times;</button>
        </div>
      </div>

      <div class="atlas-body">
        <div class="atlas-panel" id="atlas-panel-map">
          <div class="atlas-map-wrap" id="atlas-map-wrap">
            <svg class="atlas-svg" id="atlas-svg" viewBox="15 26 970 446" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="World map of visitors">
              <defs>
                <filter id="atlas-gold-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2.6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="atlas-star-glow" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="2.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <g id="atlas-countries-layer"></g>
              <g id="atlas-stars-layer"></g>
            </svg>
            <div class="atlas-tooltip" id="atlas-tooltip"></div>
          </div>

          <div class="atlas-map-foot">
            <div class="atlas-scale">
              <span>1</span>
              <span class="atlas-scale-bar" aria-hidden="true"></span>
              <span id="atlas-scale-max">1</span>
            </div>
            <div class="atlas-kpis" id="atlas-kpis"></div>
          </div>

          <p class="atlas-visitor-banner" id="atlas-visitor-banner"></p>
        </div>

        <div class="atlas-panel is-hidden" id="atlas-panel-stats">
          <div class="atlas-stats-grid" id="atlas-stats-grid"></div>
          <p class="atlas-subhead" id="atlas-rank-head"></p>
          <ol class="atlas-rank-list" id="atlas-rank-list"></ol>
          <p class="atlas-subhead" id="atlas-month-head"></p>
          <div class="atlas-month-wrap" id="atlas-month-wrap"></div>
        </div>

        <p class="atlas-privacy-note" id="atlas-privacy-note"></p>
      </div>
    `;

    document.body.appendChild(backdrop);
    document.body.appendChild(modal);

    const mapData = window.ATLAS_WORLD_MAP || {};
    const cLayer = modal.querySelector('#atlas-countries-layer');
    const NS = 'http://www.w3.org/2000/svg';
    const frag = document.createDocumentFragment();
    Object.keys(mapData).forEach(cc => {
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', mapData[cc].d);
      p.setAttribute('class', 'atlas-country');
      p.setAttribute('data-cc', cc);
      frag.appendChild(p);
    });
    cLayer.appendChild(frag);

    const tooltip = modal.querySelector('#atlas-tooltip');
    const mapWrap = modal.querySelector('#atlas-map-wrap');

    function showTip(cc, clientX, clientY) {
      const lang = getLang(), d = COPY[lang];
      const cnt = state.countries[cc] || 0;
      const fl = flagEmoji(cc);
      const nm = countryName(cc, lang);
      const isMe = cc === state.visitorCountry;
      tooltip.innerHTML = cnt > 0
        ? `${fl ? fl + ' ' : ''}${nm}${isMe ? ' ✦' : ''} · <strong>${cnt.toLocaleString()} ${d.visitsWord(cnt)}</strong>`
        : `${fl ? fl + ' ' : ''}${nm} · <span>${d.noVisitsYet}</span>`;
      const r = mapWrap.getBoundingClientRect();
      const lx = Math.max(76, Math.min(r.width - 76, clientX - r.left));
      const ly = Math.max(36, clientY - r.top);
      tooltip.style.left = `${lx}px`;
      tooltip.style.top = `${ly}px`;
      tooltip.classList.add('is-visible');
    }

    cLayer.addEventListener('pointermove', e => {
      const target = e.target.closest('.atlas-country');
      if (!target) { tooltip.classList.remove('is-visible'); return; }
      showTip(target.getAttribute('data-cc'), e.clientX, e.clientY);
    });
    cLayer.addEventListener('pointerdown', e => {
      const target = e.target.closest('.atlas-country');
      if (!target) return;
      showTip(target.getAttribute('data-cc'), e.clientX, e.clientY);
    });
    cLayer.addEventListener('pointerleave', () => tooltip.classList.remove('is-visible'));

    modal.querySelectorAll('[data-atlas-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.atlasTab;
        renderModal();
      });
    });

    modal.querySelector('#atlas-close').addEventListener('click', closeAtlas);
    backdrop.addEventListener('click', closeAtlas);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) closeAtlas();
    });
  }

  function renderModal() {
    if (!modal) return;
    const lang = getLang(), d = COPY[lang];
    modal.querySelector('#atlas-kicker').textContent = d.kicker;
    modal.querySelector('#atlas-title').textContent = d.title;
    modal.querySelector('#atlas-tab-map').textContent = d.tabMap;
    modal.querySelector('#atlas-tab-stats').textContent = d.tabStats;
    modal.querySelector('#atlas-storage-pill').textContent = state.storage === 'global' ? d.pillGlobal : d.pillLocal;
    modal.querySelector('#atlas-privacy-note').textContent = state.storage === 'global' ? d.privacyGlobal : d.privacyLocal;

    modal.querySelectorAll('[data-atlas-tab]').forEach(b => {
      const on = b.dataset.atlasTab === activeTab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    modal.querySelector('#atlas-panel-map').classList.toggle('is-hidden', activeTab !== 'map');
    modal.querySelector('#atlas-panel-stats').classList.toggle('is-hidden', activeTab !== 'stats');

    const entries = Object.entries(state.countries || {}).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    const maxCount = entries.length ? entries[0][1] : 1;
    const countryCount = entries.length;
    const monthEntries = Object.entries(state.months || {}).sort((a, b) => b[0].localeCompare(a[0]));

    modal.querySelectorAll('.atlas-country').forEach(p => {
      const cc = p.getAttribute('data-cc');
      const cnt = state.countries[cc] || 0;
      const isMe = cc === state.visitorCountry;
      p.classList.toggle('is-visited', cnt > 0);
      p.classList.toggle('is-visitor', isMe);
      if (cnt > 0) {
        p.style.fill = goldFill(cnt, maxCount);
        const intense = maxCount <= 1 ? true : (cnt / maxCount >= 0.35 || isMe);
        p.style.filter = intense ? 'url(#atlas-gold-glow)' : '';
      } else {
        p.style.fill = '';
        p.style.filter = '';
      }
    });

    const sLayer = modal.querySelector('#atlas-stars-layer');
    sLayer.innerHTML = '';
    const mapData = window.ATLAS_WORLD_MAP || {};
    const NS = 'http://www.w3.org/2000/svg';

    function makeFourPointStar(cx, cy, r, fill, delay, extraCls) {
      const ir = r * 0.28;
      const pts = [
        [cx, cy - r], [cx + ir, cy - ir], [cx + r, cy], [cx + ir, cy + ir],
        [cx, cy + r], [cx - ir, cy + ir], [cx - r, cy], [cx - ir, cy - ir]
      ].map(pt => pt.map(v => v.toFixed(1)).join(',')).join(' ');
      const poly = document.createElementNS(NS, 'polygon');
      poly.setAttribute('points', pts);
      poly.setAttribute('fill', fill);
      poly.setAttribute('class', extraCls || 'atlas-const-star');
      poly.setAttribute('filter', 'url(#atlas-star-glow)');
      if (delay) poly.style.animationDelay = `${delay}s`;
      return poly;
    }

    entries.slice(0, 14).forEach(([cc], idx) => {
      if (cc === state.visitorCountry) return;
      const geo = mapData[cc];
      if (!geo) return;
      const sz = idx < 4 ? 6.2 : 4.6;
      sLayer.appendChild(makeFourPointStar(geo.x, geo.y, sz, '#fff7dc', ((idx * 0.45) % 3).toFixed(2), 'atlas-const-star'));
    });

    if (state.visitorCountry && mapData[state.visitorCountry]) {
      const vg = mapData[state.visitorCountry];
      const ring = document.createElementNS(NS, 'circle');
      ring.setAttribute('cx', vg.x);
      ring.setAttribute('cy', vg.y);
      ring.setAttribute('r', '8.5');
      ring.setAttribute('class', 'atlas-visitor-ring');
      sLayer.appendChild(ring);
      sLayer.appendChild(makeFourPointStar(vg.x, vg.y, 11.2, '#fffef5', '0', 'atlas-visitor-star'));
    }

    modal.querySelector('#atlas-scale-max').textContent = maxCount.toLocaleString();
    modal.querySelector('#atlas-kpis').innerHTML =
      `<span>${d.totalLbl}: <strong>${state.total.toLocaleString()}</strong></span>` +
      `<span>${d.countriesLbl}: <strong>${countryCount}</strong></span>`;

    const banner = modal.querySelector('#atlas-visitor-banner');
    if (state.visitorCountry) {
      banner.textContent = d.yourStarFrom(countryName(state.visitorCountry, lang), flagEmoji(state.visitorCountry));
    } else {
      banner.textContent = d.yourStarAnon;
    }

    modal.querySelector('#atlas-stats-grid').innerHTML = `
      <div class="atlas-stat-card"><span class="atlas-stat-num">${state.total.toLocaleString()}</span><span class="atlas-stat-lbl">${d.totalLbl}</span></div>
      <div class="atlas-stat-card"><span class="atlas-stat-num">${countryCount}</span><span class="atlas-stat-lbl">${d.countriesLbl}</span></div>
      <div class="atlas-stat-card"><span class="atlas-stat-num">${monthEntries.length}</span><span class="atlas-stat-lbl">${d.monthsLbl}</span></div>
    `;
    modal.querySelector('#atlas-rank-head').textContent = d.rankHead;
    modal.querySelector('#atlas-rank-list').innerHTML = entries.slice(0, 15).map(([cc, cnt], idx) => {
      const pct = Math.max(6, Math.round((cnt / maxCount) * 100));
      const isMe = cc === state.visitorCountry;
      return `
        <li class="atlas-rank-row ${isMe ? 'is-me' : ''}">
          <span class="atlas-rank-pos">${idx + 1}</span>
          <span class="atlas-rank-name">${flagEmoji(cc)} ${countryName(cc, lang)}${isMe ? ' ✦' : ''}</span>
          <span class="atlas-bar-track"><span class="atlas-bar-fill" style="width:${pct}%"></span></span>
          <span class="atlas-rank-val">${cnt.toLocaleString()}</span>
        </li>`;
    }).join('');

    modal.querySelector('#atlas-month-head').textContent = d.monthHead;
    const monthsShown = monthEntries.slice(0, 12);
    modal.querySelector('#atlas-month-wrap').innerHTML = `
      <table class="atlas-month-table">
        <thead><tr><th>${d.monthCol}</th>${monthsShown.map(([m]) => `<th>${formatMonth(m, lang)}</th>`).join('')}</tr></thead>
        <tbody><tr><th>${d.viewsCol}</th>${monthsShown.map(([, v]) => `<td>${v.toLocaleString()}</td>`).join('')}</tr></tbody>
      </table>
    `;
  }

  function openAtlas(initialTab = 'map') {
    ensureModal();
    activeTab = initialTab;
    renderModal();
    backdrop.classList.add('is-open');
    modal.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    modal.querySelector('#atlas-close').focus();
  }

  function closeAtlas() {
    if (!modal || !backdrop) return;
    backdrop.classList.remove('is-open');
    modal.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  function updateUI() {
    const lang = getLang(), d = COPY[lang];
    if (footerBtn) {
      const lbl = footerBtn.querySelector('.atlas-footer-lbl');
      if (lbl) lbl.textContent = d.footerBtn(state.total);
    }
    if (modal && modal.classList.contains('is-open')) renderModal();
  }

  function injectFooterButton() {
    const footer = document.querySelector('.site-footer');
    if (!footer || document.getElementById('atlas-footer-btn')) return;
    footerBtn = document.createElement('button');
    footerBtn.type = 'button';
    footerBtn.id = 'atlas-footer-btn';
    footerBtn.className = 'atlas-footer-btn';
    footerBtn.innerHTML = `<span class="atlas-footer-star" aria-hidden="true">✦</span><span class="atlas-footer-lbl"></span>`;
    footerBtn.addEventListener('click', () => openAtlas('map'));
    const nav = footer.querySelector('.footer-links');
    if (nav) footer.insertBefore(footerBtn, nav);
    else footer.appendChild(footerBtn);
    updateUI();
  }

  function boot() {
    injectFooterButton();
    document.querySelectorAll('[data-open-atlas]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        openAtlas(el.dataset.openAtlas || 'map');
      });
    });
    const obs = new MutationObserver(updateUI);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    syncVisits();
  }

  window.VISITOR_ATLAS = { open: openAtlas, close: closeAtlas };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
