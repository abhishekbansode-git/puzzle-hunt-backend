/**
 * Puzzle #11: Egg Scramble Shape Decoder
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

const EggShapeCipher = {
  eggImgsTheme2: [
    "assets/theme 2/eggs/E2.png",
    "assets/theme 2/eggs/E12.png",
    "assets/theme 2/eggs/E18.png",
    "assets/theme 2/eggs/E19.png",
    "assets/theme 2/eggs/E2.png",
    "assets/theme 2/eggs/E2.png"
  ],
  cakeImgs: [
    "assets/graphics/clue11/design1/1.png",
    "assets/graphics/clue11/design1/2.png",
    "assets/graphics/clue11/design1/3.png",
    "assets/graphics/clue11/design1/4.png",
    "assets/graphics/clue11/design1/5.png",
    "assets/graphics/clue11/design1/6.png"
  ],
  eggImgsTheme3: [
    "assets/graphics/clue11/design3/1.png",
    "assets/graphics/clue11/design3/2.png",
    "assets/graphics/clue11/design3/3.png",
    "assets/graphics/clue11/design3/4.png",
    "assets/graphics/clue11/design3/5.png",
    "assets/graphics/clue11/design3/6.png"
  ],

  shapes: ["square", "triangle", "circle", "pentagon", "heart", "star"],

  getItemImgs(themeId) {
    const theme = parseInt(themeId) || 1 || 1;
    if (theme === 1) return this.cakeImgs;
    if (theme === 3) return this.eggImgsTheme3;
    return this.eggImgsTheme2;
  },

  refDecoder: [
    { shape: "square", letter: "G" },
    { shape: "triangle", letter: "A" },
    { shape: "circle", letter: "R" },
    { shape: "pentagon", letter: "A" },
    { shape: "heart", letter: "G" },
    { shape: "star", letter: "E" }
  ],

  wordBank: {
    'A': ["APPLE", "DANCE", "PARTY", "BASKET", "CARROT"],
    'B': ["BUNNY", "BASKET", "BLOOM", "RABBIT", "BIRD"],
    'C': ["COOKIE", "CANDY", "CHICK", "CARROT", "CLOVER"],
    'D': ["GARDEN", "DANCE", "CANDY", "MEADOW", "DUCK"],
    'E': ["EASTER", "COOKIE", "SWEET", "GREEN", "FLOWER"],
    'F': ["FLOWER", "FOREST", "FROST", "FUNNY", "FROG"],
    'G': ["GARDEN", "GREAT", "GREEN", "SPRING", "GRASS"],
    'H': ["HATCH", "HONEY", "CHICK", "HEART", "HUNT"],
    'I': ["RABBIT", "SPRING", "CHICK", "TULIP", "COOKIE"],
    'J': ["JELLY", "JOYFUL", "JUMP"],
    'K': ["COOKIE", "BASKET", "CHICK", "KITE"],
    'L': ["APPLE", "FLOWER", "TULIP", "BLOOM", "JELLY"],
    'M': ["MEADOW", "BLOOM", "MAGIC", "SMILE"],
    'N': ["GARDEN", "DANCE", "BUNNY", "GREEN", "SPRING"],
    'O': ["COOKIE", "BLOOM", "FLOWER", "CARROT", "CLOVER"],
    'P': ["PARTY", "APPLE", "TULIP", "SPRING", "PETAL"],
    'Q': ["QUICK", "QUIET", "QUEEN"],
    'R': ["PARTY", "GREAT", "GARDEN", "CARROT", "SPRING"],
    'S': ["SPRING", "SWEET", "EASTER", "BASKET", "SUNNY"],
    'T': ["GREAT", "PARTY", "EASTER", "TULIP", "CARROT"],
    'U': ["BUNNY", "TULIP", "SUNNY", "DUCK", "HUNT"],
    'V': ["CLOVER", "VIOLET", "RIVER"],
    'W': ["FLOWER", "SWEET", "MEADOW", "WATER"],
    'X': ["EXTRA", "PIXEL", "RELAX"],
    'Y': ["PARTY", "CANDY", "BUNNY", "SUNNY", "JELLY"],
    'Z': ["BREEZE", "PUZZLE", "BLIZZARD"]
  },

  scrambleWord(word, seedVal = 42) {
    const chars = word.split('');
    let seed = seedVal;
    for (let i = 0; i < word.length; i++) {
      seed = (seed * 33 + word.charCodeAt(i)) & 0xffffffff;
    }
    function rnd() {
      seed = (seed * 1664525 + 1013904223) & 0xffffffff;
      return (seed >>> 0) / 4294967296;
    }
    for (let i = chars.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [chars[i], chars[j]] = [chars[j], chars[i]];
    }
    if (chars.join('') === word) chars.reverse();
    return chars.join(' ');
  },

  getShapeSvg(shapeType, fillColor = "currentColor") {
    switch (shapeType) {
      case "square":
        return `<svg viewBox="0 0 60 52" fill="${fillColor}" class="shape-svg"><rect x="0" y="0" width="60" height="52"/></svg>`;
      case "triangle":
        return `<svg viewBox="0 0 61 55" fill="${fillColor}" class="shape-svg"><polygon points="30.5,0 61,55 0,55"/></svg>`;
      case "circle":
        return `<svg viewBox="0 0 57 57" fill="${fillColor}" class="shape-svg"><circle cx="28.5" cy="28.5" r="28.5"/></svg>`;
      case "pentagon":
        return `<svg viewBox="0 0 67 68" fill="${fillColor}" class="shape-svg pentagon-svg"><polygon points="33.5,0 67,26 54.5,68 12.5,68 0,26"/></svg>`;
      case "heart":
        return `<svg viewBox="0 0 66 57" fill="${fillColor}" class="shape-svg"><path d="M 33,12 C 30,5 24,0 16.5,0 C 7.4,0 0,7.4 0,16.5 C 0,27 12,38 33,56.5 C 54,38 66,27 66,16.5 C 66,7.4 58.6,0 49.5,0 C 42,0 36,5 33,12 Z"/></svg>`;
      case "star":
        return `<svg viewBox="0 0 74 71" class="shape-svg star-svg"><polygon points="37,4 48.5,25.5 70,28.5 53.5,43.5 59,65.5 37,51.5 15,65.5 20.5,43.5 4,28.5 25.5,25.5" fill="${fillColor}" stroke="${fillColor}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
      default:
        return "";
    }
  },

  generateData(targetWord, themeId) {
    const itemImgs = this.getItemImgs(themeId);
    const clean = (targetWord || "GARAGE").toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6) || "GARAGE";

    const refEggs = [
      { id: 1, eggImg: itemImgs[0], scrambled: "R D E G A N", word: "GARDEN", shapeIndex: 0, shape: "square", shapeChar: "G" },
      { id: 2, eggImg: itemImgs[1], scrambled: "P L P E A", word: "APPLE", shapeIndex: 0, shape: "triangle", shapeChar: "A" },
      { id: 3, eggImg: itemImgs[2], scrambled: "A R T Y P", word: "PARTY", shapeIndex: 2, shape: "circle", shapeChar: "R" },
      { id: 4, eggImg: itemImgs[3], scrambled: "A N E C D", word: "DANCE", shapeIndex: 1, shape: "pentagon", shapeChar: "A" },
      { id: 5, eggImg: itemImgs[4], scrambled: "T R G E A", word: "GREAT", shapeIndex: 0, shape: "heart", shapeChar: "G" },
      { id: 6, eggImg: itemImgs[5], scrambled: "C K O I O E", word: "COOKIE", shapeIndex: 5, shape: "star", shapeChar: "E" }
    ];

    if (clean === "GARAGE") {
      return {
        eggs: refEggs,
        decoder: this.refDecoder
      };
    }

    if (clean === "SHOWER") {
      return {
        eggs: [
          { id: 1, eggImg: itemImgs[0], scrambled: "H L O S O C", word: "SCHOOL", shapeIndex: 0, shape: "square", shapeChar: "S" },
          { id: 2, eggImg: itemImgs[1], scrambled: "E Y H O N", word: "HONEY", shapeIndex: 0, shape: "triangle", shapeChar: "H" },
          { id: 3, eggImg: itemImgs[2], scrambled: "C K O I O E", word: "COOKIE", shapeIndex: 1, shape: "circle", shapeChar: "O" },
          { id: 4, eggImg: itemImgs[3], scrambled: "H S E W I S", word: "WISHES", shapeIndex: 0, shape: "pentagon", shapeChar: "W" },
          { id: 5, eggImg: itemImgs[4], scrambled: "S E W S T E", word: "SWEETS", shapeIndex: 2, shape: "heart", shapeChar: "E" },
          { id: 6, eggImg: itemImgs[5], scrambled: "A R T Y P", word: "PARTY", shapeIndex: 2, shape: "star", shapeChar: "R" }
        ],
        decoder: [
          { shape: "square", letter: "S" },
          { shape: "triangle", letter: "H" },
          { shape: "circle", letter: "O" },
          { shape: "pentagon", letter: "W" },
          { shape: "heart", letter: "E" },
          { shape: "star", letter: "R" }
        ]
      };
    }

    const eggs = [];
    const decoder = [];
    const usedWords = new Set();

    for (let i = 0; i < clean.length; i++) {
      const targetChar = clean[i];
      const shape = this.shapes[i];
      const eggImg = itemImgs[i];

      const candidates = this.wordBank[targetChar] || ["EASTER"];
      let chosenWord = candidates.find(w => !usedWords.has(w)) || candidates[0];
      usedWords.add(chosenWord);

      let shapeIndex = chosenWord.indexOf(targetChar);
      if (shapeIndex === -1) shapeIndex = 0;

      const scrambled = this.scrambleWord(chosenWord, i * 7 + 13);

      eggs.push({
        id: i + 1,
        eggImg: eggImg,
        scrambled: scrambled,
        word: chosenWord,
        shapeIndex: shapeIndex,
        shape: shape,
        shapeChar: targetChar
      });

      decoder.push({
        shape: shape,
        letter: targetChar
      });
    }

    return { eggs, decoder };
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 11) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const defaultTarget = (theme === 4) ? 'GARAGE' : 'SHOWER';
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 6) : defaultTarget;
  const { eggs, decoder } = EggShapeCipher.generateData(target, theme);

  let gridTop = 170;
  let gridLeft = 0;
  let rowGap = 45;
  let colGap = 24;
  let itemSizes = [125, 125, 125, 125, 125, 125];
  let itemOffsets = [
    { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 },
    { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }
  ];
  let textOffsets = [
    { x: 0, y: 71 }, { x: 0, y: 71 }, { x: 0, y: 71 },
    { x: 0, y: 71 }, { x: 0, y: 71 }, { x: 0, y: 71 }
  ];
  let slotsOffsets = [
    { x: 0, y: 98 }, { x: 0, y: 98 }, { x: 0, y: 98 },
    { x: 0, y: 98 }, { x: 0, y: 98 }, { x: 0, y: 98 }
  ];
  let textFontWeight = 600;
  let slotShapeColor = '#ffffff';
  let decoderShapeColor = 'rgb(203, 203, 203)';

  if (theme === 3) {
    gridTop = 155;
    gridLeft = 0;
    rowGap = 27;
    colGap = 24;
    itemSizes = [116, 116, 116, 116, 116, 116];
    textOffsets = [
      { x: 0, y: 122 }, { x: 0, y: 122 }, { x: 0, y: 122 },
      { x: 0, y: 122 }, { x: 0, y: 122 }, { x: 0, y: 122 }
    ];
    slotsOffsets = [
      { x: 0, y: 147 }, { x: 0, y: 147 }, { x: 0, y: 147 },
      { x: 0, y: 147 }, { x: 0, y: 147 }, { x: 0, y: 147 }
    ];
    textFontWeight = 600;
    slotShapeColor = '#ffffff';
    decoderShapeColor = 'rgb(203, 203, 203)';
  } else if (theme === 1) {
    gridTop = 199;
    gridLeft = -21;
    rowGap = 8;
    colGap = 1;
    itemSizes = [126, 122, 122, 130, 140, 122];
    itemOffsets = [
      { x: 3, y: 2 },
      { x: 26, y: -3 },
      { x: 43, y: -5 },
      { x: 4, y: -5 },
      { x: 20, y: 2 },
      { x: 31, y: -6 }
    ];
    textOffsets = [
      { x: 1, y: 98 },
      { x: 0, y: 105 },
      { x: 0, y: 109 },
      { x: 7, y: 120 },
      { x: 0, y: 103 },
      { x: 0, y: 117 }
    ];
    slotsOffsets = [
      { x: 0, y: 126 },
      { x: 0, y: 134 },
      { x: 0, y: 139 },
      { x: 7, y: 145 },
      { x: 0, y: 129 },
      { x: -2, y: 141 }
    ];
    textFontWeight = 400;
    slotShapeColor = 'rgb(162, 88, 72)';
    decoderShapeColor = 'rgb(162, 88, 72)';
  }

  const rows = eggs.length <= 3
    ? [eggs]
    : [eggs.slice(0, 3), eggs.slice(3)];
  if (rows.length === 1) {
    gridTop += (theme === 1) ? 72 : 80;
  }

  let gridHtml = '';
  rows.forEach((rowEggs, rIdx) => {
    let rowHtml = '';
    rowEggs.forEach((egg, cIdx) => {
      const idx = rIdx * 3 + cIdx;
      const sizeVal = itemSizes[idx];
      const off = itemOffsets[idx];
      const toff = textOffsets[idx];
      const soff = slotsOffsets[idx];

      let slotsHtml = '';
      for (let i = 0; i < egg.word.length; i++) {
        const isShape = (i === egg.shapeIndex);
        const letter = egg.word[i];
        if (isShape) {
          slotsHtml += `
            <div class="scramble-slot is-shape" data-shape="${egg.shape}">
              <span class="slot-shape-icon">${EggShapeCipher.getShapeSvg(egg.shape, slotShapeColor)}</span>
              ${isAnswer ? `<span class="slot-letter-val">${escapeHtml(letter)}</span>` : ''}
            </div>
          `;
        } else {
          slotsHtml += `
            <div class="scramble-slot is-dash">
              <span class="slot-dash-line"></span>
              ${isAnswer ? `<span class="slot-letter-val">${escapeHtml(letter)}</span>` : ''}
            </div>
          `;
        }
      }

      const cardStyle = `width:${sizeVal}px; transform:translate(${off.x}px, ${off.y}px);`;
      const textStyle = `top:${toff.y}px; left:calc(50% + ${toff.x}px); font-weight:${textFontWeight};`;
      const slotsStyle = `top:${soff.y}px; left:calc(50% + ${soff.x}px);`;

      rowHtml += `
        <div class="scramble-egg-card" data-egg-id="${egg.id}" style="${cardStyle}">
          <img src="${egg.eggImg}" class="scramble-egg-img" style="width:${sizeVal}px;" alt="Egg ${egg.id}">
          <div class="egg-content-overlay">
            <div class="scramble-word" style="${textStyle}">${escapeHtml(egg.scrambled)}</div>
            <div class="scramble-slots" style="${slotsStyle}">${slotsHtml}</div>
          </div>
        </div>
      `;
    });
    let rowShiftX = 0;
    if (theme === 1 && rowEggs.length < 3 && rowEggs.length > 0) {
      const firstOffX = itemOffsets[rIdx * 3].x;
      const lastOffX = itemOffsets[rIdx * 3 + rowEggs.length - 1].x;
      rowShiftX = 23 - (firstOffX + lastOffX) / 2;
    }
    const rowTransform = rowShiftX ? ` transform:translateX(${rowShiftX}px);` : '';
    gridHtml += `<div class="eggs-grid-row" style="gap:${colGap}px;${rowTransform}">${rowHtml}</div>`;
  });

  let decoderHtml = '';
  decoder.forEach(item => {
    decoderHtml += `
      <div class="decoder-shape-item" data-shape="${item.shape}">
        ${EggShapeCipher.getShapeSvg(item.shape, decoderShapeColor)}
        ${isAnswer ? `<span class="decoder-letter-val">${escapeHtml(item.letter)}</span>` : ''}
      </div>
    `;
  });

  const poem = `Unscramble the words and match the shape,<br>to find your next clue, there’s no escape!`;

  return `
    <div class="clue-card-content" style="position:relative; width:100%; height:100%; overflow:hidden;">
      ${renderClueHeader(clueNum || 11, poem, theme)}

      <!-- Clue 14: 6-Egg Grid Layout (2 rows x 3 cols) -->
      <div class="clue14-eggs-grid" style="top:${gridTop}px; left:${gridLeft}px;">
        <div class="eggs-grid-content" style="gap:${rowGap}px;">
          ${gridHtml}
        </div>
      </div>

      <!-- Clue 14: Bottom Shape Decoder Bar -->
      <div class="clue14-decoder-wrap" style="top:586px; left:0px;">
        <div class="decoder-shapes-row" style="gap:12px;">
          ${decoderHtml}
        </div>
      </div>
    </div>
  `;
}
