/**
 * Cloudflare Worker API for Easter Scavenger Hunt Generator (v2).
 * Keeps ALL cipher math, clue capacity solver, border/theme rules, and layout coordinates private.
 * Returns compact JSON Canvas display lists replayed natively by the thin frontend at any DPI.
 */
import { getDefaultClues, mapHuntClues } from './logic-builder.js';
import { recordCard } from './helpers.js';
import './clues/index.js';

const MAX_THEME_ID = 4;
const MAX_CLUES = 32;
const MAX_BODY_BYTES = 100_000;
const MAX_MAP_CACHE = 32;
const mapCache = new Map();

function getMappedCluesCached(clues, edition) {
  const validClues = validateCluesInput(clues);
  const key = validClues === undefined
    ? `${edition}\0__DEFAULT__`
    : `${edition}\0${JSON.stringify(validClues.map(c => {
      const o = (c && typeof c === 'object') ? c : {};
      return [
        Number(o.puzzleId) || 0,
        String(o.location || ''),
        o.disabled ? 1 : 0,
        o.isStatic ? 1 : 0,
        o.staticChecked === false ? 0 : 1,
        typeof o.selectedForHunt === 'boolean' ? (o.selectedForHunt ? 1 : 0) : -1,
        String(o.placeholder || '')
      ];
    }))}`;
  if (mapCache.has(key)) {
    const hit = mapCache.get(key);
    mapCache.delete(key);
    mapCache.set(key, hit);
    return hit;
  }
  const result = mapHuntClues(validClues, edition);
  mapCache.set(key, result);
  while (mapCache.size > MAX_MAP_CACHE) {
    mapCache.delete(mapCache.keys().next().value);
  }
  return result;
}

function getAllowedOrigin(request, env) {
  const origin = request.headers.get('Origin') || '';
  if (!origin) return '*';
  const configured = String((env && env.ALLOWED_ORIGINS) || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  if (configured.includes('*') || configured.includes(origin)) return origin;
  if (/^http:\/\/(?:127\.0\.0\.1|localhost)(?::\d+)?$/.test(origin)) return origin;
  return null;
}

function corsHeaders(request, env) {
  const allowedOrigin = getAllowedOrigin(request, env);
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
  if (allowedOrigin) headers['Access-Control-Allow-Origin'] = allowedOrigin;
  return headers;
}

async function readJsonBody(request) {
  const lenHeader = Number(request.headers.get('Content-Length') || 0);
  if (lenHeader > MAX_BODY_BYTES) {
    const err = new Error('Payload too large');
    err.status = 413;
    throw err;
  }
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    const err = new Error('Payload too large');
    err.status = 413;
    throw err;
  }
  try {
    const parsed = text ? JSON.parse(text) : {};
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Expected JSON object');
    }
    return parsed;
  } catch (_) {
    throw new Error('Invalid parameter: malformed JSON body');
  }
}

function validateCluesInput(clues) {
  if (clues === undefined) return undefined;
  if (!Array.isArray(clues) || clues.length > MAX_CLUES) {
    throw new Error(`Invalid parameter: clues must be an array of at most ${MAX_CLUES} items`);
  }
  if (clues.some(c => !c || typeof c !== 'object' || Array.isArray(c))) {
    throw new Error('Invalid parameter: each clue must be an object');
  }
  return clues;
}

function jsonResponse(data, status, request, env, cacheControl = 'no-store') {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
      ...corsHeaders(request, env)
    }
  });
}

function parseIntInRange(val, min, max, fallback) {
  if (val === undefined || val === null || val === '') return fallback;
  const n = Number(val);
  if (!Number.isInteger(n) || n < min || n > max) {
    throw new Error(`Invalid parameter: expected integer in ${min}..${max}`);
  }
  return n;
}

function parseEdition(val) {
  return val === 'easter' ? 'easter' : 'standard';
}

