const Path2D = globalThis.RecordedPath2D;
/**
 * Pure Canvas 2D Clue Drawers 1–7 (built cleanly from old/v1/index.html + real Chrome 150 print metrics).
 */
(function (global) {
  'use strict';
  function H() { return global.PureCanvasHelpers; }

  // Helper: clue 2 top graphic path (mirrors old/v1 getClue2TopGraphic)
  function getClue2TopSrc(i, themeId) {
    if (themeId === 1) return `assets/graphics/theme1/${['3.webp', '5.webp', '10.webp', '6.webp', '9.webp'][i] || '3.webp'}`;
    if (themeId === 2 || themeId === 4) return `assets/theme 2/eggs/E${[7, 11, 2, 15, 1][i] || 7}.webp`;
    return `assets/graphics/theme3/${['2.webp', '11.webp', '5.webp', '6.webp', '9.webp'][i] || '2.webp'}`;
  }

  function drawPigpenSymbol(ctx, ch, x, y, w, h, strokeW, color) {
    const c = (ch || '').toUpperCase();
    const half = strokeW / 2, pMin = 5 - half, pSpan = 14 + strokeW;
    const dotR = Math.max(1.8, strokeW * 0.9);
    const s = Math.min(w / pSpan, h / pSpan);
    const ox = x + (w - pSpan * s) / 2 - pMin * s;
    const oy = y + (h - pSpan * s) / 2 - pMin * s;
    const paths = {
      A: 'M19 5v14H5', B: 'M5 5v14h14V5', C: 'M5 5v14h14',
      D: 'M5 5h14v14H5', E: 'M5 5h14v14H5Z', F: 'M19 5H5v14h14',
      G: 'M5 5h14v14', H: 'M5 19V5h14v14', I: 'M5 19V5h14',
      J: 'M19 5v14H5', K: 'M5 5v14h14V5', L: 'M5 5v14h14',
      M: 'M5 5h14v14H5', N: 'M5 5h14v14H5Z', O: 'M19 5H5v14h14',
      P: 'M5 5h14v14', Q: 'M5 19V5h14v14', R: 'M5 19V5h14',
      S: 'M5 5 L12 19 L19 5', T: 'M5 5 L19 12 L5 19', U: 'M5 19 L12 5 L19 19', V: 'M19 5 L5 12 L19 19',
      W: 'M5 5 L12 19 L19 5', X: 'M5 5 L19 12 L5 19', Y: 'M5 19 L12 5 L19 19', Z: 'M19 5 L5 12 L19 19'
    };
    const dots = {
      J: [14, 14], K: [12, 14], L: [10, 14], M: [14, 12], N: [12, 12], O: [10, 12],
      P: [14, 10], Q: [12, 10], R: [10, 10], W: [12, 11], X: [10, 12], Y: [12, 13], Z: [14, 12]
    };
    if (!paths[c]) return;
    ctx.save();
    ctx.translate(ox, oy);
    ctx.scale(s, s);
    ctx.strokeStyle = color; ctx.lineWidth = strokeW; ctx.lineCap = 'square'; ctx.lineJoin = 'miter';
    ctx.stroke(new Path2D(paths[c]));
    if (dots[c]) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(dots[c][0], dots[c][1], dotR, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }

  // CLUE 1: Pigpen Cipher (Chrome 150 metrics: svgs y=218.77, grids (93.5,294.77) (251.5,312.27) (93.5,459.77) (250.5,476.27))
  async function drawClue1(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_BASKERVILLE, drawClueHeader, loadImage, drawImgByBox } = H();
    const poem = clueNum === 1
      ? ['Here is your first clue,', 'are you ready to start?', 'I know you can do this', 'because you are really smart']
      : ['Can you solve this puzzle,', 'are you ready to start?', 'I know you can do this', 'because you are really smart'];
    drawClueHeader(ctx, clueNum, poem, themeId);

    const raw = (spot || '').trim().toUpperCase();
    const word = raw || 'DOORMAT';
    const chars = word.split('');
    const maxRowW = 385;
    let symW = chars.length > 10 ? Math.max(20, Math.floor(340 / chars.length)) : 32;
    let symH = 38;
    let symGap = chars.length > 10 ? 4 : 7;
    let spaceW = 14;
    let ansFs = chars.length > 10 ? 15.68 : 18.4;
    const strokeW = 0.5;
    const color = '#1e293b';

    let colWidths = chars.map(c => /^[A-Z]$/.test(c) ? symW : spaceW);
    let totalW = colWidths.reduce((a, b) => a + b, 0) + Math.max(0, chars.length - 1) * symGap;
    if (totalW > maxRowW) {
      const sc = maxRowW / totalW;
      symW *= sc;
      symH *= sc;
      symGap *= sc;
      spaceW *= sc;
      ansFs *= sc;
      colWidths = chars.map(c => /^[A-Z]$/.test(c) ? symW : spaceW);
      totalW = colWidths.reduce((a, b) => a + b, 0) + Math.max(0, chars.length - 1) * symGap;
    }
    let cx = (CARD_W - totalW) / 2;
    const symTop = 240.77;
    const underlineY = 236.27;

    ctx.save();
    chars.forEach((c, i) => {
      const w = colWidths[i];
      if (/^[A-Z]$/.test(c)) {
        if (isAnswer) {
          ctx.font = `700 ${ansFs}px ${FONT_FRANKLIN}`;
          ctx.fillStyle = '#16a34a';
          ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
          ctx.fillText(c, cx + w / 2, underlineY - 4);
        }
        ctx.fillStyle = color;
        ctx.fillRect(cx, underlineY, w, 0.5);
        drawPigpenSymbol(ctx, c, cx, symTop, w, symH, strokeW, color);
      }
      cx += w + symGap;
    });

    // 4 Pigpen key grids at exact Chrome 150 coordinates
    const drawTickGrid = (ox, oy, letters, hasDots) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.strokeStyle = color; ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(64.5, 20.5); ctx.lineTo(64.5, 153.5);
      ctx.moveTo(109.5, 20.5); ctx.lineTo(109.5, 153.5);
      ctx.moveTo(20.5, 64.5); ctx.lineTo(153.5, 64.5);
      ctx.moveTo(20.5, 109.5); ctx.lineTo(153.5, 109.5);
      ctx.stroke();
      ctx.font = `400 24px ${FONT_BASKERVILLE}`;
      ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      const xs = [42, 87, 132], ys = [47, 92, 137];
      letters.forEach((ltr, idx) => {
        const col = idx % 3, row = Math.floor(idx / 3);
        ctx.fillText(ltr, xs[col], ys[row]);
      });
      if (hasDots) {
        const dotPts = [
          [58.5, 60.5], [87, 61.5], [115.5, 60.5],
          [58.5, 87], [87, 105.5], [115.5, 87],
          [58.5, 116.5], [87, 116.5], [115.5, 116.5]
        ];
        dotPts.forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(dx, dy, 2.0, 0, Math.PI * 2); ctx.fill(); });
      }
      ctx.restore();
    };
    const drawXGrid = (ox, oy, letters, hasDots) => {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.strokeStyle = color; ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(22, 22); ctx.lineTo(110, 119);
      ctx.moveTo(22, 119); ctx.lineTo(110, 22);
      ctx.stroke();
      ctx.font = `400 24px ${FONT_BASKERVILLE}`;
      ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
      [[66, 51.5], [38.5, 76.5], [92.5, 76.5], [66, 106]].forEach(([tx, ty], idx) => ctx.fillText(letters[idx], tx, ty));
      if (hasDots) {
        [[66, 62.5], [58, 70.5], [74, 70.5], [66, 78.5]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(dx, dy, 2.0, 0, Math.PI * 2); ctx.fill(); });
      }
      ctx.restore();
    };

    const gOff = 5;
    drawTickGrid(93.5, 294.77 + gOff, ['A','B','C','D','E','F','G','H','I'], false);
    drawXGrid(251.5, 312.27 + gOff, ['S','T','V','U'], false);
    drawTickGrid(93.5, 459.77 + gOff, ['J','K','L','M','N','O','P','Q','R'], true);
    drawXGrid(250.5, 476.27 + gOff, ['W','X','Z','Y'], true);
    ctx.restore();

    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme1/2.webp'), loadImage('assets/graphics/theme1/6.webp')]);
      drawImgByBox(ctx, lImg, { left: 2.6, bottom: 10.2, width: 99 });
      drawImgByBox(ctx, rImg, { right: 4.6, bottom: 7.2, width: 79, rot: 8, origin: 'center' });
    } else if (themeId === 3) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme3/11.webp'), loadImage('assets/graphics/theme3/2.webp')]);
      drawImgByBox(ctx, lImg, { left: 33.6 + 348, bottom: 9.2, width: 88 });
      drawImgByBox(ctx, rImg, { right: 33.6 + 361, bottom: 9.2, width: 70 });
    }
  }

  // CLUE 2: Tangled Paths (Chrome 150 metrics: svg @(27.59, 308.77, 412.81x310), topGraphics row)
  async function drawClue2(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, CARD_H, FONT_FRANKLIN, FONT_NUNITO, drawClueHeader, cleanLetters, loadImage } = H();
    const noun = (themeId === 2 || themeId === 4) ? 'egg' : (themeId === 3 ? 'item' : 'bunny');
    drawClueHeader(ctx, clueNum, [`Follow the path for each ${noun} below.`, "Hurry up! Don't take a break!"], themeId);

    const cleaned = cleanLetters(spot);
    const word = cleaned ? cleaned.slice(0, 5) : 'COUCH';
    const letters = word.split('');
    const count = letters.length;
    let activeSlots = [0, 1, 2, 3, 4], shiftX = 0;
    if (count === 4) { activeSlots = [0, 1, 2, 3]; shiftX = 36; }
    else if (count === 3) { activeSlots = [1, 2, 3]; shiftX = 0; }
    else if (count === 2) { activeSlots = [1, 2]; shiftX = 36; }
    else if (count === 1) { activeSlots = [2]; shiftX = 0; }

    const threadPaths = [
      'M 48 -63 C 48.5 -56.3, 48.7 -32.3, 51.0 -23.0 C 53.3 -13.7, 54.3 -10.5, 62.0 -7.0 C 69.7 -3.5, 87.8 -0.8, 97.0 -2.0 C 106.2 -3.2, 115.8 -10.2, 117.0 -14.0 C 118.2 -17.8, 111.7 -24.2, 104.0 -25.0 C 96.3 -25.8, 77.8 -24.8, 71.0 -19.0 C 64.2 -13.2, 61.5 -0.8, 63.0 10.0 C 64.5 20.8, 71.0 37.5, 80.0 46.0 C 89.0 54.5, 103.0 59.5, 117.0 61.0 C 131.0 62.5, 144.8 58.5, 164.0 55.0 C 183.2 51.5, 209.2 39.3, 232.0 40.0 C 254.8 40.7, 287.3 48.5, 301.0 59.0 C 314.7 69.5, 316.7 92.5, 314.0 103.0 C 311.3 113.5, 302.0 120.0, 285.0 122.0 C 268.0 124.0, 239.0 118.8, 212.0 115.0 C 185.0 111.2, 144.2 99.5, 123.0 99.0 C 101.8 98.5, 95.3 105.3, 85.0 112.0 C 74.7 118.7, 67.0 128.8, 61.0 139.0 C 55.0 149.2, 49.8 160.7, 49.0 173.0 C 48.2 185.3, 52.3 202.3, 56.0 213.0 C 59.7 223.7, 64.2 230.2, 71.0 237.0 C 77.8 243.8, 83.7 249.3, 97.0 254.0 C 110.3 258.7, 129.5 263.8, 151.0 265.0 C 172.5 266.2, 213.5 261.7, 226.0 261.0',
      'M 151 -69 C 145.3 -64.3, 127.0 -49.2, 117.0 -41.0 C 107.0 -32.8, 95.7 -27.8, 91.0 -20.0 C 86.3 -12.2, 83.5 0.0, 89.0 6.0 C 94.5 12.0, 100.7 23.2, 124.0 16.0 C 147.3 8.8, 204.8 -30.5, 229.0 -37.0 C 253.2 -43.5, 262.2 -33.2, 269.0 -23.0 C 275.8 -12.8, 273.7 8.8, 270.0 24.0 C 266.3 39.2, 256.0 54.8, 247.0 68.0 C 238.0 81.2, 223.5 92.0, 216.0 103.0 C 208.5 114.0, 204.3 126.0, 202.0 134.0 C 199.7 142.0, 199.7 145.5, 202.0 151.0 C 204.3 156.5, 210.7 162.8, 216.0 167.0 C 221.3 171.2, 230.3 177.8, 234.0 176.0 C 237.7 174.2, 239.2 161.3, 238.0 156.0 C 236.8 150.7, 232.8 145.8, 227.0 144.0 C 221.2 142.2, 211.3 141.8, 203.0 145.0 C 194.7 148.2, 187.2 151.5, 177.0 163.0 C 166.8 174.5, 152.0 202.8, 142.0 214.0 C 132.0 225.2, 124.3 227.2, 117.0 230.0 C 109.7 232.8, 101.2 230.8, 98.0 231.0',
      'M 239 -69 C 233.7 -59.0, 214.7 -21.2, 207.0 -9.0 C 199.3 3.2, 196.7 2.8, 193.0 4.0 C 189.3 5.2, 185.5 0.3, 185.0 -2.0 C 184.5 -4.3, 187.7 -9.7, 190.0 -10.0 C 192.3 -10.3, 199.5 -8.2, 199.0 -4.0 C 198.5 0.2, 195.0 8.8, 187.0 15.0 C 179.0 21.2, 164.8 31.0, 151.0 33.0 C 137.2 35.0, 120.0 25.2, 104.0 27.0 C 88.0 28.8, 67.0 36.5, 55.0 44.0 C 43.0 51.5, 32.2 63.8, 32.0 72.0 C 31.8 80.2, 43.8 89.5, 54.0 93.0 C 64.2 96.5, 78.3 97.2, 93.0 93.0 C 107.7 88.8, 131.2 70.5, 142.0 68.0 C 152.8 65.5, 155.3 76.3, 158.0 78.0',
      'M 309 -74 C 309.8 -71.3, 308.0 -63.5, 314.0 -58.0 C 320.0 -52.5, 332.0 -46.7, 345.0 -41.0 C 358.0 -35.3, 381.5 -30.2, 392.0 -24.0 C 402.5 -17.8, 409.7 -10.0, 408.0 -4.0 C 406.3 2.0, 392.7 8.2, 382.0 12.0 C 371.3 15.8, 360.7 15.0, 344.0 19.0 C 327.3 23.0, 295.0 29.7, 282.0 36.0 C 269.0 42.3, 266.7 49.3, 266.0 57.0 C 265.3 64.7, 269.5 74.7, 278.0 82.0 C 286.5 89.3, 304.3 96.5, 317.0 101.0 C 329.7 105.5, 339.5 105.2, 354.0 109.0 C 368.5 112.8, 396.7 117.7, 404.0 124.0 C 411.3 130.3, 405.0 143.0, 398.0 147.0 C 391.0 151.0, 382.0 151.2, 362.0 148.0 C 342.0 144.8, 298.7 129.2, 278.0 128.0 C 257.3 126.8, 248.0 134.7, 238.0 141.0 C 228.0 147.3, 224.0 157.5, 218.0 166.0 C 212.0 174.5, 206.8 185.3, 202.0 192.0 C 197.2 198.7, 191.2 203.7, 189.0 206.0',
      'M 408 -79 C 403.0 -73.0, 382.8 -53.2, 378.0 -43.0 C 373.2 -32.8, 371.0 -26.3, 379.0 -18.0 C 387.0 -9.7, 419.8 -1.7, 426.0 7.0 C 432.2 15.7, 427.2 24.7, 416.0 34.0 C 404.8 43.3, 372.3 54.8, 359.0 63.0 C 345.7 71.2, 339.0 75.0, 336.0 83.0 C 333.0 91.0, 336.5 100.8, 341.0 111.0 C 345.5 121.2, 360.5 136.5, 363.0 144.0 C 365.5 151.5, 358.7 152.3, 356.0 156.0 C 353.3 159.7, 348.5 162.8, 347.0 166.0 C 345.5 169.2, 345.7 173.0, 347.0 175.0 C 348.3 177.0, 352.3 178.2, 355.0 178.0 C 357.7 177.8, 362.2 176.7, 363.0 174.0 C 363.8 171.3, 365.7 164.3, 360.0 162.0 C 354.3 159.7, 336.5 157.2, 329.0 160.0 C 321.5 162.8, 315.5 172.0, 315.0 179.0 C 314.5 186.0, 319.7 194.3, 326.0 202.0 C 332.3 209.7, 344.0 219.3, 353.0 225.0 C 362.0 230.7, 375.5 234.2, 380.0 236.0'
    ];
    const solvedColors = ['rgb(208, 142, 150)', 'rgb(110, 98, 160)', 'rgb(231, 162, 110)', 'rgb(163, 210, 131)', 'rgb(173, 120, 178)'];
    const stageTop = 166.77; // Matches Chrome 150: svg box top = 308.77, svg translateY = 82, top-row h = 60
    const svgBoxLeft = 27.59 + shiftX; // Chrome 150 measured left=27.59 (412.81px wide centered in 480)
    const svgBoxTop = 308.77;
    const svgBoxW = 412.81;
    const svgBoxH = 310;
    const svgScale = svgBoxW / 438; // width-fit SVG viewBox 438x310 inside 412.81x310
    const svgOriginX = svgBoxLeft;
    const svgOriginY = svgBoxTop + (svgBoxH - 310 * svgScale) / 2;

    // 1. Thread paths (scaled identically to CSS SVG viewBox)
    ctx.save();
    ctx.translate(svgOriginX, svgOriginY);
    ctx.scale(svgScale, svgScale);
    activeSlots.forEach(slotIdx => {
      ctx.strokeStyle = isAnswer ? solvedColors[slotIdx % 5] : '#70594f';
      ctx.lineWidth = 3.5;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.stroke(new Path2D(threadPaths[slotIdx]));
    });
    ctx.restore();

    // 2. Letters positioned inside the 412.81x310 SVG box (matching CSS left/top px coordinates)
    const solCfg = [
      { x: 220, y: 248, def: 'c' }, { x: 84, y: 219, def: 'o' },
      { x: 161, y: 79, def: 'u' }, { x: 167, y: 202, def: 'c' }, { x: 369, y: 224, def: 'h' }
    ];
    const distractors = [
      { x: 187, y: 39, char: 'w' }, { x: 242, y: 14, char: 'r' }, { x: 344, y: 2, char: 'g' },
      { x: 305, y: 73, char: 'a' }, { x: 77, y: 70, char: 'm' }, { x: 108, y: 130, char: 'p' }, { x: 63, y: 169, char: 'b' }
    ];
    const letterBoxX = 27.59 + shiftX;
    const letterBoxY = 308.77;
    ctx.save();
    ctx.font = `400 26px ${FONT_NUNITO}`;
    ctx.fillStyle = '#1e293b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    activeSlots.forEach((slotIdx, li) => {
      const cfg = solCfg[slotIdx];
      ctx.fillText((letters[li] || cfg.def).toLowerCase(), letterBoxX + cfg.x, letterBoxY + cfg.y);
    });
    distractors.forEach(d => ctx.fillText(d.char, letterBoxX + d.x, letterBoxY + d.y));
    ctx.restore();

    // 3. Top graphics
    const t1Gfx = [
      { x: -16, y: 30, w: 83, sx: 1, sy: 1, rot: 0 }, { x: -1, y: 24, w: 56, sx: 1, sy: 1, rot: -11 },
      { x: 16, y: 36, w: 53, sx: 1, sy: 1, rot: -13 }, { x: 17, y: 9, w: 45, sx: 1, sy: 1, rot: 5 },
      { x: 31, y: 18, w: 63, sx: 1, sy: 1, rot: 24 }
    ];
    const t2Gfx = [
      { x: -30, y: 32, w: 55, sx: 1.05, sy: 1, rot: 0 }, { x: -13, y: 22, w: 56, sx: 1.05, sy: 1, rot: 0 },
      { x: 7, y: 21, w: 56, sx: 1.05, sy: 1, rot: -9 }, { x: 16, y: 15, w: 56, sx: 1.05, sy: 1, rot: 10 },
      { x: 32, y: 22, w: 54, sx: 1.05, sy: 1, rot: 13 }
    ];
    const t3Gfx = [
      { x: -24, y: 20, w: 42, sx: 1, sy: 1, rot: 0 }, { x: -1, y: 23, w: 48, sx: 1, sy: 1, rot: 0 },
      { x: 10, y: 32, w: 43, sx: 1, sy: 1, rot: 0 }, { x: 11, y: 16, w: 38, sx: 1, sy: 1, rot: 0 },
      { x: 30, y: 10, w: 44, sx: 1, sy: 1, rot: 0 }
    ];
    const rowLeft = (CARD_W - 360) / 2 + shiftX;
    const loadedImgs = await Promise.all(activeSlots.map(s => loadImage(getClue2TopSrc(s, themeId))));
    activeSlots.forEach((slotIdx, li) => {
      const img = loadedImgs[li];
      const gfx = themeId === 1 ? t1Gfx[slotIdx] : ((themeId === 2 || themeId === 4) ? t2Gfx[slotIdx] : t3Gfx[slotIdx]);
      const colCenter = rowLeft + slotIdx * 72 + 36;
      const w = gfx.w, h = (w * (img.naturalHeight || 1)) / (img.naturalWidth || 1);
      ctx.save();
      ctx.translate(colCenter + gfx.x, stageTop + 30 + gfx.y);
      ctx.rotate((gfx.rot * Math.PI) / 180);
      ctx.scale(gfx.sx, gfx.sy);
      ctx.drawImage(img, -w / 2, -h / 2, w, h);
      ctx.restore();
    });

    // 4. Bottom answer underline slots
    const dW = 31, dH = 2, dGap = 7;
    const totalAnsW = letters.length * dW + Math.max(0, letters.length - 1) * dGap;
    let ax = (CARD_W - totalAnsW) / 2 + ((themeId === 2 || themeId === 4) ? 3 : 5);
    const lineY = CARD_H - CARD_W * 0.04 - dH + ((themeId === 2 || themeId === 4) ? -35 : -33);
    ctx.save();
    letters.forEach(ch => {
      if (isAnswer) {
        ctx.font = `700 18px ${FONT_FRANKLIN}`; ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(ch, ax + dW / 2, lineY - 4);
      }
      ctx.fillStyle = '#1e293b'; ctx.fillRect(ax, lineY, dW, dH);
      ax += dW + dGap;
    });
    ctx.restore();
  }

  // CLUE 3 (puzzleId 3 -> renderClue4): Grid Decoder
  async function drawClue3(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, drawImgByBox, drawTrackedText } = H();
    drawClueHeader(ctx, clueNum, ['Crack the code and the answer', 'that you will see, will show you', 'where your next clue will be!'], themeId);
    const cleaned = cleanLetters(spot);
    const word = cleaned ? cleaned.slice(0, 8) : 'KITCHEN';
    const letters = word.split('');

    const tx = 56, ty = 183.52, tw = 368, th = 200; // Chrome 150 exact SVG box (lifted 10px for 8-row bottom clearance)
    ctx.save();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.setLineDash([0, 6.5]);
    const ins = 1.5;
    ctx.beginPath();
    ctx.moveTo(tx + ins, ty + ins); ctx.lineTo(tx + tw - ins, ty + ins);
    ctx.moveTo(tx + ins, ty + th - ins); ctx.lineTo(tx + tw - ins, ty + th - ins);
    [ins, Math.round(tw * 0.25), Math.round(tw * 0.5), Math.round(tw * 0.75), tw - ins].forEach(vx => {
      ctx.moveTo(tx + vx, ty + ins); ctx.lineTo(tx + vx, ty + th - ins);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    const cols = [
      ['1=A','2=B','3=C','4=D','5=E','6=F',''],
      ['7=G','8=H','9=I','10=J','11=K','12=L',''],
      ['13=M','14=N','15=O','16=P','17=Q','18=R','19=S'],
      ['20=T','21=U','22=V','23=W','24=X','25=Y','26=Z']
    ];
    ctx.font = `400 15.5px ${FONT_ROBOTO}`; ctx.fillStyle = '#1e293b'; ctx.textBaseline = 'middle';
    cols.forEach((col, ci) => col.forEach((txt, ri) => {
      if (txt) drawTrackedText(ctx, txt, tx + ci * 92 + 46, ty + 3 + ri * 27.71 + 13.85, 1, 'center');
    }));

    const eqMap = {
      K:'5+6', I:'8+1', T:'5x4', C:'2+1', H:'4x2', E:'9-4', N:'7+7', F:'3+3', L:'6+6', O:'3x5',
      W:'20+3', R:'9+9', S:'10+9', A:'2-1', B:'1+1', D:'2x2', G:'4+3', J:'5x2', M:'10+3',
      P:'8x2', Q:'10+7', U:'10+11', V:'11x2', X:'12x2', Y:'20+5', Z:'13x2'
    };
    const eqStartY = ty + th + 18;
    const eqRowH = 16, eqGap = 12.5;
    const bx = CARD_W / 2 - 2;
    letters.forEach((ltr, r) => {
      const y = eqStartY + r * (eqRowH + eqGap) + eqRowH;
      ctx.font = `400 15.5px ${FONT_ROBOTO}`; ctx.fillStyle = '#1e293b'; ctx.textBaseline = 'alphabetic';
      drawTrackedText(ctx, (eqMap[ltr] || '1+1') + '=', bx - 10, y, 1.5, 'right');
      ctx.fillStyle = '#1e293b'; ctx.fillRect(bx, y - 2.5, 58, 2.5);
      if (isAnswer) {
        ctx.font = `700 16.5px ${FONT_FRANKLIN}`; ctx.fillStyle = '#16a34a'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(ltr, bx + 29, y - 6.5);
      }
    });
    ctx.restore();

    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme1/21.webp'), loadImage('assets/graphics/theme1/22.webp')]);
      drawImgByBox(ctx, lImg, { left: 1, bottom: 3, width: 116 });
      drawImgByBox(ctx, rImg, { right: 5, bottom: 7, width: 82 });
    } else if (themeId === 3) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme3/11.webp'), loadImage('assets/graphics/theme3/9.webp')]);
      drawImgByBox(ctx, lImg, { left: 11, bottom: 8, width: 85 });
      drawImgByBox(ctx, rImg, { right: 14, bottom: 11, width: 68 });
    }
  }

  // CLUE 4 (puzzleId 4 -> renderClue5): Morse Code (Chrome 150 metrics: key col1 x=77.5, y=227, step=42.5)
  async function drawClue4(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_ROBOTO, FONT_FRANKLIN, drawClueHeader, cleanLetters, loadImage, drawImgByBox, fillRoundRect } = H();
    drawClueHeader(ctx, clueNum, ['Dot, Dot, Dash Dash', 'Can you solve this in a flash?'], themeId);
    const cipher = {
      A:'•——', B:'•—', C:'••——', D:'•—•—', E:'—••—', F:'—•—•', G:'—•—', H:'•——•', I:'————',
      J:'••••', K:'—', L:'——••', M:'———•', N:'—•••', O:'——•', P:'••—', Q:'•••—', R:'•••——',
      S:'••', T:'——', U:'———', V:'—••', W:'•', X:'•—•', Y:'—•', Z:'—•——'
    };
    const drawMorse = (str, startX, cy, dotS, dashW, dashH, gap, color) => {
      let x = startX;
      ctx.fillStyle = color;
      for (const ch of str) {
        if (ch === '•') { ctx.beginPath(); ctx.arc(x + dotS / 2, cy, dotS / 2, 0, Math.PI * 2); ctx.fill(); x += dotS + gap; }
        else { fillRoundRect(ctx, x, cy - dashH / 2, dashW, dashH, dashH / 2); x += dashW + gap; }
      }
      return x - gap;
    };
    const morseWidth = (str, dotS, dashW, gap) => {
      let w = 0;
      for (let i = 0; i < str.length; i++) w += (str[i] === '•' ? dotS : dashW) + (i < str.length - 1 ? gap : 0);
      return w;
    };

    const cleaned = cleanLetters(spot);
    const word = cleaned ? cleaned.slice(0, 12) : 'PILLOW';
    const letters = word.split('');
    let rawW = 0;
    letters.forEach((l, i) => { rawW += morseWidth(cipher[l] || '•', 5, 11, 4) + (i < letters.length - 1 ? 15 : 0); });
    const sc = rawW > 380 ? 380 / rawW : 1;
    const dotS = 5 * sc, dashW = 11 * sc, dashH = Math.max(1.5, 2 * sc), symGap = 4 * sc, gGap = 15 * sc;
    const totalW = rawW * sc;
    let ex = (CARD_W - totalW) / 2;
    const encY = 196;

    ctx.save();
    letters.forEach(l => {
      const syms = cipher[l] || '•';
      const gw = morseWidth(syms, dotS, dashW, symGap);
      if (isAnswer) {
        ctx.font = `700 ${Math.max(12, 20 * sc)}px ${FONT_FRANKLIN}`; ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(l, ex + gw / 2, encY - Math.round(12 * Math.max(0.75, sc)));
      }
      drawMorse(syms, ex, encY, dotS, dashW, dashH, symGap, '#1e293b');
      ex += gw + gGap;
    });

    // Key table: 3 cols x 9 rows (Chrome 150 measured x=77.5, y=227, step=42.5, baseline syms right after 21px letter)
    const tableCols = [['A','B','C','D','E','F','G','H','I'],['J','K','L','M','N','O','P','Q','R'],['S','T','U','V','W','X','Y','Z','']];
    const colXs = [77.5, 211.25, 345];
    ctx.font = `400 26px ${FONT_ROBOTO}`; ctx.fillStyle = '#1e293b'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    tableCols.forEach((col, ci) => {
      col.forEach((ltr, ri) => {
        if (!ltr) return;
        const ty = 230 + ri * 42.5;
        ctx.fillText(ltr, colXs[ci] + 10.5, ty);
        drawMorse(cipher[ltr], colXs[ci] + 22.25, ty + 18.5, 4, 8, 2, 2.5, '#1e293b');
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

  // CLUE 5 (puzzleId 5 -> renderClue7): Wheel Decoder (Chrome 150: wheel @(75,268,330x330), numbers y=227.3)
  async function drawClue5(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, getLetterCountLocal, limitToMaxLettersLocal, loadImage } = H();
    drawClueHeader(ctx, clueNum, ['You are the best!', 'Follow the numbers and', 'you will know where to go next!'], themeId);
    const raw = (spot || '').trim().toUpperCase();
    const rawWord = getLetterCountLocal(raw) > 0 ? limitToMaxLettersLocal(raw, 15).trim() : 'FRIDGE';
    const words = rawWord.split(' ').filter(Boolean);
    const totalLetters = words.reduce((a, w) => a + w.length, 0);
    const totalSpaces = Math.max(0, words.length - 1);
    const estW = totalLetters * 45 + Math.max(0, totalLetters - words.length) * 7 + totalSpaces * 14;
    const sc = estW > 390 ? 390 / estW : 1;
    const m = 3.5 * sc, dW = 45 * sc, dH = 2 * sc, dMb = 5 * sc, numFs = 24 * sc, ansFs = 24 * sc, spW = 14 * sc;
    const totalRowW = words.reduce((a, w) => a + w.length * (dW + 2 * m), 0) + totalSpaces * spW;
    const topY = 219 + 15.5 * (1 - sc);
    let sx = (CARD_W - totalRowW) / 2;

    ctx.save();
    words.forEach((w, wi) => {
      if (wi > 0) sx += spW;
      for (const ch of w) {
        const isAlpha = /^[A-Z]$/.test(ch);
        const num = isAlpha ? (ch.charCodeAt(0) - 64) : ch;
        const cx = sx + m + dW / 2;
        if (isAnswer) {
          ctx.font = `700 ${ansFs}px ${FONT_FRANKLIN}`; ctx.fillStyle = '#16a34a';
          ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
          ctx.fillText(ch, cx, topY - 4);
        }
        ctx.fillStyle = '#1e293b'; ctx.fillRect(sx + m, topY, dW, dH);
        ctx.font = `400 ${numFs}px ${FONT_ROBOTO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
        ctx.fillText(String(num), cx, topY + dH + dMb);
        sx += dW + 2 * m;
      }
    });

    // Wheel centered at (240, 433), outer r=164.5, inner r=110.5
    const cx = CARD_W / 2, cy = 433, rOut = 164.5, rIn = 110.5;
    const rCenter = (rOut + rIn) / 2;
    const rLetter = rCenter + 11.5, rNum = rCenter - 11.5;
    const startDeg = -4, step = 360 / 26;

    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(cx, cy, rOut, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, rOut, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, rIn, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = '#1e293b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let i = 0; i < 26; i++) {
      const aRad = ((startDeg + i * step - 90) * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(cx + rIn * Math.cos(aRad), cy + rIn * Math.sin(aRad));
      ctx.lineTo(cx + rOut * Math.cos(aRad), cy + rOut * Math.sin(aRad));
      ctx.stroke();

      const midDeg = startDeg + (i + 0.5) * step;
      const midRad = ((midDeg - 90) * Math.PI) / 180;
      const rotRad = (midDeg * Math.PI) / 180;

      ctx.save();
      ctx.translate(cx + rLetter * Math.cos(midRad), cy + rLetter * Math.sin(midRad));
      ctx.rotate(rotRad); ctx.font = `600 26px ${FONT_FRANKLIN}`; ctx.fillText(String.fromCharCode(65 + i), 0, 1);
      ctx.restore();

      ctx.save();
      ctx.translate(cx + rNum * Math.cos(midRad), cy + rNum * Math.sin(midRad));
      ctx.rotate(rotRad); ctx.font = `400 21px ${FONT_ROBOTO}`; ctx.fillText(String(i + 1), 0, 1);
      ctx.restore();
    }
    ctx.restore();

    let gfxSrc = 'assets/graphics/theme1/4.webp', gw = 165, gx = 0, gy = -12;
    if (themeId === 2 || themeId === 4) { gfxSrc = 'assets/theme 2/eggs/E15.webp'; gw = 112; gy = 7; }
    else if (themeId === 3) { gfxSrc = 'assets/graphics/theme3/5.webp'; gw = 118; gy = 1; }
    const cImg = await loadImage(gfxSrc);
    const gh = (gw * (cImg.naturalHeight || 1)) / (cImg.naturalWidth || 1);
    ctx.drawImage(cImg, cx + gx - gw / 2, cy + gy - gh / 2, gw, gh);
  }

  // CLUE 6 (puzzleId 6 -> renderClue8): Missing Letters
  async function drawClue6(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, drawClueHeader, cleanLetters, loadImage, drawImgByBox } = H();
    drawClueHeader(ctx, clueNum, ['To find your next clue,', "you don't need a map.", 'Just unscramble the missing letters', "and you'll find it in a snap!"], themeId);
    const cleaned = cleanLetters(spot);
    const word = cleaned ? cleaned.slice(0, 15) : 'OVEN';
    const missingSet = new Set(word.split(''));
    const avail = [];
    for (let c = 65; c <= 90; c++) { const ch = String.fromCharCode(c); if (!missingSet.has(ch)) avail.push(ch); }
    const rows = Math.ceil(avail.length / 5);
    const tblW = 366, cw = tblW / 5, ch = 35, tx = (CARD_W - tblW) / 2, ty = 252;
    ctx.save();
    for (let r = 0; r < rows; r++) for (let col = 0; col < 5; col++) {
      const idx = r * 5 + col;
      if (idx >= avail.length) continue;
      const cx = tx + col * cw, cy = ty + r * ch;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(cx, cy, cw, ch);
    }
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    for (let r = 0; r < rows; r++) for (let col = 0; col < 5; col++) {
      const idx = r * 5 + col;
      if (idx >= avail.length) continue;
      const cx = tx + col * cw, cy = ty + r * ch;
      ctx.strokeRect(cx, cy, cw, ch);
    }
    ctx.font = `700 20px ${FONT_FRANKLIN}`; ctx.fillStyle = '#1e293b'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (let r = 0; r < rows; r++) for (let col = 0; col < 5; col++) {
      const idx = r * 5 + col;
      if (idx < avail.length) ctx.fillText(avail[idx], tx + (col + 0.5) * cw, ty + (r + 0.5) * ch + 0.5);
    }

    let lineW = 63, slotGap = 30, ansFs = 22;
    if (word.length > 4) {
      slotGap = word.length <= 7 ? 20 : (word.length <= 10 ? 12 : (word.length <= 12 ? 8 : 5));
      lineW = Math.min(63, Math.floor(((380 - Math.max(0, word.length - 1) * slotGap) / word.length) * 10) / 10);
      ansFs = lineW >= 26 ? 22 : (lineW >= 22 ? 20 : 18);
    }
    const totalW = word.length * lineW + Math.max(0, word.length - 1) * slotGap;
    let ax = (CARD_W - totalW) / 2;
    const lineY = 506;
    word.split('').forEach(c => {
      if (isAnswer) {
        ctx.font = `700 ${ansFs}px ${FONT_FRANKLIN}`; ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(c, ax + lineW / 2, lineY - 4);
      }
      ctx.fillStyle = '#1e293b'; ctx.fillRect(ax, lineY, lineW, 2);
      ax += lineW + slotGap;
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

  // CLUE 7 (puzzleId 7 -> renderClue9): Egg Maze
  async function drawClue7(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, CARD_H, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, drawImgByBox, getTintedMazeCanvas } = H();
    drawClueHeader(ctx, clueNum, ['Solve this maze to find the clue', 'and see where it leads you!'], themeId);
    const cleaned = cleanLetters(spot);
    const word = cleaned ? cleaned.slice(0, 10) : 'LIBRARY';
    const targetChars = word.split('');

    const tintedMaze = await getTintedMazeCanvas(themeId);
    ctx.drawImage(tintedMaze, 1, 1, CARD_W, CARD_H);

    if (isAnswer && targetChars.length > 0) {
      const d = [
        'M 1446 1004','L 1440 1112','L 1424 1128','L 1266 1132','L 1250 1148','L 1250 1204','L 1232 1222',
        'L 880 1226','L 862 1244','L 858 1304','L 874 1320','L 938 1328','L 956 1346','L 960 1502','L 996 1520',
        'L 1134 1524','L 1152 1542','L 1152 1676','L 1174 1716','L 1330 1720','L 1348 1738','L 1352 1796','L 1370 1814',
        'L 1602 1814','L 1622 1818','L 1640 1850','L 1640 1976','L 1620 2010','L 1484 2010','L 1444 2032','L 1450 2222',
        'L 1444 2286','L 1426 2304','L 1168 2300','L 1152 2284','L 1150 2136','L 1130 2108','L 782 2108','L 764 2126',
        'L 760 2282','L 778 2300','L 840 2308','L 858 2326','L 862 2480','L 878 2496','L 938 2504','L 956 2522',
        'L 956 2674','L 974 2692','L 1036 2700','L 1054 2718','L 1054 2890'
      ].join(' ');
      ctx.save();
      ctx.translate(1, 1); ctx.scale(CARD_W / 2480, CARD_H / 3508);
      ctx.strokeStyle = 'rgba(22, 163, 74, 0.8)'; ctx.lineWidth = 32; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.stroke(new Path2D(d));
      ctx.restore();
    }

    const slots = [
      { x: 1426, y: 1134 }, { x: 1261, y: 1181 }, { x: 863, y: 1279 }, { x: 980, y: 1540 },
      { x: 1152, y: 1687 }, { x: 1380, y: 1850 }, { x: 1633, y: 2002 }, { x: 1430, y: 2320 },
      { x: 1163, y: 2286 }, { x: 754, y: 2286 }, { x: 977, y: 2689 }
    ];
    const decoys = [
      { char:'R', x:754, y:1485 }, { char:'C', x:1230, y:1423 }, { char:'H', x:1540, y:1496 },
      { char:'K', x:1602, y:1713 }, { char:'B', x:858, y:1862 }, { char:'I', x:1245, y:1888 },
      { char:'D', x:677, y:2023 }, { char:'O', x:1643, y:2451 }, { char:'N', x:1442, y:2632 }
    ];
    const idxMap = { 1:[1], 2:[1,10], 3:[1,6,10], 4:[1,4,8,10], 5:[1,2,4,8,10], 6:[1,2,4,6,8,10], 7:[1,2,4,6,8,9,10], 8:[0,1,2,4,6,8,9,10], 9:[0,1,2,4,6,7,8,9,10], 10:[0,1,2,4,5,6,7,8,9,10] };
    const activeIdx = idxMap[targetChars.length] || [1];

    ctx.save();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    activeIdx.forEach((si, i) => {
      const s = slots[si], px = 1 + (s.x / 2480) * CARD_W, py = 1 + (s.y / 3508) * CARD_H;
      if (isAnswer) {
        ctx.fillStyle = '#dcfce7'; ctx.beginPath(); ctx.arc(px, py, 14, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = '#16a34a'; ctx.font = `700 18px ${FONT_ROBOTO}`;
      } else {
        ctx.fillStyle = '#1e293b'; ctx.font = `400 18px ${FONT_ROBOTO}`;
      }
      ctx.fillText(targetChars[i], px, py + 0.5);
    });
    ctx.font = `400 18px ${FONT_ROBOTO}`; ctx.fillStyle = '#1e293b';
    decoys.forEach(d => ctx.fillText(d.char, 1 + (d.x / 2480) * CARD_W, 1 + (d.y / 3508) * CARD_H + 0.5));

    let ansLineW = 24, ansGap = 6, ansFs = 20;
    if (targetChars.length >= 10) { ansLineW = 17; ansFs = 18; }
    else if (targetChars.length === 9) { ansLineW = 18; ansGap = 7; ansFs = 18; }
    else if (targetChars.length === 8) { ansLineW = 21; ansFs = 19; }
    const totalW = targetChars.length * ansLineW + Math.max(0, targetChars.length - 1) * ansGap;
    let ax = (CARD_W - totalW) / 2;
    const lineY = 626;
    targetChars.forEach(c => {
      if (isAnswer) {
        ctx.font = `700 ${ansFs}px ${FONT_FRANKLIN}`; ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
        ctx.fillText(c, ax + ansLineW / 2, lineY - 4);
      }
      ctx.fillStyle = '#1e293b'; ctx.fillRect(ax, lineY, ansLineW, 2);
      ax += ansLineW + ansGap;
    });
    ctx.restore();

    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme1/24.webp'), loadImage('assets/graphics/theme1/7.webp')]);
      drawImgByBox(ctx, lImg, { left: -5, bottom: 8, width: 118 });
      drawImgByBox(ctx, rImg, { right: 2, bottom: 7, width: 86 });
    } else if (themeId === 3) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme3/16.webp'), loadImage('assets/graphics/theme3/27.webp')]);
      drawImgByBox(ctx, lImg, { left: 3, bottom: -2, width: 92 });
      drawImgByBox(ctx, rImg, { right: 6, bottom: 7, width: 72 });
    }
  }

  global.PureCanvasClues = Object.assign(global.PureCanvasClues || {}, {
    1: drawClue1, 2: drawClue2, 3: drawClue3, 4: drawClue4, 5: drawClue5, 6: drawClue6, 7: drawClue7
  });
})(typeof window !== 'undefined' ? window : globalThis);
