/**
 * Puzzle #1: Pigpen Cipher
 */
import { escapeHtml } from '../helpers.js';

const PigpenCipher = {
      getSymbolSvg(char, width = 32, height = 38, strokeW = 0.5, color = '#1e293b') {
char = (char || '').toUpperCase();
const half = strokeW / 2;
const pMin = 5 - half;
const pSpan = 14 + strokeW;
const vb = `${pMin} ${pMin} ${pSpan} ${pSpan}`;
const dotR = Math.max(1.8, strokeW * 0.9);

if (char === 'A') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M19 5v14H5" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'B') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5v14h14V5" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'C') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5v14h14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'D') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5h14v14H5" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'E') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><rect x="5" y="5" width="14" height="14" fill="none" stroke="${color}" stroke-width="${strokeW}"/></svg>`;
if (char === 'F') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M19 5H5v14h14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'G') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5h14v14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'H') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 19V5h14v14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'I') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 19V5h14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;

if (char === 'J') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M19 5v14H5" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="14" cy="14" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'K') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5v14h14V5" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="12" cy="14" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'L') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5v14h14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="10" cy="14" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'M') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5h14v14H5" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="14" cy="12" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'N') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><rect x="5" y="5" width="14" height="14" fill="none" stroke="${color}" stroke-width="${strokeW}"/><circle cx="12" cy="12" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'O') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M19 5H5v14h14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="10" cy="12" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'P') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5h14v14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="14" cy="10" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'Q') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 19V5h14v14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="12" cy="10" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'R') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 19V5h14" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="10" cy="10" r="${dotR}" fill="${color}"/></svg>`;

if (char === 'S') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5 L12 19 L19 5" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'T') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5 L19 12 L5 19" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'U') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 19 L12 5 L19 19" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;
if (char === 'V') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M19 5 L5 12 L19 19" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/></svg>`;

if (char === 'W') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5 L12 19 L19 5" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="12" cy="11" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'X') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 5 L19 12 L5 19" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="10" cy="12" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'Y') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M5 19 L12 5 L19 19" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="12" cy="13" r="${dotR}" fill="${color}"/></svg>`;
if (char === 'Z') return `<svg width="${width}" height="${height}" viewBox="${vb}" style="display:block; overflow:visible;"><path d="M19 5 L5 12 L19 19" fill="none" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="square"/><circle cx="14" cy="12" r="${dotR}" fill="${color}"/></svg>`;

