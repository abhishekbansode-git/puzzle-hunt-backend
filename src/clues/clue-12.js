/**
 * Puzzle #12: Grid Arrow Decoder
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

const GridArrowCipher = {
  gridLetters: [
    ["M", "P", "N", "S", "I", "K"],
    ["O", "B", "D", "Y", "Z", "A"],
    ["E", "F", "J", "G", "U", "Q"],
    ["N", "R", "O", "T", "W", "H"],
    ["X", "C", "L", "V", "I", "T"]
  ],

  refArrowSteps: [
    { letter: "D", arrows: ["right", "right", "right", "down"] },
    { letter: "I", arrows: ["right", "right", "up"] },
    { letter: "N", arrows: ["left", "left"] },
    { letter: "I", arrows: ["down", "down", "down", "down", "right", "right"] },
    { letter: "N", arrows: ["up", "left", "left", "left", "left"] },
    { letter: "G", arrows: ["up", "right", "right", "right"] },
    { letter: "T", arrows: ["down"] },
    { letter: "A", arrows: ["right", "right", "up", "up"] },
    { letter: "B", arrows: ["left", "left", "left", "left"] },
    { letter: "L", arrows: ["down", "down", "down", "right"] },
    { letter: "E", arrows: ["left", "left", "up", "up"] }
  ],

  charPositions: {
    'A': [{ r: 1, c: 5 }],
    'B': [{ r: 1, c: 1 }],
    'C': [{ r: 4, c: 1 }],
    'D': [{ r: 1, c: 2 }],
    'E': [{ r: 2, c: 0 }],
    'F': [{ r: 2, c: 1 }],
    'G': [{ r: 2, c: 3 }],
    'H': [{ r: 3, c: 5 }],
    'I': [{ r: 0, c: 4 }, { r: 4, c: 4 }],
    'J': [{ r: 2, c: 2 }],
    'K': [{ r: 0, c: 5 }],
    'L': [{ r: 4, c: 2 }],
    'M': [{ r: 0, c: 0 }],
    'N': [{ r: 0, c: 2 }, { r: 3, c: 0 }],
    'O': [{ r: 1, c: 0 }, { r: 3, c: 2 }],
    'P': [{ r: 0, c: 1 }],
    'Q': [{ r: 2, c: 5 }],
    'R': [{ r: 3, c: 1 }],
    'S': [{ r: 0, c: 3 }],
    'T': [{ r: 3, c: 3 }, { r: 4, c: 5 }],
    'U': [{ r: 2, c: 4 }],
    'V': [{ r: 4, c: 3 }],
    'W': [{ r: 3, c: 4 }],
    'X': [{ r: 4, c: 0 }],
    'Y': [{ r: 1, c: 3 }],
    'Z': [{ r: 1, c: 4 }]
  },

  getGridArrows(r1, c1, r2, c2) {
    const dc = c2 - c1;
    const dr = r2 - r1;

    if (dc === 0 && dr === 0) {
      return (c1 + 1 < 6) ? ["right", "left"] : ["left", "right"];
    }

    const h = [];
    if (dc > 0) for (let i = 0; i < dc; i++) h.push("right");
    if (dc < 0) for (let i = 0; i < -dc; i++) h.push("left");

    const v = [];
    if (dr > 0) for (let i = 0; i < dr; i++) v.push("down");
    if (dr < 0) for (let i = 0; i < -dr; i++) v.push("up");

    return (Math.abs(dc) >= Math.abs(dr)) ? [...h, ...v] : [...v, ...h];
  },

  generateSteps(targetWord) {
    const clean = (targetWord || "DINING TABLE").toUpperCase().replace(/[^A-Z]/g, '').slice(0, 11);
    if (clean === "DININGTABLE") {
      return this.refArrowSteps;
    }

    let currR = 0;
    let currC = -1; // Starts left of row 0 where "GO" arrow is positioned
    const steps = [];

    for (const char of clean) {
      const positions = this.charPositions[char] || [{ r: 0, c: 0 }];
      let chosen = null;
      let minDist = 999;

      for (const pos of positions) {
        if (pos.r === currR && pos.c === currC && positions.length > 1) {
          continue;
        }
        const dist = Math.abs(pos.r - currR) + Math.abs(pos.c - currC);
        if (dist < minDist) {
          minDist = dist;
          chosen = pos;
        }
      }
      if (!chosen) chosen = positions[0];

      const arrows = this.getGridArrows(currR, currC, chosen.r, chosen.c);
      steps.push({
        letter: char,
        arrows: arrows
      });

      currR = chosen.r;
      currC = chosen.c;
    }

    return steps;
  },

  getArrowSvg(dir, size = 18, thickness = 0.5, color = "#1e293b", tipSize = 7, tipHeight = 6) {
    const s = size;
    const ts = tipSize;
    const th = tipHeight;

    if (dir === 'right') {
      const xApex = 22;
      const xBase = xApex - ts;
      const yCenter = 12;
      const yTop = yCenter - th / 2;
      const yBottom = yCenter + th / 2;
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="display:block;">
        <line x1="3" y1="${yCenter}" x2="${xBase + 1}" y2="${yCenter}" stroke="${color}" stroke-width="${thickness}" stroke-linecap="round"/>
        <polygon points="${xBase},${yTop} ${xApex},${yCenter} ${xBase},${yBottom}" fill="${color}"/>
      </svg>`;
    } else if (dir === 'left') {
      const xApex = 2;
      const xBase = xApex + ts;
      const yCenter = 12;
      const yTop = yCenter - th / 2;
      const yBottom = yCenter + th / 2;
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="display:block;">
        <line x1="21" y1="${yCenter}" x2="${xBase - 1}" y2="${yCenter}" stroke="${color}" stroke-width="${thickness}" stroke-linecap="round"/>
        <polygon points="${xBase},${yTop} ${xApex},${yCenter} ${xBase},${yBottom}" fill="${color}"/>
      </svg>`;
    } else if (dir === 'up') {
      const yApex = 2;
      const yBase = yApex + ts;
      const xCenter = 12;
      const xLeft = xCenter - th / 2;
      const xRight = xCenter + th / 2;
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="display:block;">
        <line x1="${xCenter}" y1="21" x2="${xCenter}" y2="${yBase - 1}" stroke="${color}" stroke-width="${thickness}" stroke-linecap="round"/>
        <polygon points="${xLeft},${yBase} ${xCenter},${yApex} ${xRight},${yBase}" fill="${color}"/>
      </svg>`;
    } else if (dir === 'down') {
      const yApex = 22;
      const yBase = yApex - ts;
      const xCenter = 12;
      const xLeft = xCenter - th / 2;
      const xRight = xCenter + th / 2;
      return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="display:block;">
        <line x1="${xCenter}" y1="3" x2="${xCenter}" y2="${yBase + 1}" stroke="${color}" stroke-width="${thickness}" stroke-linecap="round"/>
        <polygon points="${xLeft},${yBase} ${xCenter},${yApex} ${xRight},${yBase}" fill="${color}"/>
      </svg>`;
    }
    return '';
  },

  getGoArrowSvg(length = 59, thickness = 1.6, color = "#c67d53", tipSize = 19, tipHeight = 18) {
    const l = length;
    const th = Math.max(tipHeight, 8);
    const svgH = Math.max(th + 4, 18);
    const cy = svgH / 2;
    const tw = Math.min(tipSize, l - 5);
    return `<svg width="${l}" height="${svgH}" viewBox="0 0 ${l} ${svgH}" style="display:block; overflow:visible;">
      <line x1="0" y1="${cy}" x2="${l - tw + 1}" y2="${cy}" stroke="${color}" stroke-width="${thickness}" stroke-linecap="butt"/>
      <polygon points="${l - tw},${cy - th/2} ${l},${cy} ${l - tw},${cy + th/2}" fill="${color}"/>
    </svg>`;
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 12) {
  const theme = parseInt(themeId) || 1 || 1;
  const themeClass = `theme-style-${theme}`;

  let cellBorder, letterColor, goArrowColor, goTextColor, arrowBoxBorder, dashColor;
  if (theme === 1 || theme === 3) {
    cellBorder = 'rgb(181, 201, 213)';
    letterColor = 'rgb(147, 78, 48)';
    goArrowColor = '#1e293b';
    goTextColor = 'rgb(99, 152, 176)';
    arrowBoxBorder = 'rgb(147, 78, 48)';
    dashColor = 'rgb(147, 78, 48)';
  } else if (theme === 2) {
    cellBorder = '#1e293b';
    letterColor = 'rgb(109, 173, 183)';
    goArrowColor = '#1e293b';
    goTextColor = '#1e293b';
    arrowBoxBorder = '#1e293b';
    dashColor = '#334155';
  } else {
    cellBorder = '#c67d53';
    letterColor = '#f692d3';
    goArrowColor = '#1e293b';
    goTextColor = '#1e293b';
    arrowBoxBorder = '#c67d53';
    dashColor = '#334155';
  }

  const cellStyle = `style="border-color:${cellBorder}; color:${letterColor};"`;
  const arrowBoxStyle = `style="border-color:${arrowBoxBorder};"`;
  const dashStyle = `style="background:${dashColor};"`;
  const goLabelStyle = `style="color:${goTextColor};"`;

  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 11) : 'DININGTABLE';
  const steps = GridArrowCipher.generateSteps(target);

  const solutionCells = new Set();
  let sCurrR = 0, sCurrC = -1;
  steps.forEach(step => {
    step.arrows.forEach(dir => {
      if (dir === 'right') sCurrC++;
      else if (dir === 'left') sCurrC--;
      else if (dir === 'down') sCurrR++;
      else if (dir === 'up') sCurrR--;
    });
    solutionCells.add(`${sCurrR},${sCurrC}`);
  });

  let gridHtml = '';
  GridArrowCipher.gridLetters.forEach((row, rIdx) => {
    let rowHtml = '';
    row.forEach((char, cIdx) => {
      const isSol = isAnswer && solutionCells.has(`${rIdx},${cIdx}`);
      const charColor = isSol ? '#000000' : letterColor;
      const solClass = isSol ? ' is-solution' : '';
      rowHtml += `<div class="grid-cell${solClass}" style="border-color:${cellBorder}; color:${charColor} !important;">${escapeHtml(char)}</div>`;
    });
    gridHtml += `<div class="grid-row">${rowHtml}</div>`;
  });

  let navRowsHtml = '';
  steps.forEach(step => {
    let arrowsHtml = '';
    step.arrows.forEach(dir => {
      arrowsHtml += `
        <div class="arrow-box" ${arrowBoxStyle}>
          ${GridArrowCipher.getArrowSvg(dir, 18, 0.5, '#1e293b', 7, 6)}
        </div>
      `;
    });

    navRowsHtml += `
      <div class="nav-line-row">
        <div class="nav-dash-wrap">
          <div class="nav-dash-line" ${dashStyle}></div>
          ${isAnswer ? `<span class="nav-solved-letter" style="color:#000000;">${escapeHtml(step.letter)}</span>` : ''}
        </div>
        <div class="nav-arrows-wrap">
          ${arrowsHtml}
        </div>
      </div>
    `;
  });

  const poem = `Follow the arrows, they point the way.<br>Your next clue is where they’ll stay!`;

  return `
    <div class="clue-card-content clue15-wrap ${themeClass}">
      ${renderClueHeader(clueNum || 12, poem, theme)}

      <!-- 5x6 Letter Grid with "GO" Indicator -->
      <div class="letter-grid-group">
        <div class="go-indicator-wrap">
          ${GridArrowCipher.getGoArrowSvg(59, 1.6, goArrowColor, 19, 18)}
          <div class="go-label-wrap">
            <span class="go-text-label" ${goLabelStyle}>GO</span>
          </div>
        </div>
        <div class="letter-grid-table">
          ${gridHtml}
        </div>
      </div>

      <!-- Arrow Navigation Group -->
      <div class="arrow-nav-group">
        ${navRowsHtml}
      </div>
    </div>
  `;
}
