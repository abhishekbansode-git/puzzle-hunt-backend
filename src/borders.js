/**
 * Border generation and theme frame selection for clue cards and intro sheets.
 */
import { EmbeddedAssets } from './assets-manifest.js';

const _eggFrameHtmlCache = new Map();

export const EggBorderGenerator = {
  totalEggTypes: 20,
  globalEggWidth: 12,
  bgColor: '#ffffff',

  slots: [
    { id: 1,  label: "Top 1",        x: 19.3, y: 1.5,  rot: 75,   scale: 1 },
    { id: 2,  label: "Top 2",        x: 41.5, y: 1.0,  rot: -90,  scale: 1 },
    { id: 3,  label: "Top 3",        x: 59.9, y: 1.3,  rot: 93,   scale: 1 },
    { id: 4,  label: "Top 4",        x: 81.0, y: 1.0,  rot: -86,  scale: 1 },
    { id: 5,  label: "Top-R Corner", x: 98.8, y: 3.7,  rot: -142, scale: 1 },
    { id: 6,  label: "Right 1",      x: 98.1, y: 17.8, rot: 137,  scale: 1 },
    { id: 7,  label: "Right 2",      x: 98.8, y: 33.7, rot: -39,  scale: 1 },
    { id: 8,  label: "Right 3",      x: 98.8, y: 49.6, rot: -159, scale: 1 },
    { id: 9,  label: "Right 4",      x: 98.1, y: 66.7, rot: 35,   scale: 1 },
    { id: 10, label: "Right 5",      x: 97.7, y: 81.1, rot: 142,  scale: 1 },
    { id: 11, label: "Bot-R Corner", x: 98.4, y: 96.0, rot: -152, scale: 1 },
    { id: 12, label: "Bottom 1",     x: 81.0, y: 98.9, rot: -90,  scale: 1 },
    { id: 13, label: "Bottom 2",     x: 59.5, y: 99.2, rot: 96,   scale: 1 },
    { id: 14, label: "Bottom 3",     x: 42.2, y: 98.7, rot: -90,  scale: 1 },
    { id: 15, label: "Bottom 4",     x: 19.7, y: 99.4, rot: 81,   scale: 1 },
    { id: 16, label: "Bot-L Corner", x: 1.6,  y: 96.3, rot: 151,  scale: 1 },
    { id: 17, label: "Left 1",       x: 2.6,  y: 80.9, rot: -142, scale: 1 },
    { id: 18, label: "Left 2",       x: 2.6,  y: 66.9, rot: -27,  scale: 1 },
    { id: 19, label: "Left 3",       x: 1.3,  y: 50.1, rot: 157,  scale: 1 },
    { id: 20, label: "Left 4",       x: 2.3,  y: 34.0, rot: 38,   scale: 1 },
    { id: 21, label: "Left 5",       x: 3.0,  y: 17.4, rot: -154, scale: 1 },
    { id: 22, label: "Top-L Corner", x: 1.6,  y: 3.9,  rot: 143,  scale: 1 }
  ],

  renderFrameHtml(eggNum = 1) {
    const cacheKey = String(eggNum);
    const cached = _eggFrameHtmlCache.get(cacheKey);
    if (cached !== undefined) return cached;

    let eggSrc = (EmbeddedAssets.theme2Eggs) ? EmbeddedAssets.theme2Eggs[eggNum] : null;
    if (!eggSrc) {
      if (typeof eggNum === 'number' && eggNum >= 38 && eggNum <= 49) {
        eggSrc = `assets/theme 2/eggs/${eggNum}.png`;
      } else if (typeof eggNum === 'string' && (eggNum.endsWith('.png') || eggNum.startsWith('assets/'))) {
        eggSrc = eggNum;
      } else {
        eggSrc = `assets/theme 2/eggs/E${eggNum}.png`;
      }
    }
    const html = this.slots.map(slot => `
      <div class="egg-sprite" 
           style="left:${slot.x}%; top:${slot.y}%; --rot:${slot.rot}deg; --scale:${slot.scale};">
        <img src="${eggSrc}" alt="Egg ${eggNum}" style="width:100%; height:100%; object-fit:contain;">
      </div>
    `).join('');
    _eggFrameHtmlCache.set(cacheKey, html);
    return html;
  }
};

