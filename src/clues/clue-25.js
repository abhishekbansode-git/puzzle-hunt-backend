/**
 * Puzzle #25: Easter Cookie Letter Shift
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 25) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 8) : 'LAUNDRY';
  const word = target.toUpperCase();
  const letters = word.split('');

  const getShiftedLetter = (ch) => {
    if (!ch || ch < 'A' || ch > 'Z') return ch;
    return ch === 'A' ? 'Z' : String.fromCharCode(ch.charCodeAt(0) - 1);
  };

  let row1Chars = [];
  let row2Chars = [];
  if (word.length <= 4) {
    row1Chars = letters.map(getShiftedLetter);
  } else {
    const half = Math.ceil(word.length / 2);
    row1Chars = word.slice(0, half).split('').map(getShiftedLetter);
    row2Chars = word.slice(half).split('').map(getShiftedLetter);
  }

  const folder = (theme === 2 || theme === 4) ? 'design2' : 'design1';
  const letterGap = 10;
  const isTheme1 = (theme === 1);
  const isTheme3 = (theme === 3);
  const textWeight = 700;
  const textLetterSize = 117;
  const strokeThickness = ((textWeight - 400) / 100 * 0.45).toFixed(2);

  const theme1Colors = [
    'rgb(128, 141, 206)',
    'rgb(198, 211, 160)',
    'rgb(251, 205, 115)',
    'rgb(153, 223, 251)',
    'rgb(236, 185, 165)',
    'rgb(251, 114, 159)',
    'rgb(120, 213, 203)'
  ];
  const getTheme1LetterColor = (globalIdx) => {
    return theme1Colors[globalIdx % theme1Colors.length];
  };

  const theme3Colors = [
    'rgb(130, 142, 206)', // 1: k
    'rgb(150, 193, 49)',  // 2: z
    'rgb(255, 144, 193)', // 3: t
    'rgb(234, 144, 113)', // 4: m
    'rgb(97, 209, 202)',  // 5: c
    'rgb(235, 173, 0)',   // 6: q
    'rgb(171, 203, 170)', // 7: x
    'rgb(197, 133, 193)'  // 8: last letter
  ];
  const getTheme3LetterColor = (ch, globalIdx, totalCount) => {
    if (globalIdx === 7 || (totalCount === 8 && globalIdx === 7)) {
      return theme3Colors[7];
    }
    if (globalIdx >= 0 && globalIdx < theme3Colors.length) {
      return theme3Colors[globalIdx];
    }
    const charMap = {
      'k': 'rgb(130, 142, 206)',
      'z': 'rgb(150, 193, 49)',
      't': 'rgb(255, 144, 193)',
      'm': 'rgb(234, 144, 113)',
      'c': 'rgb(97, 209, 202)',
      'q': 'rgb(235, 173, 0)',
      'x': 'rgb(171, 203, 170)'
    };
    const lower = (ch || '').toLowerCase();
    return charMap[lower] || theme3Colors[7];
  };

  const totalChars = row1Chars.length + row2Chars.length;

  const row1Html = row1Chars.map((ch, i) => {
    if (isTheme1) {
      const letterColor = getTheme1LetterColor(i);
      const strokeStyle = (strokeThickness > 0)
        ? `-webkit-text-stroke: ${strokeThickness}px ${letterColor}; paint-order: stroke fill;`
        : '';
      return `
        <div class="cookie-letter-item cookie-letter-text theme-1" style="height:104px; margin:0 ${letterGap / 2}px; font-size:${textLetterSize}px; font-weight:${textWeight}; font-family:var(--font-franklin), 'Franklin Gothic Medium', sans-serif !important; color:${letterColor}; ${strokeStyle}">
          ${escapeHtml(ch)}
        </div>
      `;
    }
    if (isTheme3) {
      const letterColor = getTheme3LetterColor(ch, i, totalChars);
      const strokeStyle = (strokeThickness > 0)
        ? `-webkit-text-stroke: ${strokeThickness}px ${letterColor}; paint-order: stroke fill;`
        : '';
      return `
        <div class="cookie-letter-item cookie-letter-text theme-3" style="height:104px; margin:0 ${letterGap / 2}px; font-size:${textLetterSize}px; font-weight:${textWeight}; font-family:var(--font-baskerville) !important; color:${letterColor}; ${strokeStyle}">
          ${escapeHtml(ch)}
        </div>
      `;
    }
    return `
      <div class="cookie-letter-item" style="height:104px; margin:0 ${letterGap / 2}px;">
        <img src="assets/graphics/clue25/${folder}/${ch}.png" alt="${ch}">
      </div>
    `;
  }).join('');

  const row2Html = row2Chars.map((ch, i) => {
    const globalIdx = row1Chars.length + i;
    if (isTheme1) {
      const letterColor = getTheme1LetterColor(globalIdx);
      const strokeStyle = (strokeThickness > 0)
        ? `-webkit-text-stroke: ${strokeThickness}px ${letterColor}; paint-order: stroke fill;`
        : '';
      return `
        <div class="cookie-letter-item cookie-letter-text theme-1" style="height:108px; margin:0 ${letterGap / 2}px; font-size:${textLetterSize}px; font-weight:${textWeight}; font-family:var(--font-franklin), 'Franklin Gothic Medium', sans-serif !important; color:${letterColor}; ${strokeStyle}">
          ${escapeHtml(ch)}
        </div>
      `;
    }
    if (isTheme3) {
      const letterColor = getTheme3LetterColor(ch, globalIdx, totalChars);
      const strokeStyle = (strokeThickness > 0)
        ? `-webkit-text-stroke: ${strokeThickness}px ${letterColor}; paint-order: stroke fill;`
        : '';
      return `
        <div class="cookie-letter-item cookie-letter-text theme-3" style="height:108px; margin:0 ${letterGap / 2}px; font-size:${textLetterSize}px; font-weight:${textWeight}; font-family:var(--font-baskerville) !important; color:${letterColor}; ${strokeStyle}">
          ${escapeHtml(ch)}
        </div>
      `;
    }
    return `
      <div class="cookie-letter-item" style="height:108px; margin:0 ${letterGap / 2}px;">
        <img src="assets/graphics/clue25/${folder}/${ch}.png" alt="${ch}">
      </div>
    `;
  }).join('');

  const dashesHtml = letters.map(letter => `
    <div class="dash-slot" style="width:32px; margin:0 6.25px;">
      ${isAnswer ? `
        <div class="dash-solved-letter" style="bottom:8px; font-size:24px;">
          ${escapeHtml(letter)}
        </div>
      ` : ''}
      <div class="dash-line" style="height:2.5px;"></div>
    </div>
  `).join('');

  const poem = `Each letter is standing one place<br>behind where it belongs. Let them step<br>forward to find your next clue.`;

  return `
    <div class="clue-card-content clue25-cookieshift-wrap">
      ${renderClueHeader(clueNum || 25, poem, theme)}

      <!-- Row 1 Letters at Y: 218px -->
      <div class="cookie-row-group" style="top:218px; left:0; display:${row1Chars.length > 0 ? 'flex' : 'none'}; z-index:12;">
        ${row1Html}
      </div>

      <!-- Row 2 Letters at Y: 384px -->
      <div class="cookie-row-group" style="top:384px; left:0; display:${row2Chars.length > 0 ? 'flex' : 'none'}; z-index:13;">
        ${row2Html}
      </div>

      <!-- Dashes at Y: 602px -->
      <div class="dashes-group" style="top:602px; left:0;">
        ${dashesHtml}
      </div>
    </div>
  `;
}