export async function handleRequest(request, env = {}) {
  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: corsHeaders(request, env) });
  }

  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '') || '/';

  try {
    if (request.method === 'GET' && (path === '/api/health' || path === '/')) {
      return jsonResponse({ ok: true, service: 'easter-scavenger-hunt-api', version: '2.0.0', maxThemeId: MAX_THEME_ID }, 200, request, env);
    }

    if ((request.method === 'GET' || request.method === 'POST') && path === '/api/init') {
      const edition = parseEdition(url.searchParams.get('edition'));
      let bodyEdition = edition;
      if (request.method === 'POST') {
        const body = await readJsonBody(request);
        if (body && body.edition) bodyEdition = parseEdition(body.edition);
      }
      const clues = getDefaultClues(bodyEdition);
      return jsonResponse({
        ok: true,
        edition: bodyEdition,
        maxThemeId: MAX_THEME_ID,
        clues
      }, 200, request, env, request.method === 'GET' ? 'public, max-age=3600' : 'no-store');
    }

    if (request.method === 'POST' && path === '/api/map') {
      const body = await readJsonBody(request);
      const edition = parseEdition(body.edition);
      const mapped = getMappedCluesCached(body.clues, edition);
      return jsonResponse({ ok: true, ...mapped }, 200, request, env);
    }

    if (request.method === 'POST' && path === '/api/preview-card') {
      const body = await readJsonBody(request);
      const edition = parseEdition(body.edition);
      const themeId = parseIntInRange(body.themeId, 1, MAX_THEME_ID, 1);
      const isAnswer = !!body.isAnswer;
      const mapped = getMappedCluesCached(body.clues, edition);
      const active = mapped.activeClues;
      if (!active.length) return jsonResponse({ ok: false, error: 'No active clues provided.' }, 400, request, env);
      const cardIndex = parseIntInRange(body.cardIndex, 0, active.length - 1, 0);
      const item = active[cardIndex];
      const card = await recordCard(
        { type: 'clue', cardIndex, clueNum: cardIndex + 1, puzzleId: item.puzzleId || (cardIndex + 1), spot: item.location || '' },
        themeId,
        isAnswer,
        edition
      );
      return jsonResponse({ ok: true, card, clues: mapped.clues, activeCount: active.length }, 200, request, env);
    }

    if (request.method === 'POST' && path === '/api/render-deck') {
      const body = await readJsonBody(request);
      const edition = parseEdition(body.edition);
      const themeId = parseIntInRange(body.themeId, 1, MAX_THEME_ID, 1);
      const isAnswer = !!body.isAnswer;
      const mapped = getMappedCluesCached(body.clues, edition);
      const active = mapped.activeClues;
      if (!active.length) return jsonResponse({ ok: false, error: 'No active clues provided.' }, 400, request, env);

      const horVersion = body.horVersion === 2 ? 2 : 1;
      const pageSpecs = [{ type: 'intro1', activeClues: active, horVersion }, { type: 'intro2' }];
      active.forEach((item, idx) => {
        pageSpecs.push({
          type: 'clue',
          cardIndex: idx,
          clueNum: idx + 1,
          puzzleId: item.puzzleId || (idx + 1),
          spot: item.location || ''
        });
      });

      const pages = [];
      for (const spec of pageSpecs) {
        pages.push(await recordCard(spec, themeId, isAnswer, edition));
      }
      const allAssets = [...new Set(pages.flatMap(p => p.assets || []))];
      return jsonResponse({
        ok: true,
        edition,
        themeId,
        isAnswer,
        totalPages: pages.length,
        assets: allAssets,
        pages
      }, 200, request, env);
    }

    return jsonResponse({ ok: false, error: 'Not found' }, 404, request, env);
  } catch (err) {
    const msg = (err && err.message) ? err.message : '';
    const status = (err && err.status) ? err.status : (msg.startsWith('Invalid parameter') ? 400 : 500);
    return jsonResponse({ ok: false, error: status === 500 ? 'Internal server error' : msg }, status, request, env);
  }
}

/**
 * BLOCKED_IPS is an optional comma-separated secret. RATE_LIMITER is set in wrangler.toml.
 * If the limiter is missing or fails, requests are allowed so buyers are not locked out.
 */
export async function checkAccess(request, env = {}) {
  if (request.method === 'OPTIONS') return null;
  const ip = request.headers.get('CF-Connecting-IP') || '';
  if (!ip) return null;
  const blocked = String(env.BLOCKED_IPS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (blocked.includes(ip)) return jsonResponse({ ok: false, error: 'Access blocked' }, 403, request, env);
  if (env.RATE_LIMITER) {
    try {
      const { success } = await env.RATE_LIMITER.limit({ key: ip });
      if (!success) return jsonResponse({ ok: false, error: 'Too many requests. Please wait a minute.' }, 429, request, env);
    } catch (err) {
      console.error('Rate limiter unavailable', err);
    }
  }
  return null;
}

export default {
  async fetch(request, env) {
    return (await checkAccess(request, env)) || handleRequest(request, env);
  }
};

