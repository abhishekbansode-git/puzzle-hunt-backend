/**
 * Cloudflare Worker Entry Point for Easter Scavenger Hunt API (v2).
 * Handles CORS + JSON endpoints for:
 *   GET  /api/health
 *   GET  /api/init
 *   POST /api/map-and-preview
 *   POST /api/render-print
 */
import {
  recalculateDynamicClueMapping,
  getActiveHuntClues,
  toPublicClues,
  getPublicSlotLimits,
  getInitialDefaultPublicState
} from './logic-builder.js';
import { getThemeCardBorderHtml } from './borders.js';
import { renderPuzzle } from './clues/index.js';
import { buildPrintDocumentHtml } from './print-builder.js';
import { applyAssetBaseUrl, getLetterCount, isValidAssetBaseUrl } from './helpers.js';

const MAX_BODY_BYTES = 131072; // 128 KB
const MAX_CLUES_COUNT = 32;
const MAX_RAW_LOCATION_LEN = 200;

function getCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowedRaw = (env && env.ALLOWED_ORIGINS) ? env.ALLOWED_ORIGINS : '*';
  const allowedList = allowedRaw.split(',').map(s => s.trim()).filter(Boolean);

  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };

  if (allowedList.includes('*')) {
    headers['Access-Control-Allow-Origin'] = '*';
  } else if (origin && allowedList.includes(origin)) {
    headers['Access-Control-Allow-Origin'] = origin;
  }

  return headers;
}

function jsonResponse(data, status, request, env) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...getCorsHeaders(request, env)
    }
  });
}

async function readJsonBody(request) {
  try {
    const contentLen = parseInt(request.headers.get('Content-Length') || '', 10);
    if (Number.isFinite(contentLen) && contentLen > MAX_BODY_BYTES) {
      return { error: 'Request payload too large', status: 413 };
    }
    const rawText = await request.text();
    if (rawText.length > MAX_BODY_BYTES) {
      return { error: 'Request payload too large', status: 413 };
    }
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { error: 'Request body must be a JSON object', status: 400 };
    }
    return { data: parsed };
  } catch {
    return { error: 'Invalid JSON request body', status: 400 };
  }
}

function parseOptionalIntInRange(value, fieldName, min, max, defaultValue) {
  if (value === undefined || value === null) return { value: defaultValue };
  if (typeof value === 'boolean' || (typeof value === 'string' && !value.trim())) {
    return { error: `${fieldName} must be an integer between ${min} and ${max}` };
  }
  const num = Number(value);
  if (!Number.isInteger(num) || num < min || num > max) {
    return { error: `${fieldName} must be an integer between ${min} and ${max}` };
  }
  return { value: num };
}

function validateBasePayload(body, { isPrint = false } = {}) {
  if (!Array.isArray(body.clues) || body.clues.length === 0) {
    return { error: 'clues must be a non-empty array' };
  }
  if (body.clues.length > MAX_CLUES_COUNT) {
    return { error: `clues exceeds maximum allowed count of ${MAX_CLUES_COUNT}` };
  }
  for (let i = 0; i < body.clues.length; i++) {
    const item = body.clues[i];
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      return { error: `clues[${i}] must be an object` };
    }
    if (item.location !== undefined && typeof item.location !== 'string') {
      return { error: `clues[${i}].location must be a string` };
    }
    if (typeof item.location === 'string' && item.location.length > MAX_RAW_LOCATION_LEN) {
      return { error: `clues[${i}].location exceeds maximum length` };
    }
  }

  if (body.catalogMode !== undefined && body.catalogMode !== 'dynamic' && body.catalogMode !== 'all32') {
    return { error: 'catalogMode must be "dynamic" or "all32"' };
  }

  const themeRes = parseOptionalIntInRange(body.themeId, 'themeId', 1, 4, 1);
  if (themeRes.error) return { error: themeRes.error };

  if (body.mode !== undefined && body.mode !== 'game' && body.mode !== 'answer') {
    return { error: 'mode must be "game" or "answer"' };
  }

  if (!isValidAssetBaseUrl(body.assetBaseUrl)) {
    return { error: 'Invalid assetBaseUrl' };
  }

  if (isPrint) {
    if (body.layout !== undefined && body.layout !== 'portrait' && body.layout !== 'landscape') {
      return { error: 'layout must be "portrait" or "landscape"' };
    }
    const startRes = parseOptionalIntInRange(body.clueStart, 'clueStart', 0, MAX_CLUES_COUNT, 0);
    if (startRes.error) return { error: startRes.error };
    const countRes = parseOptionalIntInRange(body.clueCount, 'clueCount', 0, MAX_CLUES_COUNT, null);
    if (countRes.error) return { error: countRes.error };
    return {
      value: {
        fixedCatalog: body.catalogMode === 'all32',
        themeId: themeRes.value,
        isAnswerMode: body.mode === 'answer',
        layout: body.layout === 'landscape' ? 'landscape' : 'portrait',
        assetBaseUrl: body.assetBaseUrl || '',
        clueStart: startRes.value,
        clueCount: countRes.value,
        inStep2Or3: body.inStep2Or3 !== false,
        preserveLocked: !!body.lockStep2Mapping,
        includeIntro: body.includeIntro !== false
      }
    };
  }

  const batchStartRes = parseOptionalIntInRange(body.batchStart, 'batchStart', 0, MAX_CLUES_COUNT - 1, 0);
  if (batchStartRes.error) return { error: batchStartRes.error };
  const batchLimitRes = parseOptionalIntInRange(body.batchLimit, 'batchLimit', 1, MAX_CLUES_COUNT, null);
  if (batchLimitRes.error) return { error: batchLimitRes.error };
  const previewNumRes = parseOptionalIntInRange(body.previewClueNum, 'previewClueNum', 1, MAX_CLUES_COUNT, 1);
  if (previewNumRes.error) return { error: previewNumRes.error };

  return {
    value: {
      fixedCatalog: body.catalogMode === 'all32',
      themeId: themeRes.value,
      isAnswer: body.mode === 'answer',
      assetBaseUrl: body.assetBaseUrl || '',
      inStep2Or3: !!body.inStep2Or3,
      preserveLocked: !!body.lockStep2Mapping,
      includePreview: body.includePreview !== false,
      includeBatchPreview: body.includeBatchPreview === true,
      batchStart: batchStartRes.value,
      batchLimit: batchLimitRes.value,
      previewClueNum: previewNumRes.value
    }
  };
}

