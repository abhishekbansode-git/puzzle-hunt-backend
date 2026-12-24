/**
 * Protected Logic Builder:
 * Dynamic clue capacity solver and puzzle assignment engine.
 * Kept strictly on the backend so puzzle constraints and mapping algorithms
 * are never exposed to the client browser.
 */

import {
  sanitizeLocationInput,
  normalizeLocationCanonical,
  getLetterCount,
  limitToMaxLetters,
  getUniqueLetterCount,
  hasAnyDuplicateLetter,
  hasConsecutiveDuplicateLetters
} from './helpers.js';

export { getLetterCount, limitToMaxLetters, hasConsecutiveDuplicateLetters };

export const DEFAULT_HUNT_CLUES = [
  { puzzleId: 7, name: "Egg Maze", location: "Bookshelf", maxLen: 10, placeholder: "e.g. Bookshelf" },
  { puzzleId: 26, name: "Spot The Difference", location: "Television", maxLen: 10, placeholder: "e.g. Television", isStatic: true },
  { puzzleId: 27, name: "Bunny Board Riddle", location: "Fridge", maxLen: 12, placeholder: "e.g. Fridge", isStatic: true },
  { puzzleId: 28, name: "Picture Puzzle", location: "Trash Can", maxLen: 15, placeholder: "e.g. Trash Can", isStatic: true },
  { puzzleId: 29, name: "Crossword Riddle", location: "Couch", maxLen: 5, placeholder: "e.g. Couch", isStatic: true },
  { puzzleId: 30, name: "Color Coded", location: "Dining Table", maxLen: 12, placeholder: "e.g. Dining Table", isStatic: true },
  { puzzleId: 31, name: "5x5 Coordinate Word Grid", location: "Door", maxLen: 15, placeholder: "e.g. Door", isStatic: true },
  { puzzleId: 32, name: "Picture Rebus Puzzle", location: "Sink", maxLen: 4, placeholder: "e.g. Sink", isStatic: true },
  { puzzleId: 10, name: "Egg Arithmetic Cipher", location: "Doormat", maxLen: 7, placeholder: "e.g. Doormat" },
  { puzzleId: 14, name: "Mirrored Letter Grid", location: "Microwave", maxLen: 10, placeholder: "e.g. Microwave" },
  { puzzleId: 16, name: "Strip Puzzle", location: "Closet", maxLen: 6, placeholder: "e.g. Closet" },
  { puzzleId: 15, name: "Clock Cipher", location: "Oven", maxLen: 5, placeholder: "e.g. Oven" },
  { puzzleId: 17, name: "Braille Cipher", location: "Fireplace", maxLen: 10, placeholder: "e.g. Fireplace" },
  { puzzleId: 18, name: "Hue Match Grid", location: "Shower", maxLen: 6, placeholder: "e.g. Shower" },
  { puzzleId: 3, name: "Grid Decoder", location: "Wardrobe", maxLen: 8, placeholder: "e.g. Wardrobe" },
  { puzzleId: 5, name: "Wheel Decoder", location: "Laundry Basket", maxLen: 14, placeholder: "e.g. Laundry Basket" },
  { puzzleId: 9, name: "Hidden Word Grid", location: "Shoe Rack", maxLen: 8, placeholder: "e.g. Shoe Rack" },
  { puzzleId: 20, name: "Easter Egg Count Wheel", location: "Mirror", maxLen: 6, placeholder: "e.g. Mirror" },
  { puzzleId: 23, name: "Lock and Key Cipher", location: "Desk", maxLen: 5, placeholder: "e.g. Desk" },
  { puzzleId: 22, name: "Shape Sides Odd/Even Code", location: "Stairs", maxLen: 6, placeholder: "e.g. Stairs" },
  { puzzleId: 13, name: "Secret Egg Decoder", location: "Coat Rack", maxLen: 8, placeholder: "e.g. Coat Rack" },
  { puzzleId: 8, name: "Word Scramble", location: "Pantry", maxLen: 7, placeholder: "e.g. Pantry" },
  { puzzleId: 11, name: "Egg Scramble Shape Decoder", location: "Clock", maxLen: 6, placeholder: "e.g. Clock" },
  { puzzleId: 2, name: "Tangled Paths", location: "Bed", maxLen: 5, placeholder: "e.g. Bed" }
];

