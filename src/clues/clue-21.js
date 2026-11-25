/**
 * Puzzle #21: Arrow Grid Path Code
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

const ArrowGridPathCode = {
  DEFAULT_TABLE_PAIRS: [
    { num: 4, letter: 'L' },
    { num: 9, letter: 'U' },
    { num: 5, letter: 'D' },
    { num: 7, letter: 'N' },
    { num: 1, letter: 'Y' },
    { num: 11, letter: 'G' },
    { num: 6, letter: 'A' },
    { num: 2, letter: 'R' },
    { num: 8, letter: 'S' },
    { num: 3, letter: 'P' }
  ],

  DEFAULT_ARROWS: [
    { dir: 'down', colorType: 'tan' },
    { dir: 'right', colorType: 'black' },
    { dir: 'right', colorType: 'tan' },
    { dir: 'down', colorType: 'tan' },
    { dir: 'left', colorType: 'black' },
    { dir: 'left', colorType: 'tan' },
    { dir: 'up', colorType: 'black' },
    { dir: 'right', colorType: 'tan' },
    { dir: 'up', colorType: 'tan' },
    { dir: 'left', colorType: 'tan' }
  ],

  computePuzzleModel(word) {
    const target = (word || 'LAUNDRY').toUpperCase().replace(/[^A-Z]/g, '') || 'LAUNDRY';

    if (target === 'LAUNDRY') {
      return {
        word: 'LAUNDRY',
        tablePairs: this.DEFAULT_TABLE_PAIRS,
        arrows: this.DEFAULT_ARROWS
      };
    }

    const letters = target.split('');
    const uniqueLetters = Array.from(new Set(letters));
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    const letterToPos = {};
    const posToLetter = {};
    const availablePositions = [4, 6, 9, 7, 5, 2, 1, 8, 3];

    uniqueLetters.forEach((char, idx) => {
      if (idx < 9) {
        const pos = availablePositions[idx] || (idx + 1);
        letterToPos[char] = pos;
        posToLetter[pos] = char;
      } else {
        const fallbackPos = availablePositions[(idx - 9) % availablePositions.length];
        letterToPos[char] = fallbackPos;
      }
    });

    let alphaIdx = 0;
    for (let p = 1; p <= 9; p++) {
      if (!posToLetter[p]) {
        while (alphaIdx < alphabet.length && uniqueLetters.includes(alphabet[alphaIdx])) {
          alphaIdx++;
        }
        const filler = alphabet[alphaIdx] || 'X';
        posToLetter[p] = filler;
        letterToPos[filler] = p;
        alphaIdx++;
      }
    }

    while (alphaIdx < alphabet.length && uniqueLetters.includes(alphabet[alphaIdx])) {
      alphaIdx++;
    }
    const distractor = alphabet[alphaIdx] || 'Z';

    const tablePairs = [
      { num: 4, letter: posToLetter[4] || 'L' },
      { num: 9, letter: posToLetter[9] || 'U' },
      { num: 5, letter: posToLetter[5] || 'D' },
      { num: 7, letter: posToLetter[7] || 'N' },
      { num: 1, letter: posToLetter[1] || 'Y' },
      { num: 11, letter: distractor },
      { num: 6, letter: posToLetter[6] || 'A' },
      { num: 2, letter: posToLetter[2] || 'R' },
      { num: 8, letter: posToLetter[8] || 'S' },
      { num: 3, letter: posToLetter[3] || 'P' }
    ];

    let curPos = 1;
    const arrows = [];

    letters.forEach(char => {
      const destPos = letterToPos[char] || 1;
      const r1 = Math.floor((curPos - 1) / 3);
      const c1 = (curPos - 1) % 3;
      const r2 = Math.floor((destPos - 1) / 3);
      const c2 = (destPos - 1) % 3;

      const pathSteps = [];
      let r = r1;
      let c = c1;

      while (r < r2) { pathSteps.push('down'); r++; }
      while (r > r2) { pathSteps.push('up'); r--; }

      while (c < c2) { pathSteps.push('right'); c++; }
      while (c > c2) { pathSteps.push('left'); c--; }

      if (pathSteps.length > 0) {
        pathSteps.forEach((dir, sIdx) => {
          const isLast = (sIdx === pathSteps.length - 1);
          arrows.push({
            dir,
            colorType: isLast ? 'tan' : 'black'
          });
        });
      }
      curPos = destPos;
    });

    return {
      word: target,
      tablePairs,
      arrows
    };
  },

  renderArrowSvg(dir, color, scale = 1.0) {
    const wH = (33.5 * scale).toFixed(1);
    const hH = (11.5 * scale).toFixed(1);
    const wV = (11.5 * scale).toFixed(1);
    const hV = (33.5 * scale).toFixed(1);

    if (dir === 'right') {
      return `
        <svg class="arrow-icon-svg" style="width:${wH}px; height:${hH}px; color:${color};" viewBox="0 0 76 26" fill="currentColor">
          <path d="M0 9 h54 v-9 l22 13 -22 13 v-9 h-54 z"/>
        </svg>
      `;
    } else if (dir === 'left') {
      return `
        <svg class="arrow-icon-svg" style="width:${wH}px; height:${hH}px; color:${color};" viewBox="0 0 76 26" fill="currentColor">
          <path d="M76 9 h-54 v-9 l-22 13 22 13 v-9 h54 z"/>
        </svg>
      `;
    } else if (dir === 'down') {
      return `
        <svg class="arrow-icon-svg" style="width:${wV}px; height:${hV}px; color:${color};" viewBox="0 0 26 76" fill="currentColor">
          <path d="M9 0 v54 h-9 l13 22 13 -22 h-9 v-54 z"/>
        </svg>
      `;
    } else if (dir === 'up') {
      return `
        <svg class="arrow-icon-svg" style="width:${wV}px; height:${hV}px; color:${color};" viewBox="0 0 26 76" fill="currentColor">
          <path d="M9 76 v-54 h-9 l13 -22 13 22 h-9 v54 z"/>
        </svg>
      `;
    }
    return '';
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 21) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 10) : 'LAUNDRY';
  const puzzle = ArrowGridPathCode.computePuzzleModel(target);

  const baseGap = 7.3;
  let totalArrowWidth = 0;
  puzzle.arrows.forEach((a, i) => {
    const isHoriz = (a.dir === 'left' || a.dir === 'right');
    totalArrowWidth += isHoriz ? 33.5 : 11.5;
    if (i < puzzle.arrows.length - 1) totalArrowWidth += baseGap;
  });

  const baseBoxWidth = 340;
  const safePadding = 24;
  const naturalNeededWidth = Math.ceil(totalArrowWidth + safePadding);
  const maxBoxWidth = 388;

  let actualBoxWidth = baseBoxWidth;
  if (naturalNeededWidth > baseBoxWidth) {
    actualBoxWidth = Math.min(maxBoxWidth, naturalNeededWidth);
  }

  const availWidth = Math.max(120, actualBoxWidth - safePadding);
  const arrowScale = (totalArrowWidth > availWidth) ? (availWidth / totalArrowWidth) : 1.0;
  const effectiveGap = baseGap * arrowScale;

  const arrowTanColor = (theme === 3) ? '#ea9071' : '#dca878';
  const tableBorderColor = (theme === 3) ? '#ea9071' : '#d9a87d';
  const tableHeaderBg = (theme === 3) ? '#fcdcd3' : '#f9d5b3';
  const tableTextColor = (theme === 3) ? '#8b3c23' : '#9f734c';

  let arrowsHtml = '';
  puzzle.arrows.forEach(a => {
    const color = (a.colorType === 'tan') ? arrowTanColor : '#1e1e1e';
    arrowsHtml += ArrowGridPathCode.renderArrowSvg(a.dir, color, arrowScale);
  });

  const itemConfig = {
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

  let gridItemsHtml = '';
  for (let num = 1; num <= 9; num++) {
    const cfg = itemConfig[num];
    let itemSrc = `assets/graphics/clue21/design1/${num}.png`;
    if (theme === 2) {
      itemSrc = `assets/graphics/clue21/design2/${num}.png`;
    } else if (theme === 4) {
      itemSrc = (num === 1) ? 'assets/graphics/clue21/design2/1a.png' : `assets/graphics/clue21/design2/${num}.png`;
    }
    gridItemsHtml += `
      <div class="clue24-grid-item" style="left:calc(50% + ${cfg.x.toFixed(1)}px); top:calc(50% + ${cfg.y.toFixed(1)}px);">
        <img src="${itemSrc}" alt="Item ${num}" class="clue24-item-img" style="width:${cfg.size}px; height:auto; transform:translateY(${cfg.imgY}px);" draggable="false">
        <div class="clue24-number-badge" style="width:27px; height:27px; background:#485041; color:#ffffff; font-size:20px; font-weight:800; transform:translate(${cfg.bX}px, ${cfg.bY}px);">
          ${num}
        </div>
      </div>
    `;
  }

  let tableHeaderCellsHtml = '';
  let tableLetterCellsHtml = '';
  puzzle.tablePairs.forEach((pair, colIdx) => {
    const isLast = (colIdx === puzzle.tablePairs.length - 1);
    const rightBorder = isLast ? 'none' : `2px solid ${tableBorderColor}`;
    tableHeaderCellsHtml += `
      <div class="clue24-table-cell" style="background:${tableHeaderBg}; color:${tableTextColor}; font-size:20px; font-weight:700; border-bottom:2px solid ${tableBorderColor}; border-right:${rightBorder};">
        ${escapeHtml(pair.num)}
      </div>
    `;
    tableLetterCellsHtml += `
      <div class="clue24-table-cell" style="background:#ffffff; color:${tableTextColor}; font-size:20px; font-weight:700; border-right:${rightBorder};">
        ${escapeHtml(pair.letter)}
      </div>
    `;
  });

  const count = puzzle.word.length;
  const baseDashW = 38;
  const baseDashGap = 14;
  const totalDashesW = count * baseDashW + (count - 1) * baseDashGap;
  const dScale = (totalDashesW > 390) ? (390 / totalDashesW) : 1.0;
  const effDashW = Math.max(22, baseDashW * dScale);
  const effDashGap = Math.max(4, baseDashGap * dScale);
  const effSolvedFontSize = Math.max(14, 22 * dScale);

  let dashesHtml = '';
  puzzle.word.split('').forEach(char => {
    dashesHtml += `
      <div class="clue24-dash-slot" style="width:${effDashW.toFixed(1)}px; margin:0 ${(effDashGap / 2).toFixed(1)}px;">
        ${isAnswer ? `
          <div class="clue24-solved-letter" style="font-size:${effSolvedFontSize.toFixed(1)}px; font-weight:800; color:#392b22; bottom:4px;">
            ${escapeHtml(char)}
          </div>
        ` : ''}
        <div class="clue24-dash-bar" style="height:2px; background:#392b22;"></div>
      </div>
    `;
  });

  const poem = `Start at one and follow each arrow,<br>move through the numbers, straight or narrow.<br>Match them to letters, nice and neat,<br>find the word for your Easter treat!`;

  return `
    <div class="clue-card-content clue24-wrap" style="padding:0 !important; justify-content:flex-start;">
      <!-- Header Group -->
      <div style="position:absolute; top:62.4px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 21, poem, theme)}
      </div>

      <!-- Arrow Sequence Box at Y: 215px -->
      <div class="clue24-arrow-box" style="top:215px; left:50%; width:${actualBoxWidth}px; height:42px; border:2px solid #1e1e1e; background:#ffffff;">
        <div style="display:flex; align-items:center; justify-content:center; gap:${effectiveGap.toFixed(1)}px; padding:0 10px; box-sizing:border-box; overflow:hidden;">
          ${arrowsHtml}
        </div>
      </div>

      <!-- 3x3 Easter Items Grid at Y: 392px -->
      <div class="clue24-items-grid-group" style="top:392px; left:50%;">
        ${gridItemsHtml}
      </div>

      <!-- Letter Decoding Table at Y: 513px -->
      <div class="clue24-letter-table" style="top:513px; left:calc(50% + 1px); width:388px; height:54px; border:2px solid ${tableBorderColor};">
        ${tableHeaderCellsHtml}
        ${tableLetterCellsHtml}
      </div>

      <!-- Answer Dashes & Solved Word at Y: 620px -->
      <div class="clue24-dashes-group" style="top:620px; left:50%;">
        ${dashesHtml}
      </div>
    </div>
  `;
}
