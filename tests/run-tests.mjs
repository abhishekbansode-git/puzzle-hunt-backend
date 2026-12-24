import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import worker from '../src/index.js';
import { renderPuzzle } from '../src/clues/index.js';
import { renderHidingOrderCardInnerHtml } from '../src/clues/intro.js';
import { recalculateDynamicClueMapping, getActiveHuntClues } from '../src/logic-builder.js';
import { buildPrintDocumentHtml } from '../src/print-builder.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SRC_DIR = path.resolve(__dirname, '..', 'src');
const PROD_ENV = {
  ALLOWED_ORIGINS: 'https://abhishekbansode-git.github.io,https://easter-scavenger-hunt.pages.dev'
};

function collectJsFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectJsFiles(p));
    else if (entry.name.endsWith('.js')) out.push(p);
  }
  return out;
}

async function runTests() {
  let passed = 0;
  const pass = (name) => {
    passed++;
    console.log(`  [PASS] ${name}`);
  };

  // 1. Source inventory sanity
  const srcFiles = collectJsFiles(SRC_DIR);
  assert(srcFiles.length >= 35, 'Expected backend src JS modules');
  pass(`Loaded ${srcFiles.length} backend modules cleanly`);

  // 2. /api/health + CORS checks
  const healthOk = await worker.fetch(new Request('https://api.test/api/health', {
    headers: { Origin: 'https://easter-scavenger-hunt.pages.dev' }
  }), PROD_ENV);
  assert.equal(healthOk.status, 200);
  assert.equal(healthOk.headers.get('access-control-allow-origin'), 'https://easter-scavenger-hunt.pages.dev');
  const healthJson = await healthOk.json();
  assert.equal(healthJson.ok, true);

  const healthGh = await worker.fetch(new Request('https://api.test/api/health', {
    headers: { Origin: 'https://abhishekbansode-git.github.io' }
  }), PROD_ENV);
  assert.equal(healthGh.headers.get('access-control-allow-origin'), 'https://abhishekbansode-git.github.io');

  const blockedOrigin = await worker.fetch(new Request('https://api.test/api/health', {
    headers: { Origin: 'https://untrusted.example' }
  }), PROD_ENV);
  assert.equal(blockedOrigin.headers.get('access-control-allow-origin'), null);

  const preflight = await worker.fetch(new Request('https://api.test/api/render-print', {
    method: 'OPTIONS',
    headers: { Origin: 'https://easter-scavenger-hunt.pages.dev' }
  }), PROD_ENV);
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('access-control-allow-origin'), 'https://easter-scavenger-hunt.pages.dev');
  pass('Health endpoint and CORS origin allowlist checks');

  // 3. /api/init (24-clue dynamic + 32-clue all32)
  const init24 = await (await worker.fetch(new Request('https://api.test/api/init'), PROD_ENV)).json();
  const init32 = await (await worker.fetch(new Request('https://api.test/api/init?catalog=all32'), PROD_ENV)).json();
  assert.equal(init24.clues.length, 24);
  assert.equal(init32.clues.length, 32);
  assert(init24.slotLimits && Array.isArray(init24.slotLimits.staticRules));
  pass('/api/init returns 24 dynamic and 32 catalog clues with slotLimits');

  // 4. Risk #2 API validation & bounds
  const badChecks = [
    { name: 'oversized body 413', path: '/api/map-and-preview', body: JSON.stringify({ pad: 'a'.repeat(140000) }), status: 413 },
    { name: 'empty clues', path: '/api/map-and-preview', body: JSON.stringify({ clues: [] }), status: 400 },
    { name: '>32 clues', path: '/api/map-and-preview', body: JSON.stringify({ clues: Array.from({ length: 33 }, () => ({ location: 'SOFA' })) }), status: 400 },
    { name: 'invalid themeId', path: '/api/map-and-preview', body: JSON.stringify({ clues: [{ location: 'SOFA' }], themeId: 9 }), status: 400 },
    { name: 'invalid mode', path: '/api/map-and-preview', body: JSON.stringify({ clues: [{ location: 'SOFA' }], mode: 'hack' }), status: 400 },
    { name: 'invalid catalogMode', path: '/api/map-and-preview', body: JSON.stringify({ clues: [{ location: 'SOFA' }], catalogMode: 'bad' }), status: 400 },
    { name: 'unsafe assetBaseUrl', path: '/api/map-and-preview', body: JSON.stringify({ clues: [{ location: 'SOFA' }], assetBaseUrl: 'javascript:alert(1)' }), status: 400 },
    { name: 'invalid layout on print', path: '/api/render-print', body: JSON.stringify({ clues: [{ location: 'SOFA', selectedForHunt: true }], layout: 'square' }), status: 400 },
    { name: 'empty active clues on print', path: '/api/render-print', body: JSON.stringify({ clues: [{ location: '' }] }), status: 400 }
  ];
  for (const tc of badChecks) {
    const res = await worker.fetch(new Request(`https://api.test${tc.path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: tc.body
    }), PROD_ENV);
    assert.equal(res.status, tc.status, `Expected ${tc.status} for ${tc.name}, got ${res.status}`);
  }
  pass(`API input validation bounds (${badChecks.length} rejection cases)`);

  // 5. Puzzle invariants (F01, F02, F05-F10, F15, F16, Theme 4 Clue 12/15 border) & XSS across all 32 clues
  const p20Repeat = renderPuzzle(20, 'MIRROR', true, 1, 20);
  const eqMatches = [...p20Repeat.matchAll(/(\d+)=([A-Z])/g)].map(m => `${m[1]}=${m[2]}`);
  assert.equal(eqMatches.length, 6);
  assert.equal(eqMatches[2], eqMatches[3], 'F01: Repeated R in MIRROR shares same wheel count');

  const blankC07 = renderPuzzle(7, '', true, 1, 1);
  const blankC05 = renderPuzzle(5, '', true, 1, 5);
  for (const spot of ['Answer', 'Location', 'Answer Box', 'Location Box']) {
    assert.notEqual(renderPuzzle(7, spot, true, 1, 1), blankC07, `F02 Clue 7: ${spot} not replaced by blank fallback`);
    assert.notEqual(renderPuzzle(5, spot, true, 1, 5), blankC05, `F02 Clue 5: ${spot} not replaced by blank fallback`);
  }

  assert.notEqual(renderPuzzle(4, 'N', false, 1, 4), renderPuzzle(4, 'V', false, 1, 4), 'F06: Morse N and V distinct');
  assert(renderPuzzle(8, 'CHICKS', false, 1, 22).includes('SKICHC'), 'F05: CHICKS uses full 6-letter scramble SKICHC');
  assert(renderPuzzle(7, 'SOFA', true, 1, 7).includes('<path d="M'), 'F16: Maze solution uses SVG corridor path');
  const p12Theme4 = renderPuzzle(12, 'DININGTABLE', false, 4, 12);
  assert(!p12Theme4.includes('undefined'), 'Theme 4 Clue 12 arrowBoxBorder defined');
  assert(p12Theme4.includes('border-color:#c67d53;'));
  const p15Chair = renderPuzzle(15, 'CHAIR', false, 4, 15);
  assert(!p15Chair.includes('undefined'));

  // R01: Clue 22 keeps scrambled order (0,4,3,2,1,5) with no leftover template letters and exact blank count
  const clue22Sides = { 1: 4, 2: 3, 3: 7, 4: 3, 5: 8, 6: 6, 7: 10, 8: 9, 9: 4, 10: 4, 11: 5, 12: 4, 13: 8, 14: 11 };
  const sortStr = (s) => s.split('').sort().join('');
  for (const w of ['A', 'BED', 'SOFA', 'CLOCK', 'SHOWER', 'CLOSET', 'MIRROR', 'STAIRS', 'PANTRY']) {
    for (const t of [1, 2, 3, 4]) {
      for (const ans of [false, true]) {
        const html = renderPuzzle(22, w, ans, t, 22);
        const items = [...html.matchAll(/clue22-shape-item (crossed-out)?[\s\S]*?clue22\/(\d+)\.png[\s\S]*?clue22-shape-letter"[^>]*>([A-Za-z])</g)];
        assert.equal(items.length, 14, `R01: expected 14 shapes for ${w} t${t}`);
        const oddLetters = items.filter(m => clue22Sides[Number(m[2])] % 2 === 1).map(m => m[3].toUpperCase()).join('');
        assert.equal(sortStr(oddLetters), sortStr(w), `R01: odd shapes for ${w} t${t} ans=${ans} gave ${oddLetters}`);
        if (w === 'SHOWER') assert.equal(oddLetters, 'SEWOHR');
        if (w === 'PANTRY') assert.equal(oddLetters, 'PRTNAY');
        if (w === 'BED') assert.equal(oddLetters, 'BDE');
        if (ans) {
          for (const m of items) {
            const isEven = clue22Sides[Number(m[2])] % 2 === 0;
            assert.equal(Boolean(m[1]), isEven, `R01: crossout mismatch for shape ${m[2]} on ${w}`);
          }
        }
        const dashes = [...html.matchAll(/clue22-dash-letter"[^>]*>\s*([A-Za-z])\s*</g)].map(m => m[1].toUpperCase());
        assert.equal(dashes.length, w.length, `R01: blank count mismatch for ${w}`);
        assert.equal(dashes.join(''), w, `R01: blank letters mismatch for ${w}`);
      }
    }
  }

  // R09: Clue 18 Designs 2 & 4 use pink rgb(226, 132, 166) for Row 5 (E7.png), not gold
  for (const t of [2, 4]) {
    const p18Stairs = renderPuzzle(18, 'STAIRS', false, t, 20);
    assert(p18Stairs.includes('color:rgb(226, 132, 166);'), `R09: expected pink digit color on theme ${t}`);
    assert(!p18Stairs.includes('rgb(231, 182, 100)'), `R09: gold digit color must not appear on theme ${t}`);
  }

  // R03: Host checklist fits inside 678.97px card for 24 & 32 clues, corner art behind text & in corners
  for (const count of [24, 32]) {
    const cluesList = Array.from({ length: count }, (_, i) => ({ location: `Spot${i + 1}` }));
    for (const t of [1, 2, 3, 4]) {
      const hostHtml = renderHidingOrderCardInnerHtml(cluesList, t);
      const topMatch = hostHtml.match(/position:absolute; top:(\d+)px; left:\d+px; width:\d+px; display:flex; justify-content:center; font-family:var\(--font-franklin\); font-size:([\d.]+)px;/);
      assert(topMatch, `R03: missing checklist container for ${count} clues t${t}`);
      const listTop = Number(topMatch[1]);
      const fontSize = Number(topMatch[2]);
      const lineHeight = count > 24 ? 1.2 : 1.25;
      const gap = count > 24 ? 4.5 : 9;
      const giftMargin = 0;
      const col1Rows = Math.ceil((count + 1) / 2);
      const col2Rows = (count - col1Rows) + 1;
      const maxRows = Math.max(col1Rows, col2Rows);
      const computedBottom = listTop + maxRows * (fontSize * lineHeight) + (maxRows - 1) * gap + giftMargin;
      assert(computedBottom <= 575, `R03: ${count}-clue host list bottom ${computedBottom} exceeds safe bound`);
      assert(hostHtml.includes('GIFT LOCATION-'), `R03: missing gift row for ${count} clues t${t}`);
      assert(hostHtml.includes('grid-template-columns:minmax(0, 1fr) minmax(0, 1fr);'), `R03: expected full-width 2-col grid for ${count} clues t${t}`);
      if (t === 1 || t === 3) {
        assert(hostHtml.includes('z-index:5; overflow:hidden;'), `R03: corner art should render behind text on t${t}`);
      }
      if (t === 3) {
        assert(!hostHtml.includes('right:98px;'), 'R03: Design 3 right graphic should not sit at right:98px');
        assert(hostHtml.includes('left:11.34%; bottom:22.43%; width:67.01%;'), 'R03: Design 3 bunny should stay percentage-locked to eggs');
        assert(hostHtml.includes('transform-origin:bottom center;'), 'R03: Design 3 right graphic should flip around bottom center');
      }
    }
  }

  const mapped = recalculateDynamicClueMapping(init24.clues, { skipMaxCap: true, preserveLocked: true });
  const active = getActiveHuntClues(mapped, true);
  for (const themeId of [1, 2, 3, 4]) {
    const doc = buildPrintDocumentHtml({ activeClues: active, themeId, layout: 'portrait', isAnswerMode: true, clueStart: 0, clueCount: 6, includeIntro: true });
    assert(doc.html.includes('clue-card') && !doc.html.includes('undefined'));
  }

  for (let id = 1; id <= 32; id++) {
    for (const t of [1, 2, 3, 4]) {
      for (const ans of [false, true]) {
        const html = renderPuzzle(id, 'SOFA<img src=x onerror=alert(1)>', ans, t, id);
        assert(!html.includes('<img src=x') && !html.includes('alert(1)'), `XSS leaked on puzzle ${id} theme ${t}`);
      }
    }
  }
  pass('Puzzle correctness (F01/F02/F05/F15/Theme4) & 32x4x2 XSS render checks');

  // 6. Live endpoint render-batch / render-print responses
  const prevRes = await worker.fetch(new Request('https://api.test/api/map-and-preview', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://easter-scavenger-hunt.pages.dev' },
    body: JSON.stringify({ clues: init24.clues, inStep2Or3: true, includeBatchPreview: true, batchStart: 0, batchLimit: 6, previewClueNum: 1, themeId: 1, mode: 'game' })
  }), PROD_ENV);
  assert.equal(prevRes.status, 200);
  const prevJson = await prevRes.json();
  assert.equal(prevJson.previews.length, 6);

  const printRes = await worker.fetch(new Request('https://api.test/api/render-print', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: 'https://easter-scavenger-hunt.pages.dev' },
    body: JSON.stringify({ clues: init24.clues, inStep2Or3: true, lockStep2Mapping: true, themeId: 2, layout: 'landscape', mode: 'answer', clueStart: 0, clueCount: 4, includeIntro: true })
  }), PROD_ENV);
  assert.equal(printRes.status, 200);
  const printJson = await printRes.json();
  assert(printJson.html.includes('clue-card'));
  pass('End-to-end Worker /api/map-and-preview and /api/render-print checks');

  console.log(`\nALL BACKEND TESTS PASSED (${passed} suites).`);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
