/**
 * Puzzle #19: Keypad Tap Code
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 19) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 10) : 'FRIDGE';
  const N = target.length;

  const phoneMap = {
    'A': '2', 'B': '22', 'C': '222',
    'D': '3', 'E': '33', 'F': '333',
    'G': '4', 'H': '44', 'I': '444',
    'J': '5', 'K': '55', 'L': '555',
    'M': '6', 'N': '66', 'O': '666',
    'P': '7', 'Q': '77', 'R': '777', 'S': '7777',
    'T': '8', 'U': '88', 'V': '888',
    'W': '9', 'X': '99', 'Y': '999', 'Z': '9999'
  };

  const maxAvailableW = 410;
  let effDashW = 42;
  let effDashGap = 17.5;
  const naturalTotalW = N * effDashW + (N - 1) * effDashGap;

  let scaleFactor = 1.0;
  if (naturalTotalW > maxAvailableW) {
    scaleFactor = maxAvailableW / naturalTotalW;
    effDashW = Math.max(18, effDashW * scaleFactor);
    effDashGap = Math.max(4, effDashGap * scaleFactor);
  }

  const effTapSize = Math.max(12, Math.round(19 * Math.min(1.0, scaleFactor) * 10) / 10);
  const effSolvedSize = Math.max(12, Math.round(16 * Math.min(1.0, scaleFactor) * 10) / 10);
  const effectiveTapLetterSpacing = (N >= 9 ? '0px' : (N >= 7 ? '0.5px' : '1px'));

  let slotsHtml = '';
  for (let i = 0; i < N; i++) {
    const letter = target[i];
    const tapCode = phoneMap[letter] || '?';

    slotsHtml += `
      <div class="dash-slot" style="width:${effDashW.toFixed(1)}px;">
        ${isAnswer ? `
          <span class="dash-solved-letter" style="font-family:var(--font-franklin); font-size:${effSolvedSize}px; font-weight:700; color:#2c1810; bottom:7px;">
            ${escapeHtml(letter)}
          </span>
        ` : ''}
        <div class="dash-line" style="width:${effDashW.toFixed(1)}px; height:2px; background:#2c1810;"></div>
        <span class="dash-tap-number" style="font-family:var(--font-roboto); font-size:${effTapSize}px; font-weight:500; color:#2c1810; top:6px; letter-spacing:${effectiveTapLetterSpacing};">
          ${escapeHtml(tapCode)}
        </span>
      </div>
    `;
  }

  const poem = `Use your keypad, nice and neat,<br>the count of taps will spell the beat.<br>Decode the word, it’s just for you,<br>it holds the key to your next clue!`;
  let phoneImgSrc = 'assets/graphics/clue19/clue19_design1.png';
  let graphicX = 8;
  let graphicY = 289;
  let graphicW = 339;

  if (theme === 3) {
    phoneImgSrc = 'assets/graphics/clue19/clue19_design3.png';
    graphicX = 3;
    graphicY = 272;
    graphicW = 342;
  } else if (theme === 2 || theme === 4) {
    phoneImgSrc = 'assets/graphics/clue19/clue19_design2.png';
    graphicX = 7;
    graphicY = 283;
    graphicW = 353;
  }

  return `
    <div class="clue-card-content clue22-wrap" style="padding:0 !important; justify-content:flex-start;">
      <!-- Header Group -->
      <div style="position:absolute; top:54px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 19, poem, theme)}
      </div>

      <!-- Keypad Dashes & Tap Codes Group -->
      <div class="dashes-group" style="top:235px; left:calc(50% + 0px); transform:translateX(-50%);">
        <div class="dashes-container" style="gap:${effDashGap.toFixed(1)}px;">
          ${slotsHtml}
        </div>
      </div>

      <!-- Phone Graphic Group (Calibrated per theme) -->
      <div class="phone-graphic-group" style="top:${graphicY}px; left:calc(50% + ${graphicX}px); transform:translateX(-50%);">
        <img src="${phoneImgSrc}" alt="Phone Keypad Bunnies" class="phone-graphic-img" style="width:${graphicW}px; height:auto; display:block;" draggable="false">
      </div>
    </div>
  `;
}
