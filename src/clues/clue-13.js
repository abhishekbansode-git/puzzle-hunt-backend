/**
 * Puzzle #13: Secret Egg Decoder
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

const SecretEggCipher = {
  theme2EggConfig: {
    "A": "42",  "B": "E16", "C": "E17", "D": "E1",  "E": "38",
    "F": "43",  "G": "40",  "H": "E5",  "I": "39",  "J": "E19",
    "K": "41",  "L": "E2",  "M": "45",  "N": "E3",  "O": "E11",
    "P": "E7",  "Q": "46",  "R": "44",  "S": "47",  "T": "49",
    "U": "E10", "V": "E15", "W": "E12", "X": "E6",  "Y": "48",
    "Z": "E18"
  },

  alphabetEggConfig: {
    "A": "39", "B": "E16", "C": "E17", "D": "E1",  "E": "38",
    "F": "43", "G": "E3",  "H": "44",  "I": "42",  "J": "E19",
    "K": "41", "L": "E7",  "M": "45",  "N": "40",  "O": "E11",
    "P": "E2", "Q": "46",  "R": "E5",  "S": "47",  "T": "48",
    "U": "E10", "V": "E15", "W": "E12", "X": "E6",  "Y": "49",
    "Z": "E18"
  },

  theme1Graphics: {
    "A": "assets/graphics/clue13/design1/H.png",
    "B": "assets/graphics/clue13/design1/B.png",
    "C": "assets/graphics/theme1/10.png",
    "D": "assets/graphics/theme3/8(1).png",
    "E": "assets/graphics/theme1/2.png",
    "F": "assets/graphics/clue13/design1/F.png",
    "G": "assets/graphics/theme1/22.png",
    "H": "assets/graphics/theme1/3.png",
    "I": "assets/graphics/theme1/6.png",
    "J": "assets/graphics/clue13/design1/J.png",
    "K": "assets/graphics/clue11/design1/5.png",
    "L": "assets/graphics/clue13/design1/L.png",
    "M": "assets/graphics/clue13/design1/M.png",
    "N": "assets/graphics/theme3/11.png",
    "O": "assets/graphics/clue13/design1/O.png",
    "P": "assets/graphics/clue13/design1/P.png",
    "Q": "assets/graphics/clue13/design1/Q.png",
    "R": "assets/graphics/theme1/5.png",
    "S": "assets/graphics/clue13/design1/S.png",
    "T": "assets/graphics/theme1/4.png",
    "U": "assets/graphics/theme3/8.png",
    "V": "assets/graphics/clue13/design1/V.png",
    "W": "assets/graphics/clue13/design1/W.png",
    "X": "assets/graphics/clue13/design1/X.png",
    "Y": "assets/graphics/theme3/12.png",
    "Z": "assets/graphics/clue13/design1/Z.png"
  },

  theme3Graphics: {
    "A": "assets/graphics/clue13/design1/L.png",
    "B": "assets/graphics/clue13/design1/B.png",
    "C": "assets/graphics/theme1/10.png",
    "D": "assets/graphics/theme3/8(1).png",
    "E": "assets/graphics/theme1/2.png",
    "F": "assets/graphics/theme1/6.png",
    "G": "assets/graphics/theme3/11.png",
    "H": "assets/graphics/theme3/8.png",
    "I": "assets/graphics/clue13/design1/F.png",
    "J": "assets/graphics/clue13/design1/J.png",
    "K": "assets/graphics/clue11/design1/5.png",
    "L": "assets/graphics/clue13/design1/H.png",
    "M": "assets/graphics/clue13/design1/M.png",
    "N": "assets/graphics/theme1/22.png",
    "O": "assets/graphics/clue13/design1/O.png",
    "P": "assets/graphics/clue13/design1/P.png",
    "Q": "assets/graphics/clue13/design1/Q.png",
    "R": "assets/graphics/theme1/5.png",
    "S": "assets/graphics/clue13/design1/S.png",
    "T": "assets/graphics/theme3/12.png",
    "U": "assets/graphics/theme1/3.png",
    "V": "assets/graphics/clue13/design1/V.png",
    "W": "assets/graphics/clue13/design1/W.png",
    "X": "assets/graphics/clue13/design1/X.png",
    "Y": "assets/graphics/theme1/4.png",
    "Z": "assets/graphics/clue13/design1/Z.png"
  },

  decoderRows: [
    ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
    ["K", "L", "M", "N", "O", "P", "Q", "R", "S", "T"],
    ["U", "V", "W", "X", "Y", "Z"]
  ],

  getEggSrc(letter, themeId = 1) {
    const u = (letter || '').toUpperCase();
    if (themeId === 3) {
      return this.theme3Graphics[u] || '';
    } else if (themeId === 1) {
      return this.theme1Graphics[u] || '';
    } else if (themeId === 2) {
      const eggId = this.theme2EggConfig[u];
      return eggId ? `assets/theme 2/eggs/${eggId}.png` : '';
    } else {
      const eggId = this.alphabetEggConfig[u];
      return eggId ? `assets/theme 2/eggs/${eggId}.png` : '';
    }
  },

  getWordRows(word) {
    const clean = (word || 'PANTRY').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8);
    if (clean.length <= 4) {
      return [clean.split('')];
    } else if (clean.length === 5) {
      return [clean.slice(0, 3).split(''), clean.slice(3).split('')];
    } else if (clean.length === 6) {
      return [clean.slice(0, 4).split(''), clean.slice(4).split('')];
    } else {
      return [clean.slice(0, 4).split(''), clean.slice(4).split('')];
    }
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 13) {
  const theme = parseInt(themeId) || 1 || 1;
  const titleFont = (theme === 2 || theme === 4) ? "var(--font-baskerville)" : "var(--font-franklin)";
  const hashWeight = (theme === 2 || theme === 4) ? "400" : "700";
  const titleColor = "#1e293b";
  const poemColor = "#334155";

  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 8) : 'LIGHT';
  const wordRows = SecretEggCipher.getWordRows(target);
  const isRowsEqual = (wordRows.length === 2 && wordRows[0].length === wordRows[1].length);

  const slotsY = 185;
  const slotsGap = 46;
  const dashWidth = 70;
  const eggSize = 59;
  const eggOffsetY = 4;
  const gapRow1 = 30;
  const gapRow2 = 42;
  const decoderY = 394;
  const cellHalfH = 31.5;
  const tableEggMaxH = 27;

  let topRowsHtml = '';
  wordRows.forEach((rowLetters, rIdx) => {
    let rowHtml = '';
    const gap = (rIdx === 0 || isRowsEqual) ? gapRow1 : gapRow2;

    rowLetters.forEach(letter => {
      const eggSrc = SecretEggCipher.getEggSrc(letter, theme);
      const slotStroke = Math.max(0, (700 - 400) * 0.0035);
      const strokeStyle = slotStroke > 0 ? `-webkit-text-stroke:${slotStroke.toFixed(2)}px currentColor; paint-order:stroke fill;` : '';

      rowHtml += `
        <div class="slot-item">
          <div class="slot-dash-wrap" style="width:${dashWidth}px;">
            <div class="slot-dash-line" style="width:100%; height:2px; background:#1e293b;"></div>
            ${isAnswer ? `<span class="slot-solved-letter" style="bottom:6px; font-size:22px; font-weight:700; ${strokeStyle}">${escapeHtml(letter)}</span>` : ''}
          </div>
          ${eggSrc ? `<img class="slot-egg-img" src="${eggSrc}" alt="Egg for ${escapeHtml(letter)}" style="height:${eggSize}px; margin-top:${eggOffsetY}px;">` : `<div style="height:${eggSize}px; width:100%; margin-top:${eggOffsetY}px;"></div>`}
        </div>
      `;
    });
    topRowsHtml += `<div class="slots-row" style="gap:${gap}px;">${rowHtml}</div>`;
  });

  let decoderTablesHtml = '';
  SecretEggCipher.decoderRows.forEach(rowLetters => {
    const tableWidth = (rowLetters.length * 38.6).toFixed(2);
    let colgroupHtml = '';
    let eggRowHtml = '';
    let letterRowHtml = '';

    rowLetters.forEach(letter => {
      colgroupHtml += `<col style="width:38.6px;">`;
      const eggSrc = SecretEggCipher.getEggSrc(letter, theme);
      eggRowHtml += `
        <td class="decoder-cell-egg" style="width:38.6px; min-width:38.6px; max-width:38.6px; height:${cellHalfH}px; border:1.8px solid #1e293b; box-sizing:border-box;">
          ${eggSrc ? `<img src="${eggSrc}" alt="${escapeHtml(letter)}" style="max-height:${tableEggMaxH}px; max-width:90%; object-fit:contain; display:block; margin:0 auto;">` : '<span style="display:inline-block; font-size:10px; color:#cbd5e1; line-height:1;">—</span>'}
        </td>
      `;
      letterRowHtml += `
        <td class="decoder-cell-letter" style="width:38.6px; min-width:38.6px; max-width:38.6px; height:${cellHalfH}px; border:1.8px solid #1e293b; box-sizing:border-box; font-size:18px; font-weight:400; color:#1e293b;">
          <span style="display:inline-block; font-family:var(--font-franklin);">${escapeHtml(letter)}</span>
        </td>
      `;
    });

    decoderTablesHtml += `
      <table class="decoder-row-table" style="border:1.8px solid #1e293b; width:${tableWidth}px; table-layout:fixed; box-sizing:border-box;">
        <colgroup>${colgroupHtml}</colgroup>
        <tr>${eggRowHtml}</tr>
        <tr>${letterRowHtml}</tr>
      </table>
    `;
  });

  return `
    <div class="clue-card-content clue-secret-egg-wrap">
      <!-- 1. Header & Riddle Group -->
      <div style="position:absolute; top:62.4px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 13, "Decode the picture, solve what you see,<br>your next clue’s where the answers will be!", theme)}
      </div>

      <!-- 2. Secret Word Slots Group -->
      <div class="slots-group" style="top:${slotsY}px;">
        <div class="slots-container" style="gap:${slotsGap}px;">
          ${topRowsHtml}
        </div>
      </div>

      <!-- 3. Alphabet Decoder Table Group (A-Z) -->
      <div class="decoder-group" style="top:${decoderY}px;">
        <div class="decoder-container" style="gap:12px;">
          ${decoderTablesHtml}
        </div>
      </div>
    </div>
  `;
}
