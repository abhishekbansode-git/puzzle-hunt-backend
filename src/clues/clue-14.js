/**
 * Puzzle #14: Mirrored Letter Grid
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

const MirrorGridCipher = {
  colorMap: {
    colorPink: "#e6a9bb",
    colorGreen: "#90b48e",
    colorBlue: "#bbd1f6",
    colorYellow: "#f6cf8a",
    colorPeach: "#d49e82"
  },

  colorMapTheme2And4: {
    colorPink: "rgb(216, 0, 0)",
    colorGreen: "#90b48e",
    colorBlue: "#1e293b",
    colorYellow: "rgb(78, 70, 70)",
    colorPeach: "#d49e82"
  },

  themeCellColors: {
    1: [
      ['rgb(128,141,206)', 'rgb(198,211,160)', 'rgb(251,205,115)', 'rgb(153,223,251)', 'rgb(236,185,165)', 'rgb(251,114,159)'],
      ['rgb(251,114,159)', 'rgb(251,205,115)', 'rgb(251,114,159)', 'rgb(128,141,206)', 'rgb(251,205,115)', 'rgb(120,213,203)'],
      ['rgb(251,114,159)', 'rgb(128,141,206)', 'rgb(251,114,159)', 'rgb(198,211,160)', 'rgb(251,114,159)', 'rgb(251,205,115)']
    ],
    3: [
      ['rgb(128,141,206)', 'rgb(198,211,160)', 'rgb(251,205,115)', 'rgb(153,223,251)', 'rgb(236,185,165)', 'rgb(251,114,159)'],
      ['rgb(251,114,159)', 'rgb(251,205,115)', 'rgb(251,114,159)', 'rgb(128,141,206)', 'rgb(251,205,115)', 'rgb(120,213,203)'],
      ['rgb(251,114,159)', 'rgb(128,141,206)', 'rgb(251,114,159)', 'rgb(198,211,160)', 'rgb(251,114,159)', 'rgb(251,205,115)']
    ],
    2: [
      ['rgb(6,6,6)', 'rgb(119,61,26)', 'rgb(132,185,139)', 'rgb(77,72,71)', 'rgb(224,155,118)', 'rgb(218,0,0)'],
      ['rgb(218,0,0)', 'rgb(132,185,139)', 'rgb(218,0,0)', 'rgb(6,6,6)', 'rgb(132,185,139)', 'rgb(224,155,118)'],
      ['rgb(218,0,0)', 'rgb(6,6,6)', 'rgb(218,0,0)', 'rgb(119,61,26)', 'rgb(218,0,0)', 'rgb(132,185,139)']
    ],
    4: [
      ['#bbd1f6', '#f6cf8a', '#90b48e', '#f6cf8a', '#d49e82', '#e6a9bb'],
      ['#e6a9bb', '#90b48e', '#e6a9bb', '#bbd1f6', '#90b48e', '#d49e82'],
      ['#e6a9bb', '#f6cf8a', '#e6a9bb', '#bbd1f6', '#e6a9bb', '#90b48e']
    ]
  },

  getColorMap(themeId) {
    const theme = parseInt(themeId) || 1;
    return (theme === 2) ? this.colorMapTheme2And4 : this.colorMap;
  },

  canonicalFridgeRows: [
    [
      { char: 'I', isTarget: false },
      { char: 'C', isTarget: false },
      { char: 'R', isTarget: false },
      { char: 'H', isTarget: false },
      { char: 'B', isTarget: false },
      { char: 'F', isTarget: true }
    ],
    [
      { char: 'I', isTarget: true },
      { char: 'K', isTarget: false },
      { char: 'R', isTarget: true },
      { char: 'M', isTarget: false },
      { char: 'D', isTarget: false },
      { char: 'L', isTarget: false }
    ],
    [
      { char: 'E', isTarget: true },
      { char: 'O', isTarget: false },
      { char: 'G', isTarget: true },
      { char: 'S', isTarget: false },
      { char: 'D', isTarget: true },
      { char: 'M', isTarget: false }
    ]
  ],

  generateMirrorGrid(targetWord, rowsSetting = 'auto', themeId = 1) {
    const cleanWord = (targetWord || 'FRIDGE').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10) || 'FRIDGE';
    const L = cleanWord.length;
    const theme = parseInt(themeId) || 1;
    const themeColors = this.themeCellColors[theme] || this.themeCellColors[1];

    let R = 3;
    if (rowsSetting === 4 || (rowsSetting === 'auto' && L > 6)) {
      R = 4;
    } else if (rowsSetting === 3) {
      R = 3;
    } else {
      R = (L > 6) ? 4 : 3;
    }

    if (cleanWord === 'FRIDGE' && R === 3) {
      return this.canonicalFridgeRows.map((row, rIdx) =>
        row.map((cell, cIdx) => ({
          ...cell,
          color: (themeColors && themeColors[rIdx] && themeColors[rIdx][cIdx]) ? themeColors[rIdx][cIdx] : undefined
        }))
      );
    }

    let dist;
    if (R === 3) {
      if (L <= 3) dist = [1, 1, 1];
      else if (L === 4) dist = [1, 1, 2];
      else if (L === 5) dist = [1, 2, 2];
      else if (L === 6) dist = [1, 2, 3];
      else if (L === 7) dist = [2, 2, 3];
      else if (L === 8) dist = [2, 3, 3];
      else if (L === 9) dist = [3, 3, 3];
      else dist = [3, 3, 4];
    } else {
      if (L <= 3) dist = [1, 1, 1, 0];
      else if (L === 4) dist = [1, 1, 2, 0];
      else if (L === 5) dist = [1, 2, 2, 0];
      else if (L === 6) dist = [1, 2, 3, 0];
      else if (L === 7) dist = [1, 2, 3, 1];
      else if (L === 8) dist = [1, 2, 3, 2];
      else if (L === 9) dist = [1, 2, 3, 3];
      else dist = [1, 2, 3, 4];
    }

    const targetColor = (theme === 2) ? 'rgb(218, 0, 0)' : ((theme === 4) ? '#e6a9bb' : 'rgb(251, 114, 159)');
    const decoyColors = (theme === 2)
      ? ['rgb(6,6,6)', 'rgb(132,185,139)', 'rgb(77,72,71)', 'rgb(224,155,118)', 'rgb(119,61,26)']
      : ((theme === 4)
          ? ['#90b48e', '#bbd1f6', '#f6cf8a', '#d49e82']
          : ['rgb(128,141,206)', 'rgb(251,205,115)', 'rgb(153,223,251)', 'rgb(236,185,165)', 'rgb(198,211,160)', 'rgb(120,213,203)']);
    const DECOY_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    let seed = 0;
    for (let i = 0; i < cleanWord.length; i++) {
      seed += cleanWord.charCodeAt(i) * (i + 1) * 31;
    }
    function prng() {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    }

    function getTargetCols(k, r) {
      if (k <= 0) return [];
      if (k === 1) {
        const opts = [5, 4, 3, 5];
        return [opts[r % opts.length]];
      }
      if (k === 2) {
        if (r === 1) return [2, 0];
        const opts = [[4, 1], [5, 2], [4, 0], [3, 0]];
        return opts[r % opts.length];
      }
      if (k === 3) {
        return [4, 2, 0];
      }
      if (k === 4) {
        return [5, 3, 2, 0];
      }
      return [5, 4, 3, 2, 1, 0].slice(0, k);
    }

    const grid = [];
    let charIdx = 0;

    for (let r = 0; r < R; r++) {
      if (cleanWord === 'FRIDGE' && r < 3) {
        grid.push(this.canonicalFridgeRows[r].map((cell, cIdx) => ({
          ...cell,
          color: (themeColors && themeColors[r] && themeColors[r][cIdx]) ? themeColors[r][cIdx] : undefined
        })));
        charIdx += (r === 0 ? 1 : (r === 1 ? 2 : 3));
        continue;
      }

      const rowCells = new Array(6).fill(null);
      const k = dist[r] || 0;
      const targetCols = getTargetCols(k, r);

      for (let i = 0; i < targetCols.length; i++) {
        const col = targetCols[i];
        if (charIdx < cleanWord.length) {
          rowCells[col] = {
            char: cleanWord[charIdx],
            color: targetColor,
            isTarget: true
          };
          charIdx++;
        }
      }

      for (let c = 0; c < 6; c++) {
        if (!rowCells[c]) {
          const dChar = DECOY_LETTERS[Math.floor(prng() * DECOY_LETTERS.length)];
          const color = decoyColors[Math.floor(prng() * decoyColors.length)];
          rowCells[c] = {
            char: dChar,
            color: color,
            isTarget: false
          };
        }
      }

      grid.push(rowCells);
    }

    return grid;
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 14) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 10) : 'FRIDGE';
  const grid = MirrorGridCipher.generateMirrorGrid(target, 'auto', theme);
  const colorMap = MirrorGridCipher.getColorMap ? MirrorGridCipher.getColorMap(theme) : MirrorGridCipher.colorMap;

  let gridRowsHtml = '';
  grid.forEach(row => {
    let rowHtml = '';
    row.forEach(cell => {
      const color = cell.color || (colorMap[cell.colorKey] || colorMap.colorPink);
      rowHtml += `
        <div class="grid-cell">
          <span class="mirror-letter" style="color: ${color};">${escapeHtml(cell.char)}</span>
        </div>
      `;
    });
    gridRowsHtml += `<div class="grid-row">${rowHtml}</div>`;
  });

  const targetLetters = target.split('');
  const effectiveDashW = (targetLetters.length > 8) ? 28 :
                         ((targetLetters.length > 7) ? 34 :
                         ((targetLetters.length > 6) ? 38 : 42));
  const effectiveDashGap = (targetLetters.length > 8) ? 9 :
                           ((targetLetters.length > 7) ? 12 :
                           ((targetLetters.length > 6) ? 14 : 18));
  const effectiveSolvedSize = (targetLetters.length > 8) ? 20 :
                              ((targetLetters.length > 6) ? 22 : 24);

  let dashesHtml = '';
  targetLetters.forEach(letter => {
    dashesHtml += `
      <div class="dash-item">
        <div class="dash-line" style="width: ${effectiveDashW}px;"></div>
        ${isAnswer ? `<span class="dash-solved-letter" style="font-size: ${effectiveSolvedSize}px;">${escapeHtml(letter)}</span>` : ''}
      </div>
    `;
  });

  let graphicsHtml = '';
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

  const poem = (theme === 2)
    ? `Hold the clue up to a mirror’s view,<br>the red letters will guide you through!`
    : `Hold the clue up to a mirror’s view,<br>the pink letters will guide you through!`;

  return `
    <div class="clue-card-content clue17-wrap">
      ${renderClueHeader(clueNum || 14, poem, theme)}

      <!-- Mirrored Letter Grid Group -->
      <div class="grid-group">
        <div class="grid-container">
          ${gridRowsHtml}
        </div>
      </div>

      <!-- Answer Dashes Group -->
      <div class="dashes-group">
        <div class="dashes-container" style="gap: ${effectiveDashGap}px;">
          ${dashesHtml}
        </div>
      </div>

      <!-- Bottom Corner Graphics (Theme 1 & Theme 3) -->
      ${graphicsHtml}
    </div>
  `;
}
