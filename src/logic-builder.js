/**
 * Protected Logic Builder:
 * Dynamic clue capacity solver and puzzle assignment engine.
 * Kept strictly on the backend so puzzle constraints and mapping algorithms
 * are never exposed to the client browser.
 */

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
  .map(p => ({ ...p, noRepeat: p.puzzleId === 21 }))
  .sort((a, b) => a.maxLen - b.maxLen || (a.noRepeat ? 1 : 0) - (b.noRepeat ? 1 : 0) || a.puzzleId - b.puzzleId);
const PRE_SORTED_DYNAMIC_DESC = [...MASTER_DYNAMIC_PUZZLES]
  .map(p => ({ ...p, noRepeat: p.puzzleId === 21 }))
  .sort((a, b) => b.maxLen - a.maxLen || (a.noRepeat ? 1 : 0) - (b.noRepeat ? 1 : 0) || a.puzzleId - b.puzzleId);
const PRE_SORTED_POOL_DESC_LENS = PRE_SORTED_DYNAMIC_DESC.map(p => p.maxLen);
const PRE_SORTED_POOL_ASC_LENS = PRE_SORTED_DYNAMIC_ASC.map(p => p.maxLen);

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

export function normalizeInputClues(rawClues) {
  const source = Array.isArray(rawClues) && rawClues.length > 0 ? rawClues : DEFAULT_HUNT_CLUES;
  return source.map((item, idx) => {
    const rawLoc = typeof item?.location === 'string' ? item.location : '';
    const cleanedLoc = /[0-9]/.test(rawLoc) ? rawLoc.replace(/[0-9]/g, '') : rawLoc;
    return {
      location: cleanedLoc,
      placeholder: typeof item?.placeholder === 'string' && item.placeholder
        ? item.placeholder
        : ((DEFAULT_HUNT_CLUES[idx] && DEFAULT_HUNT_CLUES[idx].placeholder) || `Location #${idx + 1}`),
      disabled: !!item?.disabled,
      staticChecked: item?.staticChecked !== false,
      selectedForHunt: !!item?.selectedForHunt,
      maxLen: Number(item?.maxLen) || 15,
      isStatic: !!item?.isStatic,
      lockedRef: typeof item?.lockedRef === 'string' ? item.lockedRef : ''
    };
  });
}

function isFeasibleAvoidingNoRepeat(words, pool, skipSlotIndex = -1, skipPoolIdx = -1) {
  let effectiveWords = 0;
  for (let i = 0; i < words.length; i++) {
    if (words[i].slotIndex !== skipSlotIndex) effectiveWords++;
  }
  const effectivePool = (skipPoolIdx >= 0 && skipPoolIdx < pool.length) ? pool.length - 1 : pool.length;
  if (effectiveWords > effectivePool) return false;
  if (effectiveWords === 0) return true;

  const regularSlots = [];
  const noRepeatSlots = [];
  for (let i = 0; i < pool.length; i++) {
    if (i === skipPoolIdx) continue;
    if (pool[i].noRepeat) noRepeatSlots.push(pool[i]);
    else regularSlots.push(pool[i]);
  }
  regularSlots.sort((a, b) => b.maxLen - a.maxLen);
  noRepeatSlots.sort((a, b) => b.maxLen - a.maxLen);

  const maxRestrictedCap = noRepeatSlots.length > 0 ? noRepeatSlots[0].maxLen : 0;
  const longWords = [];
  const cleanShortWords = [];
  const doubleShortWords = [];

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    if (w.slotIndex === skipSlotIndex) continue;
    if (w.len > maxRestrictedCap) {
      longWords.push(w);
    } else if (w.hasDouble) {
      doubleShortWords.push(w);
    } else {
      cleanShortWords.push(w);
    }
  }

  longWords.sort((a, b) => b.len - a.len);
  if (longWords.length > regularSlots.length) return false;
  for (let i = 0; i < longWords.length; i++) {
    if (regularSlots[i].maxLen < longWords[i].len) return false;
  }

  const remRegular = regularSlots.slice(longWords.length);
  cleanShortWords.sort((a, b) => b.len - a.len);

  let cIdx = 0;
  for (let i = 0; i < noRepeatSlots.length; i++) {
    const cap = noRepeatSlots[i].maxLen;
    if (cIdx < cleanShortWords.length && cleanShortWords[cIdx].len <= cap) {
      cIdx++;
    }
  }

  const remainingWords = cleanShortWords.slice(cIdx).concat(doubleShortWords).sort((a, b) => b.len - a.len);
  if (remainingWords.length > remRegular.length) return false;
  for (let i = 0; i < remainingWords.length; i++) {
    if (remRegular[i].maxLen < remainingWords[i].len) return false;
  }
  return true;
}

