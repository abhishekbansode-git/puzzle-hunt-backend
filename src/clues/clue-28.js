/**
 * Puzzle #28: Picture Puzzle
 */
import { renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 28) {
  const theme = parseInt(themeId) || 1 || 1;
  const w1Chars = ['T', 'R', 'A', 'S', 'H'];
  const w2Chars = ['C', 'A', 'N'];
  const dW = 35;
  const dH = 2;
  const gap = 6;
  const fSize = 24;

  const w1Html = w1Chars.map(ch => `
    <div style="display:flex; flex-direction:column; align-items:center; width:${dW}px;">
      <span style="font-family:'Franklin Gothic Medium', 'Roboto', sans-serif; font-size:${fSize}px; font-weight:800; line-height:1; height:${fSize + 4}px; color:${isAnswer ? '#16a34a' : 'transparent'}; user-select:none;">${isAnswer ? ch : ''}</span>
      <div style="width:${dW}px; height:${dH}px; background:#1e293b; border-radius:1px; margin-top:2px;"></div>
    </div>
  `).join('');

  const w2Html = w2Chars.map(ch => `
    <div style="display:flex; flex-direction:column; align-items:center; width:${dW}px;">
      <span style="font-family:'Franklin Gothic Medium', 'Roboto', sans-serif; font-size:${fSize}px; font-weight:800; line-height:1; height:${fSize + 4}px; color:${isAnswer ? '#16a34a' : 'transparent'}; user-select:none;">${isAnswer ? ch : ''}</span>
      <div style="width:${dW}px; height:${dH}px; background:#1e293b; border-radius:1px; margin-top:2px;"></div>
    </div>
  `).join('');

  return `
    <div class="clue-card-content" style="position:relative; width:100%; height:100%; justify-content: flex-start;">
      ${renderClueHeader(clueNum || 28, `You're moving too fast<br>solve this picture puzzle<br>and have a blast!`, theme)}

      <!-- Picture 1 (Trash Bag: assets/graphics/theme3/19.png) -->
      <div style="position:absolute; left:50px; top:226px; width:180px; z-index:10; pointer-events:none;">
        <img src="assets/graphics/theme3/19.png" alt="Trash Bag" style="width:100%; height:auto; display:block;" />
      </div>

      <!-- Picture 2 (Soda Can: assets/graphics/theme3/18.png) -->
      <div style="position:absolute; left:326px; top:255px; width:63px; z-index:10; pointer-events:none;">
        <img src="assets/graphics/theme3/18.png" alt="Soda Can" style="width:100%; height:auto; display:block;" />
      </div>

      <!-- Word 1 Dashes (5 dashes: TRASH) -->
      <div style="position:absolute; left:55px; top:468px; display:flex; align-items:flex-end; gap:${gap}px; z-index:12;">
        ${w1Html}
      </div>

      <!-- Word 2 Dashes (3 dashes: CAN) -->
      <div style="position:absolute; left:307px; top:468px; display:flex; align-items:flex-end; gap:${gap}px; z-index:12;">
        ${w2Html}
      </div>
    </div>
  `;
}