export const ALL_32_CATALOG_CLUES = [
  { puzzleId: 1, name: "Pigpen Cipher", location: "Doormat", maxLen: 12, placeholder: "e.g. Doormat" },
  { puzzleId: 2, name: "Tangled Paths", location: "Couch", maxLen: 5, placeholder: "e.g. Couch" },
  { puzzleId: 3, name: "Grid Decoder", location: "Kitchen", maxLen: 8, placeholder: "e.g. Kitchen" },
  { puzzleId: 4, name: "Morse Code", location: "Pillow", maxLen: 12, placeholder: "e.g. Pillow" },
  { puzzleId: 5, name: "Wheel Decoder", location: "Fridge", maxLen: 14, placeholder: "e.g. Fridge" },
  { puzzleId: 6, name: "Missing Letters", location: "Oven", maxLen: 15, placeholder: "e.g. Oven" },
  { puzzleId: 7, name: "Egg Maze", location: "Library", maxLen: 10, placeholder: "e.g. Library" },
  { puzzleId: 8, name: "Word Scramble", location: "Shower", maxLen: 7, placeholder: "e.g. Shower" },
  { puzzleId: 9, name: "Hidden Word Grid", location: "Wardrobe", maxLen: 8, placeholder: "e.g. Wardrobe" },
  { puzzleId: 10, name: "Egg Arithmetic Cipher", location: "Laundry", maxLen: 7, placeholder: "e.g. Laundry" },
  { puzzleId: 11, name: "Egg Scramble Shape Decoder", location: "Garage", maxLen: 6, placeholder: "e.g. Garage" },
  { puzzleId: 12, name: "Grid Arrow Decoder", location: "Dining Table", maxLen: 11, placeholder: "e.g. Dining Table" },
  { puzzleId: 13, name: "Secret Egg Decoder", location: "Light", maxLen: 8, placeholder: "e.g. Light" },
  { puzzleId: 14, name: "Mirrored Letter Grid", location: "Fridge", maxLen: 10, placeholder: "e.g. Fridge" },
  { puzzleId: 15, name: "Clock Cipher", location: "Chair", maxLen: 5, placeholder: "e.g. Chair" },
  { puzzleId: 16, name: "Strip Puzzle", location: "Pillow", maxLen: 6, placeholder: "e.g. Pillow" },
  { puzzleId: 17, name: "Braille Cipher", location: "Cupboard", maxLen: 10, placeholder: "e.g. Cupboard" },
  { puzzleId: 18, name: "Hue Match Grid", location: "Couch", maxLen: 6, placeholder: "e.g. Couch" },
  { puzzleId: 19, name: "Keypad Tap Code", location: "Fridge", maxLen: 10, placeholder: "e.g. Fridge" },
  { puzzleId: 20, name: "Easter Egg Count Wheel", location: "Shower", maxLen: 6, placeholder: "e.g. Shower" },
  { puzzleId: 21, name: "Arrow Grid Path Code", location: "Laundry", maxLen: 10, placeholder: "e.g. Laundry" },
  { puzzleId: 22, name: "Shape Sides Odd/Even Code", location: "Pantry", maxLen: 6, placeholder: "e.g. Pantry" },
  { puzzleId: 23, name: "Lock and Key Cipher", location: "Couch", maxLen: 5, placeholder: "e.g. Couch" },
  { puzzleId: 24, name: "Bunny & Chick Dice Puzzle", location: "Dining Table", maxLen: 12, placeholder: "e.g. Dining Table" },
  { puzzleId: 25, name: "Easter Cookie Letter Shift", location: "Laundry", maxLen: 8, placeholder: "e.g. Laundry" },
  { puzzleId: 26, name: "Spot The Difference", location: "Television", maxLen: 10, placeholder: "Television", isStatic: true },
  { puzzleId: 27, name: "Bunny Board Riddle", location: "Fridge", maxLen: 12, placeholder: "e.g. Fridge", isStatic: true },
  { puzzleId: 28, name: "Picture Puzzle", location: "Trash Can", maxLen: 15, placeholder: "e.g. Trash Can", isStatic: true },
  { puzzleId: 29, name: "Crossword Riddle", location: "Couch", maxLen: 5, placeholder: "e.g. Couch", isStatic: true },
  { puzzleId: 30, name: "Color Coded", location: "Dining Table", maxLen: 12, placeholder: "Dining Table", isStatic: true },
  { puzzleId: 31, name: "5x5 Coordinate Word Grid", location: "Door", maxLen: 15, placeholder: "Door", isStatic: true },
  { puzzleId: 32, name: "Picture Rebus Puzzle", location: "Sink", maxLen: 4, placeholder: "Sink", isStatic: true }
];

