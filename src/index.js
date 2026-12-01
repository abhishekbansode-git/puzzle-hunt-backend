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
import { applyAssetBaseUrl } from './helpers.js';

function getCorsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowedRaw = (env && env.ALLOWED_ORIGINS) ? env.ALLOWED_ORIGINS : '*';
  const allowedList = allowedRaw.split(',').map(s => s.trim()).filter(Boolean);

  let allowOrigin = '*';
  if (!allowedList.includes('*')) {
    allowOrigin = allowedList.includes(origin) ? origin : allowedList[0] || '';
  }

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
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
    return await request.json();
  } catch {
    return null;
  }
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
    borderHtml: applyAssetBaseUrl(rawBorderHtml, assetBaseUrl),
    cardHtml: applyAssetBaseUrl(rawCardHtml, assetBaseUrl)
  };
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

    if (request.method === 'GET' && (path === '/api/health' || path === '/')) {
      return jsonResponse({ ok: true, service: 'easter-scavenger-hunt-api', version: '2.0.0' }, 200, request, env);
    }

    if (request.method === 'GET' && path === '/api/init') {
      const publicClues = getInitialDefaultPublicState();
      const activeCount = publicClues.filter(c => !c.disabled && (c.isStatic ? c.staticChecked !== false : (c.location || '').trim().length > 0)).length;
      return jsonResponse({
        clues: publicClues,
        activeCount,
        slotLimits: getPublicSlotLimits()
      }, 200, request, env);
    }

    if (request.method === 'POST' && path === '/api/map-and-preview') {
      const body = await readJsonBody(request);
      if (!body) {
        return jsonResponse({ error: 'Invalid JSON request body' }, 400, request, env);
      }

      const inStep2Or3 = !!body.inStep2Or3;
      const preserveLocked = !!body.lockStep2Mapping;
      const includePreview = body.includePreview !== false;
      const includeBatchPreview = body.includeBatchPreview === true;
      const themeId = parseInt(body.themeId, 10) || 1;
      const isAnswer = body.mode === 'answer';
      const assetBaseUrl = typeof body.assetBaseUrl === 'string' ? body.assetBaseUrl : '';

      const mappedClues = recalculateDynamicClueMapping(body.clues, { preserveLocked });
      const activeClues = getActiveHuntClues(mappedClues, inStep2Or3);
      const publicClues = toPublicClues(mappedClues);

      let preview = null;
      let previews = null;

      if (includeBatchPreview && activeClues.length > 0) {
        const batchStart = Math.min(Math.max(parseInt(body.batchStart, 10) || 0, 0), Math.max(activeClues.length - 1, 0));
        const rawLimit = parseInt(body.batchLimit, 10);
        const batchLimit = (rawLimit > 0) ? Math.min(rawLimit, activeClues.length - batchStart) : (activeClues.length - batchStart);
        const batchEnd = batchStart + batchLimit;

        previews = [];
        for (let idx = batchStart; idx < batchEnd; idx++) {
          previews.push(buildPreviewItem(activeClues, idx, themeId, isAnswer, assetBaseUrl));
        }

        const requestedNum = Math.min(Math.max(parseInt(body.previewClueNum, 10) || 1, 1), activeClues.length);
        if (requestedNum >= batchStart + 1 && requestedNum <= batchEnd) {
          preview = previews[requestedNum - 1 - batchStart] || null;
        } else {
          preview = buildPreviewItem(activeClues, requestedNum - 1, themeId, isAnswer, assetBaseUrl);
        }
      } else if (includePreview && activeClues.length > 0) {
        const clueNum = Math.min(Math.max(parseInt(body.previewClueNum, 10) || 1, 1), activeClues.length);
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
      const body = await readJsonBody(request);
      if (!body) {
        return jsonResponse({ error: 'Invalid JSON request body' }, 400, request, env);
      }

      const inStep2Or3 = body.inStep2Or3 !== false;
      const preserveLocked = !!body.lockStep2Mapping;
      const themeId = parseInt(body.themeId, 10) || 1;
      const layout = body.layout === 'landscape' ? 'landscape' : 'portrait';
      const paperSize = body.paperSize === 'letter' ? 'letter' : 'a4';
      const isAnswerMode = body.mode === 'answer';
      const assetBaseUrl = typeof body.assetBaseUrl === 'string' ? body.assetBaseUrl : '';
      const clueStart = Math.max(0, parseInt(body.clueStart, 10) || 0);
      const rawClueCount = body.clueCount;
      const clueCount = (rawClueCount !== undefined && rawClueCount !== null)
        ? Math.max(0, parseInt(rawClueCount, 10) || 0)
        : null;
      const includeIntro = body.includeIntro !== false;

      const mappedClues = recalculateDynamicClueMapping(body.clues, { skipMaxCap: true, preserveLocked });
      const activeClues = getActiveHuntClues(mappedClues, inStep2Or3);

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

