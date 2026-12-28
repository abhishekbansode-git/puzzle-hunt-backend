/**
 * Clue Router (1..32) — loads all verified v1 pure-Canvas clue drawers on the Worker.
 */
import './clues-1-7.js';
import './clues-8-16.js';
import './clues-17-24.js';
import './clues-25-32.js';

export function getClueDrawer(puzzleId) {
  return (globalThis.PureCanvasClues && globalThis.PureCanvasClues[puzzleId]) || null;
}

