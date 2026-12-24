/**
 * Intro & Cover Card Renderers:
 * - Page 1: Hiding Order host checklist card
 * - Page 2: Happy Easter intro poem card
 */
import { escapeHtml } from '../helpers.js';

export function renderHidingOrderCardInnerHtml(activeClues, themeId = 1) {
  const list = Array.isArray(activeClues) && activeClues.length > 0 ? activeClues : [];
  const count = list.length > 0 ? list.length : 12;
  const isTwoCol = count > 12;
  const isCompact = count > 24;
  const theme = parseInt(themeId, 10) || 1;
  // Design 2 has large eggs down both sides, so its text needs wider margins.
  const hasEggSides = theme === 2;
  const textLeft = hasEggSides ? 56 : 40;
  const textWidth = 480 - textLeft * 2;
  const introFontSize = hasEggSides ? 15 : 16;
  const listTop = isCompact ? (hasEggSides ? 234 : 222) : (isTwoCol && !hasEggSides ? 228 : 236);
  const listFontSize = isCompact ? 13 : (isTwoCol ? 14 : 14.5);
  const listLineHeight = isCompact ? 1.2 : 1.25;
  const rowGap = isCompact ? 4.5 : (isTwoCol ? 9 : 9);
  const colGap = hasEggSides ? 10 : (isCompact ? 16 : 20);
  const giftMarginTop = 0;
  const titleWeight = 400;

  const firstLead = (list[0] && list[0].location && list[0].location.trim()) ? list[0].location.trim() : 'television';
  const giftLead = (list[count - 1] && list[count - 1].location && list[count - 1].location.trim()) ? list[count - 1].location.trim() : 'cupboard';
  const clueWeight = 450;

  let listHtml = '';
  if (!isTwoCol) {
    listHtml = `<div style="display:flex; flex-direction:column; gap:${rowGap}px;">`;
    listHtml += `
      <div style="display:flex; align-items:baseline; white-space:nowrap; line-height:${listLineHeight};">
        <span style="font-weight:${clueWeight}; margin-right:4px;">CLUE 1-</span>
        <span style="font-weight:${clueWeight};">Give with Letter</span>
      </div>
    `;
    for (let i = 2; i <= count; i++) {
      const loc = (list[i - 2] && list[i - 2].location && list[i - 2].location.trim()) ? list[i - 2].location.trim() : `Location ${i}`;
      listHtml += `
        <div style="display:flex; align-items:baseline; white-space:nowrap; line-height:${listLineHeight};">
          <span style="font-weight:${clueWeight}; margin-right:4px;">CLUE ${i}-</span>
          <span style="font-weight:${clueWeight};">${escapeHtml(loc)}</span>
        </div>
      `;
    }
    listHtml += `
      <div style="display:flex; align-items:baseline; white-space:nowrap; line-height:${listLineHeight}; margin-top:${giftMarginTop}px;">
        <span style="font-weight:${clueWeight}; margin-right:4px;">GIFT LOCATION-</span>
        <span style="font-weight:${clueWeight};">${escapeHtml(giftLead)}</span>
      </div>
    `;
    listHtml += `</div>`;
  } else {
    const half = Math.ceil((count + 1) / 2);
    listHtml = `<div style="display:grid; grid-template-columns:minmax(0, 1fr) minmax(0, 1fr); column-gap:${colGap}px; width:100%; align-items:start;">`;
    // Col 1
    listHtml += `<div style="display:flex; flex-direction:column; gap:${rowGap}px; min-width:0;">`;
    listHtml += `
      <div style="display:flex; align-items:baseline; line-height:${listLineHeight}; min-width:0;">
        <span style="font-weight:${clueWeight}; margin-right:4px; white-space:nowrap;">CLUE 1-</span>
        <span style="font-weight:${clueWeight};">Give with Letter</span>
      </div>
    `;
    for (let i = 2; i <= half; i++) {
      const loc = (list[i - 2] && list[i - 2].location && list[i - 2].location.trim()) ? list[i - 2].location.trim() : `Location ${i}`;
      listHtml += `
        <div style="display:flex; align-items:baseline; line-height:${listLineHeight}; min-width:0;">
          <span style="font-weight:${clueWeight}; margin-right:4px; white-space:nowrap;">CLUE ${i}-</span>
          <span style="font-weight:${clueWeight};">${escapeHtml(loc)}</span>
        </div>
      `;
    }
    listHtml += `</div>`;

    // Col 2
    listHtml += `<div style="display:flex; flex-direction:column; gap:${rowGap}px; min-width:0;">`;
    for (let i = half + 1; i <= count; i++) {
      const loc = (list[i - 2] && list[i - 2].location && list[i - 2].location.trim()) ? list[i - 2].location.trim() : `Location ${i}`;
      listHtml += `
        <div style="display:flex; align-items:baseline; line-height:${listLineHeight}; min-width:0;">
          <span style="font-weight:${clueWeight}; margin-right:4px; white-space:nowrap;">CLUE ${i}-</span>
          <span style="font-weight:${clueWeight};">${escapeHtml(loc)}</span>
        </div>
      `;
    }
    listHtml += `
      <div style="display:flex; align-items:baseline; line-height:${listLineHeight}; margin-top:${giftMarginTop}px; min-width:0;">
        <span style="font-weight:${clueWeight}; margin-right:4px; white-space:nowrap;">GIFT LOCATION-</span>
        <span style="font-weight:${clueWeight};">${escapeHtml(giftLead)}</span>
      </div>
    `;
    listHtml += `</div></div>`;
  }

  let cornerGfxHtml = '';
  if (theme === 1) {
    cornerGfxHtml = `
      <!-- Bottom Corner Graphics (Design 1) -->
      <div style="position:absolute; inset:0; pointer-events:none; z-index:5; overflow:hidden;">
        <div style="position:absolute; left:5px; bottom:14px; width:96px; transform:rotate(6deg); transform-origin:bottom center;">
          <img src="assets/graphics/theme1/3.png" alt="Left Graphic" style="width:100%; height:auto; display:block;">
        </div>
        <div style="position:absolute; right:5px; bottom:14px; width:62px; transform:rotate(-6deg); transform-origin:bottom center;">
          <img src="assets/graphics/theme1/5.png" alt="Right Graphic" style="width:100%; height:auto; display:block;">
        </div>
      </div>
    `;
  } else if (theme === 3) {
    cornerGfxHtml = `
      <!-- Bottom Corner Graphics (Design 3) -->
      <div style="position:absolute; inset:0; pointer-events:none; z-index:5; overflow:hidden;">
        <div style="position:absolute; left:6px; bottom:8px; width:80px; transform:rotate(-1deg); transform-origin:bottom left;">
          <img src="assets/graphics/theme3/1.png" alt="Left Behind Graphic" style="position:absolute; left:11.34%; bottom:22.43%; width:67.01%; height:auto; z-index:1; display:block;">
          <img src="assets/graphics/theme3/13.png" alt="Left Graphic" style="position:relative; width:100%; height:auto; z-index:2; display:block;">
        </div>
        <div style="position:absolute; right:5px; bottom:12px; width:82px; transform:rotate(-3deg) scaleX(-1); transform-origin:bottom center;">
          <img src="assets/graphics/theme3/16.png" alt="Right Graphic" style="width:100%; height:auto; display:block;">
        </div>
      </div>
    `;
  }

  return `
    <div style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none; font-family:var(--font-franklin);">
      <!-- Title -->
      <div style="position:absolute; top:53px; left:0; width:100%; text-align:center; font-family:var(--font-baskerville); font-size:37px; font-weight:${titleWeight}; letter-spacing:1.5px; color:#2c1810; line-height:1.1; text-transform:uppercase; z-index:10;">
        HIDING ORDER!
      </div>

      <!-- Instructions -->
      <div style="position:absolute; top:122px; left:${textLeft}px; width:${textWidth}px; font-family:var(--font-roboto); font-size:${introFontSize}px; font-weight:400; line-height:1.4; color:#2c1810; text-align:left; z-index:10;">
        Give CLUE 1 with the letter. Hide the remaining clues in the locations listed below. (CLUE 1's answer will lead them to the ${escapeHtml(firstLead.toLowerCase())}, etc.) Clue ${count} will lead them to the ${escapeHtml(giftLead.toLowerCase())} and the gift.
      </div>

      <!-- Clue List -->
      <div style="position:absolute; top:${listTop}px; left:${textLeft}px; width:${textWidth}px; display:flex; justify-content:center; font-family:var(--font-franklin); font-size:${listFontSize}px; color:#2c1810; z-index:10;">
        ${listHtml}
      </div>

      ${cornerGfxHtml}
    </div>
  `;
}

