/**
 * Puzzle #3: Grid Decoder
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 3) {
  const theme = themeId || 1 || 1;
  const cleaned = cleanLetters(spot);
  const word = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 8) : 'KITCHEN';
  const letters = word.split('');

  const tableCols = [
    [{num:1,l:'A'}, {num:2,l:'B'}, {num:3,l:'C'}, {num:4,l:'D'}, {num:5,l:'E'}, {num:6,l:'F'}, {num:'',l:''}],
    [{num:7,l:'G'}, {num:8,l:'H'}, {num:9,l:'I'}, {num:10,l:'J'}, {num:11,l:'K'}, {num:12,l:'L'}, {num:'',l:''}],
    [{num:13,l:'M'}, {num:14,l:'N'}, {num:15,l:'O'}, {num:16,l:'P'}, {num:17,l:'Q'}, {num:18,l:'R'}, {num:19,l:'S'}],
    [{num:20,l:'T'}, {num:21,l:'U'}, {num:22,l:'V'}, {num:23,l:'W'}, {num:24,l:'X'}, {num:25,l:'Y'}, {num:26,l:'Z'}]
  ];

  let tableHtml = '';
  tableCols.forEach(col => {
    tableHtml += '<div class="clue4-table-col">';
    col.forEach(item => {
      const txt = (item.num && item.l) ? `${item.num}=${item.l}` : '&nbsp;';
      tableHtml += `<div class="clue4-table-cell">${txt}</div>`;
    });
    tableHtml += '</div>';
  });

  const predefinedEqs = {
    'K': '5+6', 'I': '8+1', 'T': '5x4', 'C': '2+1', 'H': '4x2', 'E': '9-4', 'N': '7+7',
    'F': '3+3', 'L': '6+6', 'O': '3x5', 'W': '20+3', 'R': '9+9', 'S': '10+9',
    'A': '2-1', 'B': '1+1', 'D': '2x2', 'G': '4+3', 'J': '5x2', 'M': '10+3',
    'P': '8x2', 'Q': '10+7', 'U': '10+11', 'V': '11x2', 'X': '12x2', 'Y': '20+5', 'Z': '13x2'
  };

  const getEq = (l) => {
    if (predefinedEqs[l]) return predefinedEqs[l];
    const code = l.charCodeAt(0) - 64;
    if (code <= 0 || code > 26) return '1+1';
    if (code % 2 === 0) return `${code / 2}+${code / 2}`;
    return `${Math.floor(code / 2)}+${Math.ceil(code / 2)}`;
  };

  const equationsHtml = letters.map(letter => {
    const eq = getEq(letter);
    return `
      <div class="clue4-eq-row">
        <span class="clue4-eq-text">${eq}=</span>
        <div class="clue4-eq-blank">
          <span class="clue4-eq-answer" style="${isAnswer ? 'display:block;' : 'display:none;'}">${isAnswer ? letter : ''}</span>
        </div>
      </div>
    `;
  }).join('');

  const W = 368;
  const H = 200;
  const strokeW = 3;
  const spacing = 6.5;
  const inset = strokeW / 2;
  const x1 = Math.round(W * 0.25);
  const x2 = Math.round(W * 0.5);
  const x3 = Math.round(W * 0.75);

  const svgDottedFrame = `
    <svg class="clue4-dotted-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
      <line x1="${inset}" y1="${inset}" x2="${W - inset}" y2="${inset}" stroke="#1e293b" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="0 ${spacing}" />
      <line x1="${inset}" y1="${H - inset}" x2="${W - inset}" y2="${H - inset}" stroke="#1e293b" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="0 ${spacing}" />
      <line x1="${inset}" y1="${inset}" x2="${inset}" y2="${H - inset}" stroke="#1e293b" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="0 ${spacing}" />
      <line x1="${W - inset}" y1="${inset}" x2="${W - inset}" y2="${H - inset}" stroke="#1e293b" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="0 ${spacing}" />
      <line x1="${x1}" y1="${inset}" x2="${x1}" y2="${H - inset}" stroke="#1e293b" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="0 ${spacing}" />
      <line x1="${x2}" y1="${inset}" x2="${x2}" y2="${H - inset}" stroke="#1e293b" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="0 ${spacing}" />
      <line x1="${x3}" y1="${inset}" x2="${x3}" y2="${H - inset}" stroke="#1e293b" stroke-width="${strokeW}" stroke-linecap="round" stroke-dasharray="0 ${spacing}" />
    </svg>
  `;

  let graphicsHtml = '';
  if (theme === 1) {
    graphicsHtml = `
      <div class="clue4-bottom-container">
        <div class="clue4-corner-graphic" style="width:116px; left:0px; bottom:0px; transform:translate(1px, -3px);">
          <img src="assets/graphics/theme1/21.png" alt="Left Graphic">
        </div>
        <div class="clue4-corner-graphic" style="width:82px; right:0px; bottom:0px; transform:translate(-5px, -7px);">
          <img src="assets/graphics/theme1/22.png" alt="Right Graphic">
        </div>
      </div>
    `;
  } else if (theme === 3) {
    graphicsHtml = `
      <div class="clue4-bottom-container">
        <div class="clue4-corner-graphic" style="width:85px; left:0px; bottom:0px; transform:translate(11px, -8px);">
          <img src="assets/graphics/theme3/11.png" alt="Left Graphic">
        </div>
        <div class="clue4-corner-graphic" style="width:68px; right:0px; bottom:0px; transform:translate(-14px, -11px);">
          <img src="assets/graphics/theme3/9.png" alt="Right Graphic">
        </div>
      </div>
    `;
  }

  return `
    <div class="clue-card-content" style="justify-content: flex-start;">
      ${renderClueHeader(clueNum || 3, `Crack the code and the answer <br>that you will see, will show you <br>where your next clue will be!`, theme)}

      <!-- 2. Dotted Cipher Key Table -->
      <div class="clue4-dotted-table-wrap">
        ${svgDottedFrame}
        <div class="clue4-dotted-table">
          ${tableHtml}
        </div>
      </div>

      <!-- 3. Equations Box -->
      <div class="clue4-equations-wrap">
        ${equationsHtml}
      </div>

      <!-- 4. Corner Graphics -->
      ${graphicsHtml}
    </div>
  `;
}
