/**
 * Puzzle #16: Strip Puzzle
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

export function renderClue(spot, isAnswer, themeId, clueNum = 16) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER'))
    ? cleaned.slice(0, 6)
    : 'PILLOW';
  const word = (target || 'PILLOW').toUpperCase().slice(0, 6);

  const poem = `Cut out pieces, fit them in place,<br>solve the puzzle to continue the race!`;

  const puzzleSize = 321;
  const solvedX = 0;
  const solvedY = 237;
  const count = 10;
  const dashWidth = 1.4;
  const dashLength = 5.5;
  const dashGap = 3.5;
  const dashColor = '#1a2e2b';
  const stripScale = 0.76;
  const fontSize = 316;
  const spacing = 12;
  const offX = -1;
  const offY = 0;
  let fontColor, imagePath;
  if (theme === 1 || theme === 3) {
    fontColor = 'rgb(206, 138, 109)';
    imagePath = 'assets/graphics/clue16/clue16_design1.png';
  } else if (theme === 2) {
    fontColor = 'rgb(88, 88, 88)';
    imagePath = 'assets/graphics/clue16/clue16_design2.png';
  } else {
    fontColor = '#66b8ae';
    imagePath = 'assets/graphics/clue16/clue16_design4.png';
  }

  const strips = [
    { id: 1, slice: 2, cx: 174, cy: 209, angle: 73 },
    { id: 2, slice: 7, cx: 300, cy: 250, angle: 93 },
    { id: 3, slice: 0, cx: 76,  cy: 395, angle: 10 },
    { id: 4, slice: 3, cx: 233, cy: 295, angle: 85 },
    { id: 5, slice: 6, cx: 312, cy: 333, angle: 84.5 },
    { id: 6, slice: 4, cx: 242, cy: 386, angle: 77 },
    { id: 7, slice: 5, cx: 238, cy: 450, angle: 88 },
    { id: 8, slice: 8, cx: 326, cy: 507, angle: 103 },
    { id: 9, slice: 1, cx: 176, cy: 538, angle: 91 },
    { id: 10, slice: 9, cx: 284, cy: 581, angle: 79 }
  ];

  const generateSvgArt = (prefix) => {
    const clipId = `puzzle_box_clip_${prefix}`;
    return `
      <defs>
        <clipPath id="${clipId}">
          <rect x="0" y="0" width="1000" height="1000" />
        </clipPath>
      </defs>
      <g clip-path="url(#${clipId})">
        <rect x="0" y="0" width="1000" height="1000" fill="#ffffff" />
        <image href="${imagePath}" x="0" y="0" width="1000" height="1000" preserveAspectRatio="none" />
        <text x="${500 + offX}" y="${500 + offY}"
              font-family="'Candy Christmas', cursive, sans-serif"
              font-size="${fontSize}px"
              letter-spacing="${spacing}px"
              text-anchor="middle"
              dominant-baseline="central"
              fill="${fontColor}">
          ${escapeHtml(word)}
        </text>
      </g>
    `;
  };

  let puzzleContentHtml = '';

  if (isAnswer) {
    const solvedCenterX = 240 + solvedX;
    const solvedStartX = solvedCenterX - (puzzleSize / 2);
    const solvedStartY = solvedY;

    const svgScale = 1000 / puzzleSize;
    const lineStrokeW = (dashWidth * svgScale).toFixed(2);
    const svgDashLength = (dashLength * svgScale).toFixed(2);
    const svgDashGap = (dashGap * svgScale).toFixed(2);
    const dashArrayStr = `${svgDashLength},${svgDashGap}`;

    let dividingLines = '';
    const sliceW = 1000 / count;
    for (let k = 1; k < count; k++) {
      const lx = (k * sliceW).toFixed(2);
      dividingLines += `<line x1="${lx}" y1="0" x2="${lx}" y2="1000" stroke="${dashColor}" stroke-width="${lineStrokeW}" stroke-dasharray="${dashArrayStr}" stroke-linecap="butt" />`;
    }

    const halfStroke = (lineStrokeW / 2).toFixed(2);
    const boxDim = (1000 - lineStrokeW).toFixed(2);
    const outerBoxSvg = `<rect x="${halfStroke}" y="${halfStroke}" width="${boxDim}" height="${boxDim}" fill="none" stroke="${dashColor}" stroke-width="${lineStrokeW}" stroke-dasharray="${dashArrayStr}" stroke-linecap="butt" />`;

    puzzleContentHtml = `
      <div class="solved-puzzle-box" style="width: ${puzzleSize.toFixed(2)}px; height: ${puzzleSize.toFixed(2)}px; left: ${solvedStartX.toFixed(2)}px; top: ${solvedStartY.toFixed(2)}px;">
        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${puzzleSize.toFixed(2)}" height="${puzzleSize.toFixed(2)}" viewBox="0 0 1000 1000" preserveAspectRatio="none" style="display:block; width:100%; height:100%;">
          ${generateSvgArt('solved')}
          ${dividingLines}
          ${outerBoxSvg}
        </svg>
      </div>
    `;
  } else {
    const baseSliceW = puzzleSize / count;
    const stripW = baseSliceW * stripScale;
    const stripH = puzzleSize * stripScale;
    const sliceW = 1000 / count;

    const halfW = (dashWidth / 2).toFixed(2);
    const rectW = (stripW - dashWidth).toFixed(2);
    const rectH = (stripH - dashWidth).toFixed(2);

    let stripsHtml = '';
    strips.forEach((s, idx) => {
      const sliceIdx = s.slice !== undefined ? s.slice : idx;
      const sliceX = sliceIdx * sliceW;

      stripsHtml += `
        <div class="puzzle-strip" style="width: ${stripW.toFixed(2)}px; height: ${stripH.toFixed(2)}px; left: ${s.cx}px; top: ${s.cy}px; transform: translate(-50%, -50%) rotate(${s.angle}deg);">
          <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${stripW.toFixed(2)}" height="${stripH.toFixed(2)}" viewBox="${sliceX.toFixed(2)} 0 ${sliceW.toFixed(2)} 1000" preserveAspectRatio="none" style="display:block; width:100%; height:100%; overflow:hidden;">
            ${generateSvgArt(`strip_${idx}`)}
          </svg>
          <svg width="${stripW.toFixed(2)}" height="${stripH.toFixed(2)}" viewBox="0 0 ${stripW.toFixed(2)} ${stripH.toFixed(2)}" style="position:absolute; inset:0; pointer-events:none; overflow:visible;">
            <rect x="${halfW}" y="${halfW}" width="${rectW}" height="${rectH}" fill="none" stroke="${dashColor}" stroke-width="${dashWidth}" stroke-dasharray="${dashLength},${dashGap}" stroke-linecap="butt" />
          </svg>
        </div>
      `;
    });

    puzzleContentHtml = `
      <div class="strips-container">
        ${stripsHtml}
      </div>
    `;
  }

  return `
    <div class="clue-card-content clue16-wrap">
      ${renderClueHeader(clueNum || 16, poem, theme)}
      ${puzzleContentHtml}
    </div>
  `;
}
