/**
 * Puzzle #31: 5x5 Coordinate Word Grid
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 31) {
  const theme = parseInt(themeId) || 1 || 1;

  const gridWords = [
    ["don't", "when", "for", "people", "this"],
    ["spin", "they", "keys", "you", "but"],
    ["lock", "wash", "hands", "you", "watch"],
    ["let", "open", "up", "head", "me"],
    ["when", "me", "dirty", "A", "in"]
  ];

  let colNumsHtml = '';
  for (let i = 1; i <= 5; i++) {
    colNumsHtml += `<div class="clue6-col-num-cell">${i}</div>`;
  }

  const isEggTheme = (theme === 2 || theme === 4);
  const rowIcons = isEggTheme
    ? [
        'assets/theme 2/eggs/E1.png',
        'assets/theme 2/eggs/E16.png',
        'assets/theme 2/eggs/E2.png',
        'assets/theme 2/eggs/E7.png',
        'assets/theme 2/eggs/E19.png'
      ]
    : [
        'assets/graphics/theme1/13.png',
        'assets/graphics/theme1/14.png',
        'assets/graphics/theme1/15.png',
        'assets/graphics/theme1/16.png',
        'assets/graphics/theme1/17.png'
      ];

  const rowIconSize = isEggTheme ? 43 : 45;
  const rowIconsX = isEggTheme ? -14 : -15;
  const rowIconsY = -3;
  const rowIconsRot = isEggTheme ? -15 : 0;
  const coordIconSize = isEggTheme ? 27 : 29;
  const coordNumSize = 25;
  const ansItemGap = 10;
  const ansRowGap = 30;
  const ansDashGap = 4;
  const ansY = 516;

  let rowIconsHtml = '';
  for (let r = 0; r < 5; r++) {
    rowIconsHtml += `
      <div class="clue6-row-icon-cell" style="width:${rowIconSize}px; height:50px; display:flex; align-items:center; justify-content:flex-end;">
        <img src="${rowIcons[r]}" alt="Row ${r + 1}" style="width:${rowIconSize}px; height:${rowIconSize}px; object-fit:contain; flex-shrink:0; display:block; transform:rotate(${rowIconsRot}deg);" />
      </div>
    `;
  }

  let matrixHtml = '';
  gridWords.forEach((rowWords) => {
    matrixHtml += `<div class="clue6-matrix-row">`;
    rowWords.forEach((w) => {
      matrixHtml += `<div class="clue6-square-box"><span>${w}</span></div>`;
    });
    matrixHtml += `</div>`;
  });

  const answerSlotDefs = [
    [
      { row: 3, col: 4 }, // "you"
      { row: 4, col: 1 }, // "let"
      { row: 1, col: 4 }, // "people"
      { row: 5, col: 5 }  // "in"
    ],
    [
      { row: 1, col: 2 }, // "when"
      { row: 2, col: 4 }, // "you"
      { row: 4, col: 2 }, // "open"
      { row: 1, col: 5 }  // "this"
    ]
  ];

  const renderAnswerRow = (slots) => {
    return slots.map(s => {
      const word = (gridWords[s.row - 1] && gridWords[s.row - 1][s.col - 1]) || '';
      const iconSrc = rowIcons[s.row - 1] || '';
      return `
        <div class="clue6-ans-slot" style="gap:${ansDashGap}px;">
          <div class="clue6-ans-line-wrap">
            <span class="clue6-ans-word ${isAnswer ? 'puzzle-ans-highlight' : ''}" style="${isAnswer ? 'display:block;' : 'display:none;'}">${isAnswer ? word : ''}</span>
            <span class="clue6-ans-line"></span>
          </div>
          <div class="clue6-ans-coord-label">
            <span class="clue6-coord-icon-box" style="width:${coordIconSize}px; height:${coordIconSize}px;">
              ${iconSrc ? `<img src="${iconSrc}" alt="Row ${s.row}" style="width:100%; height:100%; object-fit:contain; display:block;" />` : ''}
            </span>
            <span class="clue6-coord-num" style="font-size:${coordNumSize}px;">${s.col}</span>
          </div>
        </div>
      `;
    }).join('');
  };

  const ansRow1Html = renderAnswerRow(answerSlotDefs[0]);
  const ansRow2Html = renderAnswerRow(answerSlotDefs[1]);

  let solRowHtml = '';
  if (isAnswer) {
    const cleaned = cleanLetters(spot);
    const solWord = (cleaned && cleaned.length >= 3 && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER') && cleaned !== 'UNDERTHECOUCH') ? cleaned : 'DOOR';
    const solLetters = solWord.split('');
    let solDashW = 32;
    let solGap = 12;
    let solFontSize = 22;
    const maxSolW = 306;
    const naturalSolW = solLetters.length * solDashW + Math.max(0, solLetters.length - 1) * solGap;
    if (naturalSolW > maxSolW && naturalSolW > 0) {
      const solScale = maxSolW / naturalSolW;
      solDashW = Math.floor(solDashW * solScale);
      solGap = Math.max(3, Math.floor(solGap * solScale));
      solFontSize = Math.max(12, Math.round(solFontSize * solScale));
    }

    const solDashesHtml = solLetters.map(letter => `
      <div class="clue6-sol-slot" style="width:${solDashW}px;">
        <span class="clue6-sol-letter puzzle-ans-highlight" style="display:block; font-size:${solFontSize}px;">${escapeHtml(letter)}</span>
        <span class="clue6-sol-dash" style="width:${solDashW}px; height:2px;"></span>
      </div>
    `).join('');

    solRowHtml = `
      <div class="clue6-solution-row" style="gap:${solGap}px;">
        ${solDashesHtml}
      </div>
    `;
  }

  let graphicsHtml = '';
  if (theme === 1) {
    graphicsHtml = `
      <div class="clue6-bottom-container">
        <div class="clue6-corner-graphic" style="width:64px; left:12px; bottom:14px; transform: rotate(-15deg); transform-origin: center center;">
          <img src="assets/graphics/theme1/11.png" alt="Left Graphic">
        </div>
        <div class="clue6-corner-graphic" style="width:86px; right:-2px; bottom:8px; transform: rotate(0deg); transform-origin: center center;">
          <img src="assets/graphics/theme1/21.png" alt="Right Graphic">
        </div>
      </div>
    `;
  } else if (theme === 3) {
    graphicsHtml = `
      <div class="clue6-bottom-container">
        <div class="clue6-corner-graphic" style="width:52px; left:18px; bottom:8px; transform: rotate(0deg); transform-origin: center center;">
          <img src="assets/graphics/theme3/6.png" alt="Left Graphic">
        </div>
        <div class="clue6-corner-graphic" style="width:63px; right:9px; bottom:12px; transform: rotate(0deg); transform-origin: center center;">
          <img src="assets/graphics/theme3/12.png" alt="Right Graphic">
        </div>
      </div>
    `;
  }

  return `
    <div class="clue-card-content" style="position: relative; width: 100%; height: 100%;">
      ${renderClueHeader(clueNum || 31, `Use the grid and answer you will see,<br> will show where your next clue will be`, theme)}

      <!-- 5x5 Coordinate Word Grid -->
      <div class="clue6-grid-wrap">
        <div class="clue6-grid-inner">
          <div class="clue6-row-icons-col" style="width:${rowIconSize}px; transform:translate(${rowIconsX}px, ${rowIconsY}px);">
            ${rowIconsHtml}
          </div>
          <div class="clue6-matrix-area">
            <div class="clue6-col-numbers-row">
              ${colNumsHtml}
            </div>
            <div class="clue6-boxes-matrix">
              ${matrixHtml}
            </div>
          </div>
        </div>
      </div>

      <!-- Answer Slots Section (4 in Row 1, 4 in Row 2, plus Solution Dashes in solved key) -->
      <div class="clue6-answers-wrap" style="transform: translateY(${ansY}px); gap:${ansRowGap}px;">
        <div class="clue6-ans-row" style="gap:${ansItemGap}px;">
          ${ansRow1Html}
        </div>
        <div class="clue6-ans-row" style="gap:${ansItemGap}px;">
          ${ansRow2Html}
        </div>
        ${solRowHtml}
      </div>

      <!-- Bottom Graphics -->
      ${graphicsHtml}
    </div>
  `;
}
