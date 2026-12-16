/**
 * Puzzle #7: Egg Maze
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';
import { EmbeddedAssets } from '../assets-manifest.js';

const EggPathMaze = {
  eggIds: [7, 11, 2, 15, 9],

  answerColors: [
    '#f43f5e', // Egg 1 (Pink #7): rose pink
    '#64748b', // Egg 2 (Grey #11): slate grey
    '#10b981', // Egg 3 (Green #2): emerald mint
    '#8b5cf6', // Egg 4 (Purple #15): vibrant purple
    '#0284c7'  // Egg 5 (Blue #9): ocean blue
  ],

  paths: [
    "M 65 84 C 65 106 72 122 88 122 C 108 122 122 102 112 90 C 100 78 84 90 76 112 C 60 142 45 192 40 242 C 34 298 44 354 66 388 C 88 422 142 436 194 436 C 224 436 248 430 262 424",

    "M 152 84 C 144 98 122 104 136 114 C 162 124 212 108 232 104 C 246 98 232 124 202 134 C 162 148 112 148 76 168 C 56 178 50 198 56 228 C 62 262 76 288 86 318 C 96 348 106 364 118 365",

    "M 250 84 C 266 100 296 110 306 130 C 316 156 306 192 292 222 C 276 252 266 292 256 326 C 246 356 232 366 216 356 C 200 346 206 320 222 290 C 236 260 236 230 198 214",

    "M 340 84 C 324 104 284 114 260 134 C 234 154 240 184 270 200 C 310 214 360 224 380 244 C 410 274 436 314 416 338 C 396 358 330 344 280 334 C 254 328 234 334 214 345",

    "M 435 84 C 414 104 388 110 394 134 C 400 154 440 160 456 184 C 470 214 440 244 396 264 C 366 280 356 304 366 328 C 376 348 392 358 386 374 C 376 394 346 388 350 368 C 356 352 382 358 406 374 C 416 380 422 383 426 386"
  ],

  getEggSrc(eggId) {
    if (typeof EmbeddedAssets !== 'undefined' && EmbeddedAssets.theme2Eggs && EmbeddedAssets.theme2Eggs[eggId]) {
      return EmbeddedAssets.theme2Eggs[eggId];
    }
    return `assets/theme 2/eggs/E${eggId}.png`;
  },

  renderCardContent(locationText, isAnswer) {
    const rawWord = (locationText || 'Couch').replace(/[^a-zA-Z]/g, '').toUpperCase();
    const wordChars = rawWord.split('');
    const fallbackLetters = ['C', 'O', 'U', 'C', 'H'];
    const letters = [];
    for (let i = 0; i < 5; i++) {
      letters.push(wordChars[i] || fallbackLetters[i]);
    }

    const strokeColor = isAnswer ? '' : '#475569';
    const pathStrokeWidth = isAnswer ? '3.8' : '3.2';

    return `
      <div class="egg-maze-content">
        <div class="egg-maze-header">
          <div class="egg-maze-title">CLUE #2</div>
          <p class="egg-maze-poem">
            Follow the path from each egg.<br>
            Hurry Up! Don’t take a break!
          </p>
        </div>

        <div class="egg-maze-stage">
          <svg viewBox="0 0 500 480" class="egg-maze-svg">
            <!-- 5 Eggs at the Top: 7, 11, 2, 15, 9 -->
            <!-- Egg 1: Pink #7 -->
            <image href="${this.getEggSrc(7)}" x="38" y="10" width="54" height="74" />
            <circle cx="65" cy="84" r="3.5" fill="${isAnswer ? this.answerColors[0] : '#475569'}" />

            <!-- Egg 2: Grey #11 -->
            <image href="${this.getEggSrc(11)}" x="125" y="10" width="54" height="74" />
            <circle cx="152" cy="84" r="3.5" fill="${isAnswer ? this.answerColors[1] : '#475569'}" />

            <!-- Egg 3: Green #2 -->
            <image href="${this.getEggSrc(2)}" x="223" y="10" width="54" height="74" />
            <circle cx="250" cy="84" r="3.5" fill="${isAnswer ? this.answerColors[2] : '#475569'}" />

            <!-- Egg 4: Purple #15 -->
            <image href="${this.getEggSrc(15)}" x="313" y="10" width="54" height="74" />
            <circle cx="340" cy="84" r="3.5" fill="${isAnswer ? this.answerColors[3] : '#475569'}" />

            <!-- Egg 5: Blue #9 -->
            <image href="${this.getEggSrc(9)}" x="408" y="10" width="54" height="74" />
            <circle cx="435" cy="84" r="3.5" fill="${isAnswer ? this.answerColors[4] : '#475569'}" />

            <!-- 5 Tangled Paths -->
            <!-- Path 1 (Pink Egg #7 -> Target Letter 1) -->
            <path d="${this.paths[0]}" fill="none" stroke="${isAnswer ? this.answerColors[0] : '#475569'}" stroke-width="${pathStrokeWidth}" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Path 2 (Grey Egg #11 -> Target Letter 2) -->
            <path d="${this.paths[1]}" fill="none" stroke="${isAnswer ? this.answerColors[1] : '#475569'}" stroke-width="${pathStrokeWidth}" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Path 3 (Green Egg #2 -> Target Letter 3) -->
            <path d="${this.paths[2]}" fill="none" stroke="${isAnswer ? this.answerColors[2] : '#475569'}" stroke-width="${pathStrokeWidth}" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Path 4 (Purple Egg #15 -> Target Letter 4) -->
            <path d="${this.paths[3]}" fill="none" stroke="${isAnswer ? this.answerColors[3] : '#475569'}" stroke-width="${pathStrokeWidth}" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Path 5 (Blue Egg #9 -> Target Letter 5) -->
            <path d="${this.paths[4]}" fill="none" stroke="${isAnswer ? this.answerColors[4] : '#475569'}" stroke-width="${pathStrokeWidth}" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Decoy Letters matching photo: o, r, g, w, m, a, p, b -->
            <text x="225" y="125" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle">o</text>
            <text x="295" y="140" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle">r</text>
            <text x="410" y="134" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle">g</text>
            <text x="236" y="166" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle">w</text>
            <text x="115" y="200" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle">m</text>
            <text x="368" y="204" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle">a</text>
            <text x="150" y="270" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle">p</text>
            <text x="95"  y="312" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="22" font-weight="700" fill="#334155" text-anchor="middle">b</text>

            <!-- Target Letters at endpoints (matching letter from word): c, o, u, c, h -->
            <!-- Target 1 (Letter 1 - from Egg 1) -->
            <text x="274" y="432" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="23" font-weight="800" fill="${isAnswer ? this.answerColors[0] : '#1e293b'}" text-anchor="middle">${letters[0].toLowerCase()}</text>

            <!-- Target 2 (Letter 2 - from Egg 2) -->
            <text x="110" y="372" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="23" font-weight="800" fill="${isAnswer ? this.answerColors[1] : '#1e293b'}" text-anchor="middle">${letters[1].toLowerCase()}</text>

            <!-- Target 3 (Letter 3 - from Egg 3) -->
            <text x="195" y="218" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="23" font-weight="800" fill="${isAnswer ? this.answerColors[2] : '#1e293b'}" text-anchor="middle">${letters[2].toLowerCase()}</text>

            <!-- Target 4 (Letter 4 - from Egg 4) -->
            <text x="210" y="352" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="23" font-weight="800" fill="${isAnswer ? this.answerColors[3] : '#1e293b'}" text-anchor="middle">${letters[3].toLowerCase()}</text>

            <!-- Target 5 (Letter 5 - from Egg 5) -->
            <text x="435" y="392" font-family="'Franklin Gothic Medium', Georgia, sans-serif" font-size="23" font-weight="800" fill="${isAnswer ? this.answerColors[4] : '#1e293b'}" text-anchor="middle">${letters[4].toLowerCase()}</text>
          </svg>
        </div>

        <!-- Solution Blanks Row at Bottom: _ _ _ _ _ -->
        <div class="egg-maze-blanks-container">
          ${letters.map((char, idx) => `
            <div class="egg-maze-blank-col">
              <div class="egg-maze-blank-char" style="color:${isAnswer ? this.answerColors[idx] : '#1e293b'};">
                ${isAnswer ? char.toUpperCase() : ''}
              </div>
              <div class="egg-maze-blank-underline"></div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 7) {
  const cleaned = cleanLetters(spot);
  const word = (cleaned) ? cleaned.slice(0, 10) : 'LIBRARY';
  const targetChars = word.toUpperCase().split('');

  const solutionSlots = [
    { id: 'entrance',    x: 1426, y: 1134, defaultChar: 'W' }, // 0
    { id: 'top-horiz',   x: 1261, y: 1181, defaultChar: 'A' }, // 1
    { id: 'upper-vert',  x: 863,  y: 1279, defaultChar: 'T' }, // 2
    { id: 'mid-upper',   x: 980,  y: 1540, defaultChar: 'U' }, // 3
    { id: 'center',      x: 1152, y: 1687, defaultChar: 'E' }, // 4
    { id: 'center-vert', x: 1380, y: 1850, defaultChar: 'N' }, // 5
    { id: 'mid-right',   x: 1633, y: 2002, defaultChar: 'R' }, // 6
    { id: 'lower-right', x: 1430, y: 2320, defaultChar: 'H' }, // 7
    { id: 'lower-mid',   x: 1163, y: 2286, defaultChar: 'O' }, // 8
    { id: 'lower-left',  x: 754,  y: 2286, defaultChar: 'S' }, // 9
    { id: 'exit',        x: 977,  y: 2689, defaultChar: 'E' }  // 10
  ];

  const decoyLetters = [
    { char: 'R', x: 754,  y: 1485 },
    { char: 'C', x: 1230, y: 1423 },
    { char: 'H', x: 1540, y: 1496 },
    { char: 'K', x: 1602, y: 1713 },
    { char: 'B', x: 858,  y: 1862 },
    { char: 'I', x: 1245, y: 1888 },
    { char: 'D', x: 677,  y: 2023 },
    { char: 'O', x: 1643, y: 2451 },
    { char: 'N', x: 1442, y: 2632 }
  ];

  function getTargetSlotIndices(len) {
    if (len <= 0) return [];
    if (len === 7) return [1, 2, 4, 6, 8, 9, 10];
    if (len === 9) return [0, 1, 2, 4, 6, 7, 8, 9, 10];
    if (len === 10) return [0, 1, 2, 4, 5, 6, 7, 8, 9, 10];
    if (len === 8) return [0, 1, 2, 4, 6, 8, 9, 10];
    if (len === 6) return [1, 2, 4, 6, 8, 10];
    if (len === 5) return [1, 2, 4, 8, 10];
    if (len === 4) return [1, 4, 8, 10];
    if (len === 3) return [1, 6, 10];
    if (len === 2) return [1, 10];
    return [1];
  }

  const activeSlotIndices = getTargetSlotIndices(targetChars.length);

  let lettersHtml = '';
  activeSlotIndices.forEach((slotIdx, i) => {
    const slot = solutionSlots[slotIdx];
    if (!slot) return;
    const char = targetChars[i] || slot.defaultChar;
    const leftPct = (slot.x / 2480) * 100;
    const topPct = (slot.y / 3508) * 100;
    lettersHtml += `
      <div class="maze-char-node ${isAnswer ? 'target-highlight' : ''}" style="left:${leftPct}%; top:${topPct}%; font-size:18px; font-weight:${isAnswer ? '700' : '400'};">
        ${char}
      </div>
    `;
  });

  decoyLetters.forEach(d => {
    const leftPct = (d.x / 2480) * 100;
    const topPct = (d.y / 3508) * 100;
    lettersHtml += `
      <div class="maze-char-node" style="left:${leftPct}%; top:${topPct}%; font-size:18px; font-weight:400; color:#1e293b;">
        ${d.char}
      </div>
    `;
  });

  let solutionSvgHtml = '';
  if (isAnswer && activeSlotIndices.length > 0) {
    // Trace actual open-corridor centerline of clue7.svg (entrance -> exit) so the path never crosses maze walls
    const corridorPathD = [
      'M 1446 1004', 'L 1440 1112', 'L 1424 1128', 'L 1266 1132', 'L 1250 1148',
      'L 1250 1204', 'L 1232 1222', 'L 880 1226',  'L 862 1244',  'L 858 1304',
      'L 874 1320',  'L 938 1328',  'L 956 1346',  'L 960 1502',  'L 996 1520',
      'L 1134 1524', 'L 1152 1542', 'L 1152 1676', 'L 1174 1716', 'L 1330 1720',
      'L 1348 1738', 'L 1352 1796', 'L 1370 1814', 'L 1602 1814', 'L 1622 1818',
      'L 1640 1850', 'L 1640 1976', 'L 1620 2010', 'L 1484 2010', 'L 1444 2032',
      'L 1450 2222', 'L 1444 2286', 'L 1426 2304', 'L 1168 2300', 'L 1152 2284',
      'L 1150 2136', 'L 1130 2108', 'L 782 2108',  'L 764 2126',  'L 760 2282',
      'L 778 2300',  'L 840 2308',  'L 858 2326',  'L 862 2480',  'L 878 2496',
      'L 938 2504',  'L 956 2522',  'L 956 2674',  'L 974 2692',  'L 1036 2700',
      'L 1054 2718', 'L 1054 2890'
    ].join(' ');
    solutionSvgHtml = `
      <svg class="maze-solution-svg" viewBox="0 0 2480 3508" preserveAspectRatio="none">
        <path d="${corridorPathD}" fill="none" stroke="#16a34a" stroke-width="32" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>
      </svg>
    `;
  }

  const totalLetters = targetChars.length;
  let ansLineW = 24;
  let ansGap = 6;
  let ansFontSize = 20;

  if (totalLetters >= 10) {
    ansLineW = 17; ansGap = 6; ansFontSize = 18;
  } else if (totalLetters === 9) {
    ansLineW = 18; ansGap = 7; ansFontSize = 18;
  } else if (totalLetters === 8) {
    ansLineW = 21; ansGap = 6; ansFontSize = 19;
  }

  const answerSlotsHtml = targetChars.map(c => `
    <div class="clue9-answer-slot">
      <span class="clue9-slot-char ${isAnswer ? 'visible' : ''}" style="font-size:${ansFontSize}px;">${isAnswer ? c : ''}</span>
      <div class="clue9-slot-line" style="width:${ansLineW}px; height:2px;"></div>
    </div>
  `).join('');

  const theme = themeId || 1 || 1;
  const isWarmBrown = (theme === 1 || theme === 3);
  const mazeFilter = isWarmBrown
    ? 'url(#eggmaze-filter-warm-brown)'
    : 'url(#eggmaze-filter-grey) grayscale(1) brightness(0.72)';

  let leftGfxHtml = '';
  let rightGfxHtml = '';

  if (theme === 1) {
    leftGfxHtml = `
      <div class="clue9-corner-graphic" style="width: 118px; left: -5px; bottom: 8px; transform: rotate(0deg) scaleX(1); transform-origin: center center;">
        <img src="assets/graphics/theme1/24.png" alt="Clue 9 Left Graphic" style="width: 100%; height: auto; display: block;">
      </div>
    `;
    rightGfxHtml = `
      <div class="clue9-corner-graphic" style="width: 86px; right: 2px; bottom: 7px; transform: rotate(0deg) scaleX(1); transform-origin: center center;">
        <img src="assets/graphics/theme1/7.png" alt="Clue 9 Right Graphic" style="width: 100%; height: auto; display: block;">
      </div>
    `;
  } else if (theme === 3) {
    leftGfxHtml = `
      <div class="clue9-corner-graphic" style="width: 92px; left: 3px; bottom: -2px; transform: rotate(0deg) scaleX(1); transform-origin: center center;">
        <img src="assets/graphics/theme3/16.png" alt="Clue 9 Left Graphic" style="width: 100%; height: auto; display: block;">
      </div>
    `;
    rightGfxHtml = `
      <div class="clue9-corner-graphic" style="width: 72px; right: 6px; bottom: 7px; transform: rotate(0deg) scaleX(1); transform-origin: center center;">
        <img src="assets/graphics/theme3/27.png" alt="Clue 9 Right Graphic" style="width: 100%; height: auto; display: block;">
      </div>
    `;
  }

  return `
    <div class="clue-card-content theme-style-${theme}" style="position: relative; width: 100%; height: 100%;">
      ${renderClueHeader(clueNum || 7, `Solve this maze to find the clue<br>and see where it leads you!`, theme)}

      <!-- Egg Maze Container -->
      <div class="clue9-maze-wrap">
        <!-- SVG Filters for Precise Theme Color Tinting -->
        <svg style="position:absolute; width:0; height:0; pointer-events:none; overflow:hidden;" aria-hidden="true">
          <defs>
            <!-- Theme 1 & 3: rgb(162, 85, 12) -->
            <filter id="eggmaze-filter-warm-brown" color-interpolation-filters="sRGB">
              <feColorMatrix type="matrix" values="
                0 0 0 0 0.6353
                0 0 0 0 0.3333
                0 0 0 0 0.0471
                0 0 0 1 0
              "/>
            </filter>
            <!-- Theme 2 & 4: rgb(122, 122, 122) -->
            <filter id="eggmaze-filter-grey" color-interpolation-filters="sRGB">
              <feColorMatrix type="matrix" values="
                0 0 0 0 0.4784
                0 0 0 0 0.4784
                0 0 0 0 0.4784
                0 0 0 1 0
              "/>
            </filter>
          </defs>
        </svg>

        <div class="maze-inner-box">
          <img src="assets/graphics/clue7.svg" alt="Egg Maze" class="maze-render-svg" style="filter: ${mazeFilter} !important; -webkit-filter: ${mazeFilter} !important;">
          ${solutionSvgHtml}
          <div class="maze-letters-layer">
            ${lettersHtml}
          </div>
        </div>
      </div>

      <!-- Underline Answer Slots -->
      <div class="clue9-answers-wrap" style="transform: translate(-50%, 604px); gap: ${ansGap}px;">
        ${answerSlotsHtml}
      </div>

      <!-- Bottom Corner Graphics -->
      <div class="clue9-bottom-container">
        ${leftGfxHtml}
        ${rightGfxHtml}
      </div>
    </div>
  `;
}
