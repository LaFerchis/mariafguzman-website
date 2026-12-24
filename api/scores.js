// =========================================================================
// VERCEL SERVERLESS API — Permanent Global Top 10 Leaderboard (Upstash Redis)
// Academic Rex Arcade v71 — 7 Modes: horizon, shooter, orbital, pinata, exam, obsidian, gancho
// Works automatically when Upstash Redis (or Vercel KV) is connected in Vercel
// Storage. Gracefully reports unconfigured if run before connecting Redis.
// =========================================================================

const VALID_MODES = new Set(['horizon', 'shooter', 'orbital', 'pinata', 'exam', 'obsidian', 'gancho']);
const VALID_DINOS = new Set(['rex', 'ptero', 'biblio', 'glosa', 'narraptor']);
const MAX_SCORE = 999999;

// Lightweight profanity / slur guard (EN + ES)
const BLOCKED = [
  'puto', 'puta', 'pendej', 'verga', 'chinga', 'culer', 'mamon', 'cabron', 'joto',
  'mierda', 'pinche', 'zorra', 'nazi', 'hitler', 'fuck', 'shit', 'bitch', 'cunt',
  'nigg', 'fagg', 'slut', 'whore', 'dick', 'cock', 'porn', 'rape'
];

function getRedisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
  return { url: url.replace(/\/+$/, ''), token };
}

async function redisCmd(cfg, cmdArray) {
  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(cmdArray)
  });
  if (!res.ok) {
    throw new Error(`Redis HTTP ${res.status}`);
  }
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

function sanitizeName(raw) {
  let s = String(raw || '')
    .replace(/[<>&"'`]/g, '')
    .replace(/[^\p{L}\p{N}_.\-\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 14);
  if (!s) return '';
  const low = s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  for (const bad of BLOCKED) {
    if (low.includes(bad)) return '';
  }
  return s;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const cfg = getRedisConfig();
  const modeParam = (req.query && req.query.mode) || (req.body && req.body.mode) || 'horizon';
  const mode = VALID_MODES.has(modeParam) ? modeParam : 'horizon';
  const key = `mfg:rex:scores:v1:${mode}`;

  if (!cfg.url || !cfg.token) {
    return res.status(200).json({
      ok: true,
      storage: 'unconfigured',
      mode,
      scores: []
    });
  }

  try {
    if (req.method === 'GET') {
      const raw = await redisCmd(cfg, ['GET', key]);
      let list = [];
      try { list = raw ? JSON.parse(raw) : []; } catch { list = []; }
      return res.status(200).json({
        ok: true,
        storage: 'global',
        mode,
        scores: Array.isArray(list) ? list.slice(0, 10) : []
      });
    }

    if (req.method === 'POST') {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
      const postMode = VALID_MODES.has(body.mode) ? body.mode : 'horizon';
      const postKey = `mfg:rex:scores:v1:${postMode}`;

      const name = sanitizeName(body.name);
      const score = Math.floor(Number(body.score));
      const dino = VALID_DINOS.has(body.dino) ? body.dino : 'rex';
      const world = Math.min(3, Math.max(1, Math.floor(Number(body.world) || 1)));
      const durationMs = Math.floor(Number(body.durationMs) || 0);
      const timeSec = Number.isFinite(Number(body.timeSec)) && Number(body.timeSec) > 0
        ? Math.round(Number(body.timeSec) * 10) / 10
        : null;

      if (!name) {
        return res.status(400).json({ ok: false, error: 'invalid_name' });
      }
      if (!Number.isFinite(score) || score < 1 || score > MAX_SCORE) {
        return res.status(400).json({ ok: false, error: 'invalid_score' });
      }
      if (postMode === 'pinata') {
        if (score > 999999) {
          return res.status(400).json({ ok: false, error: 'score_rate_invalid' });
        }
      } else if (durationMs > 0 && score > Math.max(5000, (durationMs / 1000) * 3500)) {
        return res.status(400).json({ ok: false, error: 'score_rate_invalid' });
      }

      const raw = await redisCmd(cfg, ['GET', postKey]);
      let current = [];
      try { current = raw ? JSON.parse(raw) : []; } catch { current = []; }
      const list = Array.isArray(current) ? current : [];

      const entry = {
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
        name,
        score,
        dino,
        world,
        ts: Date.now()
      };
      if (timeSec !== null) entry.timeSec = timeSec;

      list.push(entry);
      list.sort((a, b) => (b.score - a.score) || (a.ts - b.ts));
      const trimmed = list.slice(0, 15);

      await redisCmd(cfg, ['SET', postKey, JSON.stringify(trimmed)]);

      const top10 = trimmed.slice(0, 10);
      const rank = top10.findIndex(item => item.id === entry.id) + 1;

      return res.status(200).json({
        ok: true,
        storage: 'global',
        mode: postMode,
        rank: rank > 0 ? rank : null,
        scores: top10
      });
    }

    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      storage: 'error',
      error: 'storage_unavailable',
      scores: []
    });
  }
};
