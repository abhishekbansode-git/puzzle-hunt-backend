/**
 * Puzzle #24: Bunny & Chick Dice Puzzle
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';

const BunnyChickDicePuzzle = {
  CURATED_DINING_TABLE: {
    decoder: [
      { letter: 'A', num: 1 },
      { letter: 'B', num: 8 },
      { letter: 'N', num: 3 },
      { letter: 'I', num: 4 },
      { letter: 'C', num: 18 },
      { letter: 'D', num: 6 },
      { letter: 'L', num: 9 },
      { letter: 'N', num: 2 },
      { letter: 'E', num: 7 },
      { letter: 'T', num: 10 },
      { letter: 'I', num: 11 },
      { letter: 'G', num: 5 }
    ],
    rows: [
      [
        { letter: 'D', left: { type: 'A', file: '4.png' }, op: '+', right: { type: 'B', file: '2.png' } },
        { letter: 'I', left: { type: 'B', file: '3.png' }, op: '+', right: { type: 'A', file: '1.png' } },
        { letter: 'N', left: { type: 'B', file: '2.png' }, op: '+', right: { type: 'A', file: '1.png' } }
      ],
      [
        { letter: 'I', left: { type: 'B', file: '5.png' }, op: '+', right: { type: 'A', file: '6.png' } },
        { letter: 'N', left: { type: 'B', file: '5.png' }, op: '-', right: { type: 'A', file: '3.png' } },
        { letter: 'G', left: { type: 'B', file: '1.png' }, op: '+', right: { type: 'A', file: '4.png' } }
      ],
      [
        { letter: 'T', left: { type: 'A', file: '6.png' }, op: '+', right: { type: 'B', file: '4.png' } },
        { letter: 'A', left: { type: 'B', file: '2.png' }, op: '-', right: { type: 'A', file: '1.png' } },
        { letter: 'B', left: { type: 'A', file: '5.png' }, op: '+', right: { type: 'B', file: '3.png' } }
      ],
      [
        { letter: 'L', left: { type: 'B', file: '5.png' }, op: '+', right: { type: 'A', file: '4.png' } },
        { letter: 'E', left: { type: 'B', file: '2.png' }, op: '+', right: { type: 'A', file: '5.png' } }
      ]
    ]
  },

  getPuzzleData(word) {
    const cleanWord = (word || "DINING TABLE").toUpperCase().replace(/[^A-Z]/g, '').slice(0, 12);
    if (cleanWord === "DININGTABLE" || !cleanWord) {
      return this.CURATED_DINING_TABLE;
    }
    if (cleanWord === "DININGTABLES") {
      return {
        decoder: [
          ...this.CURATED_DINING_TABLE.decoder.filter(d => d.letter !== 'C'),
          { letter: 'S', num: 12 }
        ],
        rows: [
          this.CURATED_DINING_TABLE.rows[0],
          this.CURATED_DINING_TABLE.rows[1],
          this.CURATED_DINING_TABLE.rows[2],
          [
            ...this.CURATED_DINING_TABLE.rows[3],
            { letter: 'S', left: { type: 'A', file: '6.png' }, op: '+', right: { type: 'B', file: '6.png' } }
          ]
        ]
      };
    }

    const letters = cleanWord.split('');
    const uniqueLetters = [...new Set(letters)];
    const decoder = [];
    const letterToNum = {};
    let numCounter = 1;

    uniqueLetters.forEach(ltr => {
      const n = numCounter++;
      letterToNum[ltr] = n;
      decoder.push({ letter: ltr, num: n });
    });

    ['C', 'K', 'M', 'X', 'P', 'R', 'S'].forEach(dl => {
      if (!letterToNum[dl] && decoder.length < 12) {
        decoder.push({ letter: dl, num: numCounter++ });
      }
    });

    const rows = [];
    for (let i = 0; i < letters.length; i += 3) {
      const rowSlice = letters.slice(i, i + 3);
      const eqRow = rowSlice.map((ltr, idx) => {
        const targetSum = letterToNum[ltr] || 5;
        const isALeft = (idx % 2 === 0);
        if (targetSum === 1) {
          return {
            letter: ltr,
            left: { type: isALeft ? 'A' : 'B', file: '2.png' },
            op: '-',
            right: { type: isALeft ? 'B' : 'A', file: '1.png' }
          };
        }
        let leftVal = Math.min(6, Math.max(1, Math.floor(targetSum / 2)));
        let rightVal = targetSum - leftVal;
        if (rightVal > 6) {
          rightVal = 6;
          leftVal = Math.min(6, Math.max(1, targetSum - 6));
        }
        if (rightVal < 1) {
          rightVal = 1;
          leftVal = Math.max(1, targetSum - 1);
        }
        return {
          letter: ltr,
          left: { type: isALeft ? 'A' : 'B', file: `${leftVal}.png` },
          op: '+',
          right: { type: isALeft ? 'B' : 'A', file: `${rightVal}.png` }
        };
      });
      rows.push(eqRow);
    }

    return { decoder, rows };
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 24) {
  const theme = parseInt(themeId) || 1 || 1;
  const isTheme2_4 = (theme === 2 || theme === 4);
  const diceWord = isTheme2_4 ? 'eggs' : 'dice';
  const poem = `Count the numbers on the ${diceWord}.<br>Add or subtract them as shown,<br>then match your answer to the numbered<br>letters above to reveal the hidden clue.`;
  const cleaned = cleanLetters(spot);
  const target = (cleaned) ? cleaned.slice(0, 12) : 'DINING TABLE';
  const puzzleData = BunnyChickDicePuzzle.getPuzzleData(target);
  const cfg = {
    headerY: 62.4,
    tableY: 198,
    tableGap: 17,
    letterSize: 24,
    numSize: 16,
    gridY: 257,
    charHeight: isTheme2_4 ? 62 : 77,
    charGap: 3.5,
    colGap: 16,
    rowGap: isTheme2_4 ? 34 : 14,
    opSize: 18,
    underlineGap: 7,
    underlineW: 48,
    underlineH: 2.5,
    ansSize: 19,
    ansOffsetY: -1
  };

  const decoderHtml = puzzleData.decoder.map(col => `
    <div class="clue24-decoder-col">
      <span class="clue24-decoder-letter" style="font-size: ${cfg.letterSize}px;">${col.letter}</span>
      <span class="clue24-decoder-num" style="font-size: ${cfg.numSize}px;">${col.num}</span>
    </div>
  `).join('');

  const clue24Folder = (theme === 3) ? 'design3' : ((theme === 2 || theme === 4) ? 'design2' : 'design1');
  const resolveDiceFile = (file) => `${parseInt(file, 10)}.png`;
  const equationsHtml = puzzleData.rows.map(row => `
    <div class="clue24-equation-row" style="gap: ${cfg.colGap}px; margin-bottom: ${cfg.rowGap}px;">
      ${row.map(eq => `
        <div class="clue24-equation-cell">
          <div class="clue24-char-pair">
            <img src="assets/graphics/clue24/${clue24Folder}/${eq.left.type}/${resolveDiceFile(eq.left.file)}" 
                 alt="${eq.left.type}" 
                 class="clue24-dice-char left-flipped" 
                 style="height: ${cfg.charHeight}px; margin-right: ${cfg.charGap}px;"
                 onerror="if(this.src.includes('design3'))this.src=this.src.replace('design3','design1');">
            <span class="clue24-operator" style="font-size: ${cfg.opSize}px;">${eq.op}</span>
            <img src="assets/graphics/clue24/${clue24Folder}/${eq.right.type}/${resolveDiceFile(eq.right.file)}" 
                 alt="${eq.right.type}" 
                 class="clue24-dice-char" 
                 style="height: ${cfg.charHeight}px; margin-left: ${cfg.charGap}px;"
                 onerror="if(this.src.includes('design3'))this.src=this.src.replace('design3','design1');">
          </div>
          <div class="clue24-answer-block" style="margin-top: ${cfg.underlineGap}px;">
            <span class="clue24-answer-letter" style="font-size: ${cfg.ansSize}px; color: #963806; transform: translateX(-50%) translateY(${cfg.ansOffsetY}px); display: ${isAnswer ? 'block' : 'none'};">
              ${eq.letter}
            </span>
            <div class="clue24-underline" style="width: ${cfg.underlineW}px; height: ${cfg.underlineH}px;"></div>
          </div>
        </div>
      `).join('')}
    </div>
  `).join('');

  return `
    <div class="clue-card-content clue24-dice-wrap" style="padding:0 !important; justify-content:flex-start;">
      <!-- Header Group at Y: 54px -->
      <div style="position:absolute; top:${cfg.headerY}px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 24, poem, theme)}
      </div>

      <!-- Decoder Table at Y: 198px -->
      <div class="clue24-decoder-table" style="top: ${cfg.tableY}px; gap: ${cfg.tableGap}px;">
        ${decoderHtml}
      </div>

      <!-- Equations Grid at Y: 250px -->
      <div class="clue24-equations-container" style="top: ${cfg.gridY}px;">
        ${equationsHtml}
      </div>
    </div>
  `;
}
