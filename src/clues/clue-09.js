/**
 * Puzzle #9: Hidden Word Grid
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 9) {
  const theme = parseInt(themeId) || 1 || 1;
  const font = (theme === 2 || theme === 4) ? "var(--font-baskerville)" : "'Franklin Gothic Medium', sans-serif";
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 8) : 'WARDROBE';
  const chars = target.split('');

  const REFERENCE_GRID = [
    ['C', 'D', 'O', 'P', 'O', 'C', 'I', 'U'],
    ['U', 'D', 'U', 'O', 'R', 'P', 'K', 'O'],
    ['P', 'O', 'C', 'R', 'D', 'O', 'O', 'A'],
    ['B', 'A', 'P', 'D', 'G', 'U', 'N', 'R'],
    ['O', 'U', 'A', 'C', 'J', 'A', 'P', 'C'],
    ['A', 'P', 'R', 'U', 'L', 'R', 'D', 'U'],
    ['R', 'C', 'D', 'O', 'B', 'D', 'U', 'P'],
    ['D', 'K', 'N', 'A', 'U', 'P', 'P', 'D']
  ];

  let cellsHtml = '';
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      let char = REFERENCE_GRID[r][c];
      let isTarget = false;

      if (c === 0 && r < chars.length) {
        char = chars[r];
        isTarget = true;
      }

      const highlightClass = (isAnswer && isTarget) ? 'highlight-target' : '';
      cellsHtml += `<div class="clue12-grid-cell ${highlightClass}" style="font-family:'Roboto', sans-serif; font-weight:400;">${char}</div>`;
    }
  }

  const answerDashesHtml = chars.map(c => `
    <div class="clue12-ans-char-slot">
      <span class="clue12-ans-char ${isAnswer ? 'visible' : ''}" style="font-family:'Roboto', sans-serif; font-weight:700;">${isAnswer ? c : ''}</span>
      <div class="clue12-ans-line"></div>
    </div>
  `).join('');

  return `
    <div class="clue-card-content">
      ${renderClueHeader(clueNum || 9, `Solve this word to find the clue.<br>It is inside somewhere waiting for you!`, theme)}

      <!-- Calibrated 8x8 Word Search Grid -->
      <div class="clue12-grid-wrap">
        <div class="clue12-word-grid-table">
          ${cellsHtml}
        </div>
      </div>

      <!-- Calibrated Underline Answer Dashes -->
      <div class="clue12-answers-wrap">
        ${answerDashesHtml}
      </div>

      <!-- Theme Corner Graphics -->
      ${(theme === 1) ? `
        <div style="position:absolute !important; left:3px !important; bottom:1px !important; width:140px !important; transform:rotate(0deg) scaleX(1) !important; z-index:20; pointer-events:none;">
          <img src="assets/graphics/theme1/26.png" alt="Theme 1 Left Graphic" style="width:100%; height:auto; display:block;" />
        </div>
        <div style="position:absolute !important; right:5px !important; bottom:-6px !important; width:102px !important; transform:rotate(0deg) scaleX(1) !important; z-index:20; pointer-events:none;">
          <img src="assets/graphics/theme1/25.png" alt="Theme 1 Right Graphic" style="width:100%; height:auto; display:block;" />
        </div>
      ` : (theme === 3) ? `
        <div style="position:absolute !important; left:4px !important; bottom:7px !important; width:70px !important; transform:rotate(0deg) scaleX(1) !important; z-index:20; pointer-events:none;">
          <img src="assets/graphics/theme3/12.png" alt="Theme 3 Left Graphic" style="width:100%; height:auto; display:block;" />
        </div>
        <div style="position:absolute !important; right:3px !important; bottom:11px !important; width:114px !important; transform:rotate(0deg) scaleX(1) !important; z-index:20; pointer-events:none;">
          <img src="assets/graphics/theme3/8.png" alt="Theme 3 Right Graphic" style="width:100%; height:auto; display:block;" />
        </div>
        <div style="position:absolute !important; right:83px !important; bottom:10px !important; width:41px !important; transform:rotate(9deg) scaleX(1) !important; z-index:20; pointer-events:none;">
          <img src="assets/graphics/theme3/8(1).png" alt="Theme 3 Right Graphic 2" style="width:100%; height:auto; display:block;" />
        </div>
      ` : ''}
    </div>
  `;
}
