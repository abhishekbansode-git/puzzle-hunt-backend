/**
 * Puzzle #17: Braille Cipher
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

const BrailleCipher = {
  code: {
    'A': [1, 0, 0, 0, 0, 0],
    'B': [1, 0, 1, 0, 0, 0],
    'C': [1, 1, 0, 0, 0, 0],
    'D': [1, 1, 0, 1, 0, 0],
    'E': [1, 0, 0, 1, 0, 0],
    'F': [1, 1, 1, 0, 0, 0],
    'G': [1, 1, 1, 1, 0, 0],
    'H': [1, 0, 1, 1, 0, 0],
    'I': [0, 1, 1, 0, 0, 0],
    'J': [0, 1, 1, 1, 0, 0],
    'K': [1, 0, 0, 0, 1, 0],
    'L': [1, 0, 1, 0, 1, 0],
    'M': [1, 1, 0, 0, 1, 0],
    'N': [1, 1, 0, 1, 1, 0],
    'O': [1, 0, 0, 1, 1, 0],
    'P': [1, 1, 1, 0, 1, 0],
    'Q': [1, 1, 1, 1, 1, 0],
    'R': [1, 0, 1, 1, 1, 0],
    'S': [0, 1, 1, 0, 1, 0],
    'T': [0, 1, 1, 1, 1, 0],
    'U': [1, 0, 1, 0, 0, 1],
    'V': [1, 0, 0, 0, 0, 1],
    'W': [0, 0, 0, 0, 1, 1],
    'X': [0, 0, 0, 1, 1, 1],
    'Y': [1, 1, 0, 1, 1, 1],
    'Z': [1, 0, 0, 1, 1, 1]
  },

  renderBrailleMatrixHtml(dots, dotSize, gapX, gapY, themeId = 1) {
    const dotList = dots || [0, 0, 0, 0, 0, 0];
    const isTheme1or3 = (themeId === 1 || themeId === 3);
    let dotsHtml = '';
    dotList.forEach(isFilled => {
      const colorStyle = isTheme1or3
        ? (isFilled ? 'background-color:rgb(165, 93, 80); border-color:rgb(165, 93, 80);' : 'border-color:rgb(165, 93, 80);')
        : '';
      dotsHtml += `<div class="braille-dot ${isFilled ? 'filled' : 'empty'}" style="width:${dotSize.toFixed(1)}px; height:${dotSize.toFixed(1)}px; ${colorStyle}"></div>`;
    });
    return `
      <div class="braille-matrix" style="column-gap:${gapX.toFixed(1)}px; row-gap:${gapY.toFixed(1)}px;">
        ${dotsHtml}
      </div>
    `;
  },

  renderDecoderTableHtml(themeId = 1) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    const isTheme1or3 = (themeId === 1 || themeId === 3);
    const letterColorStyle = isTheme1or3 ? 'color:rgb(106, 33, 23);' : '';
    let cellsHtml = '';
    alphabet.forEach(letter => {
      const dots = this.code[letter] || [0, 0, 0, 0, 0, 0];
      let colStyle = '';
      if (letter === 'Y') colStyle = 'grid-column: 1;';
      else if (letter === 'Z') colStyle = 'grid-column: 2;';

      const matrixHtml = this.renderBrailleMatrixHtml(dots, 10, 6.5, 3, themeId);
      cellsHtml += `
        <div class="decoder-cell" style="${colStyle}">
          <div class="decoder-letter" style="font-size:18px; font-weight:700; margin-bottom:4px; ${letterColorStyle}">${letter}</div>
          ${matrixHtml}
        </div>
      `;
    });
    return `
      <div class="braille-decoder-group">
        <div class="braille-decoder-grid" style="row-gap:13px; column-gap:12px;">
          ${cellsHtml}
        </div>
      </div>
    `;
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 17) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 10) : 'CUPBOARD';
  const numLetters = target.length;

  const maxAvailableW = 410;
  let effDashW = 43.5;
  let effDashGap = 8.5;
  const naturalTotalW = numLetters * effDashW + (numLetters - 1) * effDashGap;

  let scaleFactor = 1.0;
  if (naturalTotalW > maxAvailableW) {
    scaleFactor = maxAvailableW / naturalTotalW;
    effDashW = Math.max(16, effDashW * scaleFactor);
    effDashGap = Math.max(3, effDashGap * scaleFactor);
  }

  const effDotSize = Math.max(5, 11 * Math.min(1.0, scaleFactor));
  const effDotGapX = Math.max(2, 7 * Math.min(1.0, scaleFactor));
  const effDotGapY = Math.max(1.5, 3.5 * Math.min(1.0, scaleFactor));
  const effSolvedFontSize = Math.max(12, 22 * Math.min(1.0, scaleFactor));

  let topSlotsHtml = '';
  for (let i = 0; i < numLetters; i++) {
    const letter = target[i];
    const dots = BrailleCipher.code[letter] || [0, 0, 0, 0, 0, 0];

    topSlotsHtml += `
      <div class="braille-top-slot-item" style="width:${effDashW.toFixed(1)}px; margin-left:${(effDashGap / 2).toFixed(1)}px; margin-right:${(effDashGap / 2).toFixed(1)}px;">
        <div style="position:relative; width:100%; display:flex; justify-content:center;">
          ${isAnswer ? `<div class="slot-solved-letter" style="font-size:${effSolvedFontSize.toFixed(1)}px; font-weight:700; bottom:8px;">${escapeHtml(letter)}</div>` : ''}
          <div class="slot-dash-line" style="height:2px;"></div>
        </div>
        <div style="margin-top:10px; display:flex; justify-content:center;">
          ${BrailleCipher.renderBrailleMatrixHtml(dots, effDotSize, effDotGapX, effDotGapY, theme)}
        </div>
      </div>
    `;
  }

  const poem = `Match these dots to find the clue.<br>It is inside somewhere waiting for you!`;
  const themeClass = `theme-style-${theme}`;

  return `
    <div class="clue-card-content clue20-wrap ${themeClass}">
      ${renderClueHeader(clueNum || 17, poem, theme)}

      <!-- Top Dashes & Braille Slots -->
      <div class="braille-top-slots-group">
        <div class="braille-top-slots-wrap">
          ${topSlotsHtml}
        </div>
      </div>

      <!-- Decoder Table -->
      ${BrailleCipher.renderDecoderTableHtml(theme)}
    </div>
  `;
}