function buildPreviewItem(activeClues, idx, themeId, isAnswer, assetBaseUrl) {
  const clueNum = idx + 1;
  const item = activeClues[idx];
  const locText = (item && typeof item.location === 'string') ? item.location.trim() : '';
  const puzzleId = item ? item.puzzleId : clueNum;

  const rawBorderHtml = getThemeCardBorderHtml(idx, activeClues, themeId);
  const rawCardHtml = renderPuzzle(puzzleId, locText, isAnswer, themeId, clueNum);

  return {
    clueNum,
    totalClues: activeClues.length,
    maxLen: item ? item.maxLen : 15,
    isStatic: !!(item && item.isStatic),
    noConsecutiveRepeats: puzzleId === 21,
    maxUniqueLetters: puzzleId === 21 ? 9 : 0,
    borderHtml: applyAssetBaseUrl(rawBorderHtml, assetBaseUrl),
    cardHtml: applyAssetBaseUrl(rawCardHtml, assetBaseUrl)
  };
}

function isAll32CatalogQuery(url, rawUrl) {
  if (url && url.searchParams && typeof url.searchParams.get === 'function') {
    return url.searchParams.get('catalog') === 'all32';
  }
  const s = String(rawUrl || '');
  const qIdx = s.indexOf('?');
  if (qIdx < 0) return false;
  return s.slice(qIdx + 1).split('&').some(pair => pair === 'catalog=all32');
}

/**
 * Refuses blocked addresses and connections that send too many requests.
 * BLOCKED_IPS is an optional comma-separated secret. RATE_LIMITER is set in wrangler.toml.
 * If the limiter is missing or fails, requests are allowed so buyers are not locked out.
 */
