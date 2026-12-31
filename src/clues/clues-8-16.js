const Path2D = globalThis.RecordedPath2D;
/**
 * Pure Canvas 2D Clue Drawers 8–16 (built cleanly from old/v1/index.html + real Chrome 150 print metrics).
 */
(function (global) {
  'use strict';
  function H() { return global.PureCanvasHelpers; }

  // CLUE 8 (puzzleId 8 -> renderClue11): Word Scramble Puzzle
  async function drawClue8(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, drawClueHeader, cleanLetters, loadImage, drawImgByBox, drawTrackedText, strokeRoundRectInset } = H();
    const poem = ['Unscramble the words and', 'you will get the answer my friend!'];
    drawClueHeader(ctx, clueNum || 8, poem, themeId);

    const cleaned = cleanLetters(spot);
    const targetWord = cleaned ? cleaned.slice(0, 7) : 'SHOWER';
    const chars = targetWord.split('');

    const WORD_BANK = {
      A: { word: 'APRIL', jumble: 'LIRPA' }, B: { word: 'BASKET', jumble: 'TEKSAB' },
      C: { word: 'CHICKS', jumble: 'SKICHC' }, D: { word: 'DAISY', jumble: 'YSIDA' },
      E: { word: 'EASTER', jumble: 'RASEET' }, F: { word: 'FLOWER', jumble: 'REWLOF' },
      G: { word: 'GARDEN', jumble: 'NEDRAG' }, H: { word: 'HONEY', jumble: 'YEOHN' },
      I: { word: 'INSECT', jumble: 'TCESNI' }, J: { word: 'JUMPER', jumble: 'REPMUJ' },
      K: { word: 'KITTEN', jumble: 'NETTIK' }, L: { word: 'LILY', jumble: 'YLIL' },
      M: { word: 'MEADOW', jumble: 'WODAEM' }, N: { word: 'NESTLE', jumble: 'ELTSEN' },
      O: { word: 'ORANGE', jumble: 'RNGAOE' }, P: { word: 'PASTEL', jumble: 'LETSAP' },
      Q: { word: 'QUILT', jumble: 'TLIUQ' }, R: { word: 'RABBIT', jumble: 'TABRIB' },
      S: { word: 'SCHOOL', jumble: 'LOOCSH' }, T: { word: 'TULIPS', jumble: 'SPILUT' },
      U: { word: 'UMBRELLA', jumble: 'ALLERBMU' }, V: { word: 'VIOLET', jumble: 'TELOIV' },
      W: { word: 'WHITE', jumble: 'HIWET' }, X: { word: 'XYLOPHONE', jumble: 'ENOHPOLYX' },
      Y: { word: 'YELLOW', jumble: 'WOLLEY' }, Z: { word: 'ZEBRA', jumble: 'ARBEZ' }
    };

    const items = chars.map(kc => ({ keyChar: kc, ...(WORD_BANK[kc] || { word: kc + 'OTHER', jumble: 'REHTO' + kc }) }));
    const ROW_H = 28, ROW_GAP = 17, KEY_BOX_W = 31, KEY_BOX_PAD_Y = 25, COL_GAP = 50;
    const DASH_W = 21, SLOT_GAP = 10;
    const topY = 215 + 16; // 231px (Chrome 150 verified)

    ctx.__emit(['flexRow', [{
      t: 'c8Tbl',
      items: items.map(it => ({ jumble: it.jumble.toUpperCase(), word: it.word.toUpperCase() })),
      topY, ROW_H, ROW_GAP, KEY_BOX_W, KEY_BOX_PAD_Y, COL_GAP, DASH_W, SLOT_GAP,
      isAnswer, fontFam: FONT_FRANKLIN
    }], CARD_W, 0, topY]);

    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([
        loadImage('assets/graphics/theme1/2.webp'),
        loadImage('assets/graphics/theme1/3.webp')
      ]);
      drawImgByBox(ctx, lImg, { left: -3, bottom: 5, width: 104 });
      drawImgByBox(ctx, rImg, { right: -24, bottom: 16, width: 146, rot: -21, scaleX: -1, origin: 'bottom-center' });
    } else if (themeId === 3) {
      const [lImg, rImg] = await Promise.all([
        loadImage('assets/graphics/theme3/17.webp'),
        loadImage('assets/graphics/theme3/20.webp')
      ]);
      drawImgByBox(ctx, lImg, { left: 1, bottom: 2, width: 99 });
      drawImgByBox(ctx, rImg, { right: 9, bottom: 11, width: 98 });
    }
  }

  // CLUE 9 (puzzleId 9 -> renderClue12): 8x8 Word Search Grid
  async function drawClue9(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, drawImgByBox } = H();
    drawClueHeader(ctx, clueNum || 9, ['Find the hidden word inside the grid', 'to see where the next clue waits for you!'], themeId);

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 8) : 'WARDROBE';
    const chars = target.split('');

    // Deterministic seeded placement & A-Z filler (zero Math.random(), zero leftover reference word)
    const GRID_SIZE = 8;
    const len = chars.length;
    let seed = 2166136261;
    for (let i = 0; i < target.length; i++) {
      seed ^= target.charCodeAt(i);
      seed = Math.imul(seed, 16777619);
    }
    const rand = () => {
      seed = Math.imul(seed ^ (seed >>> 15), seed | 1);
      seed ^= seed + Math.imul(seed ^ (seed >>> 7), seed | 61);
      return ((seed ^ (seed >>> 14)) >>> 0) / 4294967296;
    };

    // Kid-friendly directions: horizontal (→), vertical (↓), diagonal (↘)
    const dirs = [[0, 1], [1, 0], [1, 1]];
    const [dr, dc] = dirs[Math.floor(rand() * dirs.length)];
    const maxR = dr === 0 ? GRID_SIZE - 1 : GRID_SIZE - len;
    const maxC = dc === 0 ? GRID_SIZE - 1 : GRID_SIZE - len;
    const r0 = Math.floor(rand() * (maxR + 1));
    const c0 = Math.floor(rand() * (maxC + 1));

    const targetMap = new Map();
    for (let i = 0; i < len; i++) {
      targetMap.set(`${r0 + i * dr},${c0 + i * dc}`, chars[i]);
    }

    const ALL_DIRS = [[0, 1], [1, 0], [1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1], [-1, 1]];
    const hasExtraOccurrence = (g) => {
      if (len < 2) return false;
      for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
          for (const [rr, cc] of ALL_DIRS) {
            if (r === r0 && c === c0 && rr === dr && cc === dc) continue;
            let ok = true;
            for (let i = 0; i < len; i++) {
              const nr = r + i * rr, nc = c + i * cc;
              if (nr < 0 || nr >= GRID_SIZE || nc < 0 || nc >= GRID_SIZE || g[nr][nc] !== chars[i]) {
                ok = false;
                break;
              }
            }
            if (ok) return true;
          }
        }
      }
      return false;
    };

    const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let grid;
    for (let attempt = 0; attempt < 20; attempt++) {
      grid = Array.from({ length: GRID_SIZE }, (_, r) =>
        Array.from({ length: GRID_SIZE }, (_, c) => {
          const key = `${r},${c}`;
          if (targetMap.has(key)) return targetMap.get(key);
          return ALPHA[Math.floor(rand() * ALPHA.length)];
        })
      );
      if (!hasExtraOccurrence(grid)) break;
    }

    const cellSize = 26, colGap = 9, rowGap = 11;
    const stepX = cellSize + colGap; // 35
    const stepY = cellSize + rowGap; // 37
    const gridW = 8 * cellSize + 7 * colGap; // 271
    const startX = (CARD_W - gridW) / 2; // 104.5 (Chrome 150 verified)
    const startY = 196;

    ctx.save();
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const ch = grid[r][c];
        const isTarget = targetMap.has(`${r},${c}`);
        const cx = startX + c * stepX + cellSize / 2;
        const cy = startY + r * stepY + cellSize / 2;
        if (isAnswer && isTarget) {
          ctx.fillStyle = 'rgba(22, 163, 74, 0.14)';
          ctx.strokeStyle = '#16a34a';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, cellSize / 2 + 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.font = `700 26px ${FONT_ROBOTO}`;
          ctx.fillStyle = '#000000';
        } else {
          ctx.font = `400 26px ${FONT_ROBOTO}`;
          ctx.fillStyle = '#2c1810';
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ch, cx, cy + 1);
      }
    }

    // Answer dashes at y=522 (+6px padding top); hidden ans-char omitted in game mode.
    const dW = 26, dGap = 8, ansY = 522 + 6;
    const totalAnsW = chars.length * dW + Math.max(0, chars.length - 1) * dGap;
    let ax = (CARD_W - totalAnsW) / 2;
    const lineY = ansY + 19 + 2; // 549 in both game and answer modes (no vertical jump!)
    chars.forEach(c => {
      if (isAnswer) {
        ctx.font = `700 19px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(c, ax + dW / 2, lineY - 4);
      }
      ctx.fillStyle = '#2c1810';
      ctx.fillRect(ax, lineY, dW, 2);
      ax += dW + dGap;
    });
    ctx.restore();

    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([
        loadImage('assets/graphics/theme1/26.webp'),
        loadImage('assets/graphics/theme1/25.webp')
      ]);
      drawImgByBox(ctx, lImg, { left: 3, bottom: 1, width: 140 });
      drawImgByBox(ctx, rImg, { right: 5, bottom: -6, width: 102 });
    } else if (themeId === 3) {
      const [lImg, rImg, r2Img] = await Promise.all([
        loadImage('assets/graphics/theme3/12.webp'),
        loadImage('assets/graphics/theme3/8.webp'),
        loadImage('assets/graphics/theme3/8(1).webp')
      ]);
      drawImgByBox(ctx, lImg, { left: 4, bottom: 7, width: 70 });
      drawImgByBox(ctx, rImg, { right: 3, bottom: 11, width: 114 });
      drawImgByBox(ctx, r2Img, { right: 83, bottom: 10, width: 41, rot: 9, origin: 'bottom-center' });
    }
  }

  // CLUE 10 (puzzleId 10 -> renderClue13): Egg Math Cipher
  async function drawClue10(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, drawImgContain, strokeRectInset } = H();
    const poem = (clueNum === 1)
      ? ['Here is your first clue,', 'are you ready to start?', 'I know you can do this', 'because you are really smart']
      : ['Can you solve this puzzle,', 'are you ready to start?', 'I know you can do this', 'because you are really smart'];
    drawClueHeader(ctx, clueNum || 10, poem, themeId, { headerTop: 54 });

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 7) : 'LAUNDRY';
    const { equations, cipherTable } = global.EggMathCipher.generateData(target);
    const eggMap = global.EggMathCipher.getEggMap(themeId);
    const eggImgs = {};
    await Promise.all([1, 2, 3, 4, 5].map(async i => { eggImgs[i] = await loadImage(eggMap[i]); }));

    const isT1 = themeId === 1;
    const isT3 = themeId === 3;
    const isT13 = isT1 || isT3;

    // Section 1: Legend Eggs
    const legTop = isT13 ? 195 : 199;
    const legGap = isT13 ? 30 : 29;
    const legItems = [1, 2, 3, 4, 5].map(i => {
      const img = eggImgs[i];
      const nw = img.naturalWidth || 1, nh = img.naturalHeight || 1;
      if (isT13) {
        const h = (isT3 && (i === 2 || i === 4)) ? 60 : 67;
        return { i, img, w: (h * nw) / nh, h };
      }
      const w = 41;
      return { i, img, w, h: (w * nh) / nw };
    });
    const totalLegW = legItems.reduce((a, b) => a + b.w, 0) + 4 * legGap;
    const maxLegH = Math.max(...legItems.map(it => it.h));
    let lx = (CARD_W - totalLegW) / 2 + (isT13 ? -1 : 0);

    ctx.save();
    legItems.forEach(it => {
      const iy = legTop + (maxLegH - it.h) / 2;
      ctx.drawImage(it.img, lx, iy, it.w, it.h);
      const bx = lx + it.w / 2 + (isT13 ? -1 : 0);
      const by = iy + it.h / 2 + (isT13 ? 19 : 0);
      ctx.fillStyle = 'rgba(85, 95, 85, 0.55)';
      ctx.beginPath(); ctx.arc(bx, by, 11, 0, Math.PI * 2); ctx.fill();
      ctx.font = `600 17px ${FONT_ROBOTO}`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(it.i), bx, by + 0.5);
      lx += it.w + legGap;
    });

    // Section 2: Math Equations (centered inside width 388, shifted -7px)
    const eqTop = 275;
    const eqShiftX = -7;
    const rowH = 38, rowGap = 6;
    const opW = 30, boxWrapML = 11, boxW = 61, boxH = 23;

    equations.forEach((eq, idx) => {
      const ry = eqTop + idx * (rowH + rowGap);
      const cy = ry + rowH / 2;
      const getSlot = (eggNum) => {
        const img = eggImgs[eggNum];
        const nw = img.naturalWidth || 1, nh = img.naturalHeight || 1;
        if (isT1) return { img, slotW: 38, dw: 38, dh: 38, contain: true };
        if (isT3) {
          const dh = (eggNum === 2 || eggNum === 4) ? 34 : 38;
          return { img, slotW: 44, dw: (dh * nw) / nh, dh, contain: false };
        }
        return { img, slotW: 28, dw: 28, dh: (28 * nh) / nw, contain: false };
      };
      const sA = getSlot(eq.eggA), sB = getSlot(eq.eggB), sC = getSlot(eq.eggC);
      const eqRowW = sA.slotW + opW + sB.slotW + opW + sC.slotW + opW + boxWrapML + boxW;
      let ex = (CARD_W - eqRowW) / 2 + eqShiftX;

      const drawSlot = (s) => {
        if (s.contain) drawImgContain(ctx, s.img, ex + s.slotW / 2, cy, s.dw, s.dh);
        else ctx.drawImage(s.img, ex + (s.slotW - s.dw) / 2, cy - s.dh / 2, s.dw, s.dh);
        ex += s.slotW;
      };
      const drawOp = (op) => {
        ctx.font = `900 16px ${FONT_ROBOTO}`;
        ctx.fillStyle = '#3b3a36';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(op, ex + opW / 2, cy + 0.5);
        ex += opW;
      };

      drawSlot(sA); drawOp(eq.op1);
      drawSlot(sB); drawOp(eq.op2);
      drawSlot(sC); drawOp('=');
      ex += boxWrapML;

      // Chrome 150 print snaps 1.8px eq-box border -> 1px
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(ex, cy - boxH / 2, boxW, boxH);
      ctx.strokeStyle = '#222222';
      strokeRectInset(ctx, ex, cy - boxH / 2, boxW, boxH, 1);
      if (isAnswer) {
        ctx.font = `700 15px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(eq.letter), ex + boxW / 2, cy + 0.5);
      }
    });

    // Section 3: Bottom Cipher Lookup Table
    const tblW = 388, tblH = 50;
    const tblX = (CARD_W - tblW) / 2 + 1;
    const tblY = 588;
    const colW = tblW / cipherTable.length;
    const halfH = tblH / 2;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(tblX, tblY, tblW, tblH);
    cipherTable.forEach((item, i) => {
      const cx = tblX + i * colW;
      const isSolved = isAnswer && item.isSolution;
      if (isSolved) {
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(cx, tblY, colW, tblH);
      }
      ctx.fillStyle = isSolved ? '#854d0e' : '#1a1a1a';
      ctx.font = `400 20px ${FONT_FRANKLIN}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(item.num), cx + colW / 2, tblY + halfH / 2 + 0.5);
      ctx.fillText(String(item.letter), cx + colW / 2, tblY + halfH + halfH / 2 + 0.5);
    });
    // Border lines (collapsed 1px print stroke matching Chrome 150)
    ctx.strokeStyle = '#1a1a1a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.rect(tblX + 0.5, tblY + 0.5, tblW - 1, tblH - 1);
    ctx.moveTo(tblX + 0.5, tblY + halfH);
    ctx.lineTo(tblX + tblW - 0.5, tblY + halfH);
    for (let i = 1; i < cipherTable.length; i++) {
      const vx = tblX + i * colW;
      ctx.moveTo(vx, tblY + 0.5);
      ctx.lineTo(vx, tblY + tblH - 0.5);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Helper: draw EggShapeCipher SVG shapes natively on Canvas
  function drawShapeIcon(ctx, shapeType, cx, bottomY, height, fillColor) {
    let vw = 60, vh = 52;
    if (shapeType === 'triangle') { vw = 61; vh = 55; }
    else if (shapeType === 'circle') { vw = 57; vh = 57; }
    else if (shapeType === 'pentagon') { vw = 67; vh = 68; }
    else if (shapeType === 'heart') { vw = 66; vh = 57; }
    else if (shapeType === 'star') { vw = 74; vh = 71; }
    const s = height / vh;
    const w = vw * s;
    const ox = cx - w / 2, oy = bottomY - height;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(s, s);
    ctx.fillStyle = fillColor;
    if (shapeType === 'square') {
      ctx.fillRect(0, 0, 60, 52);
    } else if (shapeType === 'triangle') {
      ctx.beginPath(); ctx.moveTo(30.5, 0); ctx.lineTo(61, 55); ctx.lineTo(0, 55); ctx.closePath(); ctx.fill();
    } else if (shapeType === 'circle') {
      ctx.beginPath(); ctx.arc(28.5, 28.5, 28.5, 0, Math.PI * 2); ctx.fill();
    } else if (shapeType === 'pentagon') {
      ctx.beginPath(); ctx.moveTo(33.5, 0); ctx.lineTo(67, 26); ctx.lineTo(54.5, 68); ctx.lineTo(12.5, 68); ctx.lineTo(0, 26); ctx.closePath(); ctx.fill();
    } else if (shapeType === 'heart') {
      ctx.fill(new Path2D('M 33,12 C 30,5 24,0 16.5,0 C 7.4,0 0,7.4 0,16.5 C 0,27 12,38 33,56.5 C 54,38 66,27 66,16.5 C 66,7.4 58.6,0 49.5,0 C 42,0 36,5 33,12 Z'));
    } else if (shapeType === 'star') {
      const p = new Path2D('M 37,4 L 48.5,25.5 L 70,28.5 L 53.5,43.5 L 59,65.5 L 37,51.5 L 15,65.5 L 20.5,43.5 L 4,28.5 L 25.5,25.5 Z');
      ctx.strokeStyle = fillColor; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.stroke(p); ctx.fill(p);
    }
    ctx.restore();
    return w;
  }

  function getShapeW(shapeType, height) {
    const map = { square: [60, 52], triangle: [61, 55], circle: [57, 57], pentagon: [67, 68], heart: [66, 57], star: [74, 71] };
    const [vw, vh] = map[shapeType] || [60, 52];
    return (vw / vh) * height;
  }

  // CLUE 11 (puzzleId 11 -> renderClue14): Egg Scramble Shape Decoder
  async function drawClue11(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, drawClueHeader, cleanLetters, loadImage, drawTrackedText } = H();
    drawClueHeader(ctx, clueNum || 11, ['Unscramble the words and match the shape,', 'to find your next clue, there’s no escape!'], themeId);

    const cleaned = cleanLetters(spot);
    const defaultTarget = (themeId === 4) ? 'GARAGE' : 'SHOWER';
    const target = cleaned ? cleaned.slice(0, 6) : defaultTarget;
    const { eggs, decoder } = global.EggShapeCipher.generateData(target, themeId);

    let gridTop = 170, gridLeft = 0, rowGap = 45, colGap = 24;
    let itemSizes = [125, 125, 125, 125, 125, 125];
    let itemOffsets = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];
    let textOffsets = Array.from({ length: 6 }, () => ({ x: 0, y: 71 }));
    let slotsOffsets = Array.from({ length: 6 }, () => ({ x: 0, y: 98 }));
    let textFW = 600, slotShapeColor = '#ffffff', decoderShapeColor = 'rgb(203, 203, 203)';

    if (themeId === 3) {
      gridTop = 155; rowGap = 27; colGap = 24;
      itemSizes = [116, 116, 116, 116, 116, 116];
      textOffsets = Array.from({ length: 6 }, () => ({ x: 0, y: 122 }));
      slotsOffsets = Array.from({ length: 6 }, () => ({ x: 0, y: 147 }));
    } else if (themeId === 1) {
      gridTop = 199; gridLeft = -21; rowGap = 8; colGap = 1;
      itemSizes = [126, 122, 122, 130, 140, 122];
      itemOffsets = [{ x: 3, y: 2 }, { x: 26, y: -3 }, { x: 43, y: -5 }, { x: 4, y: -5 }, { x: 20, y: 2 }, { x: 31, y: -6 }];
      textOffsets = [{ x: 1, y: 98 }, { x: 0, y: 105 }, { x: 0, y: 109 }, { x: 7, y: 120 }, { x: 0, y: 103 }, { x: 0, y: 117 }];
      slotsOffsets = [{ x: 0, y: 126 }, { x: 0, y: 134 }, { x: 0, y: 139 }, { x: 7, y: 145 }, { x: 0, y: 129 }, { x: -2, y: 141 }];
      textFW = 400;
      slotShapeColor = 'rgb(162, 88, 72)';
      decoderShapeColor = 'rgb(162, 88, 72)';
    }

    const loadedImgs = await Promise.all(eggs.map(e => loadImage(e.eggImg)));
    const rows = eggs.length <= 3 ? [eggs] : [eggs.slice(0, 3), eggs.slice(3)];
    if (rows.length === 1) gridTop += (themeId === 1) ? 72 : 80;

    ctx.save();
    let curY = gridTop;
    rows.forEach((rowEggs, rIdx) => {
      const cardMetrics = rowEggs.map((egg, cIdx) => {
        const idx = rIdx * 3 + cIdx;
        const img = loadedImgs[idx];
        const w = itemSizes[idx];
        const h = (w * (img.naturalHeight || 1)) / (img.naturalWidth || 1);
        return { egg, img, idx, w, h };
      });
      const rowW = cardMetrics.reduce((a, b) => a + b.w, 0) + Math.max(0, rowEggs.length - 1) * colGap;
      const rowH = Math.max(...cardMetrics.map(m => m.h));
      let rowShiftX = 0;
      if (themeId === 1 && rowEggs.length < 3 && rowEggs.length > 0) {
        rowShiftX = 23 - (itemOffsets[rIdx * 3].x + itemOffsets[rIdx * 3 + rowEggs.length - 1].x) / 2;
      }
      let cx = gridLeft + (CARD_W - rowW) / 2 + rowShiftX;

      cardMetrics.forEach(m => {
        const off = itemOffsets[m.idx], toff = textOffsets[m.idx], soff = slotsOffsets[m.idx];
        const ex = cx + off.x;
        const ey = curY + (rowH - m.h) / 2 + off.y;
        ctx.drawImage(m.img, ex, ey, m.w, m.h);

        // Scrambled word (letter-spacing: 2px)
        const cardCenterX = ex + m.w / 2;
        ctx.font = `${textFW} 15px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#1e293b';
        ctx.textBaseline = 'top';
        drawTrackedText(ctx, m.egg.scrambled, cardCenterX + toff.x, ey + toff.y + 3, 2, 'center');

        // Slots (dashes + shape icon)
        const word = m.egg.word;
        const slotItems = [];
        for (let i = 0; i < word.length; i++) {
          const isShape = i === m.egg.shapeIndex;
          const sh = (m.egg.shape === 'pentagon' || m.egg.shape === 'star') ? 16.5 : 15;
          slotItems.push({ isShape, letter: word[i], w: isShape ? getShapeW(m.egg.shape, sh) : 12, h: sh });
        }
        const totalSlotsW = slotItems.reduce((a, b) => a + b.w, 0) + Math.max(0, slotItems.length - 1) * 2;
        const slotsBottomY = ey + soff.y + Math.max(...slotItems.map(s => s.isShape ? s.h : 4));
        let sx = cardCenterX + soff.x - totalSlotsW / 2;
        slotItems.forEach(s => {
          if (s.isShape) {
            drawShapeIcon(ctx, m.egg.shape, sx + s.w / 2, slotsBottomY, s.h, slotShapeColor);
            if (isAnswer) {
              ctx.font = `700 13px ${FONT_FRANKLIN}`;
              ctx.fillStyle = '#16a34a';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(s.letter, sx + s.w / 2, slotsBottomY - s.h / 2 + 0.5);
            }
          } else {
            ctx.fillStyle = slotShapeColor;
            ctx.fillRect(sx, slotsBottomY - 4, s.w, 2);
            if (isAnswer) {
              ctx.font = `700 13px ${FONT_FRANKLIN}`;
              ctx.fillStyle = '#16a34a';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'bottom';
              ctx.fillText(s.letter, sx + s.w / 2, slotsBottomY - 8);
            }
          }
          sx += s.w + 2;
        });
        cx += m.w + colGap;
      });
      curY += rowH + rowGap;
    });

    // Bottom Shape Decoder Bar (top: 586, align-items: flex-end, gap: 12)
    const decItems = decoder.map(d => {
      const h = d.shape === 'star' ? 31 : (d.shape === 'pentagon' ? 27 : 25);
      return { ...d, h, w: getShapeW(d.shape, h) };
    });
    const maxDecH = Math.max(...decItems.map(d => d.h));
    const totalDecW = decItems.reduce((a, b) => a + b.w, 0) + Math.max(0, decItems.length - 1) * 12;
    let dx = (CARD_W - totalDecW) / 2;
    const decBottomY = 586 + maxDecH;
    decItems.forEach(d => {
      drawShapeIcon(ctx, d.shape, dx + d.w / 2, decBottomY, d.h, decoderShapeColor);
      if (isAnswer) {
        ctx.font = `700 16px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(d.letter, dx + d.w / 2, decBottomY - d.h / 2 + 0.5);
      }
      dx += d.w + 12;
    });
    ctx.restore();
  }

  // CLUE 12 (puzzleId 12 -> renderClue15): Grid Arrow Decoder
  async function drawClue12(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, strokeRoundRectInset } = H();
    drawClueHeader(ctx, clueNum || 12, ['Follow the arrows, they point the way.', 'Your next clue is where they’ll stay!'], themeId);

    let cellBorder, letterColor, goArrowColor, goTextColor, arrowBoxBorder, dashColor;
    if (themeId === 1 || themeId === 3) {
      cellBorder = 'rgb(181, 201, 213)'; letterColor = 'rgb(147, 78, 48)';
      goArrowColor = '#1e293b'; goTextColor = 'rgb(99, 152, 176)';
      arrowBoxBorder = 'rgb(147, 78, 48)'; dashColor = 'rgb(147, 78, 48)';
    } else if (themeId === 2) {
      cellBorder = '#1e293b'; letterColor = 'rgb(109, 173, 183)';
      goArrowColor = '#1e293b'; goTextColor = '#1e293b';
      arrowBoxBorder = '#1e293b'; dashColor = '#334155';
    } else {
      cellBorder = '#c67d53'; letterColor = '#f692d3';
      goArrowColor = '#1e293b'; goTextColor = '#1e293b';
      arrowBoxBorder = '#c67d53'; dashColor = '#334155';
    }

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 11) : 'DININGTABLE';
    const steps = global.GridArrowCipher.generateSteps(target);

    const solutionCells = new Set();
    let sr = 0, sc = -1;
    steps.forEach(st => {
      st.arrows.forEach(dir => {
        if (dir === 'right') sc++; else if (dir === 'left') sc--;
        else if (dir === 'down') sr++; else if (dir === 'up') sr--;
      });
      solutionCells.add(`${sr},${sc}`);
    });

    const cellS = 38, colGap = 9, rowGap = 6;
    const gridW = 6 * cellS + 5 * colGap; // 273
    const gridLeft = CARD_W / 2 + 16 - gridW / 2; // 119.5 (Chrome 150 verified)
    const gridTop = 168;

    ctx.save();
    // GO indicator: left=-70 relative to gridLeft => 49.5, top=168+9=177
    const goX = gridLeft - 70, goY = gridTop + 9;
    const l = 59, th = 18, svgH = 22, cy = goY + svgH / 2, tw = 19;
    ctx.strokeStyle = goArrowColor; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(goX, cy); ctx.lineTo(goX + l - tw + 1, cy); ctx.stroke();
    ctx.fillStyle = goArrowColor;
    ctx.beginPath(); ctx.moveTo(goX + l - tw, cy - th / 2); ctx.lineTo(goX + l, cy); ctx.lineTo(goX + l - tw, cy + th / 2); ctx.closePath(); ctx.fill();

    ctx.font = `400 20px ${FONT_ROBOTO}`;
    ctx.fillStyle = goTextColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('GO', goX + l / 2 - 7, goY + svgH - 7);

    // 5x6 letter grid (border: 2px Chrome 150 verified)
    global.GridArrowCipher.gridLetters.forEach((row, rIdx) => {
      row.forEach((ch, cIdx) => {
        const cx = gridLeft + cIdx * (cellS + colGap);
        const ry = gridTop + rIdx * (cellS + rowGap);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillRect(cx, ry, cellS, cellS);
        ctx.strokeStyle = cellBorder;
        strokeRoundRectInset(ctx, cx, ry, cellS, cellS, 4, 2);
        const isSol = isAnswer && solutionCells.has(`${rIdx},${cIdx}`);
        ctx.font = `400 21px ${FONT_FRANKLIN}`;
        ctx.fillStyle = isSol ? '#000000' : letterColor;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ch, cx + cellS / 2, ry + cellS / 2 + 0.5);
      });
    });

    // Arrow nav rows (centered at CARD_W/2 + 8, top=395)
    const dashW = 56, dashMR = 10, boxW = 20, boxH = 17, boxGap = 5, navRowGap = 4;
    const maxNavW = Math.max(...steps.map(st => dashW + dashMR + st.arrows.length * boxW + Math.max(0, st.arrows.length - 1) * boxGap));
    const navLeft = CARD_W / 2 + 8 - maxNavW / 2;
    const navTop = 395;

    const drawMiniArrow = (dir, ax, ay) => {
      const s = 18 / 24, ox = ax + (boxW - 18) / 2, oy = ay + (boxH - 18) / 2;
      ctx.save(); ctx.translate(ox, oy); ctx.scale(s, s);
      ctx.strokeStyle = '#1e293b'; ctx.fillStyle = '#1e293b'; ctx.lineWidth = 0.5; ctx.lineCap = 'round';
      ctx.beginPath();
      if (dir === 'right') {
        ctx.moveTo(3, 12); ctx.lineTo(16, 12); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(15, 9); ctx.lineTo(22, 12); ctx.lineTo(15, 15); ctx.closePath(); ctx.fill();
      } else if (dir === 'left') {
        ctx.moveTo(21, 12); ctx.lineTo(8, 12); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(9, 9); ctx.lineTo(2, 12); ctx.lineTo(9, 15); ctx.closePath(); ctx.fill();
      } else if (dir === 'up') {
        ctx.moveTo(12, 21); ctx.lineTo(12, 8); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(9, 9); ctx.lineTo(12, 2); ctx.lineTo(15, 9); ctx.closePath(); ctx.fill();
      } else if (dir === 'down') {
        ctx.moveTo(12, 3); ctx.lineTo(12, 16); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(9, 15); ctx.lineTo(12, 22); ctx.lineTo(15, 15); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    };

    steps.forEach((st, rIdx) => {
      const ry = navTop + rIdx * (boxH + navRowGap);
      ctx.fillStyle = dashColor;
      ctx.fillRect(navLeft, ry + boxH - 1.5, dashW, 1.5);
      if (isAnswer) {
        ctx.font = `700 14px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(st.letter, navLeft + dashW / 2, ry + boxH - 5.5);
      }
      let ax = navLeft + dashW + dashMR;
      st.arrows.forEach(dir => {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillRect(ax, ry, boxW, boxH);
        ctx.strokeStyle = arrowBoxBorder;
        // Chrome 150 print snaps 1.9px arrow-box border -> 1px
        strokeRoundRectInset(ctx, ax, ry, boxW, boxH, 2, 1);
        drawMiniArrow(dir, ax, ry);
        ax += boxW + boxGap;
      });
    });
    ctx.restore();
  }

  // CLUE 13 (puzzleId 13 -> renderSecretEgg): Secret Egg Decoder
  async function drawClue13(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, drawClueHeader, cleanLetters, loadImage, drawImgContain } = H();
    drawClueHeader(ctx, clueNum || 13, ['Decode the picture, solve what you see,', 'your next clue’s where the answers will be!'], themeId);

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 8) : 'LIGHT';
    const wordRows = global.SecretEggCipher.getWordRows(target);
    const isRowsEqual = wordRows.length === 2 && wordRows[0].length === wordRows[1].length;

    const neededSrcs = new Set();
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(l => {
      const s = global.SecretEggCipher.getEggSrc(l, themeId);
      if (s) neededSrcs.add(s);
    });
    const imgMap = {};
    await Promise.all([...neededSrcs].map(async s => { imgMap[s] = await loadImage(s); }));

    const slotsY = 185, slotsGap = 46, dashW = 70, eggH = 59, eggOffY = 4, gapR1 = 30, gapR2 = 42;
    ctx.save();
    wordRows.forEach((rowLetters, rIdx) => {
      const gap = (rIdx === 0 || isRowsEqual) ? gapR1 : gapR2;
      const totalW = rowLetters.length * dashW + Math.max(0, rowLetters.length - 1) * gap;
      let sx = (CARD_W - totalW) / 2;
      const ry = slotsY + rIdx * (2 + eggOffY + eggH + slotsGap);
      rowLetters.forEach(letter => {
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(sx, ry, dashW, 2);
        if (isAnswer) {
          ctx.font = `700 22px ${FONT_FRANKLIN}`;
          ctx.fillStyle = '#16a34a';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(letter, sx + dashW / 2, ry - 4);
        }
        const src = global.SecretEggCipher.getEggSrc(letter, themeId);
        const img = imgMap[src];
        if (img) {
          const nw = img.naturalWidth || 1, nh = img.naturalHeight || 1;
          const dw = (eggH * nw) / nh;
          ctx.drawImage(img, sx + (dashW - dw) / 2, ry + 2 + eggOffY, dw, eggH);
        }
        sx += dashW + gap;
      });
    });

    // Alphabet Decoder Table (top=394, cellW=38.6, cellHalfH=31.5, gap=12, border=1.8 -> check Chrome print)
    const decoderY = 394, cellW = 38.6, cellH = 31.5, tGap = 12, tableEggMaxH = 27;
    const maxTblW = 10 * cellW;
    const startTblX = (CARD_W - maxTblW) / 2;
    let ty = decoderY;

    global.SecretEggCipher.decoderRows.forEach(rowLetters => {
      const tw = rowLetters.length * cellW;
      const th = 64;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fillRect(startTblX, ty, tw, th);
      rowLetters.forEach((letter, ci) => {
        const cx = startTblX + ci * cellW;
        const src = global.SecretEggCipher.getEggSrc(letter, themeId);
        const img = imgMap[src];
        if (img) drawImgContain(ctx, img, cx + cellW / 2, ty + 0.5 + cellH / 2, cellW * 0.9, tableEggMaxH);
        ctx.font = `400 18px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#1e293b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(letter, cx + cellW / 2, ty + 0.5 + cellH + cellH / 2 + 0.5);
      });
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 1; // Chrome 150 print snaps 1.8px -> 1px
      ctx.beginPath();
      ctx.rect(startTblX + 0.5, ty + 0.5, tw - 1, th - 1);
      ctx.moveTo(startTblX + 0.5, ty + 0.5 + cellH); ctx.lineTo(startTblX + tw - 0.5, ty + 0.5 + cellH);
      for (let i = 1; i < rowLetters.length; i++) {
        const vx = startTblX + i * cellW;
        ctx.moveTo(vx, ty + 0.5); ctx.lineTo(vx, ty + th - 0.5);
      }
      ctx.stroke();
      ty += th + tGap;
    });
    ctx.restore();
  }

  // CLUE 14 (puzzleId 14 -> renderClue17): Mirrored Letter Grid
  async function drawClue14(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, drawClueHeader, cleanLetters, loadImage, drawImgByBox } = H();
    const poem = themeId === 2
      ? ['Hold the clue up to a mirror’s view,', 'the red letters will guide you through!']
      : ['Hold the clue up to a mirror’s view,', 'the pink letters will guide you through!'];
    drawClueHeader(ctx, clueNum || 14, poem, themeId);

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 10) : 'FRIDGE';
    const grid = global.MirrorGridCipher.generateMirrorGrid(target, 'auto', themeId);
    const colorMap = global.MirrorGridCipher.getColorMap(themeId);

    const rowGap = 44.5, colGap = 34.5, fs = 50, gridTop = 203;
    ctx.save();
    ctx.font = `600 ${fs}px ${FONT_FRANKLIN}`;
    // Match exact flex-row centering using measured widths
    grid.forEach((row, rIdx) => {
      const cy = gridTop + rIdx * (fs + rowGap) + fs / 2;
      const items = row.map(cell => ({
        t: 'mirrorChar',
        ch: cell.char,
        col: cell.color || colorMap[cell.colorKey] || colorMap.colorPink,
        font: `600 ${fs}px ${FONT_FRANKLIN}`
      }));
      ctx.__emit(['flexRow', items, CARD_W, colGap, cy]);
    });

    const letters = target.split('');
    const dW = letters.length > 8 ? 28 : (letters.length > 7 ? 34 : (letters.length > 6 ? 38 : 42));
    const dGap = letters.length > 8 ? 9 : (letters.length > 7 ? 12 : (letters.length > 6 ? 14 : 18));
    const solFs = letters.length > 8 ? 20 : (letters.length > 6 ? 22 : 24);
    const totalDW = letters.length * dW + Math.max(0, letters.length - 1) * dGap;
    let ax = (CARD_W - totalDW) / 2;
    const dashY = 588;
    letters.forEach(ltr => {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(ax, dashY, dW, 2);
      if (isAnswer) {
        ctx.font = `700 ${solFs}px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ltr, ax + dW / 2, dashY - 4);
      }
      ax += dW + dGap;
    });
    ctx.restore();

    // Long answers use the full card width, so shrink the corner pictures to keep them off the writing lines.
    const smallArt = letters.length > 5;
    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme1/3.webp'), loadImage('assets/graphics/theme1/10.webp')]);
      drawImgByBox(ctx, lImg, { left: smallArt ? -8 : -16, bottom: 8, width: smallArt ? 96 : 144 });
      drawImgByBox(ctx, rImg, { right: 3, bottom: 12, width: smallArt ? 52 : 84 });
    } else if (themeId === 3) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme3/15.webp'), loadImage('assets/graphics/theme3/9.webp')]);
      drawImgByBox(ctx, lImg, { left: 1, bottom: 2, width: smallArt ? 100 : 137 });
      drawImgByBox(ctx, rImg, { right: 9, bottom: 4, width: smallArt ? 40 : 60 });
    }
  }

  // CLUE 15 (puzzleId 15 -> renderClue18): Clock Cipher
  async function drawClue15(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, drawImgByBox } = H();
    drawClueHeader(ctx, clueNum || 15, ['Can you tell the time on the clock?', 'Find your next clue where hands tick-tock?'], themeId);

    const cleaned = cleanLetters(spot);
    const defaultWord = (themeId === 1 || themeId === 2) ? 'SINK' : 'CHAIR';
    const target = cleaned ? cleaned.slice(0, 5) : defaultWord;
    const letters = target.split('');
    const { tableData, letterToHour } = global.ClockCipher.getTableForWord(target);

    let folder = 'assets/graphics/clue15/design1', ratio = 1350 / 1840;
    if (themeId === 3) { folder = 'assets/graphics/clue15/design3'; ratio = 556 / 691; }
    else if (themeId === 2 || themeId === 4) { folder = 'assets/graphics/clue15/design2'; ratio = 757 / 958; }
    const hourToImg = global.ClockCipher.hourToClockImg || { 9: 1, 12: 2, 7: 3, 3: 4, 8: 5 };

    const is4 = letters.length <= 4;
    const clockH = is4 ? 111.5 : 93;
    const clockW = clockH * ratio;
    const eggsGap = is4 ? 14 : 9;
    const eggsTop = is4 ? 199 : 209.5;
    const totalW = letters.length * clockW + Math.max(0, letters.length - 1) * eggsGap;
    const startX = (CARD_W - totalW) / 2;

    const clockImgs = await Promise.all(letters.map((ltr, i) => {
      const hr = letterToHour[ltr] || global.ClockCipher.getHourForLetter(ltr, target);
      const imgNum = hourToImg[hr] || ((i % 5) + 1);
      return loadImage(`${folder}/${imgNum}.webp`);
    }));

    ctx.save();
    clockImgs.forEach((img, i) => {
      H().drawImgContain(ctx, img, startX + i * (clockW + eggsGap) + clockW / 2, eggsTop + clockH / 2, clockW, clockH);
    });

    // Dashes row at y=396.5
    const dashY = 396.5;
    letters.forEach((ltr, i) => {
      const dx = startX + i * (clockW + eggsGap);
      ctx.fillStyle = '#000000';
      ctx.fillRect(dx, dashY, clockW, 1.8);
      if (isAnswer) {
        ctx.font = `700 22px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ltr, dx + clockW / 2, dashY - 4);
      }
    });

    // Decoder tables at y=442, w=282, h=68 (bw=2 border-collapse => td 33px), gap=9.5
    const tblW = 282, tblX = (CARD_W - tblW) / 2, rowH = 33, tblGap = 9.5;
    let ty = 442;
    ['block1', 'block2'].forEach(k => {
      const b = tableData[k];
      const tblH = rowH * 2 + 2;
      const cw = (tblW - 2) / b.numbers.length;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(tblX, ty, tblW, tblH);
      ctx.font = `700 24px ${FONT_ROBOTO}`;
      ctx.fillStyle = '#1e293b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      b.numbers.forEach((n, ci) => ctx.fillText(String(n), tblX + 1 + ci * cw + cw / 2, ty + 1 + rowH / 2 + 1));
      b.letters.forEach((l, ci) => ctx.fillText(String(l), tblX + 1 + ci * cw + cw / 2, ty + 1 + rowH + rowH / 2 + 1));
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.rect(tblX + 1, ty + 1, tblW - 2, tblH - 2);
      ctx.moveTo(tblX + 1, ty + 1 + rowH); ctx.lineTo(tblX + tblW - 1, ty + 1 + rowH);
      for (let i = 1; i < b.numbers.length; i++) {
        const vx = tblX + 1 + i * cw;
        ctx.moveTo(vx, ty + 1); ctx.lineTo(vx, ty + tblH - 1);
      }
      ctx.stroke();
      ty += tblH + tblGap;
    });
    ctx.restore();

    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme1/4.webp'), loadImage('assets/graphics/theme1/9.webp')]);
      drawImgByBox(ctx, lImg, { left: -5, bottom: 7, width: 119 });
      drawImgByBox(ctx, rImg, { right: -9, bottom: -6, width: 101, scaleX: -1 });
    } else if (themeId === 3) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme3/13.webp'), loadImage('assets/graphics/theme3/11.webp')]);
      drawImgByBox(ctx, lImg, { left: -3, bottom: 9, width: 123, rot: 9 });
      drawImgByBox(ctx, rImg, { right: 10, bottom: 5, width: 76 });
    }
  }

  // CLUE 16 (puzzleId 16 -> renderClue16): Candy Christmas Strip Puzzle (offscreen 1800x1800 canvas for >=300 PPI on A4)
  async function drawClue16(ctx, spot, isAnswer, themeId, clueNum) {
    const { FONT_CANDY, drawClueHeader, cleanLetters, loadImage, drawTrackedText } = H();
    drawClueHeader(ctx, clueNum || 16, ['Cut out pieces, fit them in place,', 'solve the puzzle to continue the race!'], themeId);

    const cleaned = cleanLetters(spot);
    const word = (cleaned ? cleaned.slice(0, 6) : 'PILLOW').toUpperCase();
    const puzzleSize = 321, count = 10, dashWidth = 1.4, dashLen = 5.5, dashGap = 3.5, dashColor = '#1a2e2b', stripScale = 0.76;
    const SUB = 1800, k = SUB / 1000;
    let fontColor = 'rgb(206, 138, 109)', imagePath = 'assets/graphics/clue16/clue16_design1.webp';
    if (themeId === 2) { fontColor = 'rgb(88, 88, 88)'; imagePath = 'assets/graphics/clue16/clue16_design2.webp'; }
    else if (themeId === 4) { fontColor = '#66b8ae'; imagePath = 'assets/graphics/clue16/clue16_design4.webp'; }

    const bgImg = await loadImage(imagePath);
    const art = ctx.__createSubCanvas(SUB, SUB);
    try {
      const actx = art.getContext('2d');
      actx.fillStyle = '#ffffff';
      actx.fillRect(0, 0, SUB, SUB);
      actx.drawImage(bgImg, 0, 0, SUB, SUB);
      actx.fillStyle = fontColor;
      actx.font = `400 ${316 * k}px ${FONT_CANDY}`;
      actx.textBaseline = 'middle';
      drawTrackedText(actx, word, 499 * k, 500 * k, 12 * k, 'center', 1620);

      ctx.save();
      if (isAnswer) {
        const sx = 240 - puzzleSize / 2, sy = 237;
        ctx.drawImage(art, 0, 0, SUB, SUB, sx, sy, puzzleSize, puzzleSize);
        ctx.strokeStyle = dashColor; ctx.lineWidth = dashWidth; ctx.lineCap = 'butt';
        ctx.setLineDash([dashLen, dashGap]);
        ctx.beginPath();
        const sliceW = puzzleSize / count;
        for (let k = 1; k < count; k++) {
          ctx.moveTo(sx + k * sliceW, sy);
          ctx.lineTo(sx + k * sliceW, sy + puzzleSize);
        }
        ctx.rect(sx + dashWidth / 2, sy + dashWidth / 2, puzzleSize - dashWidth, puzzleSize - dashWidth);
        ctx.stroke();
        ctx.setLineDash([]);
      } else {
        const strips = [
          { slice: 2, cx: 174, cy: 209, angle: 73 }, { slice: 7, cx: 300, cy: 250, angle: 93 },
          { slice: 0, cx: 76, cy: 395, angle: 10 }, { slice: 3, cx: 233, cy: 295, angle: 85 },
          { slice: 6, cx: 312, cy: 333, angle: 84.5 }, { slice: 4, cx: 242, cy: 386, angle: 77 },
          { slice: 5, cx: 238, cy: 450, angle: 88 }, { slice: 8, cx: 326, cy: 507, angle: 103 },
          { slice: 1, cx: 176, cy: 538, angle: 91 }, { slice: 9, cx: 284, cy: 581, angle: 79 }
        ];
        const stripW = (puzzleSize / count) * stripScale;
        const stripH = puzzleSize * stripScale;
        const sliceW = SUB / count;
        strips.forEach(s => {
          ctx.save();
          ctx.translate(s.cx, s.cy);
          ctx.rotate((s.angle * Math.PI) / 180);
          ctx.drawImage(art, s.slice * sliceW, 0, sliceW, SUB, -stripW / 2, -stripH / 2, stripW, stripH);
          ctx.strokeStyle = dashColor; ctx.lineWidth = dashWidth; ctx.lineCap = 'butt';
          ctx.setLineDash([dashLen, dashGap]);
          ctx.strokeRect(-stripW / 2 + dashWidth / 2, -stripH / 2 + dashWidth / 2, stripW - dashWidth, stripH - dashWidth);
          ctx.setLineDash([]);
          ctx.restore();
        });
      }
      ctx.restore();
    } finally {
      if (global.DirectPdfEngine && typeof global.DirectPdfEngine.releaseCanvas === 'function') {
        global.DirectPdfEngine.releaseCanvas(art);
      }
    }
  }

  global.PureCanvasClues = Object.assign(global.PureCanvasClues || {}, {
    8: drawClue8, 9: drawClue9, 10: drawClue10, 11: drawClue11, 12: drawClue12,
    13: drawClue13, 14: drawClue14, 15: drawClue15, 16: drawClue16
  });
})(typeof window !== 'undefined' ? window : globalThis);
