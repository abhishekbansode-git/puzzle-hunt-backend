/**
 * Shared pure HTML and rendering helpers used across clue modules.
 */

export function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function cleanLetters(str) {
  return (str || '').toUpperCase().replace(/[^A-Z]/g, '');
}

export function sanitizeLocationInput(str) {
  return (str || '').replace(/[^a-zA-Z ]/g, '');
}

export function normalizeLocationCanonical(str) {
  return sanitizeLocationInput(str).trim().replace(/\s+/g, ' ');
}

export function getLetterCount(str) {
  if (!str) return 0;
  let count = 0;
  const s = String(str);
  for (let i = 0; i < s.length; i++) {
    const code = s.charCodeAt(i);
    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) count++;
  }
  return count;
}

export function limitToMaxLetters(str, maxLetters) {
  if (!str) return '';
  let count = 0;
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const code = ch.charCodeAt(0);
    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
      if (count >= maxLetters) break;
      count++;
    }
    result += ch;
  }
  return result;
}

export function getUniqueLetterCount(str) {
  const cleaned = cleanLetters(str);
  return new Set(cleaned.split('')).size;
}

export function hasAnyDuplicateLetter(str) {
  const cleaned = cleanLetters(str);
  return getUniqueLetterCount(cleaned) < cleaned.length;
}

export function hasConsecutiveDuplicateLetters(str) {
  if (!str) return false;
  const s = String(str);
  let prevCode = -1;
  for (let i = 0; i < s.length; i++) {
    let code = s.charCodeAt(i);
    if (code >= 97 && code <= 122) code -= 32;
    if (code >= 65 && code <= 90) {
      if (code === prevCode) return true;
      prevCode = code;
    }
  }
  return false;
}

export function renderClueHeader(clueNum, poemHtml, themeId) {
  const theme = parseInt(themeId, 10) || 1;
  const font = (theme === 2 || theme === 4) ? "var(--font-baskerville)" : "var(--font-franklin)";
  const titleWeight = (theme === 2 || theme === 4) ? "400" : "700";
  const hashWeight = (theme === 2 || theme === 4) ? "400" : "700";
  return `
      <div class="clue-card-header" style="width:100%; margin-bottom:8px;">
        <div style="transform: translate(0px, -10px); position:relative; width:100%;">
          <h1 class="clue-main-title" style="font-family:${font}; font-size:2.55rem; letter-spacing:5px; font-weight:${titleWeight}; text-transform:uppercase; color:#1e293b; line-height:1.1; margin:0;">
            CLUE <span class="clue-hash" style="font-family:'Roboto', sans-serif; font-weight:${hashWeight}; margin:0 1px;">#</span>${clueNum}
          </h1>
        </div>
        <div style="transform: translate(0px, 1px); max-width:350px; margin:0 auto; position:relative;">
          <p class="clue-intro-poem" style="font-family:'Roboto', sans-serif; font-size:0.95rem; line-height:1.3; color:#334155; margin:0;">
            ${poemHtml}
          </p>
        </div>
      </div>
  `;
}

export function getClue2TopGraphic(i, themeId) {
  const theme = parseInt(themeId, 10) || 1;
  if (theme === 1) {
    const files = ['3.png', '5.png', '10.png', '6.png', '9.png'];
    const f = files[i] || files[0];
    return `assets/graphics/theme1/${f}`;
  } else if (theme === 2 || theme === 4) {
    const eggs = [7, 11, 2, 15, 1];
    const eggId = eggs[i] || eggs[0];
    return `assets/theme 2/eggs/E${eggId}.png`;
  } else if (theme === 3) {
    const files = ['2.png', '11.png', '5.png', '6.png', '9.png'];
    const f = files[i] || files[0];
    return `assets/graphics/theme3/${f}`;
  }
  return '';
}

export function getClue3Graphics(themeId) {
  const theme = parseInt(themeId, 10) || 1;
  if (theme === 1) {
    return `
      <div class="clue3-graphics-container" style="display:flex; justify-content:center; align-items:center; width:fit-content; max-width:100%; height:348px; min-height:348px; max-height:348px; flex-shrink:0; margin:16px auto; transform: translate(0px, -50px); position:relative; z-index:10;">
        <img src="assets/graphics/theme1/1.png" alt="Theme 1 Graphic" style="width:130px; height:auto; max-height:380px; object-fit:contain; filter:drop-shadow(0 4px 8px rgba(0,0,0,0.1));" draggable="false">
      </div>
    `;
  } else if (theme === 2 || theme === 4) {
    return `
      <div class="clue3-graphics-container" style="display:flex; justify-content:center; align-items:center; width:fit-content; max-width:100%; height:348px; min-height:348px; max-height:348px; flex-shrink:0; margin:16px auto; transform: translate(0px, -50px); position:relative; z-index:10;">
        <img src="assets/theme 2/eggs/egg2.png" alt="Theme ${theme} Graphic" style="width:300px; height:auto; max-height:380px; object-fit:contain; filter:drop-shadow(0 4px 8px rgba(0,0,0,0.1));" draggable="false">
      </div>
    `;
  } else if (theme === 3) {
    return `
      <div class="clue3-graphics-container" style="display:flex; justify-content:center; align-items:center; width:fit-content; max-width:100%; height:348px; min-height:348px; max-height:348px; flex-shrink:0; margin:16px auto; transform: translate(0px, -50px); position:relative; z-index:10;">
        <img src="assets/graphics/clue26/design1/10a.png" alt="Theme 3 Graphic" style="width:200px; height:auto; max-height:380px; object-fit:contain; filter:drop-shadow(0 4px 8px rgba(0,0,0,0.1));" draggable="false">
      </div>
    `;
  }
  return `
    <div class="clue3-graphics-container" style="display:flex; justify-content:center; align-items:center; width:fit-content; max-width:100%; height:348px; min-height:348px; max-height:348px; flex-shrink:0; margin:16px auto; transform: translate(0px, -50px); position:relative; z-index:10;">
    </div>
  `;
}

export function isValidAssetBaseUrl(assetBaseUrl) {
  if (assetBaseUrl === undefined || assetBaseUrl === '') return true;
  if (typeof assetBaseUrl !== 'string' || assetBaseUrl.length > 256) return false;
  if (/[\s"'<>`\\]/.test(assetBaseUrl)) return false;
  // Reject dangerous schemes (allow only http://, https://, or relative/root paths)
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(assetBaseUrl) && !/^https?:\/\//i.test(assetBaseUrl)) {
    return false;
  }
  return true;
}

/**
 * Optionally prefixes relative "assets/..." URLs in generated HTML
 * when the frontend hosts assets on a different base path or CDN.
 */
export function applyAssetBaseUrl(html, assetBaseUrl = '') {
  if (!html || !assetBaseUrl || !isValidAssetBaseUrl(assetBaseUrl)) return html || '';
  const normalizedBase = assetBaseUrl.endsWith('/') ? assetBaseUrl : `${assetBaseUrl}/`;
  return html.replace(/(["'])assets\//g, `$1${normalizedBase}assets/`);
}

