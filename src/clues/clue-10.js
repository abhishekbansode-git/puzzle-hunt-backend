/**
 * Puzzle #10: Egg Arithmetic Cipher
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

const EggMathCipher = {
  eggMapTheme2: {
    1: "assets/theme 2/eggs/42.png",
    2: "assets/theme 2/eggs/39.png",
    3: "assets/theme 2/eggs/41.png",
    4: "assets/theme 2/eggs/38.png",
    5: "assets/theme 2/eggs/40.png"
  },
  eggMapTheme1: {
    1: "assets/graphics/theme1/3.png",
    2: "assets/graphics/theme1/5.png",
    3: "assets/graphics/theme1/6.png",
    4: "assets/graphics/theme1/4.png",
    5: "assets/graphics/theme1/2.png"
  },
  eggMapTheme3: {
    1: "assets/graphics/clue10/design3/1.png",
    2: "assets/graphics/clue10/design3/2.png",
    3: "assets/graphics/clue10/design3/3.png",
    4: "assets/graphics/clue10/design3/4.png",
    5: "assets/graphics/clue10/design3/5.png"
  },
  getEggMap(themeId = 1) {
    if (themeId === 3) return this.eggMapTheme3;
    if (themeId === 1) return this.eggMapTheme1;
    return this.eggMapTheme2;
  },
  eggMap: {
    1: "assets/theme 2/eggs/42.png",
    2: "assets/theme 2/eggs/39.png",
    3: "assets/theme 2/eggs/41.png",
    4: "assets/theme 2/eggs/38.png",
    5: "assets/theme 2/eggs/40.png"
  },

  library: {
    0:  { eggA: 2, op1: "+", eggB: 1, op2: "−", eggC: 3 },
    1:  { eggA: 1, op1: "×", eggB: 1, op2: "×", eggC: 1 },
    2:  { eggA: 1, op1: "+", eggB: 2, op2: "−", eggC: 1 },
    3:  { eggA: 1, op1: "+", eggB: 1, op2: "+", eggC: 1 },
    4:  { eggA: 2, op1: "×", eggB: 2, op2: "×", eggC: 1 },
    5:  { eggA: 3, op1: "+", eggB: 4, op2: "−", eggC: 2 },
    6:  { eggA: 2, op1: "×", eggB: 3, op2: "×", eggC: 1 },
    7:  { eggA: 2, op1: "×", eggB: 4, op2: "−", eggC: 1 },
    8:  { eggA: 2, op1: "×", eggB: 1, op2: "×", eggC: 4 },
    9:  { eggA: 3, op1: "×", eggB: 3, op2: "×", eggC: 1 },
    10: { eggA: 2, op1: "×", eggB: 5, op2: "×", eggC: 1 },
    11: { eggA: 3, op1: "×", eggB: 4, op2: "−", eggC: 1 },
    12: { eggA: 3, op1: "×", eggB: 4, op2: "×", eggC: 1 },
    13: { eggA: 3, op1: "×", eggB: 4, op2: "+", eggC: 1 },
    14: { eggA: 3, op1: "×", eggB: 5, op2: "−", eggC: 1 },
    15: { eggA: 4, op1: "×", eggB: 4, op2: "−", eggC: 1 },
    16: { eggA: 4, op1: "×", eggB: 5, op2: "−", eggC: 4 },
    17: { eggA: 3, op1: "×", eggB: 5, op2: "+", eggC: 2 },
    18: { eggA: 4, op1: "×", eggB: 5, op2: "−", eggC: 2 },
    19: { eggA: 4, op1: "×", eggB: 5, op2: "−", eggC: 1 },
    20: { eggA: 4, op1: "×", eggB: 5, op2: "×", eggC: 1 },
    21: { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 4 },
    22: { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 3 },
    23: { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 2 },
    24: { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 1 },
    25: { eggA: 5, op1: "×", eggB: 5, op2: "×", eggC: 1 }
  },

  refCharNums: { 'L': 15, 'A': 17, 'U': 8, 'N': 21, 'D': 5, 'R': 0, 'Y': 16 },
  numPool: [15, 17, 8, 21, 5, 0, 16, 4, 12, 18, 14, 7, 24, 10, 9, 6, 2, 11, 20],

  generateData(targetWord) {
    const cleanWord = (targetWord || 'LAUNDRY').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 7) || 'LAUNDRY';
    const isRefLaundry = (cleanWord === 'LAUNDRY');

    let equations = [];
    let cipherTable = [];

    if (isRefLaundry) {
      equations = [
        { eggA: 4, op1: "×", eggB: 4, op2: "−", eggC: 1, ans: 15, letter: "L" },
        { eggA: 3, op1: "×", eggB: 5, op2: "+", eggC: 2, ans: 17, letter: "A" },
        { eggA: 2, op1: "×", eggB: 1, op2: "×", eggC: 4, ans: 8,  letter: "U" },
        { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 4, ans: 21, letter: "N" },
        { eggA: 3, op1: "+", eggB: 4, op2: "−", eggC: 2, ans: 5,  letter: "D" },
        { eggA: 2, op1: "+", eggB: 1, op2: "−", eggC: 3, ans: 0,  letter: "R" },
        { eggA: 4, op1: "×", eggB: 5, op2: "−", eggC: 4, ans: 16, letter: "Y" }
      ];
      cipherTable = [
        { num: 15, letter: "L", isSolution: true },
        { num: 8,  letter: "U", isSolution: true },
        { num: 5,  letter: "D", isSolution: true },
        { num: 21, letter: "N", isSolution: true },
        { num: 16, letter: "Y", isSolution: true },
        { num: 4,  letter: "G", isSolution: false },
        { num: 17, letter: "A", isSolution: true },
        { num: 0,  letter: "R", isSolution: true },
        { num: 9,  letter: "S", isSolution: false },
        { num: 6,  letter: "P", isSolution: false }
      ];
    } else {
      const letterToNum = {};
      const usedNums = new Set();

      for (const char of cleanWord) {
        if (letterToNum[char] === undefined) {
          let assignedNum = (this.refCharNums[char] !== undefined && !usedNums.has(this.refCharNums[char])) ? this.refCharNums[char] : null;
          if (assignedNum === null) {
            assignedNum = this.numPool.find(n => !usedNums.has(n)) ?? Math.floor(Math.random() * 25);
          }
          letterToNum[char] = assignedNum;
          usedNums.add(assignedNum);
        }
      }

      for (const char of cleanWord) {
        const ans = letterToNum[char];
        const formula = this.library[ans] || { eggA: 1, op1: "+", eggB: 1, op2: "+", eggC: 1 };
        equations.push({
          eggA: formula.eggA,
          op1: formula.op1,
          eggB: formula.eggB,
          op2: formula.op2,
          eggC: formula.eggC,
          ans: ans,
          letter: char
        });
      }

      for (const [char, num] of Object.entries(letterToNum)) {
        cipherTable.push({ num: num, letter: char, isSolution: true });
      }

      const decoyPool = 'BCFGHJKMPQSVWXZ'.split('').filter(c => letterToNum[c] === undefined);
      const availNums = this.numPool.filter(n => !usedNums.has(n));
      let dIdx = 0;
      while (cipherTable.length < 10 && dIdx < decoyPool.length && availNums.length > 0) {
        cipherTable.push({
          num: availNums.shift(),
          letter: decoyPool[dIdx++],
          isSolution: false
        });
      }

      let seed = 0;
      for (let i = 0; i < cleanWord.length; i++) {
        seed = (seed * 31 + cleanWord.charCodeAt(i)) & 0xffffffff;
      }
      function seededRandom() {
        seed = (seed * 1664525 + 1013904223) & 0xffffffff;
        return (seed >>> 0) / 4294967296;
      }
      for (let i = cipherTable.length - 1; i > 0; i--) {
        const j = Math.floor(seededRandom() * (i + 1));
        [cipherTable[i], cipherTable[j]] = [cipherTable[j], cipherTable[i]];
      }
    }

    return { equations, cipherTable };
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 10) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 7) : 'LAUNDRY';
  const { equations, cipherTable } = EggMathCipher.generateData(target);
  const eggMap = EggMathCipher.getEggMap(theme);
  const themeClass = `theme-style-${theme}`;

  let legendHtml = '';
  for (let i = 1; i <= 5; i++) {
    const customH = (theme === 3 && (i === 2 || i === 4)) ? 'style="height: 60px !important;"' : '';
    legendHtml += `
      <div class="legend-egg-item">
        <img src="${eggMap[i]}" class="legend-egg-img" alt="Egg ${i}" ${customH}>
        <div class="legend-egg-badge">${i}</div>
      </div>
    `;
  }

  const getEqEggStyle = (eggNum) => (theme === 3 && (eggNum === 2 || eggNum === 4)) ? 'style="height: 34px !important;"' : '';
  let equationsHtml = '';
  equations.forEach((eq, idx) => {
    equationsHtml += `
      <div class="eq-row" data-index="${idx}">
        <div class="eq-egg-slot"><img src="${eggMap[eq.eggA]}" class="eq-egg" alt="Egg ${eq.eggA}" ${getEqEggStyle(eq.eggA)}></div>
        <span class="eq-op">${eq.op1}</span>
        <div class="eq-egg-slot"><img src="${eggMap[eq.eggB]}" class="eq-egg" alt="Egg ${eq.eggB}" ${getEqEggStyle(eq.eggB)}></div>
        <span class="eq-op">${eq.op2}</span>
        <div class="eq-egg-slot"><img src="${eggMap[eq.eggC]}" class="eq-egg" alt="Egg ${eq.eggC}" ${getEqEggStyle(eq.eggC)}></div>
        <span class="eq-op">=</span>
        <div class="eq-box-wrap">
          <div class="eq-box ${isAnswer ? 'is-ans-active' : ''}">${isAnswer ? escapeHtml(eq.letter) : ''}</div>
        </div>
      </div>
    `;
  });

  let numRow = '';
  let letterRow = '';
  cipherTable.forEach(item => {
    const cls = (isAnswer && item.isSolution) ? 'solved-col' : '';
    numRow += `<td class="${cls}"><div class="cipher-cell-val">${item.num}</div></td>`;
    letterRow += `<td class="${cls}"><div class="cipher-cell-val">${item.letter}</div></td>`;
  });

  const poem = (clueNum === 1)
    ? `Here is your first clue,<br>are you ready to start?<br>I know you can do this<br>because you are really smart`
    : `Can you solve this puzzle,<br>are you ready to start?<br>I know you can do this<br>because you are really smart`;

  return `
    <div class="clue-card-content clue13-wrap ${themeClass}" style="position:relative; width:100%; height:100%; overflow:hidden;">
      ${renderClueHeader(clueNum || 10, poem, theme)}

      <!-- Clue 13 Section 1: Legend Eggs (Numbered 1-5) -->
      <div class="clue13-legend">
        <div class="legend-eggs-row">
          ${legendHtml}
        </div>
      </div>

      <!-- Clue 13 Section 2: Math Equations (Up to 7 Rows) -->
      <div class="clue13-equations">
        <div class="equations-list">
          ${equationsHtml}
        </div>
      </div>

      <!-- Clue 13 Section 3: Bottom Cipher Lookup Table -->
      <div class="clue13-table">
        <div class="cipher-table-wrap">
          <table class="cipher-table">
            <tr>${numRow}</tr>
            <tr>${letterRow}</tr>
          </table>
        </div>
      </div>
    </div>
  `;
}