export function renderHappyEasterCardInnerHtml(themeId = 1) {
  const theme = parseInt(themeId, 10) || 1;
  const isBaskervilleTheme = (theme === 2 || theme === 4);
  const titleWeight = isBaskervilleTheme ? 400 : 700;

  let titleSpans = "";
  if (isBaskervilleTheme) {
    titleSpans = `<span style="color:#2c1810; display:inline-block;">Happy Easter!</span>`;
  } else {
    const letterColors = [
      "#74bf92", // H - green
      "#d864a0", // a - pink
      "#8e73b1", // p - purple
      "#ea9e38", // p - yellow
      "#6c96a7", // y
      "transparent", // space
      "#74bf92", // E - green
      "#d864a0", // a - pink
      "#8e73b1", // s - purple
      "#6c96a7", // t
      "#ea9e38", // e - yellow
      "#74bf92", // r - green
      "#d864a0"  // ! - pink
    ];

    const titleChars = Array.from("Happy Easter!");
    titleChars.forEach((ch, idx) => {
      if (ch === " ") {
        titleSpans += `<span style="display:inline-block; width:0.35em;">&nbsp;</span>`;
      } else {
        const col = letterColors[idx % letterColors.length] || "#7c3aed";
        titleSpans += `<span style="color:${col}; display:inline-block;">${ch}</span>`;
      }
    });
  }

  let cornerGfxHtml = '';
  if (theme === 1) {
    cornerGfxHtml = `
      <!-- Bottom Corner Graphics (Design 1) -->
      <div style="position:absolute; inset:0; pointer-events:none; z-index:15; overflow:hidden;">
        <div style="position:absolute; left:-6px; bottom:1px; width:86px; transform:rotate(13deg); transform-origin:bottom left;">
          <img src="assets/graphics/theme1/9.png" alt="Left Graphic" style="width:100%; height:auto; display:block;">
        </div>
        <div style="position:absolute; right:-10px; bottom:3px; width:96px; transform:rotate(0deg); transform-origin:bottom right;">
          <img src="assets/graphics/theme1/21.png" alt="Right Graphic" style="width:100%; height:auto; display:block;">
        </div>
      </div>
    `;
  } else if (theme === 3) {
    cornerGfxHtml = `
      <!-- Bottom Corner Graphics (Design 3) -->
      <div style="position:absolute; inset:0; pointer-events:none; z-index:15; overflow:hidden;">
        <div style="position:absolute; left:6px; bottom:5px; width:85px; transform:rotate(0deg); transform-origin:bottom left;">
          <img src="assets/graphics/theme3/11.png" alt="Left Graphic" style="width:100%; height:auto; display:block;">
        </div>
        <div style="position:absolute; right:10px; bottom:6px; width:71px; transform:rotate(0deg); transform-origin:bottom right;">
          <img src="assets/graphics/theme3/2.png" alt="Right Graphic" style="width:100%; height:auto; display:block;">
        </div>
      </div>
    `;
  }

  let butterflyHtml = '';
  if (theme === 1) {
    butterflyHtml = `
      <!-- Butterflies (Design 1) -->
      <div style="position:absolute; inset:0; pointer-events:none; z-index:20;">
        <img src="assets/graphics/happyeaster/design1/butterfly1.png" alt="Butterfly 1" style="position:absolute; left:56px; top:218px; width:26px; height:auto; display:block;">
        <img src="assets/graphics/happyeaster/design1/butterfly2.png" alt="Butterfly 2" style="position:absolute; left:387px; top:340px; width:26px; height:auto; display:block;">
      </div>
    `;
  } else if (theme === 3) {
    butterflyHtml = `
      <!-- Butterflies (Design 3) -->
      <div style="position:absolute; inset:0; pointer-events:none; z-index:20;">
        <img src="assets/graphics/happyeaster/design3/butterfly1.png" alt="Butterfly 1" style="position:absolute; left:55px; top:223px; width:32px; height:auto; display:block;">
        <img src="assets/graphics/happyeaster/design3/butterfly2.png" alt="Butterfly 2" style="position:absolute; left:403px; top:340px; width:32px; height:auto; display:block;">
      </div>
    `;
  }

  return `
    <div style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
      <!-- Title -->
      <div style="position:absolute; top:49px; left:0; width:100%; text-align:center; font-family:var(--font-baskerville); font-size:43px; font-weight:${titleWeight}; letter-spacing:2.5px; line-height:1.1;">
        ${titleSpans}
      </div>

      <!-- Poem Body -->
      <div style="position:absolute; top:118px; left:40px; width:400px; font-family:var(--font-roboto); font-size:22px; font-weight:500; line-height:1.5; color:#4a4542; text-align:center; display:flex; flex-direction:column; gap:6px;">
        <div style="white-space:pre-line;">I am the Easter Bunny.
I've been hopping all around.
Hiding Easter goodies, just
waiting to be found.</div>

        <div style="white-space:pre-line;">Some are easy, some are hard.
They are hidden all around
your house.</div>

        <div style="white-space:pre-line;">Look up and look down below.
Where they lie, you do not know.
Until you have found every one,
keep on searching till you're done.
I hope you find this poem funny.
From your friend</div>
      </div>

      <!-- Signature Block -->
      <div style="position:absolute; top:592px; left:0; width:100%; text-align:center;">
        <div style="font-family:'Great Vibes', cursive; font-size:27px; font-weight:400; color:#2c1810; line-height:1.1; letter-spacing:0.5px;">
          The Easter Bunny
        </div>
      </div>

      ${cornerGfxHtml}
      ${butterflyHtml}
    </div>
  `;
}

