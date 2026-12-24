/**
 * Puzzle #6: Missing Letters
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 6) {
  const cleaned = cleanLetters(spot);
  const word = (cleaned) ? cleaned.slice(0, 15) : 'OVEN';
  const missingSet = new Set(word.split(''));

  const availableLetters = [];
  for (let c = 65; c <= 90; c++) {
    const char = String.fromCharCode(c);
    if (!missingSet.has(char)) {
      availableLetters.push(char);
    }
  }

  const totalRows = Math.ceil(availableLetters.length / 5);
  let tableRowsHtml = '';
  for (let r = 0; r < totalRows; r++) {
    tableRowsHtml += '<tr>';
    for (let col = 0; col < 5; col++) {
      const idx = r * 5 + col;
      if (idx < availableLetters.length) {
        tableRowsHtml += `<td class="clue8-cell">${availableLetters[idx]}</td>`;
      } else {
        tableRowsHtml += `<td class="clue8-cell empty-cell"></td>`;
      }
    }
    tableRowsHtml += '</tr>';
  }

  const maxRowW = 380;
  let lineW = 63;
  let slotGap = 30;
  let ansFontSize = 22;
  if (word.length > 4) {
    slotGap = word.length <= 7 ? 20 : (word.length <= 10 ? 12 : (word.length <= 12 ? 8 : 5));
    lineW = Math.min(63, Math.floor(((maxRowW - Math.max(0, word.length - 1) * slotGap) / word.length) * 10) / 10);
    ansFontSize = lineW >= 26 ? 22 : (lineW >= 22 ? 20 : 18);
  }

  const slotsHtml = word.split('').map(char => `
    <div class="clue8-ans-slot" style="width: ${lineW}px;">
      <div class="clue8-ans-letter ${isAnswer ? 'visible puzzle-ans-highlight' : ''}" style="font-size: ${ansFontSize}px;">
        ${isAnswer ? char : ''}
      </div>
      <div class="clue8-ans-line" style="width: ${lineW}px; height: 2px; background-color: #1e293b;"></div>
    </div>
  `).join('');

  const theme = themeId || 1 || 1;
  let leftGfxHtml = '';
  let rightGfxHtml = '';

  if (theme === 1) {
    leftGfxHtml = `
      <div class="clue8-corner-graphic" style="width: 119px; left: -5px; bottom: 7px; transform: rotate(0deg) scaleX(1); transform-origin: center center;">
        <img src="assets/graphics/theme1/4.png" alt="Clue 8 Left Graphic" style="width: 100%; height: auto; display: block;">
      </div>
    `;
    rightGfxHtml = `
      <div class="clue8-corner-graphic" style="width: 101px; right: -9px; bottom: -6px; transform: rotate(0deg) scaleX(-1); transform-origin: center center;">
        <img src="assets/graphics/theme1/9.png" alt="Clue 8 Right Graphic (Mirrored)" style="width: 100%; height: auto; display: block;">
      </div>
    `;
  } else if (theme === 3) {
    leftGfxHtml = `
      <div class="clue8-corner-graphic" style="width: 123px; left: -3px; bottom: 9px; transform: rotate(9deg) scaleX(1); transform-origin: center center;">
        <img src="assets/graphics/theme3/13.png" alt="Clue 8 Left Graphic" style="width: 100%; height: auto; display: block;">
      </div>
    `;
    rightGfxHtml = `
      <div class="clue8-corner-graphic" style="width: 76px; right: 10px; bottom: 5px; transform: rotate(0deg) scaleX(1); transform-origin: center center;">
        <img src="assets/graphics/theme3/11.png" alt="Clue 8 Right Graphic" style="width: 100%; height: auto; display: block;">
      </div>
    `;
  }

  return `
    <div class="clue-card-content" style="position: relative; width: 100%; height: 100%;">
      ${renderClueHeader(clueNum || 6, `To find your next clue,<br>you don't need a map.<br>Just unscramble the missing letters<br>and you'll find it in a snap!`, theme)}

      <!-- 5-Column Sequential Alphabet Grid (Positioned via tuned coordinates) -->
      <div class="clue8-grid-wrap" style="transform: translate(-50%, 252px);">
        <table class="clue8-grid-table" style="width: 366px;">
          <tbody>
            ${tableRowsHtml}
          </tbody>
        </table>
      </div>

      <!-- Answer Underline Blanks -->
      <div class="clue8-answers-wrap" style="transform: translate(-50%, 478px); gap: ${slotGap}px;">
        ${slotsHtml}
      </div>

      <!-- Bottom Corner Graphics -->
      <div class="clue8-bottom-container">
        ${leftGfxHtml}
        ${rightGfxHtml}
      </div>
    </div>
  `;
}
