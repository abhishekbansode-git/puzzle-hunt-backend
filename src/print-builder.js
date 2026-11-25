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
  isAnswerMode = false
}) {
  const theme = parseInt(themeId, 10) || 1;
  const safeLayout = (layout === 'landscape') ? 'landscape' : 'portrait';
  const safePaper = (paperSize === 'letter') ? 'letter' : 'a4';
  const rootClassName = `print-root layout-${safeLayout} paper-${safePaper}`;
  const fontClass = (theme === 2 || theme === 4) ? "theme-font-baskerville" : "theme-font-franklin";

  const cluesToPrint = Array.isArray(activeClues) ? activeClues : [];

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
    const page1Html = `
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
    `;

    const page2Html = `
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
    `;

    const cluesHtml = cluesToPrint.map((item, i) => {
      const locText = (item.location && item.location.trim() !== '') ? item.location : '';
      return `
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
    `;
    }).join('');

    html = page1Html + page2Html + cluesHtml;
  } else {
    let pagesHtml = `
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
    `;

    for (let i = 0; i < cluesToPrint.length; i += 2) {
      const item1 = cluesToPrint[i];
      const item2 = (i + 1 < cluesToPrint.length) ? cluesToPrint[i + 1] : null;
      const loc1 = (item1 && item1.location && item1.location.trim() !== '') ? item1.location : '';
      const loc2 = (item2 && item2.location && item2.location.trim() !== '') ? item2.location : '';
      pagesHtml += `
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
      `;
    }
    html = pagesHtml;
  }

  return {
    rootClassName,
    html,
    cluesCount: cluesToPrint.length
  };
}

