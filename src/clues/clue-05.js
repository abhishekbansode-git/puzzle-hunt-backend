/**
 * Puzzle #5: Wheel Decoder
 */
import { renderClueHeader, getLetterCount, limitToMaxLetters } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 5) {
  const theme = themeId || 1 || 1;
  const raw = (spot || '').trim().toUpperCase();
  const rawWord = getLetterCount(raw) > 0 ? limitToMaxLetters(raw, 14).trim() : 'FRIDGE';
  const words = rawWord.split(' ');

  const totalLetters = words.reduce((acc, w) => acc + w.length, 0);
  const totalWordSpaces = Math.max(0, words.length - 1);
  const baseDashW = 45;
  const baseGap = 7;
  const estWidth = (totalLetters * baseDashW) + (Math.max(0, totalLetters - words.length) * baseGap) + (totalWordSpaces * 14);
  const maxSlotsWidth = 390;
  const slotScale = estWidth > maxSlotsWidth ? (maxSlotsWidth / estWidth) : 1;

  const slotMargin = Number((3.5 * slotScale).toFixed(2));
  const dashW = Number((45 * slotScale).toFixed(2));
  const dashH = Number((2 * slotScale).toFixed(2));
  const dashMb = Number((5 * slotScale).toFixed(2));
  const numSize = Number((24 * slotScale).toFixed(2));
  const ansSize = Number((24 * slotScale).toFixed(2));
  const ansBottomGap = Number((2 * slotScale).toFixed(2));
  const wordSpaceW = Number((14 * slotScale).toFixed(2));
  const topY = Number((219 + 15.5 * (1 - slotScale)).toFixed(2));

  let slotsHtml = '';
  words.forEach((w, wIdx) => {
    if (wIdx > 0) {
      slotsHtml += `<div style="width: ${wordSpaceW}px;"></div>`;
    }
    for (let i = 0; i < w.length; i++) {
      const ch = w[i];
      const isAlpha = /^[A-Z]$/.test(ch);
      const num = isAlpha ? (ch.charCodeAt(0) - 64) : ch;
      slotsHtml += `
        <div class="clue7-ans-slot" style="margin: 0 ${slotMargin}px;">
          <span class="clue7-ans-letter ${isAnswer ? 'puzzle-ans-highlight' : ''}" style="font-size: ${ansSize}px; bottom: calc(100% + ${ansBottomGap}px); ${isAnswer ? 'display:block;' : 'display:none;'}">${isAnswer ? ch : ''}</span>
          <div class="clue7-ans-dash" style="width: ${dashW}px; height: ${dashH}px; margin-bottom: ${dashMb}px;"></div>
          <span class="clue7-ans-num" style="font-size: ${numSize}px;">${num}</span>
        </div>
      `;
    }
  });

  const size = 330;
  const cx = size / 2;
  const cy = size / 2;
  const borderW = 1;
  const rOut = size / 2 - borderW / 2;
  const ringThickness = 54;
  const rIn = rOut - ringThickness;
  const radialShift = 2;
  const rCenter = (rOut + rIn) / 2 + radialShift;
  const gap = 23;
  const rLetter = rCenter + gap / 2;
  const rNum = rCenter - gap / 2;
  const startAngle = -4;
  const numSectors = 26;
  const step = 360 / numSectors;

  let radialLinesSvg = '';
  let sectorsTextSvg = '';

  for (let i = 0; i < numSectors; i++) {
    const lineAngleDeg = startAngle + i * step - 90;
    const lineAngleRad = lineAngleDeg * Math.PI / 180;
    const x1 = cx + rIn * Math.cos(lineAngleRad);
    const y1 = cy + rIn * Math.sin(lineAngleRad);
    const x2 = cx + rOut * Math.cos(lineAngleRad);
    const y2 = cy + rOut * Math.sin(lineAngleRad);

    radialLinesSvg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#1e293b" stroke-width="${borderW}" />`;

    const midAngleDeg = startAngle + (i + 0.5) * step;
    const midAngleRad = (midAngleDeg - 90) * Math.PI / 180;
    const letter = String.fromCharCode(65 + i);
    const num = i + 1;

    const lx = cx + rLetter * Math.cos(midAngleRad);
    const ly = cy + rLetter * Math.sin(midAngleRad);
    const nx = cx + rNum * Math.cos(midAngleRad);
    const ny = cy + rNum * Math.sin(midAngleRad);

    sectorsTextSvg += `
      <text x="${lx}" y="${ly}" fill="#1e293b" font-family="'Franklin Gothic Medium', 'Outfit', sans-serif" font-size="26px" font-weight="600" text-anchor="middle" dominant-baseline="central" transform="rotate(${midAngleDeg}, ${lx}, ${ly})">${letter}</text>
      <text x="${nx}" y="${ny}" fill="#1e293b" font-family="'Roboto', sans-serif" font-size="21px" font-weight="400" text-anchor="middle" dominant-baseline="central" transform="rotate(${midAngleDeg}, ${nx}, ${ny})">${num}</text>
    `;
  }

  const wheelSvg = `
    <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="display:block; overflow:visible;">
      <path d="
        M ${cx} ${cy - rOut}
        A ${rOut} ${rOut} 0 1 1 ${cx} ${cy + rOut}
        A ${rOut} ${rOut} 0 1 1 ${cx} ${cy - rOut}
        Z
        M ${cx} ${cy - rIn}
        A ${rIn} ${rIn} 0 1 0 ${cx} ${cy + rIn}
        A ${rIn} ${rIn} 0 1 0 ${cx} ${cy - rIn}
        Z
      " fill="#ffffff" />
      <circle cx="${cx}" cy="${cy}" r="${rIn}" fill="#ffffff" />
      <circle cx="${cx}" cy="${cy}" r="${rOut}" fill="none" stroke="#1e293b" stroke-width="${borderW}" />
      <circle cx="${cx}" cy="${cy}" r="${rIn}" fill="none" stroke="#1e293b" stroke-width="${borderW}" />
      ${radialLinesSvg}
      ${sectorsTextSvg}
    </svg>
  `;

  let centerGfxSrc = 'assets/graphics/theme1/4.png';
  let gfxW = 165;
  let gfxX = 0;
  let gfxY = -12;
  let gfxRot = 0;

  if (theme === 2 || theme === 4) {
    centerGfxSrc = 'assets/theme 2/eggs/E15.png';
    gfxW = 112;
    gfxX = 0;
    gfxY = 7;
    gfxRot = 0;
  } else if (theme === 3) {
    centerGfxSrc = 'assets/graphics/theme3/5.png';
    gfxW = 118;
    gfxX = 0;
    gfxY = 1;
    gfxRot = 0;
  }

  return `
    <div class="clue-card-content" style="position: relative; width: 100%; height: 100%;">
      ${renderClueHeader(clueNum || 5, `You are the best!<br> Follow the numbers and <br>you will know where to go next!`, theme)}

      <!-- Answer Slots Section (Auto-scaled for up to 14 letters without pre-transform overflow) -->
      <div class="clue7-answers-wrap" style="transform: translateY(${topY}px);">
        ${slotsHtml}
      </div>

      <!-- Circular Key Wheel Wrap -->
      <div class="clue7-wheel-wrap">
        <div class="clue7-wheel-svg-container">
          ${wheelSvg}
        </div>

        <!-- Center Graphic inside Wheel Opening -->
        <div class="clue7-center-graphic" style="width: ${gfxW}px; transform: translate(calc(-50% + ${gfxX}px), calc(-50% + ${gfxY}px)) rotate(${gfxRot}deg);">
          <img src="${centerGfxSrc}" alt="Clue 7 Graphic">
        </div>
      </div>
    </div>
  `;
}
