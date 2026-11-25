/**
 * Puzzle #27: Bunny Board Riddle
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 27) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const targetWord = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 12) : 'FRIDGE';
  const letters = targetWord.toUpperCase().split('');

  const count = letters.length;
  const dW = count > 8 ? 26 : 38;
  const dH = 2.5;
  const slotGap = count > 8 ? 6 : 10;
  const letterSize = count > 8 ? 20 : 24;
  const letterGap = 4;

  const isDesign2 = (theme === 2 || theme === 4);
  const isDesign3 = (theme === 3);
  const clue27Design = isDesign3 ? 'design3' : (isDesign2 ? 'design2' : 'design1');

  let bunnyX, bunnyY, bunnyW, textX, textY, textW, textFontSize, color, slotsY;
  if (isDesign3) {
    bunnyW = 400;
    bunnyX = 40; // (480 - 400) / 2 = 40px (centered on X axis)
    bunnyY = 171;
    textW = 260;
    textX = 110; // (480 - 260) / 2 = 110px (centered on X axis)
    textY = 377.9;
    textFontSize = 19;
    color = '#991b1b';
    slotsY = 600;
  } else if (isDesign2) {
    bunnyW = 407;
    bunnyX = 36.5; // (480 - 407) / 2 = 36.5px (centered on X axis)
    bunnyY = 180.9;
    textW = 260;
    textX = 77.6; // shifted with bunny centering (-13.93px)
    textY = 319.3;
    textFontSize = 19;
    color = '#000000'; // black text for design 2
    slotsY = 600;
  } else {
    bunnyW = 453;
    bunnyX = 13.5; // (480 - 453) / 2 = 13.5px (centered on X axis)
    bunnyY = 154.5;
    textW = 260;
    textX = 110;
    textY = 413.4;
    textFontSize = 17.5;
    color = '#991b1b';
    slotsY = 616;
  }

  const slotsHtml = letters.map(ch => `
    <div class="answer-slot-item" style="display:flex; flex-direction:column; align-items:center; width:${dW}px; flex-shrink:0;">
      <div class="answer-slot-letter" style="font-family:var(--font-franklin); font-size:${letterSize}px; font-weight:700; color:${color}; line-height:1; margin-bottom:${letterGap}px; opacity:${isAnswer ? '1' : '0'}; user-select:none;">
        ${escapeHtml(ch)}
      </div>
      <div class="answer-slot-dash" style="width:${dW}px; height:${dH}px; background:${color}; border-radius:1px;"></div>
    </div>
  `).join('');

  const poem = `The first letter for each word has gone last.<br>Rearrange what is not in place at your pace!`;
  const puzzleRiddle = `I uardg oury ealsm\nnda eepk hemt oldc, reshf\nruitsf nda rinksd rea\nafelys toreds.\nI umh uietlyq othb ayd\nnda ightn, peno ym\noord nda indf a rostyf ights.`;
  const solvedRiddle = `I guard your meals\nand keep them cold, fresh\nfruits and drinks are\nsafely stored.\nI hum quietly both day\nand night, open my\ndoor and find a frosty sight.`;
  const riddleText = isAnswer ? solvedRiddle : puzzleRiddle;

  return `
    <div class="clue-card-content clue27-bunnyboard-wrap" style="position:relative; width:100%; height:100%; padding:0 !important; justify-content:flex-start;">
      <!-- Header Group at Y: 54px -->
      <div style="position:absolute; top:54px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 27, poem, theme)}
      </div>

      <!-- Bunny Graphic (Centered on X axis) -->
      <div class="bunny-graphic-wrap" style="position:absolute; left:${bunnyX}px; top:${bunnyY}px; width:${bunnyW}px; height:${bunnyW}px; z-index:12; pointer-events:none; display:flex; align-items:center; justify-content:center;">
        <img src="assets/graphics/clue27/${clue27Design}.png" alt="Bunny with Board" class="bunny-graphic-img" style="width:100%; height:100%; object-fit:contain; display:block;" onerror="this.src='assets/graphics/clue27.png';" />
      </div>

      <!-- Board Riddle Text (Centered on X axis) -->
      <div class="board-text-wrap" style="position:absolute; left:${textX}px; top:${textY}px; width:${textW}px; z-index:15; text-align:center; pointer-events:none; display:flex; align-items:center; justify-content:center; max-height:999999px; -webkit-text-size-adjust:none; text-size-adjust:none;">
        <div class="board-text-content" style="width:100%; font-family:var(--font-baskerville); font-size:${textFontSize}px; line-height:1.35; font-weight:600; color:${color}; white-space:pre-line; -webkit-text-stroke:0.35px ${color}; paint-order:stroke fill; text-shadow:0 0.5px 0.5px rgba(255,255,255,0.8); user-select:none; max-height:999999px; -webkit-text-size-adjust:none; text-size-adjust:none;">${riddleText}</div>
      </div>

      <!-- Answer Slots -->
      <div class="answer-slots-wrap" style="position:absolute; top:${slotsY}px; left:0; right:0; display:flex; align-items:flex-end; justify-content:center; gap:${slotGap}px; z-index:20;">
        ${slotsHtml}
      </div>
    </div>
  `;
}
