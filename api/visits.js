// =========================================================================
// VERCEL SERVERLESS API — Privacy-Preserving Global Visitor Atlas (v71)
// Shares the exact same Upstash Redis (or Vercel KV) database as api/scores.js.
// Strictly stores NO IP addresses and NO personal data — only aggregate
// visit counts (total, per 2-letter ISO country code, and per YYYY-MM month).
// =========================================================================

const TOTAL_KEY = 'mfg:visits:v1:total';
const COUNTRIES_KEY = 'mfg:visits:v1:countries';
const MONTHS_KEY = 'mfg:visits:v1:months';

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
  if (!res.ok) throw new Error(`Redis HTTP ${res.status}`);
  const data = await res.json();
  if (data.error) throw new Error(data.error);
  return data.result;
}

function parseHashReply(raw) {
  const out = {};
  if (Array.isArray(raw)) {
    for (let i = 0; i < raw.length - 1; i += 2) {
      const k = String(raw[i]);
      const v = parseInt(raw[i + 1], 10);
      if (Number.isFinite(v) && v > 0) out[k] = v;
    }
  } else if (raw && typeof raw === 'object') {
    for (const [k, v] of Object.entries(raw)) {
      const n = parseInt(v, 10);
      if (Number.isFinite(n) && n > 0) out[String(k)] = n;
    }
  }
  return out;
}

const BOT_UA_RE = /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|facebot|whatsapp|discordbot|telegrambot|slackbot|twitterbot|linkedinbot|pinterest|embedly|quora|outbrain|vkshare|w3c_validator|preview|headless|lighthouse|pagespeed|vercel|uptime|pingdom|datadog|statuscake|newrelic|gtmetrix|curl|wget|python|go-http|axios|node-fetch|postman|insomnia|ahrefs|semrush|mj12|dotbot|petalbot|bytespider|gptbot|oai-searchbot|chatgpt-user|claudebot|anthropic|perplexity|applebot|yandex|baidu|duckduckbot|bingpreview|sogou|exabot|ia_archiver|archive\.org/i;

function isBotOrPrefetch(req) {
  const h = (req && req.headers) || {};
  const ua = String(h['user-agent'] || '').trim();
  if (!ua || ua.length < 12 || BOT_UA_RE.test(ua)) return true;
  const secPurpose = String(h['sec-purpose'] || h['purpose'] || '').toLowerCase();
  if (secPurpose.includes('prefetch') || secPurpose.includes('preview') || secPurpose.includes('prerender')) return true;
  return false;
}

function getVisitorCountry(req) {
  const h = (req && req.headers) || {};
  const raw = h['x-vercel-ip-country'] || h['cf-ipcountry'] || '';
  const cc = String(raw).trim().toUpperCase();
  if (/^[A-Z]{2}$/.test(cc) && cc !== 'XX' && cc !== 'T1') return cc;
  return null;
}

function currentMonthKey() {
  const d = new Date();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

async function readStats(cfg) {
  const [totalRaw, countriesRaw, monthsRaw] = await Promise.all([
    redisCmd(cfg, ['GET', TOTAL_KEY]),
    redisCmd(cfg, ['HGETALL', COUNTRIES_KEY]),
    redisCmd(cfg, ['HGETALL', MONTHS_KEY])
  ]);
  const total = Math.max(0, parseInt(totalRaw || '0', 10) || 0);
  const countries = parseHashReply(countriesRaw);
  const months = parseHashReply(monthsRaw);
  return { total, countries, months };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  const cfg = getRedisConfig();
  const visitorCountry = getVisitorCountry(req);

  if (!cfg.url || !cfg.token) {
    return res.status(200).json({
      ok: true,
      storage: 'unconfigured',
      visitorCountry,
      total: 0,
      countries: {},
      months: {}
    });
  }

  try {
    if (req.method === 'POST') {
      if (!isBotOrPrefetch(req)) {
        const month = currentMonthKey();
        const ops = [
          redisCmd(cfg, ['INCR', TOTAL_KEY]),
          redisCmd(cfg, ['HINCRBY', MONTHS_KEY, month, 1])
        ];
        if (visitorCountry) {
          ops.push(redisCmd(cfg, ['HINCRBY', COUNTRIES_KEY, visitorCountry, 1]));
        }
        await Promise.all(ops);
      }
      const stats = await readStats(cfg);
      return res.status(200).json({
        ok: true,
        storage: 'global',
        visitorCountry,
        ...stats
      });
    }

    if (req.method === 'GET') {
      const stats = await readStats(cfg);
      return res.status(200).json({
        ok: true,
        storage: 'global',
        visitorCountry,
        ...stats
      });
    }

    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      storage: 'error',
      visitorCountry,
      error: 'storage_unavailable'
    });
  }
};
