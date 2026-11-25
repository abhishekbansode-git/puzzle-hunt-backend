/**
 * Puzzle #18: Hue Match Grid
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 18) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 6) : 'COUCH';
  const numLetters = target.length;

  const HUE_GRID = [
    ['A', 'Y', 'U', 'P', 'T', 'R', 'G', 'B', 'J'], // Row 1
    ['O', 'M', 'V', 'S', 'O', 'E', 'N', 'A', 'I'], // Row 2
    ['N', 'D', 'L', 'F', 'E', 'Y', 'T', 'C', 'X'], // Row 3
    ['U', 'H', 'T', 'D', 'R', 'A', 'P', 'I', 'K'], // Row 4
    ['G', 'R', 'Y', 'D', 'Q', 'S', 'E', 'A', 'B'], // Row 5
    ['B', 'N', 'C', 'X', 'I', 'Z', 'O', 'E', 'M'], // Row 6
    ['A', 'M', 'U', 'E', 'T', 'I', 'G', 'H', 'J'], // Row 7
    ['B', 'X', 'O', 'P', 'C', 'L', 'S', 'D', 'W']  // Row 8
  ];

  const HUE_COLORS_THEME1 = {
    1: '#d76261', // Row 1: Coral / Red
    2: '#46a6bb', // Row 2: Teal / Cyan
    3: '#dca859', // Row 3: Orange
    4: '#4eae74', // Row 4: Green
    5: '#d55d87', // Row 5: Pink / Magenta
    6: '#a35d98', // Row 6: Purple
    7: '#9fc166', // Row 7: Lime Green
    8: '#3a83b0'  // Row 8: Deep Blue
  };

  const HUE_COLORS_THEME2 = {
    1: 'rgb(220, 120, 110)', // Row 1 (38.png)
    2: 'rgb(133, 173, 201)', // Row 2 (48.png)
    3: 'rgb(202, 194, 131)', // Row 3 (41.png)
    4: 'rgb(153, 151, 159)', // Row 4 (E11.png)
    5: 'rgb(231, 182, 100)', // Row 5 (E7.png)
    6: 'rgb(186, 174, 214)', // Row 6 (39.png)
    7: 'rgb(186, 224, 163)', // Row 7 (42.png)
    8: 'rgb(181, 138, 171)'  // Row 8 (49.png)
  };

  const activeHueColors = (theme === 2 || theme === 4) ? HUE_COLORS_THEME2 : HUE_COLORS_THEME1;

  const usedSlots = [];
  const encoded = [];
  for (let i = 0; i < target.length; i++) {
    const char = target[i];
    if (target === 'COUCH') {
      const couchMap = [
        { row: 6, col: 3 }, // C
        { row: 2, col: 5 }, // O
        { row: 4, col: 1 }, // U
        { row: 8, col: 5 }, // C
        { row: 7, col: 8 }  // H
      ];
      encoded.push({ char, ...couchMap[i] });
      continue;
    }

    const occurrences = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 9; c++) {
        if (HUE_GRID[r][c] === char) {
          occurrences.push({ row: r + 1, col: c + 1 });
        }
      }
    }
    if (occurrences.length === 0) {
      encoded.push({ char, row: 1, col: 1 });
      continue;
    }
    const avail = occurrences.filter(occ => !usedSlots.some(u => u.row === occ.row && u.col === occ.col));
    const pick = avail.length > 0 ? avail[0] : occurrences[0];
    usedSlots.push(pick);
    encoded.push({ char, ...pick });
  }

  let colHeadersHtml = '';
  for (let c = 1; c <= 9; c++) {
    colHeadersHtml += `<div class="hue-col-num">${c}</div>`;
  }

  let gridCellsHtml = '';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 9; c++) {
      const isColLast = (c === 8) ? ' col-last' : '';
      const isRowLast = (r === 7) ? ' row-last' : '';
      gridCellsHtml += `<div class="hue-grid-cell${isColLast}${isRowLast}">${escapeHtml(HUE_GRID[r][c])}</div>`;
    }
  }

  const isTheme2or4 = (theme === 2 || theme === 4);
  let eggsColHtml = '';
  if (isTheme2or4) {
    const theme2Eggs = ['38.png', '48.png', '41.png', 'E11.png', 'E7.png', '39.png', '42.png', '49.png'];
    const eggsListHtml = theme2Eggs.map((eggFile, i) => `
      <div style="width:100%; height:100%; display:flex; align-items:center; justify-content:center;">
        <img src="assets/theme 2/eggs/${eggFile}" alt="Egg ${i + 1}" style="max-height:92%; max-width:92%; object-fit:contain; display:block;" draggable="false">
      </div>
    `).join('');

    eggsColHtml = `
      <div class="hue-eggs-col" style="right:calc(100% + 3.6px); width:29.5px; top:-12.6px; height:296px;">
        <div style="width:100%; height:100%; display:grid; grid-template-rows:repeat(8, 1fr); align-items:center; justify-items:center; transform:scale(0.94, 0.9); transform-origin:center right;">
          ${eggsListHtml}
        </div>
      </div>
    `;
  } else {
    eggsColHtml = `
      <div class="hue-eggs-col" style="right:calc(100% - 13.7px); width:72px; top:-14.8px; height:296px;">
        <img src="assets/graphics/clue18.png" alt="Colorful Eggs" class="hue-egg-strip-img" style="width:100%; height:100%; object-fit:fill; transform:scale(0.84, 0.96); transform-origin:center right; display:block;" draggable="false">
      </div>
    `;
  }

  const maxAvailableW = 410;
  let effDashW = 38;
  let effDashGap = 7;
  const naturalTotalW = numLetters * effDashW + (numLetters - 1) * effDashGap;

  let scaleFactor = 1.0;
  if (naturalTotalW > maxAvailableW) {
    scaleFactor = maxAvailableW / naturalTotalW;
    effDashW = Math.max(16, effDashW * scaleFactor);
    effDashGap = Math.max(3, effDashGap * scaleFactor);
  }

  const effNumFontSize = Math.max(12, 23 * Math.min(1.0, scaleFactor));
  const effSolvedFontSize = Math.max(12, 22 * Math.min(1.0, scaleFactor));

  let answerSlotsHtml = '';
  encoded.forEach(item => {
    const numColor = activeHueColors[item.row] || '#1e293b';
    answerSlotsHtml += `
      <div class="answer-slot-item" style="width:${effDashW.toFixed(1)}px; margin-left:${(effDashGap / 2).toFixed(1)}px; margin-right:${(effDashGap / 2).toFixed(1)}px;">
        ${isAnswer ? `<div class="slot-solved-letter" style="font-size:${effSolvedFontSize.toFixed(1)}px; font-weight:800; bottom:9.5px;">${escapeHtml(item.char)}</div>` : ''}
        <div class="slot-dash-line" style="height:2.5px;"></div>
        <div class="slot-number" style="color:${numColor}; font-size:${effNumFontSize.toFixed(1)}px; font-weight:800; top:4.5px;">${item.col}</div>
      </div>
    `;
  });

  let graphicsHtml = '';
  if (theme === 1) {
    graphicsHtml = `
      <div class="clue21-bottom-container">
        <div class="clue21-corner-graphic" style="width:144px; left:-16px; bottom:8px;">
          <img src="assets/graphics/theme1/3.png" alt="Left Graphic">
        </div>
        <div class="clue21-corner-graphic" style="width:84px; right:3px; bottom:12px;">
          <img src="assets/graphics/theme1/10.png" alt="Right Graphic">
        </div>
      </div>
    `;
  } else if (theme === 3) {
    graphicsHtml = `
      <div class="clue21-bottom-container">
        <div class="clue21-corner-graphic" style="width:137px; left:1px; bottom:2px;">
          <img src="assets/graphics/theme3/15.png" alt="Left Graphic">
        </div>
        <div class="clue21-corner-graphic" style="width:60px; right:9px; bottom:4px;">
          <img src="assets/graphics/theme3/9.png" alt="Right Graphic">
        </div>
      </div>
    `;
  }

  const poem = `Here is your next clue.<br>Match the numbers with each hue!`;

  return `
    <div class="clue-card-content clue21-wrap" style="padding:0 !important; justify-content:flex-start;">
      <!-- Header Group -->
      <div style="position:absolute; top:62.4px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 18, poem, theme)}
      </div>

      <!-- Hue Match Grid & Left Eggs Strip Group -->
      <div class="hue-grid-group" style="left:calc(50% + 19px); top:228px; transform:translateX(-50%); width:343px;">
        <!-- Eggs Strip Column -->
        ${eggsColHtml}

        <!-- Top Column Headers 1 to 9 -->
        <div class="hue-col-headers" style="width:343px; bottom:calc(100% + 7px); left:0;">
          ${colHeadersHtml}
        </div>

        <!-- Letter Grid (9 cols x 8 rows) -->
        <div class="hue-grid-table" style="width:343px; height:273px; border:2.5px solid #1e293b;">
          ${gridCellsHtml}
        </div>
      </div>

      <!-- Answer Slots & Dashes Group -->
      <div class="answer-slots-group" style="left:calc(50% + 5.5px); top:588px; transform:translateX(-50%); width:410px;">
        <div class="answer-slots-wrap">
          ${answerSlotsHtml}
        </div>
      </div>

      <!-- Corner Graphics (Theme 1 & Theme 3) -->
      ${graphicsHtml}
    </div>
  `;
}