function findMaxFeasibleCap(words, skipSlotIndex, candHasDouble) {
  for (let pIdx = 0; pIdx < PRE_SORTED_DYNAMIC_DESC.length; pIdx++) {
    const cand = PRE_SORTED_DYNAMIC_DESC[pIdx];
    if (cand.noRepeat && candHasDouble) continue;
    if (isFeasibleAvoidingNoRepeat(words, PRE_SORTED_DYNAMIC_DESC, skipSlotIndex, pIdx)) {
      return cand.maxLen;
    }
  }
  for (let pIdx = 0; pIdx < PRE_SORTED_DYNAMIC_DESC.length; pIdx++) {
    if (isFeasibleAvoidingNoRepeat(words, PRE_SORTED_DYNAMIC_DESC, skipSlotIndex, pIdx)) {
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
        hasDouble: hasConsecutiveDuplicateLetters(trimmed)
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
    c.maxCap = findMaxFeasibleCap(dynamicWords, idx, candHasDouble);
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
        hasDouble: hasConsecutiveDuplicateLetters(loc)
      });
    }
  }

  return findMaxFeasibleCap(otherWords, -1, candHasDouble);
}

export function recalculateDynamicClueMapping(rawClues, options = {}) {
  const huntClues = normalizeInputClues(rawClues);
  const activeClues = huntClues.filter(c => !c.disabled);
  if (!activeClues.length) return huntClues;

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

  // PREFERENCE 2: Dynamic Puzzle Freeflow Matching (avoiding Clue 21 for double letters)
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
        origIndex: idx
      });
    }
  }

  wordsInfo.sort((a, b) => a.len - b.len || (b.hasDouble ? 1 : 0) - (a.hasDouble ? 1 : 0) || a.origIndex - b.origIndex);

  wordsInfo.forEach((item, wIdx) => {
    if (!availDynamic.length) return;
    const wlen = item.len;
    const restWords = wordsInfo.slice(wIdx + 1);
    let chosenIdx = -1;

    for (let i = 0; i < availDynamic.length; i++) {
      const p = availDynamic[i];
      if (p.maxLen < wlen) continue;
      if (item.hasDouble && p.noRepeat) continue;
      if (isFeasibleAvoidingNoRepeat(restWords, availDynamic, -1, i)) {
        chosenIdx = i;
        break;
      }
    }
    if (chosenIdx === -1) {
      for (let i = 0; i < availDynamic.length; i++) {
        const p = availDynamic[i];
        if (p.maxLen >= wlen && !(item.hasDouble && p.noRepeat)) {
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
      if (item.hasDouble) {
        for (let i = availDynamic.length - 1; i >= 0; i--) {
          if (!availDynamic[i].noRepeat) {
            chosenIdx = i;
            break;
          }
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

export function getActiveHuntClues(huntClues, inStep2Or3 = false) {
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
      return (c.location || '').trim().length > 0;
    });
  }
  return DEFAULT_HUNT_CLUES;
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

export function getInitialDefaultPublicState() {
  const initial = DEFAULT_HUNT_CLUES.map(item => ({
    ...item,
    selectedForHunt: !item.disabled && (item.isStatic ? item.staticChecked !== false : (item.location || '').trim().length > 0)
  }));
  const mapped = recalculateDynamicClueMapping(initial);
  return toPublicClues(mapped);
}

