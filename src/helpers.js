/**
 * Pure Canvas 2D Core Helpers & Card Recorder (Cloudflare Worker).
 * Built directly from verified v1_canvas_core.js so output is pixel-identical to v1.
 */
import { createAssetRef as __createAssetRef, createCardRecorder, RecordedPath2D } from './canvas-recorder.js';
globalThis.RecordedPath2D = RecordedPath2D;

/**
 * Pure Canvas 2D Card Renderer — Built cleanly from old/v1/index.html + real Chrome 150 print metrics.
 * Logical card space: 480 x 678.9677 px, rendered at 2480 x 3508 px (300 DPI A4).
 * Zero external capture libraries, zero print dialog, Safari 15-safe rounded rectangles.
 */
(function (global) {
  'use strict';

  const PX_W = 2480;
  const PX_H = 3508;
  const CARD_W = 480;
  const SCALE = PX_W / CARD_W;
  const CARD_H = PX_H / SCALE;

  const FONT_FRANKLIN = "'Franklin Gothic Medium', 'Franklin Gothic', sans-serif";
  const FONT_BASKERVILLE = "'Baskerville BT Roman', 'Baskerville', 'Libre Baskerville', Georgia, serif";
  const FONT_ROBOTO = "'Roboto', -apple-system, BlinkMacSystemFont, sans-serif";
  const FONT_GREAT_VIBES = "'Great Vibes', cursive";
  const FONT_NUNITO = "'Nunito', sans-serif";
  const FONT_COMIC = "'Comic Helvetic', 'Comic Sans MS', sans-serif";
  const FONT_CANDY = "'Candy Christmas', cursive, sans-serif";

  // Exact Design 2 Egg Border slots (from old/v1/index.html)
  // Symmetrical Design 2 egg border slots (mirrored across X=50% and Y=50% with flipped stripes)
  const EGG_BORDER_SLOTS = (() => {
    const mirror = (x, y, rot, sx = 1, sy = 1, scale = 1) => ({ x, y, rot, sx, sy, scale });
    const slots = [];
    const topLeft = [
      { x: 19.5, y: 1.2, rot: 80, scale: 1 },
      { x: 41.0, y: 1.2, rot: -90, scale: 1 }
    ];
    for (const s of topLeft) {
      slots.push(mirror(s.x, s.y, s.rot, 1, 1, s.scale));
      slots.push(mirror(100 - s.x, s.y, -s.rot, -1, 1, s.scale));
      slots.push(mirror(s.x, 100 - s.y, -s.rot, 1, -1, s.scale));
      slots.push(mirror(100 - s.x, 100 - s.y, s.rot, -1, -1, s.scale));
    }
    const sideUpperLeft = [
      { x: 1.5, y: 3.8, rot: 143, scale: 1 },
      { x: 1.8, y: 17.6, rot: -145, scale: 1 },
      { x: 1.5, y: 33.8, rot: 38, scale: 1 }
    ];
    for (const s of sideUpperLeft) {
      slots.push(mirror(s.x, s.y, s.rot, 1, 1, s.scale));
      slots.push(mirror(100 - s.x, s.y, -s.rot, -1, 1, s.scale));
      slots.push(mirror(s.x, 100 - s.y, -s.rot, 1, -1, s.scale));
      slots.push(mirror(100 - s.x, 100 - s.y, s.rot, -1, -1, s.scale));
    }
    // Horizontal midline egg mirrored left to right only.
    slots.push(mirror(1.4, 50.0, 158, 1, 1, 1));
    slots.push(mirror(98.6, 50.0, -158, -1, 1, 1));
    return slots;
  })();

  // Exact Design 2 egg mapping per puzzleId (from old/v1/index.html)
  const THEME2_CLUE_EGGS = {
    1: 1, 2: 0, 3: 16, 4: 13, 5: 0, 6: 18, 7: 19, 8: 12, 9: 2, 10: 0,
    11: 0, 12: 14, 13: 0, 14: 45, 15: 0, 16: 0, 17: 42, 18: 0, 19: 0,
    20: 0, 21: 0, 22: 49, 23: 0, 24: 0, 25: 0, 26: 0, 27: 0, 28: 41,
    29: 8, 30: 0, 31: 0, 32: 0
  };

  function getAssetEggSrc(eggNum) {
    const emb = global.EmbeddedAssets && global.EmbeddedAssets.theme2Eggs;
    if (emb && emb[eggNum]) return emb[eggNum];
    if (typeof eggNum === 'number' && eggNum >= 38 && eggNum <= 49) return `assets/theme 2/eggs/${eggNum}.webp`;
    return `assets/theme 2/eggs/E${eggNum}.webp`;
  }

  function loadImage(src) {
    if (!src) return Promise.reject(new Error("Missing image src"));
    return Promise.resolve(__createAssetRef(src));
  }

  async function getTintedMazeCanvas(themeId) {
    const isWarmBrown = (themeId === 1 || themeId === 3);
    return { __tintMaze: isWarmBrown ? 'warm' : 'grey', width: PX_W, height: PX_H };
  }

  function cleanLetters(str) {
    return String(str || '').toUpperCase().replace(/[^A-Z]/g, '');
  }

  function getLetterCountLocal(str) {
    return cleanLetters(str).length;
  }

  function limitToMaxLettersLocal(str, max) {
    if (typeof global.limitToMaxLetters === 'function') return global.limitToMaxLetters(str, max);
    let count = 0, out = '';
    for (const ch of String(str || '')) {
      if (/[a-zA-Z]/.test(ch)) { if (count >= max) break; count++; }
      out += ch;
    }
    return out;
  }

  function drawImgByBox(ctx, img, opts) {
    const natW = img.naturalWidth || img.width || 1;
    const natH = img.naturalHeight || img.height || 1;
    const w = opts.width || (opts.height ? (opts.height * natW) / natH : natW);
    const h = opts.height || (w * natH) / natW;
    const x = opts.left !== undefined ? opts.left : (opts.right !== undefined ? CARD_W - opts.right - w : 0);
    const y = opts.top !== undefined ? opts.top : (opts.bottom !== undefined ? CARD_H - opts.bottom - h : 0);
    const rot = opts.rot ? (opts.rot * Math.PI) / 180 : 0;
    const sx = opts.scaleX !== undefined ? opts.scaleX : 1;
    const sy = opts.scaleY !== undefined ? opts.scaleY : 1;
    let ox = w / 2, oy = h / 2;
    if (opts.origin === 'bottom-center') { ox = w / 2; oy = h; }
    else if (opts.origin === 'bottom-left') { ox = 0; oy = h; }
    else if (opts.origin === 'bottom-right') { ox = w; oy = h; }
    else if (opts.origin === 'top-left') { ox = 0; oy = 0; }
    ctx.save();
    ctx.translate(x + ox, y + oy);
    if (rot) ctx.rotate(rot);
    if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
    ctx.drawImage(img, -ox, -oy, w, h);
    ctx.restore();
  }

  function drawImgContain(ctx, img, cx, cy, boxW, boxH) {
    const natW = img.naturalWidth || img.width || 1;
    const natH = img.naturalHeight || img.height || 1;
    const s = Math.min(boxW / natW, boxH / natH);
    const dw = natW * s;
    const dh = natH * s;
    ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  }

  function drawTrackedText(ctx, text, x, y, tracking, align = 'center', maxW = 0) {
    const op = ['tt', String(text || ''), x, y, tracking, align];
    if (maxW > 0) op.push(maxW);
    ctx.__emit(op);
  }

  // Safari 15-safe rounded rectangles using quadraticCurveTo
  function traceRoundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }
  function fillRoundRect(ctx, x, y, w, h, r) { traceRoundRect(ctx, x, y, w, h, r); ctx.fill(); }
  function strokeRoundRect(ctx, x, y, w, h, r) { traceRoundRect(ctx, x, y, w, h, r); ctx.stroke(); }
  function strokeRectInset(ctx, x, y, w, h, lw) {
    const half = lw / 2;
    ctx.lineWidth = lw;
    ctx.strokeRect(x + half, y + half, Math.max(0, w - lw), Math.max(0, h - lw));
  }
  function strokeRoundRectInset(ctx, x, y, w, h, r, lw) {
    const half = lw / 2;
    ctx.lineWidth = lw;
    strokeRoundRect(ctx, x + half, y + half, Math.max(0, w - lw), Math.max(0, h - lw), Math.max(0, r - half));
  }

  // Note: Card export omits DOM box-shadow/text-shadow/filter (except tinted maze SVG) to match print output.
  async function drawEggBorder(ctx, eggNum) {
    if (!eggNum) return;
    const img = await loadImage(getAssetEggSrc(eggNum));
    const baseW = CARD_W * 0.12;
    for (const slot of EGG_BORDER_SLOTS) {
      const w = baseW * slot.scale;
      const h = (w * 4300) / 3000;
      const cx = (slot.x / 100) * CARD_W;
      const cy = (slot.y / 100) * CARD_H;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate((slot.rot * Math.PI) / 180);
      if (slot.sx !== 1 || slot.sy !== 1) ctx.scale(slot.sx, slot.sy);
      drawImgContain(ctx, img, 0, 0, w, h);
      ctx.restore();
    }
  }

  async function drawFullBleedBorder(ctx, src) {
    const img = await loadImage(src);
    ctx.drawImage(img, 0, 0, CARD_W, CARD_H);
  }

  async function drawBorderForPage(ctx, pageType, themeId, cardIndex, puzzleId) {
    const emb = global.EmbeddedAssets || {};
    if (pageType === 'intro1') {
      if (themeId === 1) await drawFullBleedBorder(ctx, (emb.theme1Borders && emb.theme1Borders[1]) || 'assets/theme 1/border/Border 1.webp');
      else if (themeId === 2) await drawEggBorder(ctx, 10);
      else if (themeId === 3) await drawFullBleedBorder(ctx, emb.theme3Border || 'assets/theme 3/border.webp');
      else if (themeId === 4) await drawFullBleedBorder(ctx, (emb.theme4Borders && emb.theme4Borders[1]) || 'assets/theme 4/border 1.webp');
      return;
    }
    if (pageType === 'intro2') {
      if (themeId === 1) await drawFullBleedBorder(ctx, (emb.theme1Borders && emb.theme1Borders[3]) || 'assets/theme 1/border/Border 3.webp');
      else if (themeId === 2) await drawEggBorder(ctx, 15);
      else if (themeId === 3) await drawFullBleedBorder(ctx, emb.theme3Border || 'assets/theme 3/border.webp');
      else if (themeId === 4) await drawFullBleedBorder(ctx, (emb.theme4Borders && emb.theme4Borders[2]) || 'assets/theme 4/border 2.webp');
      return;
    }
    if (themeId === 1) {
      const idx = (cardIndex % 3) + 1;
      await drawFullBleedBorder(ctx, (emb.theme1Borders && emb.theme1Borders[idx]) || `assets/theme 1/border/Border ${idx}.webp`);
    } else if (themeId === 3) {
      await drawFullBleedBorder(ctx, emb.theme3Border || 'assets/theme 3/border.webp');
    } else if (themeId === 4) {
      const idx = (cardIndex % 12) + 1;
      await drawFullBleedBorder(ctx, (emb.theme4Borders && emb.theme4Borders[idx]) || `assets/theme 4/border ${idx}.webp`);
    } else if (themeId === 2) {
      const eggIdx = (puzzleId in THEME2_CLUE_EGGS) ? THEME2_CLUE_EGGS[puzzleId] : 0;
      if (eggIdx) await drawEggBorder(ctx, eggIdx);
    }
  }

  // Exact Chrome 150 print-measured Clue Header: h1 y=52.39 (44px override), lh=44.88, poem y=112.27 (103.88 override)
  function drawClueHeader(ctx, clueNum, poemLines, themeId, opts = {}) {
    const isBask = (themeId === 2 || themeId === 4);
    const titleFontFamily = isBask ? FONT_BASKERVILLE : FONT_FRANKLIN;
    const titleWeight = isBask ? '400' : '700';
    const titleSize = 40.8;
    const tracking = 5;
    const padTop = (typeof opts.headerTop === 'number') ? opts.headerTop : 62.39;
    const titleTop = padTop - 10;
    const titleMidY = titleTop + (titleSize * 1.1) / 2 + (isBask ? 3.7 : 4.2);

    const segments = [
      { text: 'CLUE ', font: `${titleWeight} ${titleSize}px ${titleFontFamily}` },
      { text: '#', font: `${titleWeight} ${titleSize}px ${FONT_ROBOTO}`, pad: 1 },
      { text: String(clueNum), font: `${titleWeight} ${titleSize}px ${titleFontFamily}` }
    ];

    ctx.save();
    ctx.fillStyle = '#1e293b';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    ctx.__emit(['ht', segments, CARD_W, titleMidY, tracking, isBask ? 1.5 : 2.5]);

    const poemSize = (typeof opts.poemSize === 'number') ? opts.poemSize : 15.2;
    const poemLH = poemSize * 1.3;
    const poemTop = padTop + titleSize * 1.1 + (isBask ? 2 : 5);
    ctx.font = `500 ${poemSize}px ${FONT_ROBOTO}`;
    ctx.fillStyle = '#334155';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    poemLines.forEach((line, idx) => {
      ctx.fillText(line.trim(), CARD_W / 2, poemTop + idx * poemLH + poemLH / 2);
    });
    ctx.restore();
  }

  async function drawHidingOrder(ctx, activeClues, themeId, horVersion = 1) {
    await drawBorderForPage(ctx, 'intro1', themeId, 0, 0);

    const count = activeClues.length > 0 ? activeClues.length : 12;
    const isTwoCol = count > 12;
    const hasEggSides = themeId === 2;
    const textLeft = hasEggSides ? 56 : 40;
    const textWidth = CARD_W - textLeft * 2;
    const introFontSize = hasEggSides ? 15 : 16;
    const isCompact = count > 24;
    const listTop = (isCompact ? (hasEggSides ? 234 : 222) : (isTwoCol && !hasEggSides ? 228 : 236)) + 2.4;
    const listFontSize = isCompact ? 13 : (isTwoCol ? 14 : 14.5);
    const listLineHeight = isCompact ? 1.2 : 1.25;
    const rowGap = isCompact ? 4.5 : 9;
    const colGap = hasEggSides ? 10 : (isCompact ? 16 : 20);
    const firstLead = (activeClues[0] && activeClues[0].location && activeClues[0].location.trim()) ? activeClues[0].location.trim() : 'television';
    const giftLead = (activeClues[count - 1] && activeClues[count - 1].location && activeClues[count - 1].location.trim()) ? activeClues[count - 1].location.trim() : 'cupboard';

    // Corner graphics behind text (z-index:5 vs text z-index:10)
    if (themeId === 1) {
      const [lImg, rImg] = await Promise.all([
        loadImage('assets/graphics/theme1/3.webp'),
        loadImage('assets/graphics/theme1/5.webp')
      ]);
      drawImgByBox(ctx, lImg, { left: 5, bottom: 14, width: 96, rot: 6, origin: 'bottom-center' });
      drawImgByBox(ctx, rImg, { right: 5, bottom: 14, width: 62, rot: -6, origin: 'bottom-center' });
    } else if (themeId === 3) {
      const [bunnyImg, basketImg, rImg] = await Promise.all([
        loadImage('assets/graphics/theme3/1.webp'),
        loadImage('assets/graphics/theme3/13.webp'),
        loadImage('assets/graphics/theme3/16.webp')
      ]);
      const bx = 6, bw = 80;
      const bh = (bw * (basketImg.naturalHeight || 1)) / (basketImg.naturalWidth || 1);
      const by = CARD_H - 8 - bh;
      const bunW = bw * 0.6701;
      const bunH = (bunW * (bunnyImg.naturalHeight || 1)) / (bunnyImg.naturalWidth || 1);
      const bunLeft = bw * 0.1134;
      const bunTop = bh - bh * 0.2243 - bunH;
      ctx.save();
      ctx.translate(bx, by + bh);
      ctx.rotate((-1 * Math.PI) / 180);
      ctx.drawImage(bunnyImg, bunLeft, bunTop - bh, bunW, bunH);
      ctx.drawImage(basketImg, 0, -bh, bw, bh);
      ctx.restore();
      drawImgByBox(ctx, rImg, { right: 5, bottom: 12, width: 82, rot: -3, scaleX: -1, origin: 'bottom-center' });
    }

    ctx.save();
    ctx.fillStyle = '#2c1810';
    ctx.font = `400 37px ${FONT_BASKERVILLE}`;
    ctx.textBaseline = 'top';
    drawTrackedText(ctx, 'HIDING ORDER!', CARD_W / 2, 55.4, 1.5, 'center');

    ctx.font = `400 ${introFontSize}px ${FONT_ROBOTO}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const introText = `Give CLUE 1 with the letter. Hide the remaining clues in the locations listed below. (CLUE 1's answer will lead them to the ${firstLead.toLowerCase()}, etc.) Clue ${count} will lead them to the ${giftLead.toLowerCase()} and the gift.`;
    const introLH = introFontSize * 1.4;
    ctx.__emit(['wt', introText, textLeft, 126, textWidth, introLH]);

    ctx.font = `450 ${listFontSize}px ${FONT_FRANKLIN}`;
    const linePx = listFontSize * listLineHeight;
    const buildRows = (fromIdx, toIdx, includeGift) => {
      const rows = [];
      for (let i = fromIdx; i <= toIdx; i++) {
        if (i === 1) rows.push({ label: 'CLUE 1-', val: 'Give with Letter' });
        else {
          const loc = (activeClues[i - 2] && activeClues[i - 2].location && activeClues[i - 2].location.trim()) ? activeClues[i - 2].location.trim() : `Location ${i}`;
          rows.push({ label: `CLUE ${i}-`, val: loc });
        }
      }
      if (includeGift) rows.push({ label: 'GIFT LOCATION-', val: giftLead });
      return rows;
    };
    // Reserve space above bottom borders and corner artwork so long 24-stop wrapped names never collide or clip.
    const safeBottom = themeId === 3 ? 550 : (themeId === 1 ? 560 : 616);
    if (!isTwoCol) {
      ctx.__emit(['hor', buildRows(1, count, true), null, textWidth, listTop, linePx, rowGap, colGap, false, CARD_W, safeBottom]);
    } else {
      // Keep up to 13 rows (Clues 1–13, same as a full 24-clue page) in column 1, remaining in column 2.
      const half = count > 24 ? Math.ceil((count + 1) / 2) : 13;
      const colW = (textWidth - colGap) / 2;
      const leftRows = buildRows(1, half, false);
      const rightRows = buildRows(half + 1, count, true);
      if (horVersion >= 2) {
        ctx.__emit(['hor', leftRows, textLeft, colW, listTop, linePx, rowGap, colGap, true, CARD_W, safeBottom, rightRows]);
      } else {
        // Legacy tabs without horVersion=2 ignore rightRows, so send two separate hor ops.
        ctx.__emit(['hor', leftRows, textLeft, colW, listTop, linePx, rowGap, colGap, true, CARD_W]);
        ctx.__emit(['hor', rightRows, textLeft + colW + colGap, colW, listTop, linePx, rowGap, colGap, true, CARD_W]);
      }
    }
    ctx.restore();
  }

  async function drawHappyEaster(ctx, themeId) {
    await drawBorderForPage(ctx, 'intro2', themeId, 0, 0);
    const isBask = (themeId === 2 || themeId === 4);
    const titleWeight = isBask ? '400' : '700';

    ctx.save();
    ctx.font = `${titleWeight} 43px ${FONT_BASKERVILLE}`;
    ctx.textBaseline = 'top';
    if (isBask) {
      ctx.fillStyle = '#2c1810';
      drawTrackedText(ctx, 'Happy Easter!', CARD_W / 2, 53, 2.5, 'center');
    } else {
      const letterColors = [
        '#74bf92', '#d864a0', '#8e73b1', '#ea9e38', '#6c96a7', 'transparent',
        '#74bf92', '#d864a0', '#8e73b1', '#6c96a7', '#ea9e38', '#74bf92', '#d864a0'
      ];
      const titleChars = Array.from('Happy Easter!');
      const tracking = 2.5;
      const spaceW = 43 * 0.35;
      ctx.__emit(['het', titleChars, letterColors, tracking, spaceW, CARD_W, 53]);
    }

    const stanzas = [
      ['I am the Easter Bunny.', "I've been hopping all around.", 'Hiding Easter goodies, just', 'waiting to be found.'],
      ['Some are easy, some are hard.', 'They are hidden all around', 'your house.'],
      ['Look up and look down below.', 'Where they lie, you do not know.', 'Until you have found every one,', "keep on searching till you're done.", 'I hope you find this poem funny.', 'From your friend']
    ];
    ctx.font = `500 22px ${FONT_ROBOTO}`;
    ctx.fillStyle = '#4a4542';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    let py = 126;
    const pLH = 22 * 1.5;
    stanzas.forEach((st, si) => {
      st.forEach(line => { ctx.fillText(line, CARD_W / 2, py); py += pLH; });
      if (si < stanzas.length - 1) py += 6;
    });

    ctx.font = `400 27px ${FONT_GREAT_VIBES}`;
    ctx.fillStyle = '#2c1810';
    drawTrackedText(ctx, 'The Easter Bunny', CARD_W / 2, 594, 0.5, 'center');
    ctx.restore();

    if (themeId === 1) {
      const [lImg, rImg, b1, b2] = await Promise.all([
        loadImage('assets/graphics/theme1/9.webp'),
        loadImage('assets/graphics/theme1/21.webp'),
        loadImage('assets/graphics/happyeaster/design1/butterfly1.webp'),
        loadImage('assets/graphics/happyeaster/design1/butterfly2.webp')
      ]);
      drawImgByBox(ctx, lImg, { left: -6, bottom: 1, width: 86, rot: 13, origin: 'bottom-left' });
      drawImgByBox(ctx, rImg, { right: -10, bottom: 3, width: 96, origin: 'bottom-right' });
      drawImgByBox(ctx, b1, { left: 56, top: 218, width: 26 });
      drawImgByBox(ctx, b2, { left: 387, top: 340, width: 26 });
    } else if (themeId === 3) {
      const [lImg, rImg, b1, b2] = await Promise.all([
        loadImage('assets/graphics/theme3/11.webp'),
        loadImage('assets/graphics/theme3/2.webp'),
        loadImage('assets/graphics/happyeaster/design3/butterfly1.webp'),
        loadImage('assets/graphics/happyeaster/design3/butterfly2.webp')
      ]);
      drawImgByBox(ctx, lImg, { left: 6, bottom: 5, width: 85, origin: 'bottom-left' });
      drawImgByBox(ctx, rImg, { right: 10, bottom: 6, width: 71, origin: 'bottom-right' });
      drawImgByBox(ctx, b1, { left: 55, top: 223, width: 32 });
      drawImgByBox(ctx, b2, { left: 403, top: 340, width: 32 });
    }
  }

  global.PureCanvasHelpers = {
    PX_W, PX_H, CARD_W, CARD_H, SCALE,
    FONT_FRANKLIN, FONT_BASKERVILLE, FONT_ROBOTO, FONT_GREAT_VIBES, FONT_NUNITO, FONT_COMIC, FONT_CANDY,
    loadImage, getTintedMazeCanvas, cleanLetters, getLetterCountLocal, limitToMaxLettersLocal,
    drawImgByBox, drawImgContain, drawTrackedText,
    fillRoundRect, strokeRoundRect, strokeRectInset, strokeRoundRectInset,
    drawClueHeader,
    __drawBorderForPage: drawBorderForPage,
    __drawHidingOrder: drawHidingOrder,
    __drawHappyEaster: drawHappyEaster
  };

  global.PureCanvasRenderer = {
    PX_W, PX_H, CARD_W, CARD_H,
    SUPPORTED_PUZZLES: Array.from({ length: 32 }, (_, i) => i + 1),

  };
})(typeof window !== 'undefined' ? window : globalThis);


