/**
 * Puzzle #15: Clock Cipher
 */
import { escapeHtml, cleanLetters, renderClueHeader } from '../helpers.js';

const ClockCipher = {
  tableData: {
    block1: {
      numbers: ["8", "2", "9", "4", "5", "11"],
      letters: ["T", "R", "C", "O", "L", "N"]
    },
    block2: {
      numbers: ["12", "7", "10", "6", "3", "8"],
      letters: ["H", "A", "M", "B", "I", "R"]
    }
  },

  sinkTableData: {
    block1: {
      numbers: ["8", "2", "9", "4", "5", "7"],
      letters: ["T", "R", "S", "O", "L", "N"]
    },
    block2: {
      numbers: ["12", "1", "10", "6", "3", "8"],
      letters: ["I", "A", "M", "B", "K", "R"]
    }
  },

  sinkHours: { 'S': 9, 'I': 12, 'N': 7, 'K': 3 },
  chairHours: { 'C': 9, 'H': 12, 'A': 7, 'I': 3, 'R': 8 },

  cipherLetterToHour: {
    'C': 9,
    'H': 12,
    'A': 7,
    'I': 3,
    'R': 8,
    'S': 9,
    'N': 7,
    'K': 3,
    'T': 8,
    'O': 4,
    'L': 5,
    'M': 10,
    'B': 6
  },

  hourToClockImg: { 9: 1, 12: 2, 7: 3, 3: 4, 8: 5 },

  getHourForLetter(letter, word) {
    if (!letter) return 9;
    const res = this.getTableForWord(word);
    const upper = letter.toUpperCase();
    return (res && res.letterToHour && res.letterToHour[upper]) || 9;
  },

  getTableForWord(word) {
    const clean = (word || 'CHAIR').toUpperCase().slice(0, 5);
    if (clean === 'SINK') {
      return {
        tableData: this.sinkTableData,
        letterToHour: { 'S': 9, 'I': 12, 'N': 7, 'K': 3 }
      };
    }
    if (clean === 'CHAIR') {
      return {
        tableData: this.tableData,
        letterToHour: { 'C': 9, 'H': 12, 'A': 7, 'I': 3, 'R': 8 }
      };
    }

    const clockHours = [9, 12, 7, 3, 8];
    const uniqueChars = [];
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (!uniqueChars.includes(ch)) {
        uniqueChars.push(ch);
      }
    }

    const letterToHour = {};
    const hourToLetter = {};
    for (let i = 0; i < uniqueChars.length; i++) {
      const hr = clockHours[i];
      const ch = uniqueChars[i];
      letterToHour[ch] = hr;
      hourToLetter[hr] = ch;
    }

    const b1Nums = ["8", "2", "9", "4", "5", "11"];
    const b2Nums = ["12", "7", "10", "6", "3", "1"];

    const decoyPool = ['B', 'C', 'F', 'G', 'J', 'K', 'L', 'M', 'P', 'Q', 'U', 'V', 'W', 'X', 'Y', 'Z'];
    const availableDecoys = decoyPool.filter(ch => !uniqueChars.includes(ch));
    let decoyIdx = 0;

    const b1Lets = [];
    for (let i = 0; i < b1Nums.length; i++) {
      const num = parseInt(b1Nums[i], 10);
      if (hourToLetter[num] !== undefined) {
        b1Lets.push(hourToLetter[num]);
      } else {
        b1Lets.push(availableDecoys[decoyIdx % availableDecoys.length]);
        decoyIdx++;
      }
    }

    const b2Lets = [];
    for (let i = 0; i < b2Nums.length; i++) {
      const num = parseInt(b2Nums[i], 10);
      if (hourToLetter[num] !== undefined) {
        b2Lets.push(hourToLetter[num]);
      } else {
        b2Lets.push(availableDecoys[decoyIdx % availableDecoys.length]);
        decoyIdx++;
      }
    }

    return {
      tableData: {
        block1: { numbers: b1Nums, letters: b1Lets },
        block2: { numbers: b2Nums, letters: b2Lets }
      },
      letterToHour: letterToHour
    };
  },

  generateClockSvg(hour, dialRadius = 25.5, numRadius = 20.5, numSize = 5.5, minLen = 20, hourLen = 14.5, pinR = 1.8, dialXPct = 47, dialYPct = 56.5) {
    const size = (dialRadius + 4) * 2;
    const cx = size / 2.0;
    const cy = size / 2.0;

    let numsSvg = '';
    for (let h = 1; h <= 12; h++) {
      const angleRad = (h * 30 - 90) * (Math.PI / 180.0);
      const nx = cx + numRadius * Math.cos(angleRad);
      const ny = cy + numRadius * Math.sin(angleRad);
      numsSvg += `<text x="${nx.toFixed(2)}" y="${ny.toFixed(2)}" class="clock-num" font-size="${numSize}" font-weight="300" text-anchor="middle" dominant-baseline="central" fill="#2b221b">${h}</text>`;
    }

    const minHandPath = `
      M ${(cx - 1.2).toFixed(2)} ${cy}
      L ${(cx - 1.0).toFixed(2)} ${(cy - minLen * 0.25).toFixed(2)}
      C ${(cx - 3.8).toFixed(2)} ${(cy - minLen * 0.42).toFixed(2)}, ${(cx - 3.8).toFixed(2)} ${(cy - minLen * 0.68).toFixed(2)}, ${cx.toFixed(2)} ${(cy - minLen * 0.8).toFixed(2)}
      L ${(cx + 1.8).toFixed(2)} ${(cy - minLen * 0.88).toFixed(2)}
      L ${cx.toFixed(2)} ${(cy - minLen).toFixed(2)}
      L ${(cx - 1.8).toFixed(2)} ${(cy - minLen * 0.88).toFixed(2)}
      L ${cx.toFixed(2)} ${(cy - minLen * 0.8).toFixed(2)}
      C ${(cx + 3.8).toFixed(2)} ${(cy - minLen * 0.68).toFixed(2)}, ${(cx + 3.8).toFixed(2)} ${(cy - minLen * 0.42).toFixed(2)}, ${(cx + 1.0).toFixed(2)} ${(cy - minLen * 0.25).toFixed(2)}
      L ${(cx + 1.2).toFixed(2)} ${cy}
      Z
      M ${cx.toFixed(2)} ${(cy - minLen * 0.72).toFixed(2)}
      C ${(cx + 1.9).toFixed(2)} ${(cy - minLen * 0.62).toFixed(2)}, ${(cx + 1.9).toFixed(2)} ${(cy - minLen * 0.48).toFixed(2)}, ${cx.toFixed(2)} ${(cy - minLen * 0.38).toFixed(2)}
      C ${(cx - 1.9).toFixed(2)} ${(cy - minLen * 0.48).toFixed(2)}, ${(cx - 1.9).toFixed(2)} ${(cy - minLen * 0.62).toFixed(2)}, ${cx.toFixed(2)} ${(cy - minLen * 0.72).toFixed(2)}
      Z
    `;

    const hourAngle = (hour % 12) * 30;
    const hourHandPath = `
      M ${(cx - 1.4).toFixed(2)} ${cy}
      L ${(cx - 1.1).toFixed(2)} ${(cy - hourLen * 0.25).toFixed(2)}
      C ${(cx - 4.5).toFixed(2)} ${(cy - hourLen * 0.45).toFixed(2)}, ${(cx - 4.5).toFixed(2)} ${(cy - hourLen * 0.72).toFixed(2)}, ${cx.toFixed(2)} ${(cy - hourLen * 0.82).toFixed(2)}
      L ${(cx + 2.2).toFixed(2)} ${(cy - hourLen * 0.88).toFixed(2)}
      L ${cx.toFixed(2)} ${(cy - hourLen).toFixed(2)}
      L ${(cx - 2.2).toFixed(2)} ${(cy - hourLen * 0.88).toFixed(2)}
      L ${cx.toFixed(2)} ${(cy - hourLen * 0.82).toFixed(2)}
      C ${(cx + 4.5).toFixed(2)} ${(cy - hourLen * 0.72).toFixed(2)}, ${(cx + 4.5).toFixed(2)} ${(cy - hourLen * 0.45).toFixed(2)}, ${(cx + 1.1).toFixed(2)} ${(cy - hourLen * 0.25).toFixed(2)}
      L ${(cx + 1.4).toFixed(2)} ${cy}
      Z
      M ${cx.toFixed(2)} ${(cy - hourLen * 0.74).toFixed(2)}
      C ${(cx + 2.3).toFixed(2)} ${(cy - hourLen * 0.64).toFixed(2)}, ${(cx + 2.3).toFixed(2)} ${(cy - hourLen * 0.48).toFixed(2)}, ${cx.toFixed(2)} ${(cy - hourLen * 0.38).toFixed(2)}
      C ${(cx - 2.3).toFixed(2)} ${(cy - hourLen * 0.48).toFixed(2)}, ${(cx - 2.3).toFixed(2)} ${(cy - hourLen * 0.64).toFixed(2)}, ${cx.toFixed(2)} ${(cy - hourLen * 0.74).toFixed(2)}
      Z
    `;

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="egg-clock-svg" style="left:${dialXPct}%; top:${dialYPct}%; transform:translate(-50%, -50%);">
        <circle cx="${cx}" cy="${cy}" r="${dialRadius}" fill="#ffffff" stroke="#c8c0b5" stroke-width="0.8" opacity="0.96" />
        <circle cx="${cx}" cy="${cy}" r="${dialRadius - 1.5}" fill="none" stroke="#eae4d9" stroke-width="0.5" />
        ${numsSvg}
        <line x1="${cx}" y1="${cy}" x2="${(cx + 8).toFixed(2)}" y2="${(cy - 8).toFixed(2)}" stroke="#231d18" stroke-width="0.75" stroke-linecap="round" />
        <path d="${minHandPath}" fill="#231d18" fill-rule="evenodd" />
        <g transform="rotate(${hourAngle}, ${cx}, ${cy})">
          <path d="${hourHandPath}" fill="#231d18" fill-rule="evenodd" />
        </g>
        <circle cx="${cx}" cy="${cy}" r="${pinR}" fill="#231d18" stroke="#ffffff" stroke-width="0.4" />
      </svg>
    `;
  }
};

export function renderClue(spot, isAnswer, themeId, clueNum = 15) {
  const theme = parseInt(themeId) || 1 || 1;
  const cleaned = cleanLetters(spot);
  const defaultWord = (theme === 1 || theme === 2) ? 'SINK' : 'CHAIR';
  const target = (cleaned && !cleaned.startsWith('LOCATION') && !cleaned.startsWith('ANSWER')) ? cleaned.slice(0, 5) : defaultWord;
  const targetLetters = target.split('');
  const { tableData, letterToHour } = ClockCipher.getTableForWord(target);

  let folder = 'assets/graphics/clue15/design1';
  let ratio = 1350 / 1840;
  if (theme === 3) {
    folder = 'assets/graphics/clue15/design3';
    ratio = 556 / 691;
  } else if (theme === 2 || theme === 4) {
    folder = 'assets/graphics/clue15/design2';
    ratio = 757 / 958;
  }
  const hourToClockImg = ClockCipher.hourToClockImg || { 9: 1, 12: 2, 7: 3, 3: 4, 8: 5 };

  const is4Letter = targetLetters.length <= 4;
  const clockH = is4Letter ? 111.5 : 93;
  const clockW = clockH * ratio;
  const eggsGap = is4Letter ? 14 : 9;
  const eggsTop = is4Letter ? 199 : 209.5;
  let eggsHtml = '';
  for (let i = 0; i < targetLetters.length; i++) {
    const letter = targetLetters[i];
    const hour = letterToHour[letter] || ClockCipher.getHourForLetter(letter, target);
    const imgNum = hourToClockImg[hour] || ((i % 5) + 1);
    eggsHtml += `
      <div class="egg-item" style="height:${clockH}px; width:${clockW.toFixed(2)}px; transform:translate(0px, 0px);">
        <img src="${folder}/${imgNum}.png" alt="Clock ${i + 1}" class="egg-img" style="height:100%; width:100%; object-fit:contain; display:block;">
      </div>
    `;
  }

  let dashesHtml = '';
  targetLetters.forEach(letter => {
    dashesHtml += `
      <div class="dash-slot-wrapper">
        <div class="dash-slot" style="width:${clockW.toFixed(2)}px;">
          ${isAnswer ? `<span class="slot-solved-letter" style="font-size:22px; font-weight:700; bottom:6px;">${escapeHtml(letter)}</span>` : ''}
          <div class="dash-line" style="height:1.8px; width:100%;"></div>
        </div>
      </div>
    `;
  });

  let tableHtml = '';
  ['block1', 'block2'].forEach(blockKey => {
    const bData = tableData[blockKey];
    let trNums = '';
    bData.numbers.forEach(num => {
      trNums += `<td style="border:2px solid #000000; font-size:24px; font-weight:700;">${escapeHtml(num)}</td>`;
    });
    let trLets = '';
    bData.letters.forEach(lettr => {
      trLets += `<td style="border:2px solid #000000; font-size:24px; font-weight:700;">${escapeHtml(lettr)}</td>`;
    });
    tableHtml += `
      <table class="decoder-table-block" style="border:2px solid #000000;">
        <tr class="num-row" style="height:33px;">${trNums}</tr>
        <tr class="letter-row" style="height:33px;">${trLets}</tr>
      </table>
    `;
  });

  const poem = `Can you tell the time on the clock?<br>Find your next clue where hands tick-tock?`;

  let graphicsHtml = '';
  if (theme === 1) {
    graphicsHtml = `
      <div class="clue6-bottom-container">
        <div class="clue6-corner-graphic" style="width:119px; left:-5px; bottom:7px; transform: rotate(0deg) scaleX(1); transform-origin: center center;">
          <img src="assets/graphics/theme1/4.png" alt="Left Graphic">
        </div>
        <div class="clue6-corner-graphic" style="width:101px; right:-9px; bottom:-6px; transform: rotate(0deg) scaleX(-1); transform-origin: center center;">
          <img src="assets/graphics/theme1/9.png" alt="Right Graphic">
        </div>
      </div>
    `;
  } else if (theme === 3) {
    graphicsHtml = `
      <div class="clue6-bottom-container">
        <div class="clue6-corner-graphic" style="width:123px; left:-3px; bottom:9px; transform: rotate(9deg) scaleX(1); transform-origin: center center;">
          <img src="assets/graphics/theme3/13.png" alt="Left Graphic">
        </div>
        <div class="clue6-corner-graphic" style="width:76px; right:10px; bottom:5px; transform: rotate(0deg) scaleX(1); transform-origin: center center;">
          <img src="assets/graphics/theme3/11.png" alt="Right Graphic">
        </div>
      </div>
    `;
  }

  return `
    <div class="clue-card-content clue18-wrap">
      ${renderClueHeader(clueNum || 15, poem, theme)}

      <!-- Eggs Row Group -->
      <div class="eggs-group" style="top:${eggsTop}px; left:0px; transform:none;">
        <div class="eggs-row" style="gap: ${eggsGap}px;">
          ${eggsHtml}
        </div>
      </div>

      <!-- Dashes & Answer Group -->
      <div class="dashes-group" style="top:396.5px; left:0px; transform:none;">
        <div class="dashes-row" style="gap: ${eggsGap}px;">
          ${dashesHtml}
        </div>
      </div>

      <!-- Decoder Table Group -->
      <div class="decoder-table-group" style="top:442px; left:50%; transform:translateX(-50%);">
        <div class="decoder-table-container" style="width:282px; gap:9.5px;">
          ${tableHtml}
        </div>
      </div>

      <!-- Bottom Corner Graphics (Theme 1 & Theme 3) -->
      ${graphicsHtml}
    </div>
  `;
}