return `<svg width="${width}" height="${height}"><text x="12" y="16" font-size="12" text-anchor="middle">${char}</text></svg>`;
      },

      getKeyReferenceHtml() {
const stroke = 0.6;
const font = "'Baskerville BT Roman', 'Libre Baskerville', Georgia, serif";
const fSize = 24;
const color = "#1e293b";

return `
  <div class="clue-key-section" style="display:flex; flex-direction:column; align-items:center; z-index:15; margin:0 auto; width:fit-content; position:relative; transform: translate(0px, -37px);">
    <!-- Row 1: Grid 1 and Grid 2 -->
    <div style="display:flex; align-items:center; justify-content:center; gap:19px;">
      <!-- Grid 1 (A-I) -->
      <div style="transform: translate(16px, 72px);">
        <svg viewBox="0 0 174 174" style="width:174px; height:174px; display:block; overflow:visible;">
          <line x1="64.5" y1="20.5" x2="64.5" y2="153.5" stroke="${color}" stroke-width="${stroke}"/>
          <line x1="109.5" y1="20.5" x2="109.5" y2="153.5" stroke="${color}" stroke-width="${stroke}"/>
          <line x1="20.5" y1="64.5" x2="153.5" y2="64.5" stroke="${color}" stroke-width="${stroke}"/>
          <line x1="20.5" y1="109.5" x2="153.5" y2="109.5" stroke="${color}" stroke-width="${stroke}"/>
          <text x="42" y="47" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">A</text>
          <text x="87" y="47" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">B</text>
          <text x="132" y="47" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">C</text>
          <text x="42" y="92" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">D</text>
          <text x="87" y="92" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">E</text>
          <text x="132" y="92" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">F</text>
          <text x="42" y="137" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">G</text>
          <text x="87" y="137" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">H</text>
          <text x="132" y="137" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">I</text>
        </svg>
      </div>

      <!-- Grid 2 (S-V Cross) -->
      <div style="transform: translate(-19px, 73px);">
        <svg viewBox="0 0 132 141" style="width:132px; height:141px; display:block; overflow:visible;">
          <line x1="22" y1="22" x2="110" y2="119" stroke="${color}" stroke-width="${stroke}"/>
          <line x1="22" y1="119" x2="110" y2="22" stroke="${color}" stroke-width="${stroke}"/>
          <text x="66" y="50" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">S</text>
          <text x="40" y="75" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">T</text>
          <text x="92" y="75" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">V</text>
          <text x="66" y="98" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">U</text>
        </svg>
      </div>
    </div>

    <!-- Row 2: Grid 3 and Grid 4 -->
    <div style="display:flex; align-items:center; justify-content:center; gap:19px; margin-top:52px;">
      <!-- Grid 3 (J-R) -->
      <div style="transform: translate(16px, 11px);">
        <svg viewBox="0 0 174 174" style="width:174px; height:174px; display:block; overflow:visible;">
          <line x1="64.5" y1="20.5" x2="64.5" y2="153.5" stroke="${color}" stroke-width="${stroke}"/>
          <line x1="109.5" y1="20.5" x2="109.5" y2="153.5" stroke="${color}" stroke-width="${stroke}"/>
          <line x1="20.5" y1="64.5" x2="153.5" y2="64.5" stroke="${color}" stroke-width="${stroke}"/>
          <line x1="20.5" y1="109.5" x2="153.5" y2="109.5" stroke="${color}" stroke-width="${stroke}"/>
          <!-- Row 1 -->
          <text x="42" y="47" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">J</text>
          <circle cx="58.5" cy="60.5" r="2.0" fill="${color}"/>
          <text x="87" y="47" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">K</text>
          <circle cx="87" cy="61.5" r="2.0" fill="${color}"/>
          <text x="132" y="47" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">L</text>
          <circle cx="115.5" cy="60.5" r="2.0" fill="${color}"/>
          <!-- Row 2 -->
          <text x="42" y="92" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">M</text>
          <circle cx="58.5" cy="87" r="2.0" fill="${color}"/>
          <text x="87" y="92" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">N</text>
          <circle cx="87" cy="105.5" r="2.0" fill="${color}"/>
          <text x="132" y="92" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">O</text>
          <circle cx="115.5" cy="87" r="2.0" fill="${color}"/>
          <!-- Row 3 -->
          <text x="42" y="137" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">P</text>
          <circle cx="58.5" cy="116.5" r="2.0" fill="${color}"/>
          <text x="87" y="137" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">Q</text>
          <circle cx="87" cy="116.5" r="2.0" fill="${color}"/>
          <text x="132" y="137" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">R</text>
          <circle cx="115.5" cy="116.5" r="2.0" fill="${color}"/>
        </svg>
      </div>

      <!-- Grid 4 (W-Z Cross) -->
      <div style="transform: translate(-20px, 11px);">
        <svg viewBox="0 0 132 141" style="width:132px; height:141px; display:block; overflow:visible;">
          <line x1="22" y1="22" x2="110" y2="119" stroke="${color}" stroke-width="${stroke}"/>
          <line x1="22" y1="119" x2="110" y2="22" stroke="${color}" stroke-width="${stroke}"/>
          <circle cx="66" cy="62.5" r="2.0" fill="${color}"/>
          <circle cx="58" cy="70.5" r="2.0" fill="${color}"/>
          <circle cx="74" cy="70.5" r="2.0" fill="${color}"/>
          <circle cx="66" cy="78.5" r="2.0" fill="${color}"/>
          <text x="66" y="50" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">W</text>
          <text x="40" y="75" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">X</text>
          <text x="92" y="75" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">Z</text>
          <text x="66" y="98" font-family="${font}" font-size="${fSize}" font-weight="400" fill="${color}" text-anchor="middle">Y</text>
        </svg>
      </div>
    </div>
  </div>
`;
      }
    };