export const MASTER_DYNAMIC_PUZZLES = [
  { puzzleId: 13, name: "Secret Egg Decoder", maxLen: 8 },
  { puzzleId: 6, name: "Missing Letters", maxLen: 15 },
  { puzzleId: 5, name: "Wheel Decoder", maxLen: 14 },
  { puzzleId: 1, name: "Pigpen Cipher", maxLen: 12 },
  { puzzleId: 4, name: "Morse Code", maxLen: 12 },
  { puzzleId: 12, name: "Grid Arrow Decoder", maxLen: 11 },
  { puzzleId: 7, name: "Egg Maze", maxLen: 10 },
  { puzzleId: 14, name: "Mirrored Letter Grid", maxLen: 10 },
  { puzzleId: 17, name: "Braille Cipher", maxLen: 10 },
  { puzzleId: 19, name: "Keypad Tap Code", maxLen: 10 },
  { puzzleId: 21, name: "Arrow Grid Path Code", maxLen: 10 },
  { puzzleId: 3, name: "Grid Decoder", maxLen: 8 },
  { puzzleId: 9, name: "Hidden Word Grid", maxLen: 8 },
  { puzzleId: 25, name: "Easter Cookie Letter Shift", maxLen: 8 },
  { puzzleId: 16, name: "Strip Puzzle", maxLen: 6 },
  { puzzleId: 10, name: "Egg Arithmetic Cipher", maxLen: 7 },
  { puzzleId: 8, name: "Word Scramble", maxLen: 7 },
  { puzzleId: 20, name: "Easter Egg Count Wheel", maxLen: 6 },
  { puzzleId: 18, name: "Hue Match Grid", maxLen: 6 },
  { puzzleId: 22, name: "Shape Sides Odd/Even Code", maxLen: 6 },
  { puzzleId: 11, name: "Egg Scramble Shape Decoder", maxLen: 6 },
  { puzzleId: 24, name: "Bunny & Chick Dice Puzzle", maxLen: 12 },
  { puzzleId: 23, name: "Lock and Key Cipher", maxLen: 5 },
  { puzzleId: 15, name: "Clock Cipher", maxLen: 5 },
  { puzzleId: 2, name: "Tangled Paths", maxLen: 5 }
];

export const MASTER_STATIC_PUZZLES = [
  { puzzleId: 26, name: "Spot The Difference", location: "TELEVISION", aliases: ["TELEVISION", "TV"], maxLen: 10, isStatic: true },
  { puzzleId: 27, name: "Bunny Board Riddle", location: "FRIDGE", aliases: ["FRIDGE", "REFRIGERATOR"], maxLen: 12, isStatic: true },
  { puzzleId: 28, name: "Picture Puzzle", location: "TRASH CAN", aliases: ["TRASH CAN"], maxLen: 15, isStatic: true },
  { puzzleId: 29, name: "Crossword Riddle", location: "COUCH", aliases: ["COUCH"], maxLen: 5, isStatic: true },
  { puzzleId: 30, name: "Color Coded", location: "DINING TABLE", aliases: ["DINING TABLE"], maxLen: 12, isStatic: true },
  { puzzleId: 31, name: "5x5 Coordinate Word Grid", location: "DOOR", aliases: ["DOOR"], maxLen: 15, isStatic: true },
  { puzzleId: 32, name: "Picture Rebus Puzzle", location: "SINK", aliases: ["SINK"], maxLen: 4, isStatic: true }
];

const PRE_SORTED_DYNAMIC_ASC = [...MASTER_DYNAMIC_PUZZLES]
  .map(p => ({
    ...p,
    noRepeat: p.puzzleId === 21,
    maxUniqueLen: p.puzzleId === 21 ? 9 : 0,
    noAnyDup: p.puzzleId === 20 || p.puzzleId === 6
  }))
  .sort((a, b) => a.maxLen - b.maxLen || ((b.noRepeat || b.noAnyDup || b.maxUniqueLen) ? 1 : 0) - ((a.noRepeat || a.noAnyDup || a.maxUniqueLen) ? 1 : 0) || a.puzzleId - b.puzzleId);
