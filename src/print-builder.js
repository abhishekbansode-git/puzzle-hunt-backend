/**
 * Protected Print File Generator:
 * Compiles the full printable HTML document (#print-sheet-root contents)
 * for both 1-per-page (portrait) and 2-per-page (landscape) sheets.
 */
import {
  getIntroPage1BorderHtml,
  getIntroPage2BorderHtml,
  getThemeCardBorderHtml
} from './borders.js';
import {
  renderHidingOrderCardInnerHtml,
  renderHappyEasterCardInnerHtml
} from './clues/intro.js';
import { renderPuzzle } from './clues/index.js';

export function buildPrintDocumentHtml({
  activeClues,
  themeId = 1,
  layout = 'portrait',
  paperSize = 'a4',
  isAnswerMode = false,
  clueStart = 0,
  clueCount = null,
  includeIntro = true
}) {
  const theme = parseInt(themeId, 10) || 1;
  const safeLayout = (layout === 'landscape') ? 'landscape' : 'portrait';
  const safePaper = (paperSize === 'letter') ? 'letter' : 'a4';
  const rootClassName = `print-root layout-${safeLayout} paper-${safePaper}`;
  const fontClass = (theme === 2 || theme === 4) ? "theme-font-baskerville" : "theme-font-franklin";

  const cluesToPrint = Array.isArray(activeClues) ? activeClues : [];
  const startIdx = Math.max(0, parseInt(clueStart, 10) || 0);
  const endIdx = (clueCount !== null && clueCount !== undefined)
    ? Math.min(cluesToPrint.length, startIdx + Math.max(0, parseInt(clueCount, 10) || 0))
    : cluesToPrint.length;

  const renderClueInner = (i, locText) => {
    const clueItem = cluesToPrint[i] || null;
    const puzzleId = clueItem ? clueItem.puzzleId : (i + 1);
    const clueNum = i + 1;
    const spot = (locText !== undefined && locText !== null && locText !== '')
      ? locText
      : (clueItem && clueItem.location ? clueItem.location : '');
    return renderPuzzle(puzzleId, spot, isAnswerMode, theme, clueNum);
  };

  let html = '';
  if (safeLayout === 'portrait') {
    const page1Html = includeIntro ? `
      <div class="print-page portrait-page">
        <div class="card-scaler-portrait">
          <div class="clue-card-paper ${fontClass}">
            <div class="clue-card-bg-border">
              ${getIntroPage1BorderHtml(theme)}
            </div>
            <div class="clue-card-content-wrap">
              ${renderHidingOrderCardInnerHtml(cluesToPrint, theme)}
            </div>
          </div>
        </div>
      </div>
    ` : '';

    const page2Html = includeIntro ? `
      <div class="print-page portrait-page">
        <div class="card-scaler-portrait">
          <div class="clue-card-paper ${fontClass}">
            <div class="clue-card-bg-border">
              ${getIntroPage2BorderHtml(theme)}
            </div>
            <div class="clue-card-content-wrap">
              ${renderHappyEasterCardInnerHtml(theme)}
            </div>
          </div>
        </div>
      </div>
    ` : '';

    const cluePages = [];
    for (let i = startIdx; i < endIdx; i++) {
      const item = cluesToPrint[i];
      const locText = (item && item.location && item.location.trim() !== '') ? item.location : '';
      cluePages.push(`
      <div class="print-page portrait-page">
        <div class="card-scaler-portrait">
          <div class="clue-card-paper ${fontClass}">
            <div class="clue-card-bg-border">
              ${getThemeCardBorderHtml(i, cluesToPrint, theme)}
            </div>
            <div class="clue-card-content-wrap">
              ${renderClueInner(i, locText)}
            </div>
          </div>
        </div>
      </div>
    `);
    }

    html = page1Html + page2Html + cluePages.join('');
  } else {
    const pages = [];
    if (includeIntro) {
      pages.push(`
      <div class="print-page landscape-page">
        <div class="landscape-half">
          <div class="card-scaler-landscape">
            <div class="clue-card-paper ${fontClass}">
              <div class="clue-card-bg-border">
                ${getIntroPage1BorderHtml(theme)}
              </div>
              <div class="clue-card-content-wrap">
                ${renderHidingOrderCardInnerHtml(cluesToPrint, theme)}
              </div>
            </div>
          </div>
        </div>
        <div class="landscape-cut-guide"></div>
        <div class="landscape-half">
          <div class="card-scaler-landscape">
            <div class="clue-card-paper ${fontClass}">
              <div class="clue-card-bg-border">
                ${getIntroPage2BorderHtml(theme)}
              </div>
              <div class="clue-card-content-wrap">
                ${renderHappyEasterCardInnerHtml(theme)}
              </div>
            </div>
          </div>
        </div>
      </div>
    `);
    }

    for (let i = startIdx; i < endIdx; i += 2) {
      const item1 = cluesToPrint[i];
      const item2 = (i + 1 < endIdx && i + 1 < cluesToPrint.length) ? cluesToPrint[i + 1] : null;
      const loc1 = (item1 && item1.location && item1.location.trim() !== '') ? item1.location : '';
      const loc2 = (item2 && item2.location && item2.location.trim() !== '') ? item2.location : '';
      pages.push(`
        <div class="print-page landscape-page">
          <div class="landscape-half">
            <div class="card-scaler-landscape">
              <div class="clue-card-paper ${fontClass}">
                <div class="clue-card-bg-border">
                  ${getThemeCardBorderHtml(i, cluesToPrint, theme)}
                </div>
                <div class="clue-card-content-wrap">
                  ${renderClueInner(i, loc1)}
                </div>
              </div>
            </div>
          </div>
          <div class="landscape-cut-guide"></div>
          <div class="landscape-half">
            ${item2 ? `
              <div class="card-scaler-landscape">
                <div class="clue-card-paper ${fontClass}">
                  <div class="clue-card-bg-border">
                    ${getThemeCardBorderHtml(i + 1, cluesToPrint, theme)}
                  </div>
                  <div class="clue-card-content-wrap">
                    ${renderClueInner(i + 1, loc2)}
                  </div>
                </div>
              </div>
            ` : '<div style="flex:1;"></div>'}
          </div>
        </div>
      `);
    }
    html = pages.join('');
  }

  return {
    rootClassName,
    html,
    cluesCount: cluesToPrint.length
  };
}