export function renderClue(spot, isAnswer, themeId, clueNum = 1) {
  const theme = themeId || 1;
  const raw = (spot || '').trim().toUpperCase();
  const word = (raw && !raw.startsWith('LOCATION') && !raw.startsWith('ANSWER')) ? raw : 'DOORMAT';
  const chars = word.split('');
  const symWidth = chars.length > 10 ? Math.max(22, Math.floor(340 / chars.length)) : 32;
  const symHeight = 38;
  const symGap = chars.length > 10 ? 4 : 7;
  const strokeW = 0.5;
  const color = '#1e293b';

  const wordsHtml = `
    <div class="cipher-word-block" style="display:flex; justify-content:center; align-items:flex-end; gap:${symGap}px;">
      ${chars.map(c => {
        const isLetter = /^[a-zA-Z]$/.test(c);
        if (!isLetter) {
          return `<div class="cipher-letter-col" style="width:14px;"><div class="cipher-letter-char">${escapeHtml(c)}</div><div style="height:38px;"></div></div>`;
        }
        return `
          <div class="cipher-letter-col" style="display:flex; flex-direction:column; align-items:center; width:${symWidth}px !important;">
            <div class="cipher-letter-char ${isAnswer ? 'puzzle-ans-highlight' : 'hidden'}" style="font-family:'Franklin Gothic Medium', sans-serif; font-weight:800; font-size:${chars.length > 10 ? '0.98rem' : '1.15rem'}; height:22px; line-height:22px; text-align:center; color:${isAnswer ? '#16a34a' : color}; width:${symWidth}px !important;">${isAnswer ? escapeHtml(c) : ''}</div>
            <div class="cipher-underline" style="width:${symWidth}px !important; height:${strokeW}px !important; background:${color}; margin:2px 0 4px 0 !important; border-radius:1px;"></div>
            <div class="cipher-symbol-wrap" style="width:${symWidth}px !important; height:${symHeight}px !important; display:flex; align-items:center; justify-content:center;">
              ${PigpenCipher.getSymbolSvg(c, symWidth, symHeight, strokeW, color)}
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  return `
    <div class="card-content-inner" style="position:relative; z-index:5; width:100%; height:100%; box-sizing:border-box; display:flex; flex-direction:column; justify-content:space-between; text-align:center; padding:13% 7% 4%;">
      
      <!-- 1. Title (Direct flex child 1) -->
      <div style="transform: translate(0px, -10px); position:relative; width:100%;">
        <h1 class="clue-main-title" style="font-family:${(theme === 2 || theme === 4) ? "var(--font-baskerville)" : "var(--font-franklin)"}; font-size:2.55rem; letter-spacing:5px; font-weight:${(theme === 2 || theme === 4) ? "400" : "700"}; text-transform:uppercase; color:#1e293b; line-height:1.1; margin:0;">
          CLUE <span class="clue-hash" style="font-family:'Roboto', sans-serif; font-weight:${(theme === 2 || theme === 4) ? "400" : "700"}; margin:0 1px;">#</span>${clueNum || 1}
        </h1>
      </div>

      <!-- 2. Poem (Direct flex child 2) -->
      <div style="transform: translate(0px, 1px); max-width:350px; margin:0 auto; position:relative;">
        <p class="clue-intro-poem" style="font-family:'Roboto', sans-serif; font-size:0.95rem; line-height:1.3; color:#334155; margin:0;">
          ${clueNum === 1 ? 'Here is your first clue,<br>are you ready to start?<br>I know you can do this<br>because you are really smart' : 'Can you solve this puzzle,<br>are you ready to start?<br>I know you can do this<br>because you are really smart'}
        </p>
      </div>

      <!-- 3. Cipher Word Row (Direct flex child 3) -->
      <div class="clue-cipher-area" style="transform: translate(0px, 22px); margin:0 auto; position:relative; min-height:auto;">
        ${wordsHtml}
      </div>

      <!-- 4. Bottom Section: 4 Grids + Corner Graphics (Direct flex child 4) -->
                  <div class="clue1-bottom-container" style="position:relative; width:100%; display:flex; align-items:flex-end; justify-content:center; margin-top:auto; min-height:auto;">
        <!-- Left Corner Graphic -->
        ${(theme === 1) ? `
          <div class="clue1-corner-bunny" style="position:absolute !important; left:-31px !important; bottom:-9px !important; width:99px !important; z-index:20; display:flex; align-items:flex-end; justify-content:center; pointer-events:none;" title="Theme 1 Left Corner Graphic">
            <img src="assets/graphics/theme1/2.png" alt="Theme 1 Left Corner Graphic" style="width:100%; height:auto; display:block;" />
          </div>
        ` : (theme === 3) ? `
          <div class="clue1-corner-bunny" style="position:absolute !important; left:348px !important; bottom:-10px !important; width:88px !important; z-index:20; display:flex; align-items:flex-end; justify-content:center; pointer-events:none;" title="Theme 3 Graphic 11">
            <img src="assets/graphics/theme3/11.png" alt="Theme 3 Left Corner Graphic" style="width:100%; height:auto; display:block;" />
          </div>
        ` : ''}

        <!-- 4 Pigpen Key Grids -->
        ${PigpenCipher.getKeyReferenceHtml()}

        <!-- Right Corner Graphic -->
        ${(theme === 1) ? `
          <div class="clue1-corner-bunny" style="position:absolute !important; right:-29px !important; bottom:-12px !important; width:79px !important; transform:rotate(8deg); z-index:20; display:flex; align-items:flex-end; justify-content:center; pointer-events:none;" title="Theme 1 Right Corner Graphic">
            <img src="assets/graphics/theme1/6.png" alt="Theme 1 Right Corner Graphic" style="width:100%; height:auto; display:block;" />
          </div>
        ` : (theme === 3) ? `
          <div class="clue1-corner-bunny" style="position:absolute !important; right:361px !important; bottom:-10px !important; width:70px !important; z-index:20; display:flex; align-items:flex-end; justify-content:center; pointer-events:none;" title="Theme 3 Graphic 2">
            <img src="assets/graphics/theme3/2.png" alt="Theme 3 Right Corner Graphic" style="width:100%; height:auto; display:block;" />
          </div>
        ` : ''}
      </div>

    </div>

  `;
}
