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

export function getLetterCount(str) {
  if (!str) return 0;
  return String(str).replace(/[^a-zA-Z]/g, '').length;
}

export function limitToMaxLetters(str, maxLetters) {
  if (!str) return '';
  let count = 0;
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (/[a-zA-Z]/.test(ch)) {
      if (count >= maxLetters) break;
      count++;
    }
    result += ch;
  }
  return result;
}

export function normalizeInputClues(rawClues) {
  const source = Array.isArray(rawClues) && rawClues.length > 0 ? rawClues : DEFAULT_HUNT_CLUES;
  return source.map((item, idx) => ({
    location: typeof item?.location === 'string' ? item.location.replace(/[0-9]/g, '') : '',
    placeholder: typeof item?.placeholder === 'string' && item.placeholder
      ? item.placeholder
      : ((DEFAULT_HUNT_CLUES[idx] && DEFAULT_HUNT_CLUES[idx].placeholder) || `Location #${idx + 1}`),
    disabled: !!item?.disabled,
    staticChecked: item?.staticChecked !== false,
    selectedForHunt: !!item?.selectedForHunt,
    maxLen: Number(item?.maxLen) || 15,
    isStatic: !!item?.isStatic
  }));
}

export function getMaxAvailableCapacityForSpot(huntClues, slotIndex, testValue) {
  if (typeof slotIndex !== 'number' || !huntClues[slotIndex] || huntClues[slotIndex].disabled) {
    return 15;
  }

  const locToCheck = typeof testValue === 'string' ? testValue : (huntClues[slotIndex].location || '');
  const currentLoc = locToCheck.trim().toUpperCase();
  const staticMatch = MASTER_STATIC_PUZZLES.find(sp =>
    sp.location === currentLoc || (sp.aliases && sp.aliases.includes(currentLoc))
  );
  if (staticMatch) return staticMatch.maxLen;

  const activeClues = huntClues.filter(c => !c.disabled);
  const otherWords = [];
  activeClues.forEach(c => {
    const origIdx = huntClues.indexOf(c);
    if (origIdx === slotIndex) return;
    const loc = (c.location || '').trim();
    if (!loc) return;
    if (MASTER_STATIC_PUZZLES.some(sp => sp.location === loc.toUpperCase() || (sp.aliases && sp.aliases.includes(loc.toUpperCase())))) return;
    const ll = getLetterCount(loc);
    if (ll > 0) otherWords.push(ll);
  });

  function isFeasible(wordsLens, poolLens) {
    const wSorted = [...wordsLens].sort((a, b) => b - a);
    const pSorted = [...poolLens].sort((a, b) => b - a);
    if (wSorted.length > pSorted.length) return false;
    for (let i = 0; i < wSorted.length; i++) {
      if (pSorted[i] < wSorted[i]) return false;
    }
    return true;
  }

  const sortedPool = [...MASTER_DYNAMIC_PUZZLES].sort((a, b) => b.maxLen - a.maxLen);
  for (let i = 0; i < sortedPool.length; i++) {
    const cand = sortedPool[i];
    const poolAfter = MASTER_DYNAMIC_PUZZLES.map(p => p.maxLen);
    const removeIdx = poolAfter.indexOf(cand.maxLen);
    if (removeIdx !== -1) poolAfter.splice(removeIdx, 1);
    if (isFeasible(otherWords, poolAfter)) {
      return cand.maxLen;
    }
  }
  return 15;
}

export function recalculateDynamicClueMapping(rawClues) {
  const huntClues = normalizeInputClues(rawClues);
  const activeClues = huntClues.filter(c => !c.disabled);
  if (!activeClues.length) return huntClues;

  const availDynamic = MASTER_DYNAMIC_PUZZLES.map(p => ({ ...p }));
  const availStatic = MASTER_STATIC_PUZZLES.map(p => ({ ...p }));
  const assigned = new Map();

  // PREFERENCE 1: Static Puzzle Matching (Exact location or alias match)
  activeClues.forEach(c => {
    const cleanLoc = (c.location || '').trim().toUpperCase();
    if (!cleanLoc) return;
    const sIdx = availStatic.findIndex(sp =>
      sp.location === cleanLoc || (sp.aliases && sp.aliases.includes(cleanLoc))
    );
    if (sIdx !== -1) {
      assigned.set(c, availStatic[sIdx]);
      c.isStatic = true;
      availStatic.splice(sIdx, 1);
    } else {
      c.isStatic = false;
    }
  });

  // PREFERENCE 2: Dynamic Puzzle Freeflow Matching
  availDynamic.sort((a, b) => a.maxLen - b.maxLen || a.puzzleId - b.puzzleId);

  const wordsInfo = [];
  activeClues.forEach(c => {
    if (assigned.has(c)) return;
    const wlen = getLetterCount(c.location);
    if (wlen > 0) {
      wordsInfo.push({ clue: c, len: wlen, origIndex: huntClues.indexOf(c) });
    }
  });

  wordsInfo.sort((a, b) => a.len - b.len || a.origIndex - b.origIndex);

  wordsInfo.forEach(item => {
    if (!availDynamic.length) return;
    const wlen = item.len;
    let chosenIdx = -1;
    for (let i = 0; i < availDynamic.length; i++) {
      if (availDynamic[i].maxLen >= wlen) {
        chosenIdx = i;
        break;
      }
    }
    if (chosenIdx === -1) {
      chosenIdx = availDynamic.length - 1;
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

  // Apply assignments & compute safe public capacities
  activeClues.forEach(c => {
    const p = assigned.get(c);
    if (p) {
      c.puzzleId = p.puzzleId;
      c.name = p.name;
      c.maxLen = p.maxLen;
      c.isStatic = !!p.isStatic;
    }
    const idx = huntClues.indexOf(c);
    if (!c.placeholder || c.placeholder.includes('Missing') || c.placeholder.includes('Decoder') || c.placeholder.includes('Cipher') || c.placeholder.includes('Maze') || c.placeholder.includes('Scramble') || c.placeholder.includes('Paths')) {
      c.placeholder = (DEFAULT_HUNT_CLUES[idx] && DEFAULT_HUNT_CLUES[idx].placeholder) ? DEFAULT_HUNT_CLUES[idx].placeholder : `Location #${idx + 1}`;
    }
  });

  // Compute max available capacity for each slot & enforce letter ceiling if needed
  huntClues.forEach((c, idx) => {
    c.maxCap = !c.disabled ? getMaxAvailableCapacityForSpot(huntClues, idx) : (c.maxLen || 15);
    if (!c.isStatic && getLetterCount(c.location) > c.maxCap) {
      c.location = limitToMaxLetters(c.location, c.maxCap);
    }
  });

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
  return mappedClues.map(c => ({
    location: c.location || '',
    placeholder: c.placeholder || '',
    maxLen: c.maxLen || 15,
    maxCap: c.maxCap || 15,
    isStatic: !!c.isStatic,
    disabled: !!c.disabled,
    staticChecked: c.staticChecked !== false,
    selectedForHunt: !!c.selectedForHunt
  }));
}

export function getPublicSlotLimits() {
  return {
    dynamicPool: MASTER_DYNAMIC_PUZZLES.map(p => p.maxLen),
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

