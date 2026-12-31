const Path2D = globalThis.RecordedPath2D;
/**
 * Pure Canvas 2D Clue Drawers 17–24 (built cleanly from old/v1/index.html + real Chrome 150 print metrics).
 */
(function (global) {
  'use strict';
  function H() { return global.PureCanvasHelpers; }

  // CLUE 17 (puzzleId 17 -> renderClue20): Braille Code
  async function drawClue17(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, drawClueHeader, cleanLetters } = H();
    drawClueHeader(ctx, clueNum || 17, ['Match these dots to decode the clue,', 'and find where the next one waits for you!'], themeId);

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 10) : 'CUPBOARD';
    const numLetters = target.length;

    const maxAvailW = 365;
    let effDashW = 43.5, effDashGap = 8.5;
    const natTotalW = numLetters * effDashW + (numLetters - 1) * effDashGap;
    let sc = 1.0;
    if (natTotalW > maxAvailW) {
      sc = maxAvailW / natTotalW;
      effDashW = Math.max(16, effDashW * sc);
      effDashGap = Math.max(3, effDashGap * sc);
    }
    const effDotS = Math.max(5, 11 * Math.min(1, sc));
    const effDotGX = Math.max(2, 7 * Math.min(1, sc));
    const effDotGY = Math.max(1.5, 3.5 * Math.min(1, sc));
    const effSolFs = Math.max(12, 22 * Math.min(1, sc));

    const isT13 = themeId === 1 || themeId === 3;
    const dotColor = isT13 ? 'rgb(165, 93, 80)' : '#000000';
    const letterColor = isT13 ? 'rgb(106, 33, 23)' : '#1e293b';

    const drawMatrix = (dots, centerX, topY, dotS, gx, gy) => {
      const matW = dotS * 2 + gx;
      const sx = centerX - matW / 2;
      for (let i = 0; i < 6; i++) {
        const col = i % 2, row = Math.floor(i / 2);
        const cx = sx + col * (dotS + gx) + dotS / 2;
        const cy = topY + row * (dotS + gy) + dotS / 2;
        const filled = !!dots[i];
        ctx.beginPath();
        // Chrome 150 print snaps 1.5px braille-dot border -> 1px
        ctx.arc(cx, cy, (dotS - 1) / 2, 0, Math.PI * 2);
        ctx.fillStyle = filled ? dotColor : '#ffffff';
        ctx.fill();
        ctx.strokeStyle = dotColor;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    ctx.save();
    const totalTopW = numLetters * (effDashW + effDashGap);
    let sx = (CARD_W - totalTopW) / 2;
    const topY = 189.5;
    for (let i = 0; i < numLetters; i++) {
      const ltr = target[i];
      const dots = global.BrailleCipher.code[ltr] || [0, 0, 0, 0, 0, 0];
      const midX = sx + effDashGap / 2 + effDashW / 2;
      if (isAnswer) {
        ctx.font = `700 ${effSolFs}px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ltr, midX, topY - 4);
      }
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(sx + effDashGap / 2, topY, effDashW, 2);
      drawMatrix(dots, midX, topY + 2 + 10, effDotS, effDotGX, effDotGY);
      sx += effDashW + effDashGap;
    }

    // Decoder Table (top=270, width=390, 6 cols, row-gap=13, col-gap=12)
    const decW = 390, decX = (CARD_W - decW) / 2, decY = 270;
    const colGap = 12, rowGap = 13;
    const colW = (decW - 5 * colGap) / 6;
    const cellH = 18 + 4 + (3 * 10 + 2 * 3); // 58px
    const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    alpha.forEach((ltr, idx) => {
      const r = Math.floor(idx / 6), c = idx % 6;
      const cx = decX + c * (colW + colGap) + colW / 2;
      const cy = decY + r * (cellH + rowGap);
      ctx.font = `700 18px ${FONT_FRANKLIN}`;
      ctx.fillStyle = letterColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(ltr, cx, cy);
      drawMatrix(global.BrailleCipher.code[ltr] || [0, 0, 0, 0, 0, 0], cx, cy + 18 + 4, 10, 6.5, 3);
    });
    ctx.restore();
  }

  // CLUE 18 (puzzleId 18 -> renderClue21): Hue Match Grid
  async function drawClue18(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, drawImgByBox, drawImgContain, strokeRectInset } = H();
    drawClueHeader(ctx, clueNum || 18, ['Here is your next clue.', 'Match the numbers with each hue!'], themeId);

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 12) : 'COUCH';
    const HUE_GRID = [
      ['A', 'Y', 'U', 'P', 'T', 'R', 'G', 'B', 'J'],
      ['O', 'M', 'V', 'S', 'O', 'E', 'N', 'A', 'I'],
      ['N', 'D', 'L', 'F', 'E', 'Y', 'T', 'C', 'X'],
      ['U', 'H', 'T', 'D', 'R', 'A', 'P', 'I', 'K'],
      ['G', 'R', 'Y', 'D', 'Q', 'S', 'E', 'A', 'B'],
      ['B', 'N', 'C', 'X', 'I', 'Z', 'O', 'E', 'M'],
      ['A', 'M', 'U', 'E', 'T', 'I', 'G', 'H', 'J'],
      ['B', 'X', 'O', 'P', 'C', 'L', 'S', 'D', 'W']
    ];
    const C1 = { 1: '#d76261', 2: '#46a6bb', 3: '#dca859', 4: '#4eae74', 5: '#d55d87', 6: '#a35d98', 7: '#9fc166', 8: '#3a83b0' };
    const C2 = { 1: 'rgb(220,120,110)', 2: 'rgb(133,173,201)', 3: 'rgb(202,194,131)', 4: 'rgb(153,151,159)', 5: 'rgb(226,132,166)', 6: 'rgb(186,174,214)', 7: 'rgb(186,224,163)', 8: 'rgb(181,138,171)' };
    const activeColors = (themeId === 2 || themeId === 4) ? C2 : C1;

    const used = [], encoded = [];
    for (let i = 0; i < target.length; i++) {
      const ch = target[i];
      if (target === 'COUCH') {
        encoded.push({ char: ch, ...[{ row: 6, col: 3 }, { row: 2, col: 5 }, { row: 4, col: 1 }, { row: 8, col: 5 }, { row: 7, col: 8 }][i] });
        continue;
      }
      const occ = [];
      for (let r = 0; r < 8; r++) for (let c = 0; c < 9; c++) if (HUE_GRID[r][c] === ch) occ.push({ row: r + 1, col: c + 1 });
      if (!occ.length) { encoded.push({ char: ch, row: 1, col: 1 }); continue; }
      const pick = occ.find(o => !used.some(u => u.row === o.row && u.col === o.col)) || occ[0];
      used.push(pick); encoded.push({ char: ch, ...pick });
    }

    const gW = 343, gH = 273, gLeft = CARD_W / 2 + 19 - gW / 2, gTop = 228; // 87.5, 228
    const bw = 2; // Chrome 150 print snaps 2.5px -> 2px
    const cellW = (gW - bw * 2) / 9;
    const cellH = (gH - bw * 2) / 8;

    // Left egg strip
    if (themeId === 2 || themeId === 4) {
      const eggFiles = ['38.webp', '48.webp', '41.webp', 'E11.webp', 'E7.webp', '39.webp', '42.webp', '49.webp'];
      const imgs = await Promise.all(eggFiles.map(f => loadImage(`assets/theme 2/eggs/${f}`)));
      const colRight = gLeft - 3.6, colW = 29.5, colTop = gTop - 12.6, colH = 296;
      ctx.save();
      ctx.translate(colRight, colTop + colH / 2);
      ctx.scale(0.94, 0.9);
      const rh = colH / 8;
      imgs.forEach((img, r) => drawImgContain(ctx, img, -colW / 2, -colH / 2 + r * rh + rh / 2, colW * 0.92, rh * 0.92));
      ctx.restore();
    } else {
      const stripImg = await loadImage('assets/graphics/clue18.webp');
      const sw = 72 * 0.84, sh = 296 * 0.96;
      const sRight = gLeft + 13.7;
      const sCy = gTop - 14.8 + 296 / 2;
      ctx.drawImage(stripImg, sRight - sw, sCy - sh / 2, sw, sh);
    }

    ctx.save();
    // Top column headers 1..9
    ctx.font = `700 17px ${FONT_FRANKLIN}`;
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    for (let c = 0; c < 9; c++) ctx.fillText(String(c + 1), gLeft + c * (gW / 9) + gW / 18, gTop - 7);

    // Table background + dashed lines + outer border
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(gLeft, gTop, gW, gH);
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 2]);
    ctx.beginPath();
    for (let c = 1; c < 9; c++) {
      const vx = gLeft + bw + c * cellW;
      ctx.moveTo(vx, gTop + bw); ctx.lineTo(vx, gTop + gH - bw);
    }
    for (let r = 1; r < 8; r++) {
      const hy = gTop + bw + r * cellH;
      ctx.moveTo(gLeft + bw, hy); ctx.lineTo(gLeft + gW - bw, hy);
    }
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#1e293b';
    strokeRectInset(ctx, gLeft, gTop, gW, gH, bw);

    ctx.font = `600 20px ${FONT_ROBOTO}`;
    ctx.fillStyle = 'rgb(106, 65, 55)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 9; c++) {
        ctx.fillText(HUE_GRID[r][c], gLeft + bw + c * cellW + cellW / 2, gTop + bw + r * cellH + cellH / 2 + 0.5);
      }
    }

    // Answer slots: single row at y=588 for <=6 letters; balanced 2 rows (growing upward, reading top->bottom) for 7-12 letters
    let rows;
    if (encoded.length <= 6) {
      rows = [encoded];
    } else {
      const rawWords = String(spot || '').trim().toUpperCase().replace(/[^A-Z ]/g, '').split(/\s+/).filter(Boolean);
      let splitAt = Math.ceil(encoded.length / 2);
      if (rawWords.length >= 2) {
        let acc = 0;
        for (let i = 0; i < rawWords.length - 1; i++) {
          acc += rawWords[i].length;
          if (acc <= 6 && encoded.length - acc <= 6) { splitAt = acc; break; }
        }
      }
      rows = [encoded.slice(0, splitAt), encoded.slice(splitAt)];
    }
    const twoRows = rows.length === 2;
    const baseDW = twoRows ? 36 : 38;
    const baseDG = twoRows ? 7 : 7;
    const rowYList = twoRows ? [540, 602] : [588];
    rows.forEach((rowItems, rIdx) => {
      let effDW = baseDW, effDG = baseDG;
      const natW = rowItems.length * effDW + Math.max(0, rowItems.length - 1) * effDG;
      const sc = natW > 270 ? 270 / natW : 1;
      effDW = Math.max(16, effDW * sc);
      effDG = Math.max(3, effDG * sc);
      const numFs = twoRows ? Math.max(12, 20 * sc) : Math.max(12, 23 * sc);
      const solFs = twoRows ? Math.max(12, 19 * sc) : Math.max(12, 22 * sc);
      const totalAnsW = rowItems.length * (effDW + effDG);
      let ax = CARD_W / 2 + 5.5 - totalAnsW / 2;
      const dashY = rowYList[rIdx];
      rowItems.forEach(it => {
        const midX = ax + effDG / 2 + effDW / 2;
        if (isAnswer) {
          ctx.font = `700 ${solFs}px ${FONT_FRANKLIN}`;
          ctx.fillStyle = '#16a34a';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(it.char, midX, dashY - 4);
        }
        ctx.fillStyle = '#5a3825';
        ctx.fillRect(ax + effDG / 2, dashY, effDW, 2.5);
        ctx.font = `800 ${numFs}px ${FONT_FRANKLIN}`;
        ctx.fillStyle = activeColors[it.row] || '#1e293b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(String(it.col), midX, dashY + 4.5);
        ax += effDW + effDG;
      });
    });
    ctx.restore();

    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme1/3.webp'), loadImage('assets/graphics/theme1/10.webp')]);
      drawImgByBox(ctx, lImg, { left: -16, bottom: 8, width: 144 });
      drawImgByBox(ctx, rImg, { right: 3, bottom: 12, width: 84 });
    } else if (themeId === 3) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme3/15.webp'), loadImage('assets/graphics/theme3/9.webp')]);
      drawImgByBox(ctx, lImg, { left: 1, bottom: 2, width: 137 });
      drawImgByBox(ctx, rImg, { right: 9, bottom: 4, width: 60 });
    }
  }

  // CLUE 19 (puzzleId 19 -> renderClue19_Keypad): Phone Keypad Tap Code
  async function drawClue19(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, drawTrackedText } = H();
    drawClueHeader(ctx, clueNum || 19, [
      'Use your keypad, nice and neat,',
      'the count of taps will spell the beat.',
      'Decode the word, it’s just for you,',
      'it holds the key to your next clue!'
    ], themeId, { headerTop: 54 });

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 12) : 'FRIDGE';
    const N = target.length;
    const phoneMap = {
      A: '2', B: '22', C: '222', D: '3', E: '33', F: '333', G: '4', H: '44', I: '444',
      J: '5', K: '55', L: '555', M: '6', N: '66', O: '666', P: '7', Q: '77', R: '777', S: '7777',
      T: '8', U: '88', V: '888', W: '9', X: '99', Y: '999', Z: '9999'
    };

    const maxRowW = 390;
    let effDW = 42, effDG = 17.5;
    const natW = N * effDW + Math.max(0, N - 1) * effDG;
    const sc = natW > maxRowW ? maxRowW / natW : 1;
    if (N >= 11) {
      effDG = 6;
      effDW = (maxRowW - (N - 1) * effDG) / N;
    } else {
      effDW = Math.max(18, effDW * sc);
      effDG = Math.max(4, effDG * sc);
    }
    const tapFs = Math.max(12, Math.round(19 * sc * 10) / 10);
    const solFs = Math.max(12, Math.round(16 * sc * 10) / 10);
    const tapLS = N >= 9 ? 0 : (N >= 7 ? 0.5 : 1);

    const totalW = N * effDW + Math.max(0, N - 1) * effDG;
    let sx = (CARD_W - totalW) / 2;
    const dashY = 235;
    ctx.save();
    for (let i = 0; i < N; i++) {
      const ltr = target[i];
      if (isAnswer) {
        ctx.font = `700 ${solFs}px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ltr, sx + effDW / 2, dashY - 4);
      }
      ctx.fillStyle = '#2c1810';
      ctx.fillRect(sx, dashY, effDW, 2);
      ctx.font = `500 ${tapFs}px ${FONT_ROBOTO}`;
      ctx.fillStyle = '#2c1810';
      ctx.textBaseline = 'top';
      drawTrackedText(ctx, phoneMap[ltr] || '?', sx + effDW / 2, dashY + 6, tapLS, 'center');
      sx += effDW + effDG;
    }
    ctx.restore();

    let src = 'assets/graphics/clue19/clue19_design1.webp', gx = 8, gy = 289, gw = 339;
    if (themeId === 3) { src = 'assets/graphics/clue19/clue19_design3.webp'; gx = 3; gy = 272; gw = 342; }
    else if (themeId === 2 || themeId === 4) { src = 'assets/graphics/clue19/clue19_design2.webp'; gx = 7; gy = 283; gw = 353; }
    const img = await loadImage(src);
    const gh = (gw * (img.naturalHeight || 1)) / (img.naturalWidth || 1);
    ctx.drawImage(img, CARD_W / 2 + gx - gw / 2, gy, gw, gh);
  }

  // CLUE 20 (puzzleId 20 -> renderClue20_EggWheel): Easter Egg Count Wheel
  async function drawClue20(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, drawClueHeader, cleanLetters, loadImage } = H();
    drawClueHeader(ctx, clueNum || 20, ['In this easter egg, treasures hide,', 'count them all to let clues be your guide!'], themeId);

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 6) : 'SHOWER';
    const wheelMap = global.EasterEggCountWheel.getWheelMapping(target);

    const cx = CARD_W / 2, cy = 349.5;
    const R_out = 194, R_in = 147, R_mid = (R_out + R_in) / 2;
    const R_letter = R_mid + 11 - 2, R_num = R_mid - 11 - 2;
    const startDeg = -94.25, stepDeg = 360 / 26;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(0, 0, R_out, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, R_in, 0, Math.PI * 2); ctx.stroke();

    ctx.lineWidth = 2;
    for (let i = 0; i < 26; i++) {
      const rad = ((startDeg + i * stepDeg) * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(R_in * Math.cos(rad), R_in * Math.sin(rad));
      ctx.lineTo(R_out * Math.cos(rad), R_out * Math.sin(rad));
      ctx.stroke();
    }

    ctx.fillStyle = '#6a4137';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    for (let i = 0; i < 26; i++) {
      const ltr = letters[i];
      const num = wheelMap[ltr] !== undefined ? wheelMap[ltr] : (i + 1);
      const midRad = ((startDeg + (i + 0.5) * stepDeg) * Math.PI) / 180;
      ctx.save();
      ctx.rotate(midRad);
      ctx.save(); ctx.translate(R_letter, 0); ctx.rotate(Math.PI / 2);
      ctx.font = `700 22px ${FONT_FRANKLIN}`; ctx.fillText(ltr, 0, 0.5); ctx.restore();
      ctx.save(); ctx.translate(R_num, 0); ctx.rotate(Math.PI / 2);
      ctx.font = `400 15px ${FONT_FRANKLIN}`; ctx.fillText(String(num), 0, 0.5); ctx.restore();
      ctx.restore();
    }
    ctx.restore();

    const folder = themeId === 3 ? 'design3' : ((themeId === 2 || themeId === 4) ? 'design2' : 'design1');
    const isT24 = themeId === 2 || themeId === 4;
    const itemSizes = isT24 ? [42, 42, 46, 48, 46, 42] : [42, 42, 42, 42, 42, 42];
    const N = target.length || 6;
    const firstIdx = {};
    for (let i = 0; i < N; i++) if (firstIdx[target[i]] === undefined) firstIdx[target[i]] = i;

    const [centerEgg, ...icons] = await Promise.all([
      loadImage(`assets/graphics/clue20/${folder}/egg.webp`),
      ...Array.from({ length: N }, (_, i) => loadImage(`assets/graphics/clue20/${folder}/${firstIdx[target[i]] + 1}.webp`))
    ]);
    const eggW = isT24 ? 193 : 196;
    const eggH = (eggW * (centerEgg.naturalHeight || 1)) / (centerEgg.naturalWidth || 1);
    ctx.drawImage(centerEgg, cx - eggW / 2, cy - eggH / 2, eggW, eggH);

    // Bottom dashes & item slots at y=564
    const dashW = 52, dashGap = 12.5, topY = 564;
    const totalW = N * dashW + Math.max(0, N - 1) * dashGap;
    let sx = (CARD_W - totalW) / 2;
    ctx.save();
    for (let i = 0; i < N; i++) {
      const ltr = target[i], fi = firstIdx[ltr];
      const count = global.EasterEggCountWheel.ITEM_COUNTS[fi] !== undefined ? global.EasterEggCountWheel.ITEM_COUNTS[fi] : (fi + 1);
      const lineY = topY + 16 + 4;
      if (isAnswer) {
        ctx.font = `700 16px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(`${count}=${ltr}`, sx + dashW / 2, lineY - 4);
      }
      ctx.fillStyle = '#8d5b4c';
      ctx.fillRect(sx, lineY, dashW, 2);
      const effH = itemSizes[fi] || 42;
      const img = icons[i];
      const dw = Math.min(70, (effH * (img.naturalWidth || 1)) / (img.naturalHeight || 1));
      const dh = (dw * (img.naturalHeight || 1)) / (img.naturalWidth || 1);
      ctx.drawImage(img, sx + (dashW - dw) / 2, lineY + 2 + 6 + (42 - dh) / 2, dw, dh);
      sx += dashW + dashGap;
    }
    ctx.restore();
  }

  // CLUE 21 (puzzleId 21 -> renderClue21_ArrowGrid): Arrow Grid Path Code
  async function drawClue21(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, strokeRectInset } = H();
    drawClueHeader(ctx, clueNum || 21, [
      'Start at one and follow each arrow,',
      'move through the numbers, straight or narrow.',
      'Match them to letters, nice and neat,',
      'decode the clue to keep your hunt complete!'
    ], themeId);

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 10) : 'LAUNDRY';
    const puzzle = global.ArrowGridPathCode.computePuzzleModel(target);

    const baseGap = 7.3;
    let totalArrowW = 0;
    puzzle.arrows.forEach((a, i) => {
      totalArrowW += (a.dir === 'left' || a.dir === 'right') ? 33.5 : 11.5;
      if (i < puzzle.arrows.length - 1) totalArrowW += baseGap;
    });
    const natNeeded = Math.ceil(totalArrowW + 24);
    const actualBoxW = natNeeded > 340 ? Math.min(388, natNeeded) : 340;
    const availW = Math.max(120, actualBoxW - 24);
    const aScale = totalArrowW > availW ? availW / totalArrowW : 1;
    const effGap = baseGap * aScale;

    const arrowTan = themeId === 3 ? '#ea9071' : '#dca878';
    const tableBorder = themeId === 3 ? '#ea9071' : '#d9a87d';
    const tableHdrBg = themeId === 3 ? '#fcdcd3' : '#f9d5b3';
    const tableText = themeId === 3 ? '#8b3c23' : '#9f734c';

    ctx.save();
    // Arrow sequence box at y=215, h=42, bw=2
    const boxX = (CARD_W - actualBoxW) / 2, boxY = 215, boxH = 42;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(boxX, boxY, actualBoxW, boxH);
    ctx.strokeStyle = '#1e1e1e';
    strokeRectInset(ctx, boxX, boxY, actualBoxW, boxH, 2);

    const drawSolidArrow = (dir, ax, ay, w, h, color) => {
      ctx.save();
      ctx.translate(ax, ay);
      ctx.fillStyle = color;
      if (dir === 'right') { ctx.scale(w / 76, h / 26); ctx.fill(new Path2D('M0 9 h54 v-9 l22 13 -22 13 v-9 h-54 z')); }
      else if (dir === 'left') { ctx.scale(w / 76, h / 26); ctx.fill(new Path2D('M76 9 h-54 v-9 l-22 13 22 13 v-9 h54 z')); }
      else if (dir === 'down') { ctx.scale(w / 26, h / 76); ctx.fill(new Path2D('M9 0 v54 h-9 l13 22 13 -22 h-9 v-54 z')); }
      else { ctx.scale(w / 26, h / 76); ctx.fill(new Path2D('M9 76 v-54 h-9 l13 -22 13 22 h-9 v54 z')); }
      ctx.restore();
    };
    const scaledTotal = totalArrowW * aScale;
    let ax = CARD_W / 2 - scaledTotal / 2;
    puzzle.arrows.forEach(a => {
      const isH = a.dir === 'left' || a.dir === 'right';
      const w = (isH ? 33.5 : 11.5) * aScale;
      const h = (isH ? 11.5 : 33.5) * aScale;
      drawSolidArrow(a.dir, ax, boxY + (boxH - h) / 2, w, h, a.colorType === 'tan' ? arrowTan : '#1e1e1e');
      ax += w + effGap;
    });

    // 3x3 Easter Items Grid at (240, 392)
    const itemCfg = {
      1: { x: -68.3, y: -77.0, size: 50, imgY: -12, bX: 0, bY: 0 },
      2: { x: 0.1, y: -73.8, size: 50, imgY: 0, bX: 0, bY: 0 },
      3: { x: 67.3, y: -76.3, size: 62, imgY: 0, bX: 0, bY: 0 },
      4: { x: -66.5, y: 1.5, size: 50, imgY: 0, bX: 0, bY: 0 },
      5: { x: -0.2, y: -2.5, size: 58, imgY: 0, bX: 0, bY: 2 },
      6: { x: 66.8, y: 0.9, size: 50, imgY: 0, bX: 0, bY: 0 },
      7: { x: -66.3, y: 75.9, size: 56, imgY: 0, bX: -2, bY: 2 },
      8: { x: 0.2, y: 75.8, size: 50, imgY: 0, bX: 0, bY: 0 },
      9: { x: 66.9, y: 75.4, size: 60, imgY: 0, bX: 0, bY: 6 }
    };
    const itemImgs = await Promise.all(Array.from({ length: 9 }, (_, i) => {
      const n = i + 1;
      let s = `assets/graphics/clue21/design1/${n}.webp`;
      if (themeId === 2) s = `assets/graphics/clue21/design2/${n}.webp`;
      else if (themeId === 4) s = n === 1 ? 'assets/graphics/clue21/design2/1a.webp' : `assets/graphics/clue21/design2/${n}.webp`;
      return loadImage(s);
    }));
    itemImgs.forEach((img, i) => {
      const n = i + 1, cfg = itemCfg[n];
      const cx = CARD_W / 2 + cfg.x, cy = 392 + cfg.y;
      const w = cfg.size, h = (w * (img.naturalHeight || 1)) / (img.naturalWidth || 1);
      ctx.drawImage(img, cx - w / 2, cy - h / 2 + cfg.imgY, w, h);
      ctx.fillStyle = '#485041';
      ctx.beginPath(); ctx.arc(cx + cfg.bX, cy + cfg.bY, 13.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = `800 20px ${FONT_ROBOTO}`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(n), cx + cfg.bX, cy + cfg.bY + 0.5);
    });

    // Letter decoding table at left=47, top=513, w=388, h=54, bw=2
    const tblX = 47, tblY = 513, tblW = 388, tblH = 54, bw = 2;
    const innerW = tblW - bw * 2, innerH = tblH - bw * 2;
    const cw = innerW / puzzle.tablePairs.length, ch = innerH / 2;
    ctx.fillStyle = tableHdrBg; ctx.fillRect(tblX + bw, tblY + bw, innerW, ch);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(tblX + bw, tblY + bw + ch, innerW, ch);
    ctx.font = `700 20px ${FONT_FRANKLIN}`; ctx.fillStyle = tableText;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    puzzle.tablePairs.forEach((p, ci) => {
      ctx.fillText(String(p.num), tblX + bw + ci * cw + cw / 2, tblY + bw + ch / 2 + 0.5);
      ctx.fillText(String(p.letter), tblX + bw + ci * cw + cw / 2, tblY + bw + ch + ch / 2 + 0.5);
    });
    ctx.strokeStyle = tableBorder; ctx.lineWidth = bw;
    ctx.beginPath();
    ctx.rect(tblX + bw / 2, tblY + bw / 2, tblW - bw, tblH - bw);
    ctx.moveTo(tblX + bw, tblY + bw + ch); ctx.lineTo(tblX + tblW - bw, tblY + bw + ch);
    for (let i = 1; i < puzzle.tablePairs.length; i++) {
      const vx = tblX + bw + i * cw;
      ctx.moveTo(vx, tblY + bw); ctx.lineTo(vx, tblY + tblH - bw);
    }
    ctx.stroke();

    // Answer dashes at y=620
    const count = puzzle.word.length;
    const baseDW = 38, baseDG = 14;
    const dScale = count * baseDW + (count - 1) * baseDG > 390 ? 390 / (count * baseDW + (count - 1) * baseDG) : 1;
    const effDW = Math.max(22, baseDW * dScale), effDG = Math.max(4, baseDG * dScale);
    const effSolFs = Math.max(14, 22 * dScale);
    const totalDW = count * (effDW + effDG);
    let dx = (CARD_W - totalDW) / 2;
    const dashY = 620;
    puzzle.word.split('').forEach(ch => {
      const mx = dx + effDG / 2 + effDW / 2;
      if (isAnswer) {
        ctx.font = `700 ${effSolFs}px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ch, mx, dashY - 4);
      }
      ctx.fillStyle = '#392b22';
      ctx.fillRect(dx + effDG / 2, dashY, effDW, 2);
      dx += effDW + effDG;
    });
    ctx.restore();
  }

  // CLUE 22 (puzzleId 22 -> renderClue22): Shape Sides Odd/Even Code
  async function drawClue22(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_COMIC, drawClueHeader, cleanLetters, loadImage, drawImgByBox } = H();
    drawClueHeader(ctx, clueNum || 22, [
      'Count the sides of each shape.',
      'Cross out shapes with an even number of sides.',
      'Keep shapes with an odd number of sides',
      'to find the next clue.'
    ], themeId);

    // Draw corner graphics BEFORE shapes (z-index 8 vs 10!)
    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme1/4.webp'), loadImage('assets/graphics/theme1/9.webp')]);
      drawImgByBox(ctx, lImg, { left: -5, bottom: 7, width: 119 });
      drawImgByBox(ctx, rImg, { right: -9, bottom: -6, width: 101, scaleX: -1 });
    } else if (themeId === 3) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme3/13.webp'), loadImage('assets/graphics/theme3/11.webp')]);
      drawImgByBox(ctx, lImg, { left: -3, bottom: 9, width: 123, rot: 9 });
      drawImgByBox(ctx, rImg, { right: 10, bottom: 5, width: 76 });
    }

    const cleaned = cleanLetters(spot);
    const word = (cleaned ? cleaned.slice(0, 6) : 'PANTRY').toUpperCase();
    const lowercaseIds = new Set([4, 5, 11, 13]);
    const shapeDefs = [
      { id: 1, isOdd: false, defaultLetter: 'B', slotSize: 90, imgSize: 71, ox: 15, oy: -17, lox: 7, loy: 12, lfs: 46 },
      { id: 2, isOdd: true, wordIdx: 0, slotSize: 75, imgSize: 75, ox: 18, oy: -10, lox: 0, loy: -11, lfs: 30 },
      { id: 3, isOdd: true, wordIdx: 4, decoyId: 6, decoyLetter: 'G', slotSize: 71, imgSize: 71, ox: 31, oy: -10, lox: 0, loy: 3, lfs: 46 },
      { id: 4, isOdd: true, wordIdx: 3, decoyId: 12, decoyLetter: 'H', slotSize: 81, imgSize: 81, ox: 35, oy: -14, lox: -2, loy: 9, lfs: 46 },
      { id: 5, isOdd: false, defaultLetter: 'k', slotSize: 75, imgSize: 75, ox: 34, oy: -14, lox: 1, loy: 4, lfs: 46 },
      { id: 6, isOdd: false, defaultLetter: 'T', slotSize: 94, imgSize: 74, ox: 33, oy: -24, lox: 0, loy: 17, lfs: 46 },
      { id: 7, isOdd: false, defaultLetter: 'M', slotSize: 74, imgSize: 74, ox: 34, oy: -15, lox: 0, loy: 0, lfs: 46 },
      { id: 8, isOdd: true, wordIdx: 2, decoyId: 9, decoyLetter: 'L', slotSize: 90, imgSize: 75, ox: 30, oy: -25, lox: 0, loy: 11, lfs: 46 },
      { id: 9, isOdd: false, defaultLetter: 'O', slotSize: 70, imgSize: 70, ox: 31, oy: -18, lox: 0, loy: 3, lfs: 46 },
      { id: 10, isOdd: false, defaultLetter: 'D', slotSize: 83, imgSize: 83, ox: 44, oy: -19, lox: 0, loy: 0, lfs: 46 },
      { id: 11, isOdd: true, wordIdx: 1, decoyId: 10, decoyLetter: 'V', slotSize: 73, imgSize: 73, ox: 48, oy: -27, lox: 0, loy: 2, lfs: 46 },
      { id: 12, isOdd: false, defaultLetter: 'P', slotSize: 92, imgSize: 58, ox: 44, oy: -39, lox: -5, loy: 19, lfs: 46 },
      { id: 13, isOdd: false, defaultLetter: 'c', slotSize: 83, imgSize: 64, ox: 24, oy: -32, lox: 0, loy: 9, lfs: 46 },
      { id: 14, isOdd: true, wordIdx: 5, decoyId: 13, decoyLetter: 'Z', slotSize: 77, imgSize: 77, ox: 33, oy: -25, lox: 0, loy: 4, lfs: 46 }
    ];
    const rows = [
      shapeDefs.slice(0, 4), shapeDefs.slice(4, 8), shapeDefs.slice(8, 12), shapeDefs.slice(12, 14)
    ];

    const resolveEffective = (sh) => {
      const isUnused = sh.isOdd && typeof sh.wordIdx === 'number' && sh.wordIdx >= word.length;
      const effOdd = sh.isOdd && !isUnused;
      const effId = isUnused ? sh.decoyId : sh.id;
      const effLox = isUnused ? 0 : sh.lox, effLoy = isUnused ? 0 : sh.loy;
      const effImgS = isUnused ? 71 : sh.imgSize;
      let ltr = isUnused ? sh.decoyLetter : (sh.defaultLetter || '');
      if (effOdd && typeof sh.wordIdx === 'number') ltr = word[sh.wordIdx];
      ltr = (lowercaseIds.has(sh.id) && ltr.toUpperCase() !== 'L') ? ltr.toLowerCase() : ltr.toUpperCase();
      return { sh, effOdd, effId, effLox, effLoy, effImgS, ltr, isAlt: !isUnused && [1, 6, 8, 12, 13].includes(sh.id) };
    };

    const effAll = shapeDefs.map(resolveEffective);
    const loadedMap = {};
    await Promise.all([...new Set(effAll.map(e => e.effId))].map(async id => {
      loadedMap[id] = await loadImage(`assets/graphics/clue22/${id}.webp`);
    }));

    const gridCenterX = CARD_W / 2 - 29;
    let curY = 213;
    ctx.save();
    rows.forEach(row => {
      const rowW = row.reduce((a, s) => a + s.slotSize, 0) + (row.length - 1) * 18;
      const rowH = Math.max(...row.map(s => s.slotSize));
      let rx = gridCenterX - rowW / 2;
      row.forEach(sh => {
        const e = resolveEffective(sh);
        const cx = rx + sh.slotSize / 2 + sh.ox;
        const cy = curY + rowH / 2 + sh.oy;
        const imgShiftX = e.isAlt ? e.effLox : 0;
        const imgShiftY = e.isAlt ? e.effLoy : 0;
        const isCrossed = isAnswer && !e.effOdd;

        ctx.save();
        if (isCrossed) ctx.globalAlpha = 0.42;
        H().drawImgContain(ctx, loadedMap[e.effId], cx + imgShiftX, cy + imgShiftY, e.effImgS, e.effImgS);
        ctx.restore();

        ctx.save();
        if (isCrossed) ctx.globalAlpha = 0.4;
        ctx.font = `700 ${sh.lfs}px ${FONT_COMIC}`;
        ctx.fillStyle = '#e6838c';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(e.ltr, cx + e.effLox, cy + e.effLoy + 1);
        ctx.restore();

        if (isCrossed) {
          ctx.font = `900 38px -apple-system, BlinkMacSystemFont, sans-serif`;
          ctx.fillStyle = '#dc2626';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('✕', cx + e.effLox, cy + e.effLoy);
        }
        rx += sh.slotSize + 18;
      });
      curY += rowH + 14;
    });

    // Answer dashes row at y=605 (+6px top padding)
    const dW = 30, dGap = 5, ansY = 605 + 6;
    const totalDW = word.length * dW + Math.max(0, word.length - 1) * dGap;
    let dx = CARD_W / 2 + 2 - totalDW / 2;
    word.split('').forEach(ch => {
      if (isAnswer) {
        ctx.font = `700 22px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ch, dx + dW / 2, ansY + 24 - 4);
      }
      ctx.fillStyle = '#334155';
      ctx.fillRect(dx, ansY + 24, dW, 2);
      dx += dW + dGap;
    });
    ctx.restore();
  }

  // CLUE 23 (puzzleId 23 -> renderClue23): Lock and Key Cipher
  async function drawClue23(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_BASKERVILLE, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, drawImgContain, strokeRoundRectInset } = H();
    drawClueHeader(ctx, clueNum || 23, ['Find the lock the key belongs to.', "That's where the next clue waits for you."], themeId);

    const cleaned = cleanLetters(spot);
    const word = (cleaned ? cleaned.slice(0, 5) : 'COUCH').toUpperCase();
    const count = Math.min(5, Math.max(1, word.length));
    const lockH = 89, lockGap = 18, lockW = Math.round(lockH * 0.7483 * 10) / 10;
    const folder = (themeId === 2 || themeId === 4) ? 'design2' : 'design1';
    const activeKeyIds = [2, 4, 1, 5, 3].slice(0, count);
    const activeKeys = global.LockAndKeyCipher.KEY_DATA.filter(k => activeKeyIds.includes(k.id));

    const [lockImgs, keyImgs] = await Promise.all([
      Promise.all(Array.from({ length: count }, (_, i) => loadImage(`assets/graphics/clue23/${folder}/Lock ${i + 1}.webp`))),
      Promise.all(activeKeys.map(k => loadImage(`assets/graphics/clue23/${folder}/Key ${k.id}.webp`)))
    ]);

    const totalW = count * lockW + Math.max(0, count - 1) * lockGap;
    const lockStartX = CARD_W / 2 - 1 - totalW / 2;

    // Locks row at y=188
    lockImgs.forEach((img, i) => {
      drawImgContain(ctx, img, lockStartX + i * (lockW + lockGap) + lockW / 2, 188 + lockH / 2, lockW, lockH);
    });

    // Dashes row at y=311
    ctx.save();
    for (let i = 0; i < count; i++) {
      const midX = lockStartX + i * (lockW + lockGap) + lockW / 2;
      if (isAnswer) {
        ctx.font = `700 22px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(word[i] || '', midX, 311 - 4);
      }
      ctx.fillStyle = '#000000';
      ctx.fillRect(midX - 17, 311, 34, 1.5);
    }

    // Keys row at y=345, left=center-1
    activeKeys.forEach((k, i) => {
      const img = keyImgs[i];
      const kh = 183;
      const kw = (kh * (img.naturalWidth || 1)) / (img.naturalHeight || 1);
      const midX = lockStartX + i * (lockW + lockGap) + lockW / 2;
      ctx.drawImage(img, midX - kw / 2, 345, kw, kh);
      const stemX = k.id === 3 ? 55 : (k.id === 1 ? 50 : k.stemX);
      const stemY = k.id === 3 ? 22 : (k.id === 1 ? 19 : k.stemY);
      const bx = midX - lockW / 2 + (stemX / 100) * lockW;
      const by = 345 + (stemY / 100) * kh;
      ctx.font = `700 16px ${FONT_ROBOTO}`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(k.number), bx, by + 0.5);
    });

    // Rounded decoder table at top=555, w=410, h=71, r=16, bw=2
    const decoderData = global.LockAndKeyCipher.computeDecoderData(word);
    const tblW = 410, tblH = 71, tblX = (CARD_W - tblW) / 2, tblY = 555, bw = 2, r = 16;
    const bCol = (themeId === 2 || themeId === 4) ? 'rgb(137, 112, 101)' : '#a84b1d';
    const innerW = tblW - bw * 2, innerH = tblH - bw * 2;
    const cw = innerW / decoderData.length, rowH = innerH / 2;

    ctx.fillStyle = '#ffffff';
    H().fillRoundRect(ctx, tblX, tblY, tblW, tblH, r);
    ctx.strokeStyle = bCol;
    strokeRoundRectInset(ctx, tblX, tblY, tblW, tblH, r, bw);
    ctx.lineWidth = bw;
    ctx.beginPath();
    ctx.moveTo(tblX + bw, tblY + bw + rowH);
    ctx.lineTo(tblX + tblW - bw, tblY + bw + rowH);
    for (let i = 1; i < decoderData.length; i++) {
      const vx = tblX + bw + i * cw;
      ctx.moveTo(vx, tblY + bw); ctx.lineTo(vx, tblY + tblH - bw);
    }
    ctx.stroke();

    decoderData.forEach((col, ci) => {
      const cx = tblX + bw + ci * cw + cw / 2;
      ctx.fillStyle = bCol;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 23px ${FONT_ROBOTO}`;
      ctx.fillText(String(col.num), cx, tblY + bw + rowH / 2 + 0.5);
      ctx.font = `600 23px ${FONT_BASKERVILLE}`;
      ctx.fillText(String(col.letter), cx, tblY + bw + rowH + rowH / 2 + 0.5);
    });
    ctx.restore();
  }

  // CLUE 24 (puzzleId 24 -> renderClue24): Bunny & Chick Dice Math Puzzle
  async function drawClue24(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_BASKERVILLE, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage } = H();
    const isT24 = themeId === 2 || themeId === 4;
    const diceWord = isT24 ? 'eggs' : 'dice';
    drawClueHeader(ctx, clueNum || 24, [
      `Count the numbers on the ${diceWord}.`,
      'Add or subtract them as shown,',
      'then match your answer to the numbered',
      'letters above to reveal the hidden clue.'
    ], themeId);

    const cleaned = cleanLetters(spot);
    const target = cleaned ? cleaned.slice(0, 12) : 'DINING TABLE';
    const data = global.BunnyChickDicePuzzle.getPuzzleData(target);
    const folder = themeId === 3 ? 'design3' : (isT24 ? 'design2' : 'design1');
    const resolveImg = async (type, file) => {
      const fname = `${parseInt(file, 10)}.webp`;
      try { return await loadImage(`assets/graphics/clue24/${folder}/${type}/${fname}`); }
      catch (_) { return await loadImage(`assets/graphics/clue24/design1/${type}/${fname}`); }
    };

    // Decoder table at y=198, gap=17
    ctx.save();
    ctx.__emit(['flexRow', data.decoder.map(col => ({
      t: 'decCol', letter: col.letter, num: String(col.num),
      lFont: `700 24px ${FONT_BASKERVILLE}`, nFont: `800 16px ${FONT_ROBOTO}`,
      lCol: '#963806', nCol: '#1e293b', minW: 16
    })), CARD_W, 17, 198]);

    // Equations grid at y=257
    const charH = isT24 ? 62 : 77, charGap = 3.5, colGap = 16, rowGap = isT24 ? 34 : 14;
    const eqBlockH = charH + 7 + 2.5;
    const imgCache = new Map();
    const eqsAll = data.rows.flat();
    await Promise.all(eqsAll.flatMap(eq => [eq.left, eq.right]).map(async s => {
      const k = `${s.type}/${s.file}`;
      if (!imgCache.has(k)) imgCache.set(k, await resolveImg(s.type, s.file));
    }));

    const totalGridH = data.rows.length * eqBlockH + Math.max(0, data.rows.length - 1) * rowGap;
    let ry = 257 + Math.max(0, Math.round((388 - totalGridH) * 0.42));
    data.rows.forEach(row => {
      const rowW = row.length * 120 + Math.max(0, row.length - 1) * colGap;
      let ex = (CARD_W - rowW) / 2;
      row.forEach(eq => {
        const lImg = imgCache.get(`${eq.left.type}/${eq.left.file}`);
        const rImg = imgCache.get(`${eq.right.type}/${eq.right.file}`);
        const lw = (charH * (lImg.naturalWidth || 1)) / (lImg.naturalHeight || 1);
        const rw = (charH * (rImg.naturalWidth || 1)) / (rImg.naturalHeight || 1);
        ctx.__emit(['flexRow', [{
          t: 'c24Eq', ex, ry, boxW: 120, charH, charGap,
          lImg: lImg.__asset, lw, rImg: rImg.__asset, rw,
          op: eq.op, opFont: `900 18px ${FONT_ROBOTO}`
        }], CARD_W, 0, ry]);

        const ux = ex + (120 - 48) / 2, uy = ry + charH + 7;
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(ux, uy, 48, 2.5);
        if (isAnswer) {
          ctx.font = `700 19px ${FONT_FRANKLIN}`;
          ctx.fillStyle = '#16a34a';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(eq.letter, ex + 60, uy - 4);
        }
        ex += 120 + colGap;
      });
      ry += eqBlockH + rowGap;
    });
    ctx.restore();
  }

  global.PureCanvasClues = Object.assign(global.PureCanvasClues || {}, {
    17: drawClue17, 18: drawClue18, 19: drawClue19, 20: drawClue20,
    21: drawClue21, 22: drawClue22, 23: drawClue23, 24: drawClue24
  });
})(typeof window !== 'undefined' ? window : globalThis);
