const Path2D = globalThis.RecordedPath2D;
/**
 * Pure Canvas 2D Clue Drawers 25–32 (built cleanly from old/v1/index.html + real Chrome 150 print metrics).
 */
(function (global) {
  'use strict';
  function H() { return global.PureCanvasHelpers; }

  // CLUE 25 (puzzleId 25 -> renderClue25): Easter Cookie Letter Shift
  async function drawClue25(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_BASKERVILLE, drawClueHeader, cleanLetters, loadImage } = H();
    drawClueHeader(ctx, clueNum || 25, [
      'Each letter is standing one place',
      'behind where it belongs. Let them step',
      'forward to find your next clue.'
    ], themeId);

    const cleaned = cleanLetters(spot);
    const word = (cleaned ? cleaned.slice(0, 8) : 'LAUNDRY').toUpperCase();
    const letters = word.split('');
    const shift = (ch) => (ch < 'A' || ch > 'Z') ? ch : (ch === 'A' ? 'Z' : String.fromCharCode(ch.charCodeAt(0) - 1));
    let r1 = [], r2 = [];
    if (word.length <= 4) r1 = letters.map(shift);
    else {
      const half = Math.ceil(word.length / 2);
      r1 = word.slice(0, half).split('').map(shift);
      r2 = word.slice(half).split('').map(shift);
    }

    const isT1 = themeId === 1, isT3 = themeId === 3;
    const t1Colors = ['rgb(128,141,206)', 'rgb(198,211,160)', 'rgb(251,205,115)', 'rgb(153,223,251)', 'rgb(236,185,165)', 'rgb(251,114,159)', 'rgb(120,213,203)'];
    const t3Colors = ['rgb(130,142,206)', 'rgb(150,193,49)', 'rgb(255,144,193)', 'rgb(234,144,113)', 'rgb(97,209,202)', 'rgb(235,173,0)', 'rgb(171,203,170)', 'rgb(197,133,193)'];
    const getColor = (gIdx) => isT1 ? t1Colors[gIdx % t1Colors.length] : t3Colors[Math.min(gIdx, 7)];

    const drawRow = async (chars, topY, rowH, gOffset) => {
      if (!chars.length) return;
      if (isT1 || isT3) {
        const fontFam = isT1 ? FONT_FRANKLIN : FONT_BASKERVILLE;
        ctx.__emit(['flexRow', chars.map((ch, i) => ({
          t: 'c25Char', ch, col: getColor(gOffset + i),
          font: `700 117px ${fontFam}`
        })), CARD_W, 10, topY + rowH / 2 + 16]);
      } else {
        const imgs = await Promise.all(chars.map(ch => loadImage(`assets/graphics/clue25/design2/${ch}.webp`)));
        const ws = imgs.map(im => (rowH * (im.naturalWidth || 1)) / (im.naturalHeight || 1));
        const totalW = ws.reduce((a, b) => a + b, 0) + chars.length * 10;
        let x = (CARD_W - totalW) / 2;
        imgs.forEach((im, i) => {
          ctx.drawImage(im, x + 5, topY, ws[i], rowH);
          x += ws[i] + 10;
        });
      }
    };

    await drawRow(r1, 218, 104, 0);
    await drawRow(r2, 384, 108, r1.length);

    // Dashes at y=602 (w=32, mx=6.25)
    ctx.save();
    const step = 32 + 12.5;
    let dx = (CARD_W - letters.length * step) / 2;
    letters.forEach(ltr => {
      if (isAnswer) {
        ctx.font = `700 24px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ltr, dx + step / 2, 602 - 4);
      }
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(dx + 6.25, 602, 32, 2.5);
      dx += step;
    });
    ctx.restore();
  }

  // CLUE 26 (puzzleId 26 -> renderClue26): Spot The Difference
  async function drawClue26(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_BASKERVILLE, drawClueHeader, cleanLetters, loadImage, drawImgByBox } = H();
    drawClueHeader(ctx, clueNum || 26, [
      'Look closely at each pair,',
      "one thing isn't quite fair.",
      "Spot what's not the same,",
      'to find your next hiding place.'
    ], themeId, { headerTop: 54, poemSize: 13 });

    const cleaned = cleanLetters(spot);
    const targetWord = (cleaned && cleaned !== 'LIVINGROOM') ? cleaned : 'TELEVISION';
    const letters = (targetWord || 'TELEVISION').toUpperCase().split('');
    const folder = (themeId === 2 || themeId === 4) ? 'design2' : 'design1';

    const D1 = [
      { file: 'basket.webp', x: 41, y: 203, w: 78 }, { file: '6.webp', x: 127, y: 204, w: 52, rot: 9 },
      { file: 'Hairband.webp', x: 193, y: 210, w: 86 }, { file: '10.webp', x: 292, y: 207, w: 65 }, { file: 'Cake.webp', x: 373, y: 203, w: 70 },
      { file: 'Tree.webp', x: 33, y: 300, w: 82 }, { file: 'Sofa.webp', x: 119, y: 308, w: 158 }, { file: '24.webp', x: 276, y: 305, w: 70 }, { file: 'basket.webp', x: 370, y: 303, w: 78 },
      { file: 'Television.webp', x: 103, y: 400, w: 117 }, { file: '6.webp', x: 236, y: 381, w: 52, rot: 8 }, { file: 'Tree.webp', x: 298, y: 348, w: 82 }, { file: '10.webp', x: 382, y: 402, w: 65 },
      { file: 'Cake.webp', x: 36, y: 466, w: 68 }, { file: '24.webp', x: 111, y: 510, w: 70 }, { file: 'Sofa.webp', x: 192, y: 495, w: 158 }, { file: 'Hairband.webp', x: 358, y: 500, w: 86 }
    ];
    const D2 = [
      { file: 'basket.webp', x: 41, y: 203, w: 78 }, { file: '6.webp', x: 127, y: 204, w: 60 },
      { file: 'Hairband.webp', x: 193, y: 210, w: 86 }, { file: '10.webp', x: 301, y: 198, w: 60, rot: 19 }, { file: 'Cake.webp', x: 375, y: 202, w: 70 },
      { file: 'Tree.webp', x: 27, y: 327, w: 82 }, { file: 'Sofa.webp', x: 113, y: 308, w: 158 }, { file: '24.webp', x: 281, y: 307, w: 76, rot: 14 }, { file: 'basket.webp', x: 375, y: 303, w: 78 },
      { file: 'Television.webp', x: 103, y: 400, w: 117 }, { file: '6.webp', x: 235, y: 396, w: 60 }, { file: 'Tree.webp', x: 302, y: 371, w: 82 }, { file: '10.webp', x: 386, y: 402, w: 60, rot: 19 },
      { file: 'Cake.webp', x: 31, y: 466, w: 68 }, { file: '24.webp', x: 106, y: 509, w: 76, rot: 14 }, { file: 'Sofa.webp', x: 192, y: 495, w: 158 }, { file: 'Hairband.webp', x: 358, y: 500, w: 86 }
    ];
    const D4 = [
      { file: 'basket.webp', x: 41, y: 203, w: 78 }, { file: '6a.webp', x: 127, y: 204, w: 52, rot: 9 },
      { file: 'Hairband.webp', x: 193, y: 210, w: 86 }, { file: '10a.webp', x: 296, y: 219, w: 60, rot: 19 }, { file: 'Cake.webp', x: 375, y: 202, w: 70 },
      { file: 'Tree.webp', x: 27, y: 327, w: 82 }, { file: 'Sofa.webp', x: 113, y: 308, w: 158 }, { file: '24.webp', x: 281, y: 307, w: 76, rot: 14 }, { file: 'basket.webp', x: 375, y: 303, w: 78 },
      { file: 'Television.webp', x: 103, y: 400, w: 117 }, { file: '6a.webp', x: 236, y: 382, w: 52, rot: 8 }, { file: 'Tree.webp', x: 302, y: 371, w: 82 }, { file: '10a.webp', x: 386, y: 411, w: 60, rot: 19 },
      { file: 'Cake.webp', x: 31, y: 466, w: 68 }, { file: '24.webp', x: 106, y: 509, w: 76, rot: 14 }, { file: 'Sofa.webp', x: 192, y: 495, w: 158 }, { file: 'Hairband.webp', x: 358, y: 500, w: 86 }
    ];
    const D3 = [
      { file: 'basket.webp', x: 41, y: 203, w: 78 }, { file: '6a.webp', x: 127, y: 204, w: 52, rot: 9 },
      { file: 'Hairband.webp', x: 193, y: 210, w: 86 }, { file: '10a.webp', x: 292, y: 207, w: 65 }, { file: 'Cake.webp', x: 373, y: 203, w: 70 },
      { file: 'Tree.webp', x: 33, y: 300, w: 82 }, { file: 'Sofa.webp', x: 119, y: 308, w: 158 }, { file: '24a.webp', x: 280, y: 301, w: 70 }, { file: 'basket.webp', x: 370, y: 303, w: 78 },
      { file: 'Television.webp', x: 103, y: 400, w: 117 }, { file: '6a.webp', x: 236, y: 381, w: 52, rot: 8 }, { file: 'Tree.webp', x: 298, y: 348, w: 82 }, { file: '10a.webp', x: 380, y: 402, w: 65 },
      { file: 'Cake.webp', x: 36, y: 466, w: 68 }, { file: '24a.webp', x: 113, y: 510, w: 70 }, { file: 'Sofa.webp', x: 192, y: 495, w: 158 }, { file: 'Hairband.webp', x: 358, y: 500, w: 86 }
    ];
    const items = themeId === 2 ? D2 : (themeId === 4 ? D4 : (themeId === 3 ? D3 : D1));
    const imgs = {};
    await Promise.all([...new Set(items.map(i => i.file))].map(async f => {
      imgs[f] = await loadImage(`assets/graphics/clue26/${folder}/${f}`);
    }));
    items.forEach(it => drawImgByBox(ctx, imgs[it.file], { left: it.x, top: it.y, width: it.w, rot: it.rot || 0, origin: 'center' }));

    const dW = 23, dH = 2, gap = 3.5, totalW = letters.length * dW + Math.max(0, letters.length - 1) * gap;
    let sx = (CARD_W - totalW) / 2;
    ctx.save();
    letters.forEach(ltr => {
      if (isAnswer) {
        ctx.font = `700 21px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ltr, sx + dW / 2, 625 - 4);
      }
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(sx, 625, dW, dH);
      sx += dW + gap;
    });
    ctx.restore();
  }

  // CLUE 27 (puzzleId 27 -> renderClue27): Bunny Board Riddle
  async function drawClue27(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_BASKERVILLE, drawClueHeader, cleanLetters, loadImage, drawImgContain, fillRoundRect } = H();
    drawClueHeader(ctx, clueNum || 27, [
      'The first letter for each word has gone last.',
      'Rearrange what is not in place at your pace!'
    ], themeId, { headerTop: 54 });

    const cleaned = cleanLetters(spot);
    const letters = (cleaned ? cleaned.slice(0, 12) : 'FRIDGE').toUpperCase().split('');
    const isD2 = themeId === 2 || themeId === 4, isD3 = themeId === 3;
    const design = isD3 ? 'design3' : (isD2 ? 'design2' : 'design1');

    let bunnyX = 13.5, bunnyY = 154.5, bunnyW = 453, textX = 110, textY = 413.4, textW = 260, textFs = 17.5, color = '#991b1b', slotsY = 616;
    if (isD3) { bunnyW = 400; bunnyX = 40; bunnyY = 171; textX = 110; textY = 377.9; textFs = 19; slotsY = 600; }
    else if (isD2) { bunnyW = 407; bunnyX = 36.5; bunnyY = 180.9; textX = 77.6; textY = 319.3; textFs = 19; color = '#000000'; slotsY = 600; }

    let img;
    try { img = await loadImage(`assets/graphics/clue27/${design}.webp`); }
    catch (_) { img = await loadImage('assets/graphics/clue27.webp'); }
    drawImgContain(ctx, img, bunnyX + bunnyW / 2, bunnyY + bunnyW / 2, bunnyW, bunnyW);

    const lines = isAnswer
      ? ['I guard your meals', 'and keep them cold, fresh', 'fruits and drinks are', 'safely stored.', 'I hum quietly both day', 'and night, open my', 'door and find a frosty sight.']
      : ['I uardg oury ealsm', 'nda eepk hemt oldc, reshf', 'ruitsf nda rinksd rea', 'afelys toreds.', 'I umh uietlyq othb ayd', 'nda ightn, peno ym', 'oord nda indf a rostyf ights.'];

    ctx.save();
    ctx.font = `600 ${textFs}px ${FONT_BASKERVILLE}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineWidth = 0.7;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    const lh = textFs * 1.35;
    lines.forEach((ln, idx) => {
      const ly = textY + idx * lh + lh / 2;
      ctx.strokeText(ln, textX + textW / 2, ly);
      ctx.fillText(ln, textX + textW / 2, ly);
    });

    const dW = letters.length > 8 ? 26 : 38, gap = letters.length > 8 ? 6 : 10, lFs = letters.length > 8 ? 20 : 24;
    const totalW = letters.length * dW + Math.max(0, letters.length - 1) * gap;
    let sx = (CARD_W - totalW) / 2;
    letters.forEach(ch => {
      if (isAnswer) {
        ctx.font = `700 ${lFs}px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ch, sx + dW / 2, slotsY + 24);
      }
      ctx.fillStyle = color;
      fillRoundRect(ctx, sx, slotsY + 28, dW, 2.5, 1);
      sx += dW + gap;
    });
    ctx.restore();
  }

  // CLUE 28 (puzzleId 28 -> renderClue28): Trash Can Picture Puzzle
  async function drawClue28(ctx, spot, isAnswer, themeId, clueNum) {
    const { FONT_FRANKLIN, drawClueHeader, loadImage, drawImgByBox, fillRoundRect } = H();
    drawClueHeader(ctx, clueNum || 28, ["You're moving too fast", 'solve this picture puzzle', 'and have a blast!'], themeId);

    const [bagImg, canImg] = await Promise.all([
      loadImage('assets/graphics/theme3/19.webp'),
      loadImage('assets/graphics/theme3/18.webp')
    ]);
    drawImgByBox(ctx, bagImg, { left: 50, top: 226, width: 180 });
    drawImgByBox(ctx, canImg, { left: 326, top: 255, width: 63 });

    const drawWord = (chars, startX, topY) => {
      let x = startX;
      chars.forEach(ch => {
        if (isAnswer) {
          ctx.font = `700 24px ${FONT_FRANKLIN}`;
          ctx.fillStyle = '#16a34a';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(ch, x + 17.5, topY + 28 - 2);
        }
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, x, topY + 30, 35, 2, 1);
        x += 35 + 6;
      });
    };
    ctx.save();
    drawWord(['T', 'R', 'A', 'S', 'H'], 55, 468);
    drawWord(['C', 'A', 'N'], 307, 468);
    ctx.restore();
  }

  // CLUE 29 (puzzleId 29 -> renderClue29): Crossword Riddle (3-pass!)
  async function drawClue29(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_BASKERVILLE, FONT_ROBOTO, drawClueHeader, strokeRectInset } = H();
    drawClueHeader(ctx, clueNum || 29, ["Find the answer, it's up to you,", "solve it right, and here's your clue!"], themeId);

    const crosswordData = [
      { num: 1, word: 'CAKE', colOffset: 0, clue: ["1. What's sweet and round, with layers inside,", 'frosted and baked for a birthday ride?'] },
      { num: 2, word: 'FLOWER', colOffset: -2, clue: ['2. What blooms in the garden, colorful and bright,', 'with petals that open in the warm sunlight?'] },
      { num: 3, word: 'UMBRELLA', colOffset: 0, clue: ['3. What keeps you dry when skies turn gray,', 'and opens wide on a rainy day?'] },
      { num: 4, word: 'UNICORN', colOffset: -3, clue: ['4. With a single horn and a magical charm, what', 'mythical creature brings joy and calm?'] },
      { num: 5, word: 'BIRTHDAY', colOffset: -4, clue: ['5. What special day comes once a year,', 'to celebrate you and bring cheer?'] }
    ];

    const cs = 34.5, bw = 2, step = cs - bw; // 32.5
    const gridW = 12 * step + bw; // 392 (col 0..11)
    const startX = (CARD_W - gridW) / 2 + 1; // 45 (Chrome 150 verified: cell 0 at x=175!)
    const startY = 172;

    ctx.save();
    // Pass 1: cell fills
    crosswordData.forEach((rowObj, rIdx) => {
      const y = startY + rIdx * step;
      rowObj.word.split('').forEach((_, cIdx) => {
        const colNum = rowObj.colOffset + cIdx;
        const x = startX + (colNum + 4) * step;
        ctx.fillStyle = colNum === 0 ? '#eef7ee' : '#ffffff';
        ctx.fillRect(x, y, cs, cs);
      });
    });

    // Pass 2: crisp 2px borders
    ctx.strokeStyle = '#000000';
    crosswordData.forEach((rowObj, rIdx) => {
      const y = startY + rIdx * step;
      rowObj.word.split('').forEach((_, cIdx) => {
        const colNum = rowObj.colOffset + cIdx;
        const x = startX + (colNum + 4) * step;
        strokeRectInset(ctx, x, y, cs, cs, bw);
      });
    });

    // Pass 3: numbers + solved letters
    crosswordData.forEach((rowObj, rIdx) => {
      const y = startY + rIdx * step;
      rowObj.word.split('').forEach((ch, cIdx) => {
        const colNum = rowObj.colOffset + cIdx;
        const x = startX + (colNum + 4) * step;
        if (cIdx === 0) {
          ctx.font = `500 ${Math.round(cs * 0.32)}px ${FONT_ROBOTO}`;
          ctx.fillStyle = '#000000';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(`${rowObj.num}.`, x + bw + 3, y + bw + 1);
        }
        if (isAnswer) {
          ctx.font = `700 20px ${FONT_FRANKLIN}`;
          ctx.fillStyle = '#16a34a';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(ch, x + cs / 2, y + cs / 2 + 1);
        }
      });
    });

    // Riddles list at y=384.5, width=390 centered
    ctx.font = `400 14.5px ${FONT_ROBOTO}`;
    ctx.fillStyle = '#334155';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    let ry = 388;
    const lh = 14.5 * 1.35;
    crosswordData.forEach((it, idx) => {
      it.clue.forEach(ln => { ctx.fillText(ln, CARD_W / 2, ry); ry += lh; });
      if (idx < crosswordData.length - 1) ry += 12;
    });
    ctx.restore();
  }

  // CLUE 30 (puzzleId 30 -> renderClue3): Mirrored Text Riddle
  async function drawClue30(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, loadImage, drawImgContain, fillRoundRect } = H();
    drawClueHeader(ctx, clueNum || 30, [
      "Here's your next clue for you",
      'to inspect. You may take a',
      'moment to sit and reflect.'
    ], themeId);

    // Center graphic box matches Chrome 150 (P32: y=207.44, 130x222.16 for theme1)
    const gTop = 145, gH = 348;
    let src = '', gw = 130;
    if (themeId === 1) { src = 'assets/graphics/theme1/1.webp'; gw = 130; }
    else if (themeId === 2 || themeId === 4) { src = 'assets/theme 2/eggs/egg2.webp'; gw = 300; }
    else if (themeId === 3) { src = 'assets/graphics/clue26/design1/10a.webp'; gw = 200; }
    if (src) {
      const img = await loadImage(src);
      drawImgContain(ctx, img, CARD_W / 2, gTop + gH / 2, gw, 380);
    }

    const lines = ['I have four legs.', "But I don't have feet.", 'You sit next to me', "When it's time to eat."];
    const textTop = 447.52, lh = 24 * 1.6;
    ctx.save();
    ctx.translate(CARD_W / 2, textTop + lines.length * lh / 2);
    if (!isAnswer) ctx.scale(-1, 1);
    ctx.font = `400 24px ${FONT_ROBOTO}`;
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    lines.forEach((ln, i) => ctx.fillText(ln, 0, (-lines.length / 2 + i + 0.5) * lh + 1));
    ctx.restore();

    const answerWord = (spot || '').trim().toUpperCase() || 'DINING TABLE';
    const words = answerWord.split(/\s+/).filter(Boolean);
    const dW = 21, dGap = 3, wGap = 11;
    const totalW = words.reduce((a, w) => a + w.length * dW + Math.max(0, w.length - 1) * dGap, 0) + Math.max(0, words.length - 1) * wGap;
    let sx = (CARD_W - totalW) / 2;
    const ansTop = 603;
    ctx.save();
    words.forEach((w, wi) => {
      if (wi > 0) sx += wGap;
      for (const ch of w) {
        if (isAnswer) {
          ctx.font = `700 18px ${FONT_FRANKLIN}`;
          ctx.fillStyle = '#16a34a';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(ch, sx + dW / 2, ansTop + 20);
        }
        ctx.fillStyle = '#1e293b';
        fillRoundRect(ctx, sx, ansTop + 24, dW, 2, 1);
        sx += dW + dGap;
      }
    });
    ctx.restore();
  }

  // CLUE 31 (puzzleId 31 -> renderClue6): 5x5 Coordinate Word Grid
  async function drawClue31(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, FONT_BASKERVILLE, drawClueHeader, cleanLetters, loadImage, drawImgByBox, drawImgContain, strokeRectInset } = H();
    drawClueHeader(ctx, clueNum || 31, ['Use the grid and answer you will see,', 'will show where your next clue will be'], themeId);

    const gridWords = [
      ["don't", 'when', 'for', 'people', 'this'],
      ['spin', 'they', 'keys', 'you', 'but'],
      ['lock', 'wash', 'hands', 'you', 'watch'],
      ['let', 'open', 'up', 'head', 'me'],
      ['when', 'me', 'dirty', 'A', 'in']
    ];
    const isEgg = themeId === 2 || themeId === 4;
    const rowIconsSrc = isEgg
      ? ['assets/theme 2/eggs/E1.webp', 'assets/theme 2/eggs/E16.webp', 'assets/theme 2/eggs/E2.webp', 'assets/theme 2/eggs/E7.webp', 'assets/theme 2/eggs/E19.webp']
      : ['assets/graphics/theme1/13.webp', 'assets/graphics/theme1/14.webp', 'assets/graphics/theme1/15.webp', 'assets/graphics/theme1/16.webp', 'assets/graphics/theme1/17.webp'];
    const rowIcons = await Promise.all(rowIconsSrc.map(s => loadImage(s)));

    const cellS = 50, colGap = 8, rowGap = 10;
    const gridW = 5 * cellS + 4 * colGap; // 282
    const gridLeft = CARD_W / 2 + 20 - gridW / 2; // 119 (Chrome 150 verified!)
    const gridTop = 192; // 172 - 7 + 25 + 2
    const rowIconSize = isEgg ? 43 : 45;
    const rowIconsX = isEgg ? -14 : -15;
    const rowIconsRot = isEgg ? -15 : 0;

    ctx.save();
    // Column numbers 1..5 at y=165
    ctx.font = `400 25px Arial, Helvetica, sans-serif`;
    ctx.fillStyle = '#1e293b';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    for (let c = 0; c < 5; c++) ctx.fillText(String(c + 1), gridLeft + c * (cellS + colGap) + cellS / 2, gridTop - 2);

    // Row icons + 5x5 boxes (bw=1 Chrome 150 verified!)
    for (let r = 0; r < 5; r++) {
      const ry = gridTop + r * (cellS + rowGap);
      const icx = gridLeft + 14 + rowIconsX - rowIconSize / 2;
      const icy = ry - 3 + cellS / 2;
      ctx.save();
      ctx.translate(icx, icy);
      if (rowIconsRot) ctx.rotate((rowIconsRot * Math.PI) / 180);
      drawImgContain(ctx, rowIcons[r], 0, 0, rowIconSize, rowIconSize);
      ctx.restore();

      for (let c = 0; c < 5; c++) {
        const cx = gridLeft + c * (cellS + colGap);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(cx, ry, cellS, cellS);
        ctx.strokeStyle = '#94a3b8';
        strokeRectInset(ctx, cx, ry, cellS, cellS, 1);
        ctx.font = `400 14.5px ${FONT_ROBOTO}`;
        ctx.fillStyle = '#1e293b';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(gridWords[r][c], cx + cellS / 2, ry + cellS / 2 + 0.5);
      }
    }

    // Answer slots (2 rows of 4)
    const coordIconS = isEgg ? 27 : 29;
    const slotDefs = [
      [{ row: 3, col: 4 }, { row: 4, col: 1 }, { row: 1, col: 4 }, { row: 5, col: 5 }],
      [{ row: 1, col: 2 }, { row: 2, col: 4 }, { row: 4, col: 2 }, { row: 1, col: 5 }]
    ];
    let ay = 516;
    slotDefs.forEach(row => {
      const rowW = 4 * 57 + 3 * 10;
      let ax = (CARD_W - rowW) / 2;
      row.forEach(s => {
        if (isAnswer) {
          ctx.font = `700 14px ${FONT_FRANKLIN}`;
          ctx.fillStyle = '#16a34a';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(gridWords[s.row - 1][s.col - 1], ax + 28.5, ay - 4);
        }
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(ax, ay, 57, 1);
        ctx.__emit(['flexRow', [{
          t: 'c31Lbl', ax, ay, boxW: 57, iconS: coordIconS,
          img: rowIcons[s.row - 1].__asset, text: String(s.col),
          font: '400 25px Arial, Helvetica, sans-serif', col: '#1e293b'
        }], CARD_W, 0, ay]);
        ax += 57 + 10;
      });
      ay += 1 + 4 + coordIconS + 30;
    });

    if (isAnswer) {
      const cleaned = cleanLetters(spot);
      const solWord = (cleaned && cleaned.length >= 3 && cleaned !== 'UNDERTHECOUCH') ? cleaned : 'DOOR';
      const solLtrs = solWord.split('');
      let solDW = 32, solGap = 12, solFs = 22;
      const natW = solLtrs.length * solDW + Math.max(0, solLtrs.length - 1) * solGap;
      if (natW > 306) {
        const sc = 306 / natW;
        solDW = Math.floor(solDW * sc); solGap = Math.max(3, Math.floor(solGap * sc)); solFs = Math.max(12, Math.round(solFs * sc));
      }
      const totalSolW = solLtrs.length * solDW + Math.max(0, solLtrs.length - 1) * solGap;
      let sx = (CARD_W - totalSolW) / 2;
      const sy = 650;
      solLtrs.forEach(ltr => {
        ctx.font = `700 ${solFs}px ${FONT_FRANKLIN}`;
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ltr, sx + solDW / 2, sy - 4);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(sx, sy, solDW, 2);
        sx += solDW + solGap;
      });
    }
    ctx.restore();

    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme1/11.webp'), loadImage('assets/graphics/theme1/21.webp')]);
      drawImgByBox(ctx, lImg, { left: 12, bottom: 14, width: 64, rot: -15, origin: 'center' });
      drawImgByBox(ctx, rImg, { right: -2, bottom: 8, width: 86 });
    } else if (themeId === 3) {
      const [lImg, rImg] = await Promise.all([loadImage('assets/graphics/theme3/6.webp'), loadImage('assets/graphics/theme3/12.webp')]);
      drawImgByBox(ctx, lImg, { left: 18, bottom: 8, width: 52 });
      drawImgByBox(ctx, rImg, { right: 9, bottom: 12, width: 63 });
    }
  }

  // CLUE 32 (puzzleId 32 -> renderClue10): Picture Rebus (SING + PINK = SINK)
  async function drawClue32(ctx, spot, isAnswer, themeId, clueNum) {
    const { CARD_W, FONT_FRANKLIN, FONT_ROBOTO, drawClueHeader, cleanLetters, loadImage, drawImgByBox, fillRoundRect, strokeRoundRectInset } = H();
    drawClueHeader(ctx, clueNum || 32, ["You're moving too fast", 'solve this picture puzzle', 'and have a blast!'], themeId);

    const design = themeId === 3 ? 'design3' : ((themeId === 2 || themeId === 4) ? 'design2' : 'design1');
    const textColor = (themeId === 2 || themeId === 4) ? '#1e293b' : '#3d2314';
    const targetChars = (cleanLetters(spot || 'SINK') || 'SINK').split('');

    const pic1Img = await loadImage(`assets/graphics/clue32/${design}.webp`);
    if (themeId === 1) drawImgByBox(ctx, pic1Img, { left: 80, top: 183, width: 139 });
    else drawImgByBox(ctx, pic1Img, { left: 62, top: 183, width: 167 });

    // Pic 2 pink color block
    ctx.save();
    ctx.fillStyle = '#f6c0c6';
    fillRoundRect(ctx, 275, 241, 159, 159, 4);
    ctx.strokeStyle = 'rgba(0,0,0,0.08)';
    strokeRoundRectInset(ctx, 275, 241, 159, 159, 4, 1);

    const drawRebusRow = (slots, startX, topY) => {
      ctx.__emit(['flexRow', [{
        t: 'c32Row', slots, startX, topY, isAnswer, textColor,
        fontFam: FONT_ROBOTO, ansFontFam: FONT_FRANKLIN
      }], CARD_W, 0, topY]);
    };

    const w1 = ['S', 'I', 'N', 'G'].map((ch, idx) => ({ isBlank: idx === 0 || idx === 1, ch, num: idx + 1, val: targetChars[idx] || ch }));
    const w2 = ['P', 'I', 'N', 'K'].map((ch, idx) => ({ isBlank: idx === 2 || idx === 3, ch, num: idx + 1, val: targetChars[idx] || ch }));
    drawRebusRow(w1, 89, 448);
    drawRebusRow(w2, 288, 448);

    const finW = targetChars.length * 37 + Math.max(0, targetChars.length - 1) * 4;
    const finSlots = targetChars.map((ch, idx) => ({ isBlank: true, num: idx + 1, val: ch }));
    drawRebusRow(finSlots, CARD_W / 2 + 1 - finW / 2, 526);
    ctx.restore();
  }

  global.PureCanvasClues = Object.assign(global.PureCanvasClues || {}, {
    25: drawClue25, 26: drawClue26, 27: drawClue27, 28: drawClue28,
    29: drawClue29, 30: drawClue30, 31: drawClue31, 32: drawClue32
  });
})(typeof window !== 'undefined' ? window : globalThis);
