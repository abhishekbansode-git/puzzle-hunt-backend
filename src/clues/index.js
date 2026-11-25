/**
 * Clue Registry:
 * Maps each puzzleId (1..32) to its standalone, sub-agent-friendly clue module.
 */
import { escapeHtml } from '../helpers.js';
import { renderClue as renderClue01 } from './clue-01.js';
import { renderClue as renderClue02 } from './clue-02.js';
import { renderClue as renderClue03 } from './clue-03.js';
import { renderClue as renderClue04 } from './clue-04.js';
import { renderClue as renderClue05 } from './clue-05.js';
import { renderClue as renderClue06 } from './clue-06.js';
import { renderClue as renderClue07 } from './clue-07.js';
import { renderClue as renderClue08 } from './clue-08.js';
import { renderClue as renderClue09 } from './clue-09.js';
import { renderClue as renderClue10 } from './clue-10.js';
import { renderClue as renderClue11 } from './clue-11.js';
import { renderClue as renderClue12 } from './clue-12.js';
import { renderClue as renderClue13 } from './clue-13.js';
import { renderClue as renderClue14 } from './clue-14.js';
import { renderClue as renderClue15 } from './clue-15.js';
import { renderClue as renderClue16 } from './clue-16.js';
import { renderClue as renderClue17 } from './clue-17.js';
import { renderClue as renderClue18 } from './clue-18.js';
import { renderClue as renderClue19 } from './clue-19.js';
import { renderClue as renderClue20 } from './clue-20.js';
import { renderClue as renderClue21 } from './clue-21.js';
import { renderClue as renderClue22 } from './clue-22.js';
import { renderClue as renderClue23 } from './clue-23.js';
import { renderClue as renderClue24 } from './clue-24.js';
import { renderClue as renderClue25 } from './clue-25.js';
import { renderClue as renderClue26 } from './clue-26.js';
import { renderClue as renderClue27 } from './clue-27.js';
import { renderClue as renderClue28 } from './clue-28.js';
import { renderClue as renderClue29 } from './clue-29.js';
import { renderClue as renderClue30 } from './clue-30.js';
import { renderClue as renderClue31 } from './clue-31.js';
import { renderClue as renderClue32 } from './clue-32.js';

const CLUE_RENDERERS = {
  1: renderClue01,
  2: renderClue02,
  3: renderClue03,
  4: renderClue04,
  5: renderClue05,
  6: renderClue06,
  7: renderClue07,
  8: renderClue08,
  9: renderClue09,
  10: renderClue10,
  11: renderClue11,
  12: renderClue12,
  13: renderClue13,
  14: renderClue14,
  15: renderClue15,
  16: renderClue16,
  17: renderClue17,
  18: renderClue18,
  19: renderClue19,
  20: renderClue20,
  21: renderClue21,
  22: renderClue22,
  23: renderClue23,
  24: renderClue24,
  25: renderClue25,
  26: renderClue26,
  27: renderClue27,
  28: renderClue28,
  29: renderClue29,
  30: renderClue30,
  31: renderClue31,
  32: renderClue32
};

export function renderPuzzle(puzzleId, spot, isAnswer, themeId, clueNum) {
  const num = clueNum || puzzleId;
  const renderer = CLUE_RENDERERS[puzzleId];
  if (renderer) {
    return renderer(spot, isAnswer, themeId, num);
  }
  return `
    <div class="print-card-inner">
      <div class="print-card-clue-badge">CLUE #${num}</div>
      <div class="print-card-riddle">Easter Clue #${num}</div>
      <div class="print-card-spot-hint">Hiding Spot: <strong>${escapeHtml(spot || `Location #${num}`)}</strong></div>
    </div>
  `;
}