export const theme2ClueEggs = {
  1: 1,    // Pigpen Cipher -> E1.png
  2: 0,    // Tangled Paths -> no egg
  3: 16,   // Grid Decoder -> E16.png
  4: 13,   // Morse Code -> E13.png
  5: 0,    // Wheel Decoder -> no egg
  6: 18,   // Missing Letters -> E18.png
  7: 19,   // Egg Maze -> E19.png
  8: 12,   // Word Scramble -> E12.png
  9: 2,    // Hidden Word Grid -> E2.png
  10: 0,   // Egg Arithmetic Cipher -> no egg
  11: 0,   // Egg Scramble Shape Decoder -> no egg
  12: 14,  // Grid Arrow Decoder -> E14.png
  13: 0,   // Secret Egg Decoder -> no egg
  14: 45,  // Mirrored Letter Grid -> 45.png
  15: 0,   // Clock Cipher -> no egg
  16: 0,   // Strip Puzzle -> no egg
  17: 42,  // Braille Cipher -> 42.png
  18: 0,   // Hue Match Grid -> no egg
  19: 0,   // Keypad Tap Code -> no egg
  20: 0,   // Easter Egg Count Wheel -> no egg
  21: 0,   // Arrow Grid Path Code -> no egg
  22: 49,  // Shape Sides Odd/Even Code -> 49.png
  23: 0,   // Lock and Key Cipher -> no egg
  24: 0,   // Bunny & Chick Dice Puzzle -> no egg
  25: 0,   // Easter Cookie Letter Shift -> no egg
  26: 0,   // Spot The Difference -> no egg
  27: 0,   // Bunny Board Riddle -> no egg
  28: 41,  // Picture Puzzle -> 41.png
  29: 8,   // Crossword Riddle -> E8.png
  30: 0,   // Color Coded -> no egg
  31: 0,   // 5x5 Coordinate Word Grid -> no egg
  32: 0    // Picture Rebus Puzzle -> no egg
};

export function getIntroPage1BorderHtml(themeId) {
  const theme = parseInt(themeId, 10) || 1;
  if (theme === 1) {
    const src = EmbeddedAssets.theme1Borders?.[1] || 'assets/theme 1/border/Border 1.png';
    return `<img class="print-border-img" src="${src}" alt="Border">`;
  } else if (theme === 2) {
    return `<div class="egg-border-frame" style="--global-egg-width: 12%; background: transparent; display: block;">${EggBorderGenerator.renderFrameHtml(10)}</div>`;
  } else if (theme === 3) {
    const src = EmbeddedAssets.theme3Border || 'assets/theme 3/border.png';
    return `<img class="print-border-img" src="${src}" alt="Border">`;
  } else if (theme === 4) {
    const src = EmbeddedAssets.theme4Borders?.[1] || 'assets/theme 4/border 1.png';
    return `<img class="print-border-img" src="${src}" alt="Border">`;
  }
  return '';
}

export function getIntroPage2BorderHtml(themeId) {
  const theme = parseInt(themeId, 10) || 1;
  if (theme === 1) {
    const src = EmbeddedAssets.theme1Borders?.[3] || 'assets/theme 1/border/Border 3.png';
    return `<img class="print-border-img" src="${src}" alt="Border">`;
  } else if (theme === 2) {
    return `<div class="egg-border-frame" style="--global-egg-width: 12%; background: transparent; display: block;">${EggBorderGenerator.renderFrameHtml(15)}</div>`;
  } else if (theme === 3) {
    const src = EmbeddedAssets.theme3Border || 'assets/theme 3/border.png';
    return `<img class="print-border-img" src="${src}" alt="Border">`;
  } else if (theme === 4) {
    const src = EmbeddedAssets.theme4Borders?.[2] || 'assets/theme 4/border 2.png';
    return `<img class="print-border-img" src="${src}" alt="Border">`;
  }
  return '';
}

export function getThemeCardBorderHtml(index, activeClues, themeId) {
  const theme = parseInt(themeId, 10) || 1;
  const effectiveIndex = index;
  const clueItem = activeClues[index] || null;
  const puzzleId = clueItem ? clueItem.puzzleId : (index + 1);

  if (theme === 1) {
    const borderIdx = (effectiveIndex % 3) + 1;
    const src = EmbeddedAssets.theme1Borders[borderIdx];
    return `<img class="print-border-img" src="${src}" alt="Border">`;
  } else if (theme === 3) {
    return `<img class="print-border-img" src="${EmbeddedAssets.theme3Border}" alt="Border">`;
  } else if (theme === 4) {
    const borderIdx = (effectiveIndex % 12) + 1;
    const src = EmbeddedAssets.theme4Borders[borderIdx];
    return `<img class="print-border-img" src="${src}" alt="Border">`;
  } else if (theme === 2) {
    const eggIdx = (puzzleId in theme2ClueEggs) ? theme2ClueEggs[puzzleId] : 0;
    if (!eggIdx || eggIdx === "none" || eggIdx === 0) {
      return "";
    }
    return `<div class="egg-border-frame" style="--global-egg-width: 12%; background: transparent;">${EggBorderGenerator.renderFrameHtml(eggIdx)}</div>`;
  }
  return '';
}

