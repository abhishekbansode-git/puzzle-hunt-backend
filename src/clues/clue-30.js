/**
 * Puzzle #30: Color Coded
 */
import { renderClueHeader, getClue3Graphics } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 30) {
  const raw = (spot || '').trim().toUpperCase();
  const answerWord = (raw && !raw.startsWith('LOCATION') && !raw.startsWith('ANSWER')) ? raw : 'DINING TABLE';
  const words = answerWord.split(/\s+/);
  const dW = 21;
  const dH = 2;
  const dGap = 3;
  const wGap = 11;
  const dColor = '#1e293b';
  const fSize = 18;

  let answerSlotsHtml = '';
  words.forEach((w, wIdx) => {
    answerSlotsHtml += `<div style="display:inline-flex; align-items:flex-end; gap:${dGap}px; ${wIdx < words.length - 1 ? `margin-right:${wGap}px;` : ''}">`;
    for (let i = 0; i < w.length; i++) {
      const char = w[i];
      answerSlotsHtml += `
        <div style="display:flex; flex-direction:column; align-items:center; width:${dW}px;">
          <span style="font-family:'Franklin Gothic Medium', 'Outfit', sans-serif; font-size:${fSize}px; font-weight:800; line-height:1; height:${fSize + 4}px; color:${isAnswer ? '#16a34a' : 'transparent'}; user-select:none;">${isAnswer ? char : ''}</span>
          <div style="width:${dW}px; height:${dH}px; background:${dColor}; border-radius:${Math.max(1, Math.round(dH / 2))}px; margin-top:2px;"></div>
        </div>
      `;
    }
    answerSlotsHtml += '</div>';
  });

  return `
    <div class="clue-card-content" style="justify-content: flex-start;">
      ${renderClueHeader(clueNum || 30, `Here's your next clue for you<br>to inspect. You may take a<br>moment to sit and reflect.`, themeId)}
      ${getClue3Graphics(themeId)}

      <!-- Clue 3 Mirrored Text -->
      <div class="clue3-mirrored-text-container" style="display:flex; justify-content:center; align-items:center; width:fit-content; max-width:100%; margin:10px auto; transform: translate(0px, -121px); position:relative; z-index:10; flex-shrink:0;">
        <div style="display:inline-block; text-align:center; transform:${isAnswer ? 'none' : 'scaleX(-1)'}; white-space:pre-line; user-select:none; font-family:'Roboto', sans-serif; font-size:24px; line-height:1.6; letter-spacing:0px; word-spacing:0px; font-weight:400; color:#1e293b;">I have four legs.
But I don't have feet.
You sit next to me
When it's time to eat.</div>
      </div>

      <!-- Clue 3 Answer Slots -->
      <div class="clue3-answer-container" style="display:flex; justify-content:center; align-items:center; width:fit-content; max-width:100%; margin:14px auto; transform: translate(0px, -143px); position:relative; z-index:10; flex-shrink:0;">
        <div style="display:flex; align-items:flex-end; justify-content:center; flex-wrap:wrap; user-select:none;">
          ${answerSlotsHtml}
        </div>
      </div>
    </div>
  `;
}
