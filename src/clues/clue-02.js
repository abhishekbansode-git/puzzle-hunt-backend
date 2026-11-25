/**
 * Puzzle #2: Tangled Paths
 */
import { cleanLetters, renderClueHeader, getClue2TopGraphic } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 2) {
  const cleaned = cleanLetters(spot);
  const word = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 5) : 'COUCH';
  const letters = word.split('');
  const count = letters.length;

  let activeSlotIndices = [0, 1, 2, 3, 4];
  let shiftX = 0;

  if (count === 4) {
    activeSlotIndices = [0, 1, 2, 3];
    shiftX = 36;
  } else if (count === 3) {
    activeSlotIndices = [1, 2, 3];
    shiftX = 0;
  } else if (count === 2) {
    activeSlotIndices = [1, 2];
    shiftX = 36;
  } else if (count === 1) {
    activeSlotIndices = [2];
    shiftX = 0;
  }

  const perm = [];
  for (let i = 0; i < count; i++) perm.push((i * 3 + 1) % count);

  const threadPaths = [
    "M 48 -63 C 48.5 -56.3, 48.7 -32.3, 51.0 -23.0 C 53.3 -13.7, 54.3 -10.5, 62.0 -7.0 C 69.7 -3.5, 87.8 -0.8, 97.0 -2.0 C 106.2 -3.2, 115.8 -10.2, 117.0 -14.0 C 118.2 -17.8, 111.7 -24.2, 104.0 -25.0 C 96.3 -25.8, 77.8 -24.8, 71.0 -19.0 C 64.2 -13.2, 61.5 -0.8, 63.0 10.0 C 64.5 20.8, 71.0 37.5, 80.0 46.0 C 89.0 54.5, 103.0 59.5, 117.0 61.0 C 131.0 62.5, 144.8 58.5, 164.0 55.0 C 183.2 51.5, 209.2 39.3, 232.0 40.0 C 254.8 40.7, 287.3 48.5, 301.0 59.0 C 314.7 69.5, 316.7 92.5, 314.0 103.0 C 311.3 113.5, 302.0 120.0, 285.0 122.0 C 268.0 124.0, 239.0 118.8, 212.0 115.0 C 185.0 111.2, 144.2 99.5, 123.0 99.0 C 101.8 98.5, 95.3 105.3, 85.0 112.0 C 74.7 118.7, 67.0 128.8, 61.0 139.0 C 55.0 149.2, 49.8 160.7, 49.0 173.0 C 48.2 185.3, 52.3 202.3, 56.0 213.0 C 59.7 223.7, 64.2 230.2, 71.0 237.0 C 77.8 243.8, 83.7 249.3, 97.0 254.0 C 110.3 258.7, 129.5 263.8, 151.0 265.0 C 172.5 266.2, 213.5 261.7, 226.0 261.0",
    "M 151 -69 C 145.3 -64.3, 127.0 -49.2, 117.0 -41.0 C 107.0 -32.8, 95.7 -27.8, 91.0 -20.0 C 86.3 -12.2, 83.5 0.0, 89.0 6.0 C 94.5 12.0, 100.7 23.2, 124.0 16.0 C 147.3 8.8, 204.8 -30.5, 229.0 -37.0 C 253.2 -43.5, 262.2 -33.2, 269.0 -23.0 C 275.8 -12.8, 273.7 8.8, 270.0 24.0 C 266.3 39.2, 256.0 54.8, 247.0 68.0 C 238.0 81.2, 223.5 92.0, 216.0 103.0 C 208.5 114.0, 204.3 126.0, 202.0 134.0 C 199.7 142.0, 199.7 145.5, 202.0 151.0 C 204.3 156.5, 210.7 162.8, 216.0 167.0 C 221.3 171.2, 230.3 177.8, 234.0 176.0 C 237.7 174.2, 239.2 161.3, 238.0 156.0 C 236.8 150.7, 232.8 145.8, 227.0 144.0 C 221.2 142.2, 211.3 141.8, 203.0 145.0 C 194.7 148.2, 187.2 151.5, 177.0 163.0 C 166.8 174.5, 152.0 202.8, 142.0 214.0 C 132.0 225.2, 124.3 227.2, 117.0 230.0 C 109.7 232.8, 101.2 230.8, 98.0 231.0",
    "M 239 -69 C 233.7 -59.0, 214.7 -21.2, 207.0 -9.0 C 199.3 3.2, 196.7 2.8, 193.0 4.0 C 189.3 5.2, 185.5 0.3, 185.0 -2.0 C 184.5 -4.3, 187.7 -9.7, 190.0 -10.0 C 192.3 -10.3, 199.5 -8.2, 199.0 -4.0 C 198.5 0.2, 195.0 8.8, 187.0 15.0 C 179.0 21.2, 164.8 31.0, 151.0 33.0 C 137.2 35.0, 120.0 25.2, 104.0 27.0 C 88.0 28.8, 67.0 36.5, 55.0 44.0 C 43.0 51.5, 32.2 63.8, 32.0 72.0 C 31.8 80.2, 43.8 89.5, 54.0 93.0 C 64.2 96.5, 78.3 97.2, 93.0 93.0 C 107.7 88.8, 131.2 70.5, 142.0 68.0 C 152.8 65.5, 155.3 76.3, 158.0 78.0",
    "M 309 -74 C 309.8 -71.3, 308.0 -63.5, 314.0 -58.0 C 320.0 -52.5, 332.0 -46.7, 345.0 -41.0 C 358.0 -35.3, 381.5 -30.2, 392.0 -24.0 C 402.5 -17.8, 409.7 -10.0, 408.0 -4.0 C 406.3 2.0, 392.7 8.2, 382.0 12.0 C 371.3 15.8, 360.7 15.0, 344.0 19.0 C 327.3 23.0, 295.0 29.7, 282.0 36.0 C 269.0 42.3, 266.7 49.3, 266.0 57.0 C 265.3 64.7, 269.5 74.7, 278.0 82.0 C 286.5 89.3, 304.3 96.5, 317.0 101.0 C 329.7 105.5, 339.5 105.2, 354.0 109.0 C 368.5 112.8, 396.7 117.7, 404.0 124.0 C 411.3 130.3, 405.0 143.0, 398.0 147.0 C 391.0 151.0, 382.0 151.2, 362.0 148.0 C 342.0 144.8, 298.7 129.2, 278.0 128.0 C 257.3 126.8, 248.0 134.7, 238.0 141.0 C 228.0 147.3, 224.0 157.5, 218.0 166.0 C 212.0 174.5, 206.8 185.3, 202.0 192.0 C 197.2 198.7, 191.2 203.7, 189.0 206.0",
    "M 408 -79 C 403.0 -73.0, 382.8 -53.2, 378.0 -43.0 C 373.2 -32.8, 371.0 -26.3, 379.0 -18.0 C 387.0 -9.7, 419.8 -1.7, 426.0 7.0 C 432.2 15.7, 427.2 24.7, 416.0 34.0 C 404.8 43.3, 372.3 54.8, 359.0 63.0 C 345.7 71.2, 339.0 75.0, 336.0 83.0 C 333.0 91.0, 336.5 100.8, 341.0 111.0 C 345.5 121.2, 360.5 136.5, 363.0 144.0 C 365.5 151.5, 358.7 152.3, 356.0 156.0 C 353.3 159.7, 348.5 162.8, 347.0 166.0 C 345.5 169.2, 345.7 173.0, 347.0 175.0 C 348.3 177.0, 352.3 178.2, 355.0 178.0 C 357.7 177.8, 362.2 176.7, 363.0 174.0 C 363.8 171.3, 365.7 164.3, 360.0 162.0 C 354.3 159.7, 336.5 157.2, 329.0 160.0 C 321.5 162.8, 315.5 172.0, 315.0 179.0 C 314.5 186.0, 319.7 194.3, 326.0 202.0 C 332.3 209.7, 344.0 219.3, 353.0 225.0 C 362.0 230.7, 375.5 234.2, 380.0 236.0"
  ];

  const svgWidth = 438;
  const svgHeight = 310;
  const masterColW = 72; // 360 / 5 fixed column spacing

  const SOLVED_LINE_COLORS = [
    'rgb(208, 142, 150)',
    'rgb(110, 98, 160)',
    'rgb(231, 162, 110)',
    'rgb(163, 210, 131)',
    'rgb(173, 120, 178)'
  ];

  let pathsSvg = '';
  activeSlotIndices.forEach((slotIdx, letterIdx) => {
    const d = threadPaths[slotIdx] || '';
    const color = isAnswer ? (SOLVED_LINE_COLORS[slotIdx % SOLVED_LINE_COLORS.length] || '#70594f') : '#70594f';
    const strokeW = 3.5;

    pathsSvg += `<path id="clue2-thread-${slotIdx}" d="${d}" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-dasharray="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  });

  const theme1Gfx = [
    { x: -16, y: 30, w: 83, scaleX: 1, scaleY: 1, rot: 0, z: 10 },
    { x: -1, y: 24, w: 56, scaleX: 1, scaleY: 1, rot: -11, z: 10 },
    { x: 16, y: 36, w: 53, scaleX: 1, scaleY: 1, rot: -13, z: 10 },
    { x: 17, y: 9, w: 45, scaleX: 1, scaleY: 1, rot: 5, z: 10 },
    { x: 31, y: 18, w: 63, scaleX: 1, scaleY: 1, rot: 24, z: 10 }
  ];

  const theme2Gfx = [
    { x: -30, y: 32, w: 55, scaleX: 1.05, scaleY: 1, rot: 0, z: 10 },
    { x: -13, y: 22, w: 56, scaleX: 1.05, scaleY: 1, rot: 0, z: 10 },
    { x: 7, y: 21, w: 56, scaleX: 1.05, scaleY: 1, rot: -9, z: 10 },
    { x: 16, y: 15, w: 56, scaleX: 1.05, scaleY: 1, rot: 10, z: 10 },
    { x: 32, y: 22, w: 54, scaleX: 1.05, scaleY: 1, rot: 13, z: 10 }
  ];

  const theme3Gfx = [
    { x: -24, y: 20, w: 42, scaleX: 1, scaleY: 1, rot: 0, z: 10 },
    { x: -1, y: 23, w: 48, scaleX: 1, scaleY: 1, rot: 0, z: 10 },
    { x: 10, y: 32, w: 43, scaleX: 1, scaleY: 1, rot: 0, z: 10 },
    { x: 11, y: 16, w: 38, scaleX: 1, scaleY: 1, rot: 0, z: 10 },
    { x: 30, y: 10, w: 44, scaleX: 1, scaleY: 1, rot: 0, z: 10 }
  ];

  const clue2LetterStyle = {
    fontSize: 26,
    fontFamily: "'Nunito', sans-serif",
    fontWeight: '400',
    color: '#1e293b'
  };

  const solutionLettersConfig = [
    { x: 220, y: 248, lineIdx: 0, defaultChar: 'c' },
    { x: 84,  y: 219, lineIdx: 1, defaultChar: 'o' },
    { x: 161, y: 79,  lineIdx: 2, defaultChar: 'u' },
    { x: 167, y: 202, lineIdx: 3, defaultChar: 'c' },
    { x: 369, y: 224, lineIdx: 4, defaultChar: 'h' }
  ];

  const distractorLetters = [
    { x: 187, y: 39,  char: 'w' },
    { x: 242, y: 14,  char: 'r' },
    { x: 344, y: 2,   char: 'g' },
    { x: 305, y: 73,  char: 'a' },
    { x: 77,  y: 70,  char: 'm' },
    { x: 108, y: 130, char: 'p' },
    { x: 63,  y: 169, char: 'b' }
  ];

  let activeLetters = [];
  activeSlotIndices.forEach((slotIdx, letterIdx) => {
    const cfg = solutionLettersConfig[slotIdx];
    const ch = (letters[letterIdx] || cfg.defaultChar).toLowerCase();
    activeLetters.push({ x: cfg.x, y: cfg.y, char: ch });
  });

  distractorLetters.forEach(item => {
    activeLetters.push(item);
  });

  const lettersHtml = activeLetters.map(item => `
    <div style="position: absolute; left: ${item.x}px; top: ${item.y}px; transform: translate(-50%, -50%); font-family: ${clue2LetterStyle.fontFamily}; font-size: ${clue2LetterStyle.fontSize}px; font-weight: ${clue2LetterStyle.fontWeight}; color: ${clue2LetterStyle.color}; line-height: 1; user-select: none; pointer-events: none; z-index: 12;">
      ${item.char}
    </div>
  `).join('');

  const topNodesHtml = activeSlotIndices.map((slotIdx, letterIdx) => {
    const imgSrc = getClue2TopGraphic(slotIdx, themeId);
    const colCenter = slotIdx * masterColW + masterColW / 2;
    let gfx = { x: 0, y: 0, w: 44, scaleX: 1, scaleY: 1, rot: 0, z: 10 };
    if (themeId === 1 && theme1Gfx[slotIdx]) gfx = theme1Gfx[slotIdx];
    else if ((themeId === 2 || themeId === 4) && theme2Gfx[slotIdx]) gfx = theme2Gfx[slotIdx];
    else if (themeId === 3 && theme3Gfx[slotIdx]) gfx = theme3Gfx[slotIdx];
    return `
      <div style="position: absolute; left: ${colCenter}px; top: 30px; transform: translate(calc(-50% + ${gfx.x}px), calc(-50% + ${gfx.y}px)) rotate(${gfx.rot}deg) scale(${gfx.scaleX}, ${gfx.scaleY}); width: ${gfx.w}px; height: auto; z-index: ${gfx.z};">
        ${imgSrc ? `<img src="${imgSrc}" alt="#${slotIdx + 1}" style="width: 100%; height: auto; display: block; object-fit: contain; filter: drop-shadow(0 2px 4px rgba(0,0,0,0.1)); pointer-events: none; user-select: none;">` : `
        <div class="tangled-icon-badge">
          <span>#${slotIdx + 1}</span>
        </div>`}
      </div>
    `;
  }).join('');

  const dW = 31;
  const dH = 2;
  const dGap = 7;
  const wGap = dGap * 3;
  const dColor = '#1e293b';
  const tColor = '#16a34a';
  const fSize = 18;

  const words = word.split(/\s+/);
  let answerSlotsHtml = '';
  words.forEach((w, wIdx) => {
    answerSlotsHtml += `<div style="display:inline-flex; align-items:flex-end; gap:${dGap}px; ${wIdx < words.length - 1 ? `margin-right:${wGap}px;` : ''}">`;
    for (let i = 0; i < w.length; i++) {
      const char = w[i];
      answerSlotsHtml += `
        <div style="display:flex; flex-direction:column; align-items:center; width:${dW}px;">
          <span style="font-family:'Franklin Gothic Medium', 'Outfit', sans-serif; font-size:${fSize}px; font-weight:800; line-height:1; height:${fSize + 4}px; color:${isAnswer ? tColor : 'transparent'}; user-select:none;">${isAnswer ? char : ''}</span>
          <div style="width:${dW}px; height:${dH}px; background:${dColor}; border-radius:${Math.max(1, Math.round(dH / 2))}px; margin-top:2px;"></div>
        </div>
      `;
    }
    answerSlotsHtml += '</div>';
  });

  let noun = 'bunny';
  if (themeId === 2 || themeId === 4) {
    noun = 'egg';
  } else if (themeId === 3) {
    noun = 'item';
  }

  return `
    <div class="clue-card-content">
      ${renderClueHeader(clueNum || 2, `Follow the path for each ${noun} below.<br>
          Hurry Up! Don't take a break!`, themeId)}

      <div class="tangled-stage" style="width: 100%; flex: 1; display: flex; flex-direction: column; justify-content: flex-start; align-items: center; position: relative;">
        <div class="top-graphics-row" style="position: relative; width: 360px; height: 60px; max-width: 100%; margin: 0 auto; z-index: 10; transform: translateX(${shiftX}px);">
          ${topNodesHtml}
        </div>
        <div style="width: 100%; height: ${svgHeight}px; display: flex; justify-content: center; position: relative; z-index: 5; transform: translate(${-6 + shiftX}px, 82px);">
          <svg viewBox="0 0 ${svgWidth} ${svgHeight}" style="width: 100%; height: 100%; display: block; overflow: visible;">${pathsSvg}</svg>
          <div class="clue2-letters-wrap" style="position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 15; overflow: visible;">
            ${lettersHtml}
          </div>
        </div>
      </div>

      <!-- Clue 2 Answer Slots -->
      <div class="clue2-answer-container" style="display: flex; justify-content: center; align-items: center; width: fit-content; max-width: 100%; margin: 8px auto 0; transform: translate(${(themeId === 2 || themeId === 4) ? '3px, -35px' : '5px, -33px'}); position: relative; z-index: 15; flex-shrink: 0;">
        <div style="display: flex; align-items: flex-end; justify-content: center; flex-wrap: wrap; user-select: none;">
          ${answerSlotsHtml}
        </div>
      </div>
    </div>
  `;
}
