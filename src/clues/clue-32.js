/**
 * Puzzle #32: Picture Rebus Puzzle
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 32) {
  const theme = parseInt(themeId) || 1 || 1;
  const textColor = (theme === 2 || theme === 4) ? '#1e293b' : '#3d2314';
  const targetWord = cleanLetters(spot || 'SINK') || 'SINK';
  const targetChars = targetWord.split('');

  const w1Chars = ['S', 'I', 'N', 'G'];
  const w2Chars = ['P', 'I', 'N', 'K'];

  const word1Html = w1Chars.map((ch, idx) => {
    const isBlank = (idx === 0 || idx === 1);
    const subNum = isBlank ? (idx + 1) : null;
    const letterVal = isBlank ? (targetChars[idx] || ch) : ch;
    return `
      <div class="clue10-rebus-slot">
        <div class="clue10-rebus-char-wrap">
          <div class="clue10-rebus-char ${isBlank && isAnswer ? 'answer-revealed' : ''} ${!isBlank ? 'clue10-given-char' : ''}" style="color:${(isBlank && isAnswer) ? '#16a34a' : textColor};">
            ${isBlank ? (isAnswer ? letterVal : '') : ch}
          </div>
        </div>
        <div class="clue10-rebus-underline-wrap">
          ${isBlank ? `<div class="clue10-rebus-underline"></div>` : ``}
        </div>
        ${isBlank ? `<div class="clue10-rebus-sub-number" style="color:${textColor};">${subNum}</div>` : ``}
      </div>
    `;
  }).join('');

  const word2Html = w2Chars.map((ch, idx) => {
    const isBlank = (idx === 2 || idx === 3);
    const subNum = isBlank ? (idx + 1) : null;
    const letterVal = isBlank ? (targetChars[idx] || ch) : ch;
    return `
      <div class="clue10-rebus-slot">
        <div class="clue10-rebus-char-wrap">
          <div class="clue10-rebus-char ${isBlank && isAnswer ? 'answer-revealed' : ''} ${!isBlank ? 'clue10-given-char' : ''}" style="color:${(isBlank && isAnswer) ? '#16a34a' : textColor};">
            ${isBlank ? (isAnswer ? letterVal : '') : ch}
          </div>
        </div>
        <div class="clue10-rebus-underline-wrap">
          ${isBlank ? `<div class="clue10-rebus-underline"></div>` : ``}
        </div>
        ${isBlank ? `<div class="clue10-rebus-sub-number" style="color:${textColor};">${subNum}</div>` : ``}
      </div>
    `;
  }).join('');

  const finalAnsHtml = targetChars.map((ch, idx) => {
    return `
      <div class="clue10-rebus-slot">
        <div class="clue10-rebus-char-wrap">
          <div class="clue10-rebus-char ${isAnswer ? 'answer-revealed' : ''}" style="color:${isAnswer ? '#16a34a' : textColor}; font-weight:800;">
            ${isAnswer ? ch : ''}
          </div>
        </div>
        <div class="clue10-rebus-underline-wrap">
          <div class="clue10-rebus-underline"></div>
        </div>
        <div class="clue10-rebus-sub-number" style="color:${textColor};">${idx + 1}</div>
      </div>
    `;
  }).join('');

  const clue32Design = (theme === 3) ? 'design3' : ((theme === 2 || theme === 4) ? 'design2' : 'design1');
  const pic1Style = (theme === 1)
    ? 'left: 80px; top: 183px; width: 139px;'
    : 'left: 62px; top: 183px; width: 167px;';

  return `
    <div class="clue-card-content" style="position:relative; width:100%; height:100%; padding:0; display:block;">
      <!-- Header Group -->
      <div style="position:absolute; top:62.4px; left:0; width:100%;">
        ${renderClueHeader(clueNum || 32, `You're moving too fast<br>solve this picture puzzle<br>and have a blast!`, theme)}
      </div>

      <!-- Picture 1 (Singing Bunny) -->
      <div class="clue10-pic1-wrap" style="${pic1Style}">
        <img src="assets/graphics/clue32/${clue32Design}.png" alt="Singing Bunny" draggable="false">
      </div>

      <!-- Word 1 Letters Row (SING) -->
      <div class="clue10-word1-row">
        ${word1Html}
      </div>

      <!-- Picture 2 (Pink Block) -->
      <div class="clue10-pic2-wrap">
        <div class="clue10-pic2-color-box"></div>
      </div>

      <!-- Word 2 Letters Row (PINK) -->
      <div class="clue10-word2-row">
        ${word2Html}
      </div>

      <!-- Final Answer Row (SINK) -->
      <div class="clue10-final-ans-row">
        ${finalAnsHtml}
      </div>
    </div>
  `;
}
