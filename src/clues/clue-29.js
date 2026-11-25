/**
 * Puzzle #29: Crossword Riddle
 */
import { renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 29) {
  const theme = parseInt(themeId) || 3 || 3;

  const crosswordData = [
    {
      num: 1,
      word: "CAKE",
      colOffset: 0,
      clue: "1. What's sweet and round, with layers inside,\nfrosted and baked for a birthday ride?"
    },
    {
      num: 2,
      word: "FLOWER",
      colOffset: -2,
      clue: "2. What blooms in the garden, colorful and bright,\nwith petals that open in the warm sunlight?"
    },
    {
      num: 3,
      word: "UMBRELLA",
      colOffset: 0,
      clue: "3. What keeps you dry when skies turn gray,\nand opens wide on a rainy day?"
    },
    {
      num: 4,
      word: "UNICORN",
      colOffset: -3,
      clue: "4. With a single horn and a magical charm, what\nmythical creature brings joy and calm?"
    },
    {
      num: 5,
      word: "BIRTHDAY",
      colOffset: -4,
      clue: "5. What special day comes once a year,\nto celebrate you and bring cheer?"
    }
  ];

  const cs = 34.5;
  const bw = 2;
  const step = cs - bw; // 32.5
  const borderColor = "#000000";
  const highlightColor = "#eef7ee";
  const letterSize = 20;
  const letterColor = "#000000";

  let gridHtml = '';
  crosswordData.forEach(rowObj => {
    const leftIndent = (rowObj.colOffset + 4) * step;
    gridHtml += `<div class="crossword-row" style="display:flex; position:relative; margin-left:${leftIndent}px; margin-bottom:-${bw}px;">`;

    const chars = rowObj.word.split('');
    chars.forEach((char, cIdx) => {
      const colNumber = rowObj.colOffset + cIdx;
      const isHighlight = colNumber === 0;
      const isStartCell = cIdx === 0;

      gridHtml += `
        <div class="crossword-cell" style="position:relative; display:flex; align-items:center; justify-content:center; box-sizing:border-box; width:${cs}px; height:${cs}px; border:${bw}px solid ${borderColor}; margin-right:-${bw}px; background-color:${isHighlight ? highlightColor : '#ffffff'};">
          ${isStartCell ? `<span class="crossword-cell-num" style="position:absolute; top:1px; left:3px; font-family:'Roboto', sans-serif; font-size:${Math.round(cs * 0.32)}px; line-height:1; font-weight:500; color:${borderColor}; pointer-events:none;">${rowObj.num}.</span>` : ''}
          <span class="crossword-cell-letter" style="font-family:var(--font-baskerville); font-size:${letterSize}px; font-weight:700; color:${letterColor}; line-height:1; pointer-events:none; text-transform:uppercase; opacity:${isAnswer ? '1' : '0'};">${char}</span>
        </div>
      `;
    });

    gridHtml += `</div>`;
  });

  let riddlesHtml = '';
  crosswordData.forEach((item, idx) => {
    const isLast = idx === crosswordData.length - 1;
    riddlesHtml += `<div class="riddle-item" style="font-family:'Roboto', sans-serif; font-size:14.5px; line-height:1.35; color:#334155; font-weight:400; white-space:pre-line; pointer-events:none; margin:0; ${!isLast ? 'margin-bottom:12px;' : ''}">${item.clue}</div>`;
  });

  const poem = `Find the answer, it's up to you,<br>solve it right, and here's your clue!`;

  return `
    <div class="clue-card-content clue29-crossword-wrap" style="position:relative; width:100%; height:100%; justify-content:flex-start;">
      ${renderClueHeader(clueNum || 29, poem, theme)}

      <!-- Crossword Grid at (44, 172) - centered -->
      <div class="crossword-grid-wrap" style="position:absolute; left:50%; transform:translateX(-50%); top:172px; z-index:15; user-select:none; display:flex; flex-direction:column;">
        ${gridHtml}
      </div>

      <!-- Riddles List at (384.5, w:390) - centered -->
      <div class="riddles-list-wrap" style="position:absolute; left:50%; transform:translateX(-50%); top:384.5px; width:390px; z-index:15; user-select:none; display:flex; flex-direction:column; text-align:center;">
        ${riddlesHtml}
      </div>
    </div>
  `;
}