const PRE_SORTED_DYNAMIC_DESC = [...MASTER_DYNAMIC_PUZZLES]
  .map(p => ({
    ...p,
    noRepeat: p.puzzleId === 21,
    maxUniqueLen: p.puzzleId === 21 ? 9 : 0,
    noAnyDup: p.puzzleId === 20 || p.puzzleId === 6
  }))
  .sort((a, b) => b.maxLen - a.maxLen || ((a.noRepeat || a.noAnyDup || a.maxUniqueLen) ? 1 : 0) - ((b.noRepeat || b.noAnyDup || b.maxUniqueLen) ? 1 : 0) || a.puzzleId - b.puzzleId);
const PRE_SORTED_POOL_DESC_LENS = PRE_SORTED_DYNAMIC_DESC.map(p => p.maxLen);
const PRE_SORTED_POOL_ASC_LENS = PRE_SORTED_DYNAMIC_ASC.map(p => p.maxLen);

const STATIC_PUZZLE_BY_KEY = new Map();
MASTER_STATIC_PUZZLES.forEach(sp => {
  const keys = [sp.location, ...(Array.isArray(sp.aliases) ? sp.aliases : [])];
  keys.forEach(k => {
    const up = String(k || '').trim().toUpperCase();
    if (up && !STATIC_PUZZLE_BY_KEY.has(up)) {
      STATIC_PUZZLE_BY_KEY.set(up, sp);
    }
  });
});

const PUZZLE_BY_ID = new Map(
  [...MASTER_DYNAMIC_PUZZLES, ...MASTER_STATIC_PUZZLES].map(p => [p.puzzleId, p])
);

const SEAL_MAGIC = 0x5A3C9E21;

