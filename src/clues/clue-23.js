/**
 * Puzzle #23: Lock and Key Cipher
 */
import { cleanLetters, renderClueHeader } from '../helpers.js';

const LockAndKeyCipher = {
  KEY_DATA: [
    { id: 1, img: "assets/graphics/clue23/design1/Key 1.png", number: 2,  stemX: 72,   stemY: 19,   offsetX: 0,    offsetY: 0 },
    { id: 2, img: "assets/graphics/clue23/design1/Key 2.png", number: 12, stemX: 49,   stemY: 32,   offsetX: 2,    offsetY: 0 },
    { id: 3, img: "assets/graphics/clue23/design1/Key 3.png", number: 8,  stemX: 24.9, stemY: 22.5, offsetX: 12.5, offsetY: 0 },
    { id: 4, img: "assets/graphics/clue23/design1/Key 4.png", number: 9,  stemX: 47,   stemY: 23.5, offsetX: -21,  offsetY: 0 },
    { id: 5, img: "assets/graphics/clue23/design1/Key 5.png", number: 7,  stemX: 52,   stemY: 31,   offsetX: -20,  offsetY: 0 }
  ],

  DEFAULT_DECODER_DATA: [
    { num: 9,  letter: 'O' },
    { num: 12, letter: 'C' },
    { num: 4,  letter: 'J' },
    { num: 7,  letter: 'C' },
    { num: 8,  letter: 'H' },
    { num: 2,  letter: 'U' },
    { num: 1,  letter: 'G' },
    { num: 5,  letter: 'S' },
    { num: 20, letter: 'K' },
    { num: 6,  letter: 'N' }
  ],

  computeDecoderData(targetWord) {
    const clean = (targetWord || 'COUCH').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5) || 'COUCH';
    if (clean === 'COUCH') {
      return [...this.DEFAULT_DECODER_DATA];
    }

    const keyNumbers = [12, 9, 2, 7, 8];
    const wordLetters = clean.split('');

    const mapping = {};
    for (let i = 0; i < wordLetters.length; i++) {
      mapping[keyNumbers[i]] = wordLetters[i];
    }

    return this.DEFAULT_DECODER_DATA.map(col => {
      if (mapping.hasOwnProperty(col.num)) {
        return { num: col.num, letter: mapping[col.num] };
      }
      return { ...col };
    });
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 23) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 5) : 'COUCH';
  const word = (target || 'COUCH').toUpperCase();
  const letters = word.split('');
  const count = Math.min(5, Math.max(1, letters.length));

  const lockSize = 89;
  const lockGap = 18;
  const lockWidth = Math.round(lockSize * 0.7483 * 10) / 10; // ~66.6px
  const designFolder = (theme === 2 || theme === 4) ? 'design2' : 'design1';
  let locksHtml = '';
  for (let i = 1; i <= count; i++) {
    locksHtml += `
      <div class="clue26-lock-item" style="width: ${lockWidth}px; height: ${lockSize}px; margin: 0 ${lockGap / 2}px;">
        <img class="clue26-lock-img" src="assets/graphics/clue23/${designFolder}/Lock ${i}.png" alt="Lock ${i}">
      </div>
    `;
  }

  const dashW = 34;
  const dashH = 1.5;
  let dashesHtml = '';
  for (let i = 0; i < count; i++) {
    const letter = letters[i] || '';
    const solvedHtml = isAnswer
      ? `<div class="clue26-slot-solved-letter" style="bottom: 6px; font-size: 22px; font-weight: 700;">${letter}</div>`
      : '';
    dashesHtml += `
      <div class="clue26-dash-slot-wrapper" style="width: ${lockWidth}px; margin: 0 ${lockGap / 2}px;">
        <div class="clue26-dash-slot" style="width: ${dashW}px;">
          ${solvedHtml}
          <div class="clue26-dash-line" style="height: ${dashH}px;"></div>
        </div>
      </div>
    `;
  }

  const LOCK_TO_KEY_ID = [2, 4, 1, 5, 3];
  const activeKeyIds = LOCK_TO_KEY_ID.slice(0, count);
  const activeKeys = LockAndKeyCipher.KEY_DATA.filter(k => activeKeyIds.includes(k.id));

  let keysHtml = '';
  for (let i = 0; i < activeKeys.length; i++) {
    const k = activeKeys[i];
    const keyImg = `assets/graphics/clue23/${designFolder}/Key ${k.id}.png`;
    const stemX = (k.id === 3) ? 55 : ((k.id === 1) ? 50 : k.stemX);
    const stemY = (k.id === 3) ? 22 : ((k.id === 1) ? 19 : k.stemY);
    keysHtml += `
      <div class="clue26-key-item" style="width: ${lockWidth}px; height: 183px; margin: 0 ${lockGap / 2}px;">
        <img class="clue26-key-img" src="${keyImg}" alt="Key ${k.id}">
        <div class="clue26-key-number-badge" style="left: ${stemX}%; top: ${stemY}%; font-size: 16px;">
          ${k.number}
        </div>
      </div>
    `;
  }

  const decoderData = LockAndKeyCipher.computeDecoderData(word);
  const bWidth = 2;
  const bColor = (theme === 2 || theme === 4) ? 'rgb(137, 112, 101)' : '#a84b1d';
  const innerCornerR = 14;

  const numRow = decoderData.map((col, idx) => {
    const isLast = idx === decoderData.length - 1;
    const isFirst = idx === 0;
    const borderRight = isLast ? 'none' : `${bWidth}px solid ${bColor}`;
    const cornerStyle = isFirst
      ? `border-top-left-radius: ${innerCornerR}px;`
      : (isLast ? `border-top-right-radius: ${innerCornerR}px;` : '');
    return `
      <th style="height: 35.5px; font-size: 23px; font-weight: 700; width: 10%; border-right: ${borderRight}; border-bottom: ${bWidth}px solid ${bColor}; color: ${bColor}; font-family: var(--font-roboto); ${cornerStyle}">${col.num}</th>
    `;
  }).join('');

  const letterRow = decoderData.map((col, idx) => {
    const isLast = idx === decoderData.length - 1;
    const isFirst = idx === 0;
    const borderRight = isLast ? 'none' : `${bWidth}px solid ${bColor}`;
    const cornerStyle = isFirst
      ? `border-bottom-left-radius: ${innerCornerR}px;`
      : (isLast ? `border-bottom-right-radius: ${innerCornerR}px;` : '');
    return `
      <td style="height: 35.5px; font-size: 23px; font-weight: 600; width: 10%; border-right: ${borderRight}; border-bottom: none; color: ${bColor}; font-family: var(--font-baskerville); ${cornerStyle}">${col.letter}</td>
    `;
  }).join('');

  const riddle = "Find the lock the key belongs to.<br>That's where the next clue waits for you.";

  return `
    <div class="clue-card-content clue26-wrap">
      <!-- Header Group -->
      <div style="position:absolute; top:62.4px; left:0; width:100%; text-align:center; z-index:15;">
        ${renderClueHeader(clueNum || 23, riddle, theme)}
      </div>

      <!-- Locks Row at Y: 188px -->
      <div class="clue26-locks-group">
        <div class="clue26-locks-row">
          ${locksHtml}
        </div>
      </div>

      <!-- Dashes Row at Y: 311px -->
      <div class="clue26-dashes-group">
        <div class="clue26-dashes-row">
          ${dashesHtml}
        </div>
      </div>

      <!-- Keys Row at Y: 345px -->
      <div class="clue26-keys-group" style="left: calc(50% - 1px);">
        <div class="clue26-keys-row">
          ${keysHtml}
        </div>
      </div>

      <!-- Decoder Table at Y: 555px -->
      <div class="clue26-decoder-table-group">
        <table class="clue26-decoder-table" style="border: ${bWidth}px solid ${bColor};">
          <thead><tr>${numRow}</tr></thead>
          <tbody><tr>${letterRow}</tr></tbody>
        </table>
      </div>
    </div>
  `;
}