async function checkAccess(request, env) {
  const ip = request.headers.get('CF-Connecting-IP') || '';
  const blocked = String((env && env.BLOCKED_IPS) || '').split(',').map(s => s.trim()).filter(Boolean);
  if (ip && blocked.includes(ip)) {
    return jsonResponse({ error: 'Access blocked' }, 403, request, env);
  }
  if (ip && env && env.RATE_LIMITER) {
    try {
      const { success } = await env.RATE_LIMITER.limit({ key: ip });
      if (!success) {
        return jsonResponse({ error: 'Too many requests. Please wait a minute and try again.' }, 429, request, env);
      }
    } catch (err) {
      console.error('Rate limiter unavailable', err);
    }
  }
  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: getCorsHeaders(request, env)
      });
    }

    const refused = await checkAccess(request, env);
    if (refused) return refused;

    if (request.method === 'GET' && (path === '/api/health' || path === '/')) {
      return jsonResponse({ ok: true, service: 'easter-scavenger-hunt-api', version: '2.0.0' }, 200, request, env);
    }

    if (request.method === 'GET' && path === '/api/init') {
      const fixedCatalog = isAll32CatalogQuery(url, request.url);
      const publicClues = getInitialDefaultPublicState({ fixedCatalog });
      const activeCount = publicClues.filter(c => !c.disabled && (c.isStatic ? c.staticChecked !== false : getLetterCount(c.location) > 0)).length;
      return jsonResponse({
        clues: publicClues,
        activeCount,
        fixedCatalog,
        slotLimits: getPublicSlotLimits()
      }, 200, request, env);
    }

    if (request.method === 'POST' && path === '/api/map-and-preview') {
      const parsedBody = await readJsonBody(request);
      if (parsedBody.error) {
        return jsonResponse({ error: parsedBody.error }, parsedBody.status, request, env);
      }

      const validated = validateBasePayload(parsedBody.data, { isPrint: false });
      if (validated.error) {
        return jsonResponse({ error: validated.error }, 400, request, env);
      }
      const {
        fixedCatalog,
        themeId,
        isAnswer,
        assetBaseUrl,
        inStep2Or3,
        preserveLocked,
        includePreview,
        includeBatchPreview,
        batchStart: rawBatchStart,
        batchLimit: rawLimit,
        previewClueNum
      } = validated.value;

      const mappedClues = recalculateDynamicClueMapping(parsedBody.data.clues, { preserveLocked, fixedCatalog });
      const activeClues = getActiveHuntClues(mappedClues, inStep2Or3, { fixedCatalog });
      const publicClues = toPublicClues(mappedClues);

      let preview = null;
      let previews = null;

      if (includeBatchPreview && activeClues.length > 0) {
        const batchStart = Math.min(rawBatchStart, Math.max(activeClues.length - 1, 0));
        const batchLimit = (rawLimit !== null && rawLimit > 0)
          ? Math.min(rawLimit, activeClues.length - batchStart)
          : (activeClues.length - batchStart);
        const batchEnd = batchStart + batchLimit;

        previews = [];
        for (let idx = batchStart; idx < batchEnd; idx++) {
          previews.push(buildPreviewItem(activeClues, idx, themeId, isAnswer, assetBaseUrl));
        }

        const requestedNum = Math.min(previewClueNum, activeClues.length);
        if (requestedNum >= batchStart + 1 && requestedNum <= batchEnd) {
          preview = previews[requestedNum - 1 - batchStart] || null;
        } else {
          preview = buildPreviewItem(activeClues, requestedNum - 1, themeId, isAnswer, assetBaseUrl);
        }
      } else if (includePreview && activeClues.length > 0) {
        const clueNum = Math.min(previewClueNum, activeClues.length);
        preview = buildPreviewItem(activeClues, clueNum - 1, themeId, isAnswer, assetBaseUrl);
      }

      return jsonResponse({
        clues: publicClues,
        activeCount: activeClues.length,
        preview,
        ...(previews ? { previews } : {})
      }, 200, request, env);
    }

    if (request.method === 'POST' && path === '/api/render-print') {
      const parsedBody = await readJsonBody(request);
      if (parsedBody.error) {
        return jsonResponse({ error: parsedBody.error }, parsedBody.status, request, env);
      }

      const validated = validateBasePayload(parsedBody.data, { isPrint: true });
      if (validated.error) {
        return jsonResponse({ error: validated.error }, 400, request, env);
      }
      const {
        fixedCatalog,
        themeId,
        isAnswerMode,
        layout,
        assetBaseUrl,
        clueStart,
        clueCount,
        inStep2Or3,
        preserveLocked,
        includeIntro
      } = validated.value;
      const paperSize = 'a4';

      const mappedClues = recalculateDynamicClueMapping(parsedBody.data.clues, { skipMaxCap: true, preserveLocked, fixedCatalog });
      const activeClues = getActiveHuntClues(mappedClues, inStep2Or3, { fixedCatalog });
      if (activeClues.length === 0) {
        return jsonResponse({ error: 'At least one active clue is required to render print sheets' }, 400, request, env);
      }

      const printDoc = buildPrintDocumentHtml({
        activeClues,
        themeId,
        layout,
        paperSize,
        isAnswerMode,
        clueStart,
        clueCount,
        includeIntro
      });

      return jsonResponse({
        rootClassName: printDoc.rootClassName,
        html: applyAssetBaseUrl(printDoc.html, assetBaseUrl),
        cluesCount: printDoc.cluesCount
      }, 200, request, env);
    }

    return jsonResponse({ error: 'Not Found' }, 404, request, env);
  }
};