export async function recordCard(pageSpec, themeId, isAnswer, edition = 'standard') {
  const { CARD_W, CARD_H } = globalThis.PureCanvasHelpers;
  const rec = createCardRecorder(CARD_W, CARD_H);
  const ctx = rec.ctx;
  ctx.__edition = edition;
  if (pageSpec.type === 'intro1') {
    await globalThis.PureCanvasHelpers.__drawHidingOrder(ctx, pageSpec.activeClues, themeId, pageSpec.horVersion || 1);
  } else if (pageSpec.type === 'intro2') {
    await globalThis.PureCanvasHelpers.__drawHappyEaster(ctx, themeId);
  } else {
    const { puzzleId, spot, clueNum, cardIndex } = pageSpec;
    await globalThis.PureCanvasHelpers.__drawBorderForPage(ctx, 'clue', themeId, cardIndex, puzzleId);
    const fn = globalThis.PureCanvasClues && globalThis.PureCanvasClues[puzzleId];
    if (!fn) throw new Error(`Unsupported puzzle template #${puzzleId}`);
    await fn(ctx, spot, isAnswer, themeId, clueNum);
  }
  return rec.finalize({
    type: pageSpec.type,
    puzzleId: pageSpec.puzzleId || null,
    clueNum: pageSpec.clueNum || null,
    themeId,
    isAnswer: !!isAnswer
  });
}