function computeSealTag(idx, puzzleId, maxLen, isStatic) {
  let h = (2166136261 ^ SEAL_MAGIC) >>> 0;
  const vals = [idx + 1, puzzleId, maxLen, isStatic ? 1 : 0];
  for (let i = 0; i < vals.length; i++) {
    h ^= vals[i] & 0xffff;
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

function encodeLockedRef(idx, c) {
  if (!c || typeof c.puzzleId !== 'number') return '';
  const pid = c.puzzleId | 0;
  const maxLen = (Number(c.maxLen) || 15) & 0x1f;
  const isStatic = c.isStatic ? 1 : 0;
  const packed = ((pid & 0x3f) << 6) | ((maxLen & 0x1f) << 1) | isStatic;
  const tag = computeSealTag(idx, pid, maxLen, !!c.isStatic);
  const masked = (packed ^ (tag & 0xfff)) >>> 0;
  return `${masked.toString(36)}.${tag.toString(36)}`;
}

function decodeLockedRef(idx, token) {
  if (typeof token !== 'string' || !token) return null;
  const dot = token.indexOf('.');
  if (dot <= 0) return null;
  const masked = parseInt(token.slice(0, dot), 36);
  const tag = parseInt(token.slice(dot + 1), 36);
  if (!Number.isFinite(masked) || !Number.isFinite(tag)) return null;
  const packed = (masked ^ (tag & 0xfff)) >>> 0;
  const pid = (packed >> 6) & 0x3f;
  const maxLen = (packed >> 1) & 0x1f;
  const isStatic = (packed & 1) === 1;
  if (computeSealTag(idx, pid, maxLen, isStatic) !== (tag >>> 0)) return null;
  const puzzle = PUZZLE_BY_ID.get(pid);
  if (!puzzle || maxLen !== puzzle.maxLen || isStatic !== !!puzzle.isStatic) return null;
  return { puzzleId: puzzle.puzzleId, name: puzzle.name, maxLen: puzzle.maxLen, isStatic };
}

export function normalizeInputClues(rawClues, options = {}) {
  const catalogDefault = (options && options.fixedCatalog) ? ALL_32_CATALOG_CLUES : DEFAULT_HUNT_CLUES;
  const source = Array.isArray(rawClues) && rawClues.length > 0 ? rawClues.slice(0, 32) : catalogDefault;
  return source.map((item, idx) => {
    const rawLoc = typeof item?.location === 'string' ? item.location.slice(0, 200) : '';
    const sanitized = sanitizeLocationInput(rawLoc);
    const cleanedLoc = (options && options.canonicalize)
      ? normalizeLocationCanonical(sanitized)
      : sanitized;
    return {
      location: cleanedLoc,
      placeholder: typeof item?.placeholder === 'string' && item.placeholder
        ? item.placeholder
        : ((catalogDefault[idx] && catalogDefault[idx].placeholder) || `Location #${idx + 1}`),
      disabled: !!item?.disabled,
      staticChecked: item?.staticChecked !== false,
      selectedForHunt: !!item?.selectedForHunt,
      maxLen: Number(item?.maxLen) || 15,
      isStatic: !!item?.isStatic,
      lockedRef: typeof item?.lockedRef === 'string' ? item.lockedRef : ''
    };
  });
}

function canWordUseSlot(word, slot) {
  if (slot.maxLen < word.len) return false;
  if (slot.noRepeat && word.hasDouble) return false;
  if (slot.noAnyDup && word.hasAnyDup) return false;
  if (slot.maxUniqueLen && word.uniqueLen > slot.maxUniqueLen) return false;
  return true;
}

function isFeasibleMapping(words, pool, skipSlotIndex = -1, skipPoolIdx = -1) {
  const activeWords = [];
  for (let i = 0; i < words.length; i++) {
    if (words[i].slotIndex !== skipSlotIndex) activeWords.push(words[i]);
  }
  const activePool = [];
  for (let i = 0; i < pool.length; i++) {
    if (i !== skipPoolIdx) activePool.push(pool[i]);
  }
  if (activeWords.length > activePool.length) return false;
  if (activeWords.length === 0) return true;

  const matchSlot = new Array(activePool.length).fill(-1);
  function tryAssign(wIdx, visited) {
    const w = activeWords[wIdx];
    for (let sIdx = 0; sIdx < activePool.length; sIdx++) {
      if (visited[sIdx] || !canWordUseSlot(w, activePool[sIdx])) continue;
      visited[sIdx] = 1;
      if (matchSlot[sIdx] === -1 || tryAssign(matchSlot[sIdx], visited)) {
        matchSlot[sIdx] = wIdx;
        return true;
      }
    }
    return false;
  }
  for (let wIdx = 0; wIdx < activeWords.length; wIdx++) {
    if (!tryAssign(wIdx, new Uint8Array(activePool.length))) {
      return false;
    }
  }
  return true;
}

function findMaxFeasibleCap(words, skipSlotIndex, candHasDouble, candHasAnyDup = false, candUniqueLen = 0) {
  for (let pIdx = 0; pIdx < PRE_SORTED_DYNAMIC_DESC.length; pIdx++) {
    const cand = PRE_SORTED_DYNAMIC_DESC[pIdx];
    if (cand.noRepeat && candHasDouble) continue;
    if (cand.noAnyDup && candHasAnyDup) continue;
    if (cand.maxUniqueLen && candUniqueLen > cand.maxUniqueLen) continue;
    if (isFeasibleMapping(words, PRE_SORTED_DYNAMIC_DESC, skipSlotIndex, pIdx)) {
      return cand.maxLen;
    }
  }
  for (let pIdx = 0; pIdx < PRE_SORTED_DYNAMIC_DESC.length; pIdx++) {
    if (isFeasibleMapping(words, PRE_SORTED_DYNAMIC_DESC, skipSlotIndex, pIdx)) {
      return PRE_SORTED_DYNAMIC_DESC[pIdx].maxLen;
    }
  }
  return 15;
}

function computeAllMaxCapacitiesInPlace(huntClues) {
  const dynamicWords = [];
  for (let idx = 0; idx < huntClues.length; idx++) {
    const c = huntClues[idx];
    if (c.disabled) continue;
    const trimmed = (c.location || '').trim();
    if (!trimmed) continue;
    if (STATIC_PUZZLE_BY_KEY.has(trimmed.toUpperCase())) continue;
    const ll = getLetterCount(trimmed);
    if (ll > 0) {
      dynamicWords.push({
        slotIndex: idx,
        len: ll,
        hasDouble: hasConsecutiveDuplicateLetters(trimmed),
        hasAnyDup: hasAnyDuplicateLetter(trimmed),
        uniqueLen: getUniqueLetterCount(trimmed)
      });
    }
  }

  for (let idx = 0; idx < huntClues.length; idx++) {
    const c = huntClues[idx];
    if (c.disabled) {
      c.maxCap = c.maxLen || 15;
      continue;
    }
    const upper = (c.location || '').trim().toUpperCase();
    const staticMatch = STATIC_PUZZLE_BY_KEY.get(upper);
    if (staticMatch) {
      c.maxCap = staticMatch.maxLen;
      continue;
    }

    const candHasDouble = hasConsecutiveDuplicateLetters(c.location);
    const candHasAnyDup = hasAnyDuplicateLetter(c.location);
    const candUniqueLen = getUniqueLetterCount(c.location);
    c.maxCap = findMaxFeasibleCap(dynamicWords, idx, candHasDouble, candHasAnyDup, candUniqueLen);
    if (!c.isStatic && getLetterCount(c.location) > c.maxCap) {
      c.location = limitToMaxLetters(c.location, c.maxCap);
    }
  }
}

export function getMaxAvailableCapacityForSpot(huntClues, slotIndex, testValue) {
  if (typeof slotIndex !== 'number' || !huntClues[slotIndex] || huntClues[slotIndex].disabled) {
    return 15;
  }

  const locToCheck = typeof testValue === 'string' ? testValue : (huntClues[slotIndex].location || '');
  const staticMatch = STATIC_PUZZLE_BY_KEY.get(locToCheck.trim().toUpperCase());
  if (staticMatch) return staticMatch.maxLen;

  const candHasDouble = hasConsecutiveDuplicateLetters(locToCheck);
  const candHasAnyDup = hasAnyDuplicateLetter(locToCheck);
  const candUniqueLen = getUniqueLetterCount(locToCheck);
  const otherWords = [];
  for (let i = 0; i < huntClues.length; i++) {
    const c = huntClues[i];
    if (c.disabled || i === slotIndex) continue;
    const loc = (c.location || '').trim();
    if (!loc || STATIC_PUZZLE_BY_KEY.has(loc.toUpperCase())) continue;
    const ll = getLetterCount(loc);
    if (ll > 0) {
      otherWords.push({
        slotIndex: i,
        len: ll,
        hasDouble: hasConsecutiveDuplicateLetters(loc),
        hasAnyDup: hasAnyDuplicateLetter(loc),
        uniqueLen: getUniqueLetterCount(loc)
      });
    }
  }

  return findMaxFeasibleCap(otherWords, -1, candHasDouble, candHasAnyDup, candUniqueLen);
}

export function recalculateDynamicClueMapping(rawClues, options = {}) {
  const huntClues = normalizeInputClues(rawClues, options);
  const activeClues = huntClues.filter(c => !c.disabled);
  if (!activeClues.length) return huntClues;

  if (options && options.fixedCatalog) {
    for (let idx = 0; idx < huntClues.length; idx++) {
      const c = huntClues[idx];
      const def = ALL_32_CATALOG_CLUES[idx];
      if (def) {
        c.puzzleId = def.puzzleId;
        c.name = def.name;
        c.maxLen = def.maxLen;
        c.maxCap = def.maxLen;
        c.isStatic = !!def.isStatic;
        if (!c.placeholder || c.placeholder.includes('Missing') || c.placeholder.includes('Decoder') || c.placeholder.includes('Cipher') || c.placeholder.includes('Maze') || c.placeholder.includes('Scramble') || c.placeholder.includes('Paths')) {
          c.placeholder = def.placeholder || `Location #${idx + 1}`;
        }
        if (!(options && options.skipMaxCap) && !c.isStatic && getLetterCount(c.location) > c.maxLen) {
          c.location = limitToMaxLetters(c.location, c.maxLen);
        }
      }
    }
    return huntClues;
  }

  if (options && options.preserveLocked) {
    const seenPuzzleIds = new Set();
    let allLockedValid = true;
    const decodedList = new Array(huntClues.length);
    for (let idx = 0; idx < huntClues.length; idx++) {
      const c = huntClues[idx];
      if (c.disabled) continue;
      const decoded = decodeLockedRef(idx, c.lockedRef);
      if (!decoded || seenPuzzleIds.has(decoded.puzzleId)) {
        allLockedValid = false;
        break;
      }
      seenPuzzleIds.add(decoded.puzzleId);
      decodedList[idx] = decoded;
    }
    if (allLockedValid) {
      for (let idx = 0; idx < huntClues.length; idx++) {
        const c = huntClues[idx];
        const decoded = decodedList[idx];
        if (!c.disabled && decoded) {
          c.puzzleId = decoded.puzzleId;
          c.name = decoded.name;
          c.maxLen = decoded.maxLen;
          c.isStatic = !!decoded.isStatic;
          c.maxCap = decoded.maxLen;
          if (!c.isStatic && getLetterCount(c.location) > c.maxLen) {
            c.location = limitToMaxLetters(c.location, c.maxLen);
          }
        }
      }
      return huntClues;
    }
  }

  const availDynamic = [...PRE_SORTED_DYNAMIC_ASC];
  const availStatic = [...MASTER_STATIC_PUZZLES];
  const assigned = new Map();

  // PREFERENCE 1: Static Puzzle Matching (Exact location or alias match)
  activeClues.forEach(c => {
    const cleanLoc = (c.location || '').trim().toUpperCase();
    if (!cleanLoc) return;
    const candidate = STATIC_PUZZLE_BY_KEY.get(cleanLoc);
    const sIdx = candidate ? availStatic.indexOf(candidate) : -1;
    if (sIdx !== -1) {
      assigned.set(c, availStatic[sIdx]);
      c.isStatic = true;
      availStatic.splice(sIdx, 1);
    } else {
      c.isStatic = false;
    }
  });

  // PREFERENCE 2: Dynamic Puzzle Freeflow Matching (Smallest available puzzle first, respecting Puzzle 20 & 21 constraints)
  const wordsInfo = [];
  for (let idx = 0; idx < huntClues.length; idx++) {
    const c = huntClues[idx];
    if (c.disabled || assigned.has(c)) continue;
    const wlen = getLetterCount(c.location);
    if (wlen > 0) {
      wordsInfo.push({
        clue: c,
        slotIndex: idx,
        len: wlen,
        hasDouble: hasConsecutiveDuplicateLetters(c.location),
        hasAnyDup: hasAnyDuplicateLetter(c.location),
        uniqueLen: getUniqueLetterCount(c.location),
        origIndex: idx
      });
    }
  }

  const constraintScore = (w) => (w.hasAnyDup ? 4 : 0) + (w.hasDouble ? 2 : 0) + (w.uniqueLen > 9 ? 1 : 0);
  wordsInfo.sort((a, b) => a.len - b.len || constraintScore(b) - constraintScore(a) || a.origIndex - b.origIndex);

  wordsInfo.forEach((item, wIdx) => {
    if (!availDynamic.length) return;
    const wlen = item.len;
    const restWords = wordsInfo.slice(wIdx + 1);
    let chosenIdx = -1;

    for (let i = 0; i < availDynamic.length; i++) {
      const p = availDynamic[i];
      if (!canWordUseSlot(item, p)) continue;
      if (isFeasibleMapping(restWords, availDynamic, -1, i)) {
        chosenIdx = i;
        break;
      }
    }
    if (chosenIdx === -1) {
      for (let i = 0; i < availDynamic.length; i++) {
        if (canWordUseSlot(item, availDynamic[i])) {
          chosenIdx = i;
          break;
        }
      }
    }
    if (chosenIdx === -1) {
      for (let i = 0; i < availDynamic.length; i++) {
        if (availDynamic[i].maxLen >= wlen) {
          chosenIdx = i;
          break;
        }
      }
    }
    if (chosenIdx === -1) {
      for (let i = availDynamic.length - 1; i >= 0; i--) {
        const p = availDynamic[i];
        if (!(item.hasDouble && p.noRepeat) && !(item.hasAnyDup && p.noAnyDup) && !(p.maxUniqueLen && item.uniqueLen > p.maxUniqueLen)) {
          chosenIdx = i;
          break;
        }
      }
      if (chosenIdx === -1) chosenIdx = availDynamic.length - 1;
    }
    if (chosenIdx !== -1) {
      assigned.set(item.clue, availDynamic[chosenIdx]);
      availDynamic.splice(chosenIdx, 1);
    }
  });

  // Pass 3: Empty clues
  const emptyClues = activeClues.filter(c => !assigned.has(c));
  emptyClues.forEach(c => {
    if (availDynamic.length > 0) {
      assigned.set(c, availDynamic.shift());
    } else if (availStatic.length > 0) {
      assigned.set(c, availStatic.shift());
      c.isStatic = true;
    }
  });

  // Apply assignments
  for (let idx = 0; idx < huntClues.length; idx++) {
    const c = huntClues[idx];
    if (c.disabled) continue;
    const p = assigned.get(c);
    if (p) {
      c.puzzleId = p.puzzleId;
      c.name = p.name;
      c.maxLen = p.maxLen;
      c.isStatic = !!p.isStatic;
    }
    if (!c.placeholder || c.placeholder.includes('Missing') || c.placeholder.includes('Decoder') || c.placeholder.includes('Cipher') || c.placeholder.includes('Maze') || c.placeholder.includes('Scramble') || c.placeholder.includes('Paths')) {
      c.placeholder = (DEFAULT_HUNT_CLUES[idx] && DEFAULT_HUNT_CLUES[idx].placeholder) ? DEFAULT_HUNT_CLUES[idx].placeholder : `Location #${idx + 1}`;
    }
  }

  if (options && options.skipMaxCap) {
    return huntClues;
  }

  // Compute max available capacity for each slot & enforce letter ceiling if needed
  computeAllMaxCapacitiesInPlace(huntClues);

  return huntClues;
}

export function getActiveHuntClues(huntClues, inStep2Or3 = false, options = {}) {
  if (Array.isArray(huntClues) && huntClues.length > 0) {
    if (inStep2Or3) {
      return huntClues.filter(c => {
        if (c.disabled) return false;
        if (c.isStatic) return c.staticChecked !== false;
        return !!c.selectedForHunt;
      });
    }
    return huntClues.filter(c => {
      if (c.disabled) return false;
      if (c.isStatic) return c.staticChecked !== false;
      return getLetterCount(c.location) > 0;
    });
  }
  return (options && options.fixedCatalog) ? ALL_32_CATALOG_CLUES : DEFAULT_HUNT_CLUES;
}

/**
 * Strips sensitive internal fields (puzzleId, algorithm hints) before sending
 * clue state back to the public frontend.
 */
export function toPublicClues(mappedClues) {
  return mappedClues.map((c, idx) => ({
    location: c.location || '',
    placeholder: c.placeholder || '',
    maxLen: c.maxLen || 15,
    maxCap: c.maxCap || 15,
    isStatic: !!c.isStatic,
    noConsecutiveRepeats: c.puzzleId === 21,
    maxUniqueLetters: c.puzzleId === 21 ? 9 : 0,
    lockedRef: encodeLockedRef(idx, c),
    disabled: !!c.disabled,
    staticChecked: c.staticChecked !== false,
    selectedForHunt: !!c.selectedForHunt
  }));
}

export function getPublicSlotLimits() {
  return {
    dynamicPool: MASTER_DYNAMIC_PUZZLES.map(p => p.maxLen),
    noRepeatCaps: MASTER_DYNAMIC_PUZZLES.filter(p => p.puzzleId === 21).map(p => p.maxLen),
    maxUniqueCaps: MASTER_DYNAMIC_PUZZLES.filter(p => p.puzzleId === 21).map(p => ({ maxLen: p.maxLen, maxUniqueLen: 9 })),
    noAnyDupCaps: MASTER_DYNAMIC_PUZZLES.filter(p => p.puzzleId === 20 || p.puzzleId === 6).map(p => p.maxLen),
    staticRules: MASTER_STATIC_PUZZLES.map(sp => {
      const merged = [sp.location, ...(Array.isArray(sp.aliases) ? sp.aliases : [])]
        .map(s => String(s || '').trim().toUpperCase())
        .filter(Boolean);
      return {
        keys: Array.from(new Set(merged)),
        maxLen: sp.maxLen
      };
    })
  };
}

export function getInitialDefaultPublicState(options = {}) {
  const fixedCatalog = !!(options && options.fixedCatalog);
  const seed = fixedCatalog ? ALL_32_CATALOG_CLUES : DEFAULT_HUNT_CLUES;
  const initial = seed.map(item => ({
    ...item,
    selectedForHunt: !item.disabled && (item.isStatic ? item.staticChecked !== false : getLetterCount(item.location) > 0)
  }));
  const mapped = recalculateDynamicClueMapping(initial, { fixedCatalog });
  return toPublicClues(mapped);
}

