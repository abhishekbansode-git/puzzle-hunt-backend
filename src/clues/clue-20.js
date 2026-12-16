/**
 * Puzzle #20: Easter Egg Count Wheel
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';

const EasterEggCountWheel = {
  REFERENCE_WHEEL_NUMBERS: {
    'A': 17, 'B': 16, 'C': 19, 'D': 15, 'E': 3,
    'F': 18, 'G': 20, 'H': 1,  'I': 23, 'J': 21,
    'K': 9,  'L': 12, 'M': 2,  'N': 25, 'O': 4,
    'P': 13, 'Q': 11, 'R': 6,  'S': 5,  'T': 10,
    'U': 7,  'V': 22, 'W': 8,  'X': 24, 'Y': 14,
    'Z': 26
  },

  ITEM_COUNTS: [5, 1, 4, 8, 3, 6],

  getWheelMapping(targetWord) {
    const clean = (targetWord || 'SHOWER').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6) || 'SHOWER';
    if (clean === 'SHOWER') {
      return { ...this.REFERENCE_WHEEL_NUMBERS };
    }

    const map = {};
    const usedNumbers = new Set();
    const usedLetters = new Set();

    for (let i = 0; i < clean.length; i++) {
      const letter = clean[i];
      if (!usedLetters.has(letter)) {
        const count = this.ITEM_COUNTS[i] !== undefined ? this.ITEM_COUNTS[i] : (i + 1);
        map[letter] = count;
        usedNumbers.add(count);
        usedLetters.add(letter);
      }
    }

    const remainingNumbers = [];
    for (let n = 1; n <= 26; n++) {
      if (!usedNumbers.has(n)) {
        remainingNumbers.push(n);
      }
    }

    let rIdx = 0;
    for (let c = 65; c <= 90; c++) {
      const char = String.fromCharCode(c);
      if (!map[char]) {
        map[char] = remainingNumbers[rIdx++];
      }
    }

    return map;
  },

  buildWheelSvg(wheelMap, cfg = {}) {
    const R_out = cfg.radiusOut || 194;
    const R_in = cfg.radiusIn || 147;
    const gap = cfg.letterNumberGap !== undefined ? cfg.letterNumberGap : 22;
    const offset = cfg.letterNumberOffset !== undefined ? cfg.letterNumberOffset : -2;
    const R_mid = (R_out + R_in) / 2;
    const R_letter = R_mid + (gap / 2) + offset;
    const R_num = R_mid - (gap / 2) + offset;
    const start_deg = -94.25;
    const step_deg = 360.0 / 26;
    const wheelBorderColor = cfg.wheelBorderColor || '#1e293b';
    const wheelColor = cfg.wheelColor || '#6a4137';
    const letterFontSize = cfg.letterFontSize || 22;
    const letterFontWeight = cfg.letterFontWeight || 700;
    const numberFontSize = cfg.numberFontSize || 15;
    const numberFontWeight = cfg.numberFontWeight || 400;
    const wheelRotate = cfg.rotate || 0;

    let dividersHtml = '';
    for (let i = 0; i < 26; i++) {
      const a = start_deg + i * step_deg;
      const rad = a * Math.PI / 180;
      const x1 = (R_in * Math.cos(rad)).toFixed(2);
      const y1 = (R_in * Math.sin(rad)).toFixed(2);
      const x2 = (R_out * Math.cos(rad)).toFixed(2);
      const y2 = (R_out * Math.sin(rad)).toFixed(2);
      dividersHtml += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${wheelBorderColor}" stroke-width="2" />`;
    }

    let segmentsHtml = '';
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    for (let i = 0; i < 26; i++) {
      const letter = letters[i];
      const num = wheelMap[letter] !== undefined ? wheelMap[letter] : (i + 1);
      const mid_deg = (start_deg + (i + 0.5) * step_deg + wheelRotate).toFixed(2);

      segmentsHtml += `
        <g transform="rotate(${mid_deg})">
          <text x="${R_letter.toFixed(1)}" y="0" transform="rotate(90, ${R_letter.toFixed(1)}, 0)"
                text-anchor="middle" dominant-baseline="central"
                font-family="var(--font-franklin)" font-size="${letterFontSize}px" font-weight="${letterFontWeight}"
                fill="${wheelColor}">${letter}</text>
          <text x="${R_num.toFixed(1)}" y="0" transform="rotate(90, ${R_num.toFixed(1)}, 0)"
                text-anchor="middle" dominant-baseline="central"
                font-family="'Libre Franklin', 'Franklin Gothic Medium', sans-serif" font-size="${numberFontSize}px" font-weight="${numberFontWeight}"
                fill="${wheelColor}">${num}</text>
        </g>
      `;
    }

    return `
      <svg class="clue23-wheel-svg" viewBox="-195 -195 390 390" xmlns="http://www.w3.org/2000/svg">
        <circle cx="0" cy="0" r="${R_out}" fill="none" stroke="${wheelBorderColor}" stroke-width="2.5" />
        <circle cx="0" cy="0" r="${R_in}" fill="none" stroke="${wheelBorderColor}" stroke-width="2.5" />
        ${dividersHtml}
        ${segmentsHtml}
      </svg>
    `;
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 20) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned) ? cleaned.slice(0, 6) : 'SHOWER';
  const wheelMap = EasterEggCountWheel.getWheelMapping(target);

  const wheelCfg = {
    radiusOut: 194,
    radiusIn: 147,
    rotate: 0,
    letterFontSize: 22,
    letterFontWeight: 700,
    numberFontSize: 15,
    numberFontWeight: 400,
    letterNumberGap: 22,
    letterNumberOffset: -2,
    wheelColor: '#6a4137',
    wheelBorderColor: '#1e293b'
  };

  const wheelSvg = EasterEggCountWheel.buildWheelSvg(wheelMap, wheelCfg);

  const clue20Folder = (theme === 3) ? 'design3' : ((theme === 2 || theme === 4) ? 'design2' : 'design1');
  const isTheme2_4 = (theme === 2 || theme === 4);
  const itemSizes = isTheme2_4 ? [42, 42, 46, 48, 46, 42] : [42, 42, 42, 42, 42, 42];
  const N = target.length || 6;
  const dashW = 52;
  const dashGap = 12.5;
  const iconSize = 42;
  const iconOffsetY = 6;
  const eqFontSize = 16;
  const eqOffsetY = 4;
  let slotsHtml = '';

  const letterFirstIdx = {};
  for (let i = 0; i < N; i++) {
    const ch = target[i] || '';
    if (ch && letterFirstIdx[ch] === undefined) {
      letterFirstIdx[ch] = i;
    }
  }

  for (let i = 0; i < N; i++) {
    const letter = target[i] || '';
    const firstIdx = (letter && letterFirstIdx[letter] !== undefined) ? letterFirstIdx[letter] : i;
    const count = EasterEggCountWheel.ITEM_COUNTS[firstIdx] !== undefined ? EasterEggCountWheel.ITEM_COUNTS[firstIdx] : (firstIdx + 1);
    const iconNum = firstIdx + 1;
    const effIconSize = itemSizes[firstIdx] || iconSize;
    const eqText = isAnswer ? `${count}=${letter}` : `&nbsp;`;

    slotsHtml += `
      <div class="clue23-dash-slot" style="width: ${dashW}px;">
        <div class="clue23-dash-equation" style="font-size: ${eqFontSize}px; font-weight: 700; color: #2c1810; margin-bottom: ${eqOffsetY}px; min-height: ${eqFontSize}px;">
          ${eqText}
        </div>
        <div class="clue23-dash-line" style="width: ${dashW}px; height: 2px; background: #8d5b4c;"></div>
        <div class="clue23-dash-icon-wrap" style="margin-top: ${iconOffsetY}px; height: ${iconSize}px; display: flex; align-items: center; justify-content: center;">
          <img src="assets/graphics/clue20/${clue20Folder}/${iconNum}.png" alt="Item ${iconNum}" class="clue23-dash-icon-img" style="height: ${effIconSize}px; max-width: 70px;" draggable="false">
        </div>
      </div>
    `;
  }

  const poem = `In this easter egg, treasures hide,<br>count them all to let clues be your guide!`;

  return `
    <div class="clue-card-content clue23-wrap" style="padding:0 !important; justify-content:flex-start;">
      <!-- Header Group -->
      <div style="position:absolute; top:62.4px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 20, poem, theme)}
      </div>

      <!-- Outer Dial Wheel Group at Y: 349.5px -->
      <div class="clue23-wheel-group" style="top:349.5px; left:50%;">
        ${wheelSvg}
      </div>

      <!-- Center Illustrated Egg Group at Y: 349.5px -->
      <div class="clue23-egg-center-group" style="top:349.5px; left:50%; width:${isTheme2_4 ? 193 : 196}px;">
        <img src="assets/graphics/clue20/${clue20Folder}/egg.png" alt="Center Egg" class="clue23-egg-center-img">
      </div>

      <!-- Bottom Dashes & Item Slots Group at Y: 564px -->
      <div class="clue23-dashes-group" style="top:564px; left:50%;">
        <div class="clue23-dashes-container" style="gap:${dashGap}px;">
          ${slotsHtml}
        </div>
      </div>
    </div>
  `;
}
