/**
 * Puzzle #22: Shape Sides Odd/Even Code
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 22) {
  const theme = parseInt(themeId) || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned) ? cleaned.slice(0, 6) : 'PANTRY';
  const word = (target || 'PANTRY').toUpperCase();

  const lowercaseShapeIds = new Set([4, 5, 11, 13]);

  const shapeDefs = [
    { id: 1, sides: 4, isOdd: false, defaultLetter: 'B', slotSize: 90, imgSize: 71, ox: 15, oy: -17, lox: 7, loy: 12, lfs: 46 },
    { id: 2, sides: 3, isOdd: true,  wordIdx: 0, slotSize: 75, imgSize: 75, ox: 18, oy: -10, lox: 0, loy: -11, lfs: 30 },
    { id: 3, sides: 7, isOdd: true,  wordIdx: 4, decoyId: 6,  decoySides: 6, decoyLetter: 'G', slotSize: 71, imgSize: 71, ox: 31, oy: -10, lox: 0, loy: 3, lfs: 46 },
    { id: 4, sides: 3, isOdd: true,  wordIdx: 3, decoyId: 12, decoySides: 4, decoyLetter: 'H', slotSize: 81, imgSize: 81, ox: 35, oy: -14, lox: -2, loy: 9, lfs: 46 },

    { id: 5, sides: 8, isOdd: false, defaultLetter: 'k', slotSize: 75, imgSize: 75, ox: 34, oy: -14, lox: 1, loy: 4, lfs: 46 },
    { id: 6, sides: 6, isOdd: false, defaultLetter: 'T', slotSize: 94, imgSize: 74, ox: 33, oy: -24, lox: 0, loy: 17, lfs: 46 },
    { id: 7, sides: 10, isOdd: false, defaultLetter: 'M', slotSize: 74, imgSize: 74, ox: 34, oy: -15, lox: 0, loy: 0, lfs: 46 },
    { id: 8, sides: 9, isOdd: true,  wordIdx: 2, decoyId: 9,  decoySides: 4, decoyLetter: 'L', slotSize: 90, imgSize: 75, ox: 30, oy: -25, lox: 0, loy: 11, lfs: 46 },

    { id: 9, sides: 4, isOdd: false, defaultLetter: 'O', slotSize: 70, imgSize: 70, ox: 31, oy: -18, lox: 0, loy: 3, lfs: 46 },
    { id: 10, sides: 4, isOdd: false, defaultLetter: 'D', slotSize: 83, imgSize: 83, ox: 44, oy: -19, lox: 0, loy: 0, lfs: 46 },
    { id: 11, sides: 5, isOdd: true,  wordIdx: 1, decoyId: 10, decoySides: 4, decoyLetter: 'V', slotSize: 73, imgSize: 73, ox: 48, oy: -27, lox: 0, loy: 2, lfs: 46 },
    { id: 12, sides: 4, isOdd: false, defaultLetter: 'P', slotSize: 92, imgSize: 58, ox: 44, oy: -39, lox: -5, loy: 19, lfs: 46 },

    { id: 13, sides: 8, isOdd: false, defaultLetter: 'c', slotSize: 83, imgSize: 64, ox: 24, oy: -32, lox: 0, loy: 9, lfs: 46 },
    { id: 14, sides: 5, isOdd: true,  wordIdx: 5, decoyId: 13, decoySides: 8, decoyLetter: 'Z', slotSize: 77, imgSize: 77, ox: 33, oy: -25, lox: 0, loy: 4, lfs: 46 }
  ];

  const rows = [
    [shapeDefs[0], shapeDefs[1], shapeDefs[2], shapeDefs[3]],
    [shapeDefs[4], shapeDefs[5], shapeDefs[6], shapeDefs[7]],
    [shapeDefs[8], shapeDefs[9], shapeDefs[10], shapeDefs[11]],
    [shapeDefs[12], shapeDefs[13]]
  ];

  let rowsHtml = '';
  rows.forEach(row => {
    let itemsHtml = '';
    row.forEach(shape => {
      const isUnusedOdd = shape.isOdd && typeof shape.wordIdx === 'number' && shape.wordIdx >= word.length;
      const effectiveOdd = shape.isOdd && !isUnusedOdd;
      const effectiveId = isUnusedOdd ? shape.decoyId : shape.id;
      const effectiveLox = isUnusedOdd ? 0 : shape.lox;
      const effectiveLoy = isUnusedOdd ? 0 : shape.loy;
      const effectiveImgSize = isUnusedOdd ? 71 : shape.imgSize;

      let letter = isUnusedOdd ? shape.decoyLetter : (shape.defaultLetter || '');
      if (effectiveOdd && typeof shape.wordIdx === 'number') {
        letter = word[shape.wordIdx];
      }
      // Keep L as a capital: a lowercase l looks the same as a capital I in this font.
      letter = (lowercaseShapeIds.has(shape.id) && letter.toUpperCase() !== 'L') ? letter.toLowerCase() : letter.toUpperCase();

      const isCrossed = isAnswer && !effectiveOdd;
      const isAlt = !isUnusedOdd && [1, 6, 8, 12, 13].includes(shape.id);
      const imgSrc = `assets/graphics/clue22/${effectiveId}.png`;
      itemsHtml += `
        <div class="clue22-shape-item ${isCrossed ? 'crossed-out' : ''}" style="width:${shape.slotSize}px; height:${shape.slotSize}px; transform: translate(${shape.ox}px, ${shape.oy}px);">
          <img class="clue22-shape-img" src="${imgSrc}" style="width:${effectiveImgSize}px; height:${effectiveImgSize}px; ${isAlt ? `transform: translate(${effectiveLox}px, ${effectiveLoy}px);` : ''}" alt="Shape ${effectiveId}">
          <span class="clue22-shape-letter" style="font-size:${shape.lfs}px; transform: translate(calc(-50% + ${effectiveLox}px), calc(-50% + ${effectiveLoy}px));">${escapeHtml(letter)}</span>
          ${isCrossed ? `<div class="clue22-shape-crossout" style="transform: translate(calc(-50% + ${effectiveLox}px), calc(-50% + ${effectiveLoy}px));">✕</div>` : ''}
        </div>
      `;
    });
    rowsHtml += `<div class="clue22-shape-row">${itemsHtml}</div>`;
  });

  let dashesHtml = '';
  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    dashesHtml += `
      <div class="clue22-dash-slot">
        <span class="clue22-dash-letter" style="${isAnswer ? '' : 'visibility: hidden;'}">
          ${escapeHtml(char)}
        </span>
        <div class="clue22-dash-bar"></div>
      </div>
    `;
  }

  const poem = `Count the sides of each shape.<br>Cross out shapes with an even number of sides.<br>Keep shapes with an odd number of sides<br>to find the next clue.`;

  let bottomGfxHtml = '';
  if (theme === 1) {
    bottomGfxHtml = `
      <div class="clue8-corner-graphic" style="width: 119px; left: -5px; bottom: 7px; transform: rotate(0deg) scaleX(1); transform-origin: center center; z-index: 8;">
        <img src="assets/graphics/theme1/4.png" alt="Clue 22 Left Graphic" style="width: 100%; height: auto; display: block;">
      </div>
      <div class="clue8-corner-graphic" style="width: 101px; right: -9px; bottom: -6px; transform: rotate(0deg) scaleX(-1); transform-origin: center center; z-index: 8;">
        <img src="assets/graphics/theme1/9.png" alt="Clue 22 Right Graphic (Mirrored)" style="width: 100%; height: auto; display: block;">
      </div>
    `;
  } else if (theme === 3) {
    bottomGfxHtml = `
      <div class="clue8-corner-graphic" style="width: 123px; left: -3px; bottom: 9px; transform: rotate(9deg) scaleX(1); transform-origin: center center; z-index: 8;">
        <img src="assets/graphics/theme3/13.png" alt="Clue 22 Left Graphic" style="width: 100%; height: auto; display: block;">
      </div>
      <div class="clue8-corner-graphic" style="width: 76px; right: 10px; bottom: 5px; transform: rotate(0deg) scaleX(1); transform-origin: center center; z-index: 8;">
        <img src="assets/graphics/theme3/11.png" alt="Clue 22 Right Graphic" style="width: 100%; height: auto; display: block;">
      </div>
    `;
  }

  return `
    <div class="clue-card-content clue22-wrap">
      <!-- Header Group -->
      <div style="position:absolute; top:62.4px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 22, poem, theme)}
      </div>

      <!-- Shapes Grid at Y: 213px -->
      <div class="clue22-shapes-grid">
        ${rowsHtml}
      </div>

      ${bottomGfxHtml}

      <!-- Answer Dashes Row at Y: 605px -->
      <div class="clue22-dashes-group">
        <div class="clue22-dashes-row">
          ${dashesHtml}
        </div>
      </div>
    </div>
  `;
}
