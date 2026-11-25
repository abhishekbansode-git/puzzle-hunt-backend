/**
 * Puzzle #8: Word Scramble
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 8) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const targetWord = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 7) : 'SHOWER';
  const chars = targetWord.split('');

  const WORD_BANK = {
    'A': { word: 'APRIL',    jumble: 'LIRPA' },
    'B': { word: 'BASKET',   jumble: 'TEKSAB' },
    'C': { word: 'CHICKS',   jumble: 'SKIHC' },
    'D': { word: 'DAISY',    jumble: 'YSIDA' },
    'E': { word: 'EASTER',   jumble: 'RASEET' },
    'F': { word: 'FLOWER',   jumble: 'REWLOF' },
    'G': { word: 'GARDEN',   jumble: 'NEDRAG' },
    'H': { word: 'HONEY',    jumble: 'YEOHN' },
    'I': { word: 'INSECT',   jumble: 'TCESNI' },
    'J': { word: 'JUMPER',   jumble: 'REPMUJ' },
    'K': { word: 'KITTEN',   jumble: 'NETTIK' },
    'L': { word: 'LILY',     jumble: 'YLIL' },
    'M': { word: 'MEADOW',   jumble: 'WODAEM' },
    'N': { word: 'NESTLE',   jumble: 'ELTSEN' },
    'O': { word: 'ORANGE',   jumble: 'RNGAOE' },
    'P': { word: 'PASTEL',   jumble: 'LETSAP' },
    'Q': { word: 'QUILT',    jumble: 'TLIUQ' },
    'R': { word: 'RABBIT',   jumble: 'TABRIB' },
    'S': { word: 'SCHOOL',   jumble: 'LOOCSH' },
    'T': { word: 'TULIPS',   jumble: 'SPILUT' },
    'U': { word: 'UMBRELLA', jumble: 'ALLERBMU' },
    'V': { word: 'VIOLET',   jumble: 'TELOIV' },
    'W': { word: 'WHITE',    jumble: 'HIWET' },
    'X': { word: 'XYLOPHONE',jumble: 'ENOHPOLYX' },
    'Y': { word: 'YELLOW',   jumble: 'WOLLEY' },
    'Z': { word: 'ZEBRA',    jumble: 'ARBEZ' }
  };

  const ROW_HEIGHT = 28;
  const ROW_GAP = 17;
  const KEY_BOX_W = 31;
  const KEY_BOX_PAD_Y = 25;
  const totalRows = chars.length;
  const totalBoxH = totalRows * ROW_HEIGHT + Math.max(0, totalRows - 1) * ROW_GAP + (KEY_BOX_PAD_Y * 2);

  const scrambleRowsHtml = chars.map(keyChar => {
    const item = WORD_BANK[keyChar] || { word: keyChar + 'OTHER', jumble: 'REHTO' + keyChar };
    return `<div class="clue11-scramble-row">${item.jumble.toUpperCase()}</div>`;
  }).join('');

  const solutionRowsHtml = chars.map(keyChar => {
    const item = WORD_BANK[keyChar] || { word: keyChar + 'OTHER', jumble: 'REHTO' + keyChar };
    const remainingChars = item.word.toUpperCase().slice(1).split('');

    const dashesHtml = remainingChars.map(c => `
      <div class="clue11-char-slot">
        <span class="clue11-slot-letter ${isAnswer ? 'visible' : ''}">${isAnswer ? c : ''}</span>
        <div class="clue11-dash-line" style="width: 21px;"></div>
      </div>
    `).join('');

    return `
      <div class="clue11-solution-row">
        <div class="clue11-char-slot first-slot">
          <span class="clue11-slot-letter ${isAnswer ? 'visible' : ''}">${isAnswer ? keyChar : ''}</span>
          <div class="clue11-dash-line" style="width: 21px;"></div>
        </div>
        ${dashesHtml}
      </div>
    `;
  }).join('');

  return `
    <div class="clue-card-content">
      ${renderClueHeader(clueNum || 8, `Unscramble the words and<br>you will get the answer my friend!`, theme)}

      <!-- Calibrated Clue 11 Puzzle Block -->
      <div class="clue11-puzzle-wrap">
        <!-- Left: Scrambled words list -->
        <div class="clue11-scramble-col">
          ${scrambleRowsHtml}
        </div>

        <!-- Right: Solution Dashes + Vertical Key Box -->
        <div class="clue11-solution-col">
          <div class="clue11-vertical-key-box" style="left:0px; width:${KEY_BOX_W}px; top:${-KEY_BOX_PAD_Y}px; height:${totalBoxH}px; border-width:1.5px;"></div>
          ${solutionRowsHtml}
        </div>
      </div>

      <!-- Theme Corner Graphics -->
      ${(theme === 1) ? `
        <div style="position:absolute !important; left:-3px !important; bottom:5px !important; width:104px !important; transform:rotate(0deg) scaleX(1) !important; transform-origin:center bottom !important; z-index:20; pointer-events:none;">
          <img src="assets/graphics/theme1/2.png" alt="Painter Bunny" style="width:100%; height:auto; display:block;" />
        </div>
        <div style="position:absolute !important; right:-24px !important; bottom:16px !important; width:146px !important; transform:rotate(-21deg) scaleX(-1) !important; transform-origin:center bottom !important; z-index:20; pointer-events:none;">
          <img src="assets/graphics/theme1/3.png" alt="Carrot Bunny" style="width:100%; height:auto; display:block;" />
        </div>
      ` : (theme === 3) ? `
        <div style="position:absolute !important; left:1px !important; bottom:2px !important; width:99px !important; transform:rotate(0deg) scaleX(1) !important; transform-origin:center bottom !important; z-index:20; pointer-events:none;">
          <img src="assets/graphics/theme3/17.png" alt="Theme 3 Left Graphic" style="width:100%; height:auto; display:block;" />
        </div>
        <div style="position:absolute !important; right:9px !important; bottom:11px !important; width:98px !important; transform:rotate(0deg) scaleX(1) !important; transform-origin:center bottom !important; z-index:20; pointer-events:none;">
          <img src="assets/graphics/theme3/20.png" alt="Theme 3 Right Graphic" style="width:100%; height:auto; display:block;" />
        </div>
      ` : ''}
    </div>
  `;
}
