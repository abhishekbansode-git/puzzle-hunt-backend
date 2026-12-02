/**
 * Puzzle #4: Morse Code
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 4) {
  const theme = parseInt(themeId) || 1;
  const cipher = {
    'A': '•——',
    'B': '•—',
    'C': '••——',
    'D': '•—•—',
    'E': '—••—',
    'F': '—•—•',
    'G': '—•—',
    'H': '•——•',
    'I': '————',
    'J': '••••',
    'K': '—',
    'L': '——••',
    'M': '———•',
    'N': '—••',
    'O': '——•',
    'P': '••—',
    'Q': '•••—',
    'R': '•••——',
    'S': '••',
    'T': '——',
    'U': '———',
    'V': '—••',
    'W': '•',
    'X': '•—•',
    'Y': '—•',
    'Z': '—•——'
  };

  const renderMorseSymbols = (str, dotSize, dashW, dashH, symbolGap, color) => {
    if (!str) return '';
    return str.split('').map(c => {
      if (c === '•' || c === '.') {
        return `<span class="morse-dot" style="width:${dotSize}px; height:${dotSize}px; background-color:${color}; margin: 0 ${symbolGap / 2}px;"></span>`;
      } else if (c === '—' || c === '-' || c === '–') {
        return `<span class="morse-dash" style="width:${dashW}px; height:${dashH}px; border-radius:${dashH / 2}px; background-color:${color}; margin: 0 ${symbolGap / 2}px;"></span>`;
      }
      return '';
    }).join('');
  };

  const cleaned = cleanLetters(spot);
  const word = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 12) : 'PILLOW';
  const letters = word.split('');

  const maxSafeW = 380;
  let totalWordWidth = 0;
  letters.forEach(letter => {
    const syms = cipher[letter] || '•';
    const chars = syms.split('');
    let groupW = 0;
    chars.forEach(c => {
      if (c === '•' || c === '.') groupW += 5;
      else groupW += 11;
    });
    if (chars.length > 1) groupW += (chars.length - 1) * 4;
    totalWordWidth += groupW;
  });
  if (letters.length > 1) {
    totalWordWidth += (letters.length - 1) * 15;
  }
  const autoScale = (totalWordWidth > maxSafeW && totalWordWidth > 0) ? (maxSafeW / totalWordWidth) : 1;
  const effDot = autoScale < 1 ? Number((5 * autoScale).toFixed(2)) : 5;
  const effDashW = autoScale < 1 ? Number((11 * autoScale).toFixed(2)) : 11;
  const effDashH = autoScale < 1 ? Math.max(1.5, Number((2 * autoScale).toFixed(2))) : 2;
  const effSymGap = autoScale < 1 ? Number((4 * autoScale).toFixed(2)) : 4;
  const effGroupMargin = autoScale < 1 ? Number((7.5 * autoScale).toFixed(2)) : 7.5;
  const effAnsStyle = autoScale < 1 ? ` style="font-size: ${Math.max(12, Number((20 * autoScale).toFixed(1)))}px; top: ${Math.round(-24 * Math.max(0.75, autoScale))}px;"` : '';

  const encodedHtml = letters.map(letter => {
    const syms = cipher[letter] || '•';
    const symsHtml = renderMorseSymbols(syms, effDot, effDashW, effDashH, effSymGap, '#1e293b');
    return `
      <div class="clue5-enc-letter-group" style="margin: 0 ${effGroupMargin}px;">
        ${isAnswer ? `<span class="clue5-enc-answer visible"${effAnsStyle}>${letter}</span>` : ''}
        <div class="clue5-enc-symbols">
          ${symsHtml}
        </div>
      </div>
    `;
  }).join('');

  const tableColumns = [
    ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'],
    ['J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R'],
    ['S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '']
  ];

  const tableHtml = tableColumns.map((col) => {
    const rows = col.map(letter => {
      if (!letter) {
        return `<div class="clue5-key-row" style="margin-bottom: 16.5px;">&nbsp;</div>`;
      }
      const syms = cipher[letter] || '';
      const symsHtml = renderMorseSymbols(syms, 4, 8, 2, 2.5, '#1e293b');
      return `
        <div class="clue5-key-row" style="margin-bottom: 16.5px;">
          <span class="clue5-key-letter" style="font-family: 'Roboto', sans-serif; font-weight: 400; font-size: 26px; color: #1e293b; width: 21px; text-align: center;">${letter}</span>
          <span class="clue5-key-symbols" style="transform: translateY(0px);">${symsHtml}</span>
        </div>
      `;
    }).join('');
    return `<div class="clue5-key-col">${rows}</div>`;
  }).join('');

  let graphicsHtml = '';
  let encX = 0, encY = 7;
  let tblX = 0, tblY = 29;
  const tblWidth = 325;

  if (theme === 1) {
    graphicsHtml = `
      <div class="clue5-bottom-container">
        <div class="clue5-corner-graphic" style="width:144px; left:-16px; bottom:8px;">
          <img src="assets/graphics/theme1/3.png" alt="Left Graphic">
        </div>
        <div class="clue5-corner-graphic" style="width:84px; right:3px; bottom:12px;">
          <img src="assets/graphics/theme1/10.png" alt="Right Graphic">
        </div>
      </div>
    `;
  } else if (theme === 3) {
    graphicsHtml = `
      <div class="clue5-bottom-container">
        <div class="clue5-corner-graphic" style="width:137px; left:1px; bottom:2px;">
          <img src="assets/graphics/theme3/15.png" alt="Left Graphic">
        </div>
        <div class="clue5-corner-graphic" style="width:60px; right:9px; bottom:4px;">
          <img src="assets/graphics/theme3/9.png" alt="Right Graphic">
        </div>
      </div>
    `;
  }

  return `
    <div class="clue-card-content" style="justify-content: flex-start; position: relative;">
      ${renderClueHeader(clueNum || 4, `Dot, Dot, Dash Dash<br> Can you solve this in a flash?`, theme)}

      <!-- 2. Top Encoded Dots & Dashes Word -->
      <div class="clue5-encoded-wrap" style="transform: translate(${encX}px, ${encY}px);">
        ${encodedHtml}
      </div>

      <!-- 3. Key Table (3 Columns x 9 Rows) -->
      <div class="clue5-key-table-wrap" style="transform: translate(calc(-50% + ${tblX}px), ${tblY}px); width: ${tblWidth}px;">
        <div class="clue5-key-table" style="gap: 0px;">
          ${tableHtml}
        </div>
      </div>

      <!-- 4. Corner Graphics -->
      ${graphicsHtml}
    </div>
  `;
}
