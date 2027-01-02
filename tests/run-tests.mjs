import assert from 'node:assert/strict';
import worker, { handleRequest } from '../src/index.js';

const ENV = { ALLOWED_ORIGINS: 'https://abhishekbansode-git.github.io,https://easter-scavenger-hunt.pages.dev' };

async function call(path, method = 'GET', body = undefined, origin = 'https://easter-scavenger-hunt.pages.dev') {
  const req = new Request(`https://api.test${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', 'Origin': origin },
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  const res = await handleRequest(req, ENV);
  const data = res.status === 204 ? null : await res.json();
  return { status: res.status, headers: res.headers, data };
}

let passed = 0;
async function test(name, fn) {
  await fn();
  passed++;
  console.log(`  [PASS] ${name}`);
}

await test('OPTIONS preflight CORS', async () => {
  const r = await call('/api/render-deck', 'OPTIONS');
  assert.equal(r.status, 204);
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), 'https://easter-scavenger-hunt.pages.dev');
  assert.equal(r.headers.get('Access-Control-Max-Age'), '86400');
});

await test('GET /api/health', async () => {
  const r = await call('/api/health');
  assert.equal(r.status, 200);
  assert.equal(r.data.ok, true);
  assert.equal(r.data.maxThemeId, 4);
});

await test('GET /api/init standard returns 32 clues', async () => {
  const r = await call('/api/init');
  assert.equal(r.status, 200);
  assert.equal(r.data.clues.length, 32);
});

await test('GET /api/init?edition=easter returns 24 clues', async () => {
  const r = await call('/api/init?edition=easter');
  assert.equal(r.status, 200);
  assert.equal(r.data.clues.length, 24);
  assert.equal(r.headers.get('Cache-Control'), 'public, max-age=3600');
});

await test('Invalid themeId rejected with 400', async () => {
  const init = await call('/api/init');
  const r = await call('/api/preview-card', 'POST', { clues: init.data.clues, themeId: 99, cardIndex: 0 });
  assert.equal(r.status, 400);
});

await test('All 4 themes x 34 pages render cleanly in game & answer modes', async () => {
  const init = await call('/api/init');
  let totalPayloadBytes = 0;
  for (const themeId of [1, 2, 3, 4]) {
    for (const isAnswer of [false, true]) {
      const r = await call('/api/render-deck', 'POST', {
        edition: 'standard', themeId, isAnswer, clues: init.data.clues
      });
      assert.equal(r.status, 200);
      assert.equal(r.data.totalPages, 34);
      assert.equal(r.data.pages.length, 34);
      assert.ok(r.data.assets.length > 0);
      totalPayloadBytes += JSON.stringify(r.data).length;
    }
  }
  console.log(`    (Avg /api/render-deck JSON payload: ${Math.round(totalPayloadBytes / 8 / 1024)} KB)`);
});

await test('Easter 24-clue edition renders 26 pages cleanly', async () => {
  const init = await call('/api/init?edition=easter');
  const r = await call('/api/render-deck', 'POST', {
    edition: 'easter', themeId: 2, isAnswer: true, clues: init.data.clues
  });
  assert.equal(r.status, 200);
  assert.equal(r.data.totalPages, 26);
  assert.ok(r.data.pages.every(p => Array.isArray(p.ops) && p.ops.length > 0));
});

await test('Clue 16 emits 1 recorded offscreen sub-canvas', async () => {
  const init = await call('/api/init');
  const c16Idx = init.data.clues.findIndex(c => c.puzzleId === 16);
  const r = await call('/api/preview-card', 'POST', {
    edition: 'standard', themeId: 1, isAnswer: false, cardIndex: c16Idx, clues: init.data.clues
  });
  assert.equal(r.status, 200);
  assert.equal(r.data.card.subs.length, 1);
  assert.equal(r.data.card.subs[0].w, 1800);
});

await test('Clue 7 emits tinted maze draw op', async () => {
  const init = await call('/api/init');
  const c7Idx = init.data.clues.findIndex(c => c.puzzleId === 7);
  const r = await call('/api/preview-card', 'POST', {
    edition: 'standard', themeId: 1, isAnswer: false, cardIndex: c7Idx, clues: init.data.clues
  });
  assert.equal(r.status, 200);
  assert.ok(r.data.card.ops.some(op => op[0] === 'dMaze'));
});

await test('Empty/Location/Answer Box words render cleanly (F02 guard)', async () => {
  const clues = [
    { puzzleId: 1, name: 'Pigpen', location: 'Answer Box', maxLen: 12 },
    { puzzleId: 4, name: 'Morse', location: 'Location Box', maxLen: 12 },
    { puzzleId: 7, name: 'Maze', location: 'Bed', maxLen: 10 }
  ];
  const r = await call('/api/render-deck', 'POST', { edition: 'standard', themeId: 1, isAnswer: true, clues });
  assert.equal(r.status, 200);
  assert.equal(r.data.totalPages, 5);
  const serialized = JSON.stringify(r.data.pages[0]);
  assert.ok(serialized.includes('Answer Box') && serialized.includes('Location Box'));
});

await test('Disallowed origin omits Access-Control-Allow-Origin', async () => {
  const r = await call('/api/health', 'GET', undefined, 'https://evil.example');
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('Access-Control-Allow-Origin'), null);
});

await test('Malformed JSON returns 400 and clues > 32 returns 400', async () => {
  const badReq = new Request('https://api.test/api/map', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Origin': 'https://easter-scavenger-hunt.pages.dev' },
    body: '{bad json'
  });
  const badRes = await handleRequest(badReq, ENV);
  assert.equal(badRes.status, 400);

  const tooMany = Array.from({ length: 33 }, (_, i) => ({ puzzleId: 1, location: 'Chair' }));
  const r = await call('/api/map', 'POST', { clues: tooMany });
  assert.equal(r.status, 400);
});

await test('Concurrent standard and easter editions stay isolated', async () => {
  const stdClues = Array.from({ length: 32 }, (_, i) => ({ puzzleId: i + 1, name: `Clue ${i + 1}`, location: 'Chair', maxLen: 12 }));
  const eastClues = [{ puzzleId: 8, name: 'Word Scramble', location: 'Cabinet', maxLen: 7 }];
  const [stdRes, eastRes] = await Promise.all([
    call('/api/map', 'POST', { edition: 'standard', clues: stdClues }),
    call('/api/map', 'POST', { edition: 'easter', clues: eastClues })
  ]);
  assert.equal(stdRes.status, 200);
  assert.equal(eastRes.status, 200);
  assert.equal(stdRes.data.edition, 'standard');
  assert.equal(eastRes.data.edition, 'easter');
  assert.equal(stdRes.data.clues.length, 32);
  assert.equal(eastRes.data.clues.length, 1);

  // Confirm fixed poems on Clues #8, #17, #21, #27 and no duplicate decoy letters on Clue #23 STOVE
  const c27 = await call('/api/preview-card', 'POST', { edition: 'standard', themeId: 1, isAnswer: false, cardIndex: 26, clues: stdClues });
  assert.ok(JSON.stringify(c27.data.card.ops).includes('Read the riddle on the board below'));
  const c17 = await call('/api/preview-card', 'POST', { edition: 'standard', themeId: 1, isAnswer: false, cardIndex: 16, clues: stdClues });
  assert.ok(!JSON.stringify(c17.data.card.ops).includes('last clue'));
  const c21 = await call('/api/preview-card', 'POST', { edition: 'standard', themeId: 1, isAnswer: false, cardIndex: 20, clues: stdClues });
  assert.ok(!JSON.stringify(c21.data.card.ops).includes('final treat'));
  const c23 = await call('/api/preview-card', 'POST', { edition: 'standard', themeId: 1, isAnswer: true, cardIndex: 0, clues: [{ puzzleId: 23, location: 'STOVE', maxLen: 5 }] });
  const c23Letters = c23.data.card.ops.filter(op => op[0] === 'ft' && op[3] > 600 && /^[A-Z]$/.test(op[1])).map(op => op[1]);
  assert.equal(new Set(c23Letters).size, c23Letters.length);
});

await test('Two long names are never cut short', async () => {
  const init = await call('/api/init?edition=easter');
  const clues = init.data.clues;
  clues[15].location = 'Bathroom Mirror';
  clues[9].location = 'Laundry Basket';
  const r = await call('/api/map', 'POST', { edition: 'easter', clues });
  for (const c of r.data.activeClues) {
    if (!c.isStatic) assert.ok(c.location.replace(/[^a-z]/gi, '').length <= c.maxLen, `${c.location} does not fit puzzle ${c.puzzleId}`);
  }
});

await test('Rate limit returns 429 with CORS, blocks listed IPs, and fails open', async () => {
  const origin = 'https://easter-scavenger-hunt.pages.dev';
  const req = (ip, method = 'GET') => new Request('https://api.test/api/health', { method, headers: { Origin: origin, 'CF-Connecting-IP': ip } });
  const counts = {};
  const env = { ...ENV, BLOCKED_IPS: '192.0.2.9', RATE_LIMITER: { limit: async ({ key }) => ({ success: (counts[key] = (counts[key] || 0) + 1) <= 3 }) } };
  const codes = [];
  let last;
  for (let i = 0; i < 5; i++) { last = await worker.fetch(req('192.0.2.1'), env); codes.push(last.status); }
  assert.deepEqual(codes, [200, 200, 200, 429, 429]);
  assert.equal(last.headers.get('Access-Control-Allow-Origin'), origin);
  assert.equal((await worker.fetch(req('192.0.2.1', 'OPTIONS'), env)).status, 204);
  assert.equal((await worker.fetch(req('192.0.2.2'), env)).status, 200);
  assert.equal((await worker.fetch(req('192.0.2.9'), env)).status, 403);
  assert.equal((await worker.fetch(req('192.0.2.1'), { ...ENV, RATE_LIMITER: { limit: async () => { throw new Error('down'); } } })).status, 200);
});

await test('Bathroom Cabinet (15 letters w/ repeats) fits Easter and upgraded capacities hold', async () => {
  const init = await call('/api/init?edition=easter');
  const clues = init.data.clues;
  clues[0].location = 'Bathroom Cabinet';
  const r = await call('/api/map', 'POST', { edition: 'easter', clues });
  const bc = r.data.activeClues.find(c => c.location === 'Bathroom Cabinet');
  assert.ok(bc && bc.maxLen >= 15, `Bathroom Cabinet failed to map to 15-letter slot: ${JSON.stringify(bc)}`);

  const std = await call('/api/init?edition=standard');
  const byId = Object.fromEntries(std.data.clues.map(c => [c.puzzleId, c.maxLen]));
  assert.equal(byId[1], 15);
  assert.equal(byId[5], 15);
  assert.equal(byId[18], 12);
  assert.equal(byId[19], 12);
});

await test('Damaged clue entries return 400, not 500', async () => {
  for (const path of ['/api/map', '/api/preview-card', '/api/render-deck']) {
    for (const clues of [[null], ['Sofa'], [[]]]) {
      const r = await call(path, 'POST', { edition: 'easter', clues });
      assert.equal(r.status, 400, `${path} ${JSON.stringify(clues)}`);
    }
  }
});

await test('Host Guide negotiates hor format for legacy and v2 clients', async () => {
  const init = await call('/api/init?edition=easter');
  const legacy = await call('/api/render-deck', 'POST', { edition: 'easter', themeId: 2, isAnswer: false, clues: init.data.clues });
  const legacyHors = legacy.data.pages[0].ops.filter(o => o[0] === 'hor');
  assert.equal(legacyHors.length, 2, 'Legacy client must receive 2 separate hor ops');
  assert.equal(legacyHors[0][1].length, 13);
  assert.equal(legacyHors[1][1].length, 12);
  assert.ok(legacyHors[1][1].some(r => r.label === 'GIFT LOCATION-'));

  const v2 = await call('/api/render-deck', 'POST', { edition: 'easter', themeId: 2, isAnswer: false, horVersion: 2, clues: init.data.clues });
  const v2Hors = v2.data.pages[0].ops.filter(o => o[0] === 'hor');
  assert.equal(v2Hors.length, 1, 'v2 client must receive 1 paired hor op');
  assert.equal(v2Hors[0][1].length, 13);
  assert.equal(v2Hors[0][11].length, 12);
});

await test('Easter empty static rows are dropped and removeAll rejects export', async () => {
  const init = await call('/api/init?edition=easter');
  // removeTV (stale isStatic/selectedForHunt sent by older client)
  const tvClues = init.data.clues.map(c => c.location.toUpperCase() === 'TELEVISION' ? { ...c, location: '', isStatic: true, selectedForHunt: true } : c);
  const tvMap = await call('/api/map', 'POST', { edition: 'easter', clues: tvClues });
  assert.equal(tvMap.status, 200);
  assert.equal(tvMap.data.activeClues.length, 23);
  const tvDeck = await call('/api/render-deck', 'POST', { edition: 'easter', themeId: 2, isAnswer: true, horVersion: 2, clues: tvClues });
  assert.equal(tvDeck.status, 200);
  assert.equal(tvDeck.data.totalPages, 25);
  assert.ok(!JSON.stringify(tvDeck.data.pages[0]).includes('Location 4'));

  // removeSix
  const sixSet = new Set(['TELEVISION', 'FRIDGE', 'COUCH', 'DINING TABLE', 'DOOR', 'SINK']);
  const sixClues = init.data.clues.map(c => sixSet.has(c.location.toUpperCase()) ? { ...c, location: '', isStatic: true, selectedForHunt: true } : c);
  const sixMap = await call('/api/map', 'POST', { edition: 'easter', clues: sixClues });
  assert.equal(sixMap.status, 200);
  assert.equal(sixMap.data.activeClues.length, 18);

  // removeAll
  const allEmpty = init.data.clues.map(c => ({ ...c, location: '', isStatic: true, selectedForHunt: true }));
  const emptyDeck = await call('/api/render-deck', 'POST', { edition: 'easter', themeId: 2, isAnswer: false, clues: allEmpty });
  assert.equal(emptyDeck.status, 400);
});

console.log(`\nALL ${passed} BACKEND TESTS PASSED`);

