/**
 * Protected Clue Catalog, Capacity Solver & Cipher Data (Cloudflare Worker only — never shipped to frontend).
 */
    const EmbeddedAssets = {
      theme1Borders: {
        1: "assets/theme 1/border/Border 1.png",
        2: "assets/theme 1/border/Border 2.png",
        3: "assets/theme 1/border/Border 3.png"
      },
      theme2Eggs: {
        1: "assets/theme 2/eggs/E1.png",
        2: "assets/theme 2/eggs/E2.png",
        3: "assets/theme 2/eggs/E3.png",
        4: "assets/theme 2/eggs/E4.png",
        5: "assets/theme 2/eggs/E5.png",
        6: "assets/theme 2/eggs/E6.png",
        7: "assets/theme 2/eggs/E7.png",
        8: "assets/theme 2/eggs/E8.png",
        9: "assets/theme 2/eggs/E9.png",
        10: "assets/theme 2/eggs/E10.png",
        11: "assets/theme 2/eggs/E11.png",
        12: "assets/theme 2/eggs/E12.png",
        13: "assets/theme 2/eggs/E13.png",
        14: "assets/theme 2/eggs/E14.png",
        15: "assets/theme 2/eggs/E15.png",
        16: "assets/theme 2/eggs/E16.png",
        17: "assets/theme 2/eggs/E17.png",
        18: "assets/theme 2/eggs/E18.png",
        19: "assets/theme 2/eggs/E19.png",
        20: "assets/theme 2/eggs/E20.png",
        38: "assets/theme 2/eggs/38.png",
        39: "assets/theme 2/eggs/39.png",
        40: "assets/theme 2/eggs/40.png",
        41: "assets/theme 2/eggs/41.png",
        42: "assets/theme 2/eggs/42.png",
        43: "assets/theme 2/eggs/43.png",
        44: "assets/theme 2/eggs/44.png",
        45: "assets/theme 2/eggs/45.png",
        46: "assets/theme 2/eggs/46.png",
        47: "assets/theme 2/eggs/47.png",
        48: "assets/theme 2/eggs/48.png",
        49: "assets/theme 2/eggs/49.png"
      },
      theme3Border: "assets/theme 3/border.png",
      theme4Borders: {
        1: "assets/theme 4/border 1.png",
        2: "assets/theme 4/border 2.png",
        3: "assets/theme 4/border 3.png",
        4: "assets/theme 4/border 4.png",
        5: "assets/theme 4/border 5.png",
        6: "assets/theme 4/border 6.png",
        7: "assets/theme 4/border 7.png",
        8: "assets/theme 4/border 8.png",
        9: "assets/theme 4/border 9.png",
        10: "assets/theme 4/border 10.png",
        11: "assets/theme 4/border 11.png",
        12: "assets/theme 4/border 12.png"
      },
      theme1Graphics: {
        1: "assets/graphics/theme1/1.png",
        2: "assets/graphics/theme1/2.png",
        3: "assets/graphics/theme1/3.png",
        4: "assets/graphics/theme1/4.png",
        5: "assets/graphics/theme1/5.png",
        6: "assets/graphics/theme1/6.png",
        7: "assets/graphics/theme1/7.png",
        8: "assets/graphics/theme1/8.png",
        9: "assets/graphics/theme1/9.png",
        10: "assets/graphics/theme1/10.png",
        11: "assets/graphics/theme1/11.png",
        12: "assets/graphics/theme1/12.png"
      },
      theme3Graphics: {
        1: "assets/graphics/theme3/1.png",
        2: "assets/graphics/theme3/2.png",
        3: "assets/graphics/theme3/3.png",
        4: "assets/graphics/theme3/4.png",
        5: "assets/graphics/theme3/5.png",
        6: "assets/graphics/theme3/6.png",
        7: "assets/graphics/theme3/7.png",
        8: "assets/graphics/theme3/8.png",
        9: "assets/graphics/theme3/9.png",
        10: "assets/graphics/theme3/10.png",
        11: "assets/graphics/theme3/11.png"
      }
    };

const DEFAULT_CLUES_32 = [
      { puzzleId: 1, name: "Pigpen Cipher", location: "Kitchen Table", maxLen: 12, placeholder: "e.g. Kitchen Table" },
      { puzzleId: 2, name: "Tangled Paths", location: "Chair", maxLen: 5, placeholder: "e.g. Chair" },
      { puzzleId: 3, name: "Grid Decoder", location: "Armchair", maxLen: 8, placeholder: "e.g. Armchair" },
      { puzzleId: 4, name: "Morse Code", location: "Bedroom Shelf", maxLen: 12, placeholder: "e.g. Bedroom Shelf" },
      { puzzleId: 5, name: "Wheel Decoder", location: "Bathroom Mirror", maxLen: 14, placeholder: "e.g. Bathroom Mirror" },
      { puzzleId: 6, name: "Missing Letters", location: "Dish Towel", maxLen: 15, placeholder: "e.g. Dish Towel" },
      { puzzleId: 7, name: "Egg Maze", location: "Pillowcase", maxLen: 10, placeholder: "e.g. Pillowcase" },
      { puzzleId: 8, name: "Word Scramble", location: "Cabinet", maxLen: 7, placeholder: "e.g. Cabinet" },
      { puzzleId: 9, name: "Hidden Word Grid", location: "Wardrobe", maxLen: 8, placeholder: "e.g. Wardrobe" },
      { puzzleId: 10, name: "Egg Arithmetic Cipher", location: "Bathtub", maxLen: 7, placeholder: "e.g. Bathtub" },
      { puzzleId: 11, name: "Egg Scramble Shape Decoder", location: "Stairs", maxLen: 6, placeholder: "e.g. Stairs" },
      { puzzleId: 12, name: "Grid Arrow Decoder", location: "Laundry Room", maxLen: 11, placeholder: "e.g. Laundry Room" },
      { puzzleId: 13, name: "Secret Egg Decoder", location: "Bookcase", maxLen: 8, placeholder: "e.g. Bookcase" },
      { puzzleId: 14, name: "Mirrored Letter Grid", location: "Tablecloth", maxLen: 10, placeholder: "e.g. Tablecloth" },
      { puzzleId: 15, name: "Clock Cipher", location: "Table", maxLen: 5, placeholder: "e.g. Table" },
      { puzzleId: 16, name: "Strip Puzzle", location: "Mirror", maxLen: 6, placeholder: "e.g. Mirror" },
      { puzzleId: 17, name: "Braille Cipher", location: "Living Room", maxLen: 10, placeholder: "e.g. Living Room" },
      { puzzleId: 18, name: "Hue Match Grid", location: "Closet", maxLen: 6, placeholder: "e.g. Closet" },
      { puzzleId: 19, name: "Keypad Tap Code", location: "Coat Closet", maxLen: 10, placeholder: "e.g. Coat Closet" },
      { puzzleId: 20, name: "Easter Egg Count Wheel", location: "Basket", maxLen: 6, placeholder: "e.g. Basket" },
      { puzzleId: 21, name: "Arrow Grid Path Code", location: "Nightstand", maxLen: 10, placeholder: "e.g. Nightstand" },
      { puzzleId: 22, name: "Shape Sides Odd/Even Code", location: "Pantry", maxLen: 6, placeholder: "e.g. Pantry" },
      { puzzleId: 23, name: "Lock and Key Cipher", location: "Stove", maxLen: 5, placeholder: "e.g. Stove" },
      { puzzleId: 24, name: "Bunny & Chick Dice Puzzle", location: "Bathroom Sink", maxLen: 12, placeholder: "e.g. Bathroom Sink" },
      { puzzleId: 25, name: "Easter Cookie Letter Shift", location: "Cupboard", maxLen: 8, placeholder: "e.g. Cupboard" },
      { puzzleId: 26, name: "Spot The Difference", location: "Television", maxLen: 10, placeholder: "Television", isStatic: true },
      { puzzleId: 27, name: "Bunny Board Riddle", location: "Fridge", maxLen: 12, placeholder: "e.g. Fridge", isStatic: true },
      { puzzleId: 28, name: "Picture Puzzle", location: "Trash Can", maxLen: 15, placeholder: "e.g. Trash Can", isStatic: true },
      { puzzleId: 29, name: "Crossword Riddle", location: "Couch", maxLen: 5, placeholder: "e.g. Couch", isStatic: true },
      { puzzleId: 30, name: "Color Coded", location: "Dining Table", maxLen: 12, placeholder: "Dining Table", isStatic: true },
      { puzzleId: 31, name: "5x5 Coordinate Word Grid", location: "Door", maxLen: 15, placeholder: "Door", isStatic: true },
      { puzzleId: 32, name: "Picture Rebus Puzzle", location: "Sink", maxLen: 4, placeholder: "Sink", isStatic: true }
    ];

const DEFAULT_CLUES_24 = [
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

    const MASTER_DYNAMIC_PUZZLES = [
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

    const MASTER_STATIC_PUZZLES = [
      { puzzleId: 26, name: "Spot The Difference", location: "TELEVISION", aliases: ["TELEVISION", "TV"], maxLen: 10, isStatic: true },
      { puzzleId: 27, name: "Bunny Board Riddle", location: "FRIDGE", aliases: ["FRIDGE", "REFRIGERATOR"], maxLen: 12, isStatic: true },
      { puzzleId: 28, name: "Picture Puzzle", location: "TRASH CAN", aliases: ["TRASH CAN"], maxLen: 15, isStatic: true },
      { puzzleId: 29, name: "Crossword Riddle", location: "COUCH", aliases: ["COUCH"], maxLen: 5, isStatic: true },
      { puzzleId: 30, name: "Color Coded", location: "DINING TABLE", aliases: ["DINING TABLE"], maxLen: 12, isStatic: true },
      { puzzleId: 31, name: "5x5 Coordinate Word Grid", location: "DOOR", aliases: ["DOOR"], maxLen: 15, isStatic: true },
      { puzzleId: 32, name: "Picture Rebus Puzzle", location: "SINK", aliases: ["SINK"], maxLen: 4, isStatic: true }
    ];

    function getLetterCount(str) {
      if (!str) return 0;
      return str.replace(/[^a-zA-Z]/g, '').length;
    }

    function sanitizeLocationInput(str) {
      return (str || '').replace(/[^a-zA-Z ]/g, '');
    }

    function normalizeLocationCanonical(str) {
      return sanitizeLocationInput(str).trim().replace(/\s+/g, ' ');
    }

    function getUniqueLetterCount(str) {
      const cleaned = (str || '').toUpperCase().replace(/[^A-Z]/g, '');
      return new Set(cleaned.split('')).size;
    }

    function limitToMaxUniqueLetters(str, maxUnique) {
      if (!str) return '';
      const seen = new Set();
      let result = '';
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if (/[a-zA-Z]/.test(ch)) {
          const up = ch.toUpperCase();
          if (!seen.has(up)) {
            if (seen.size >= maxUnique) break;
            seen.add(up);
          }
        }
        result += ch;
      }
      return result;
    }

    function limitToMaxLetters(str, maxLetters) {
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

    function hasAnyDuplicateLetter(str) {
      const cleaned = (str || '').toUpperCase().replace(/[^A-Z]/g, '');
      return new Set(cleaned.split('')).size < cleaned.length;
    }

    function stripDuplicateLetters(str) {
      if (!str) return '';
      let result = '';
      const seen = new Set();
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if (/[a-zA-Z]/.test(ch)) {
          const up = ch.toUpperCase();
          if (seen.has(up)) continue;
          seen.add(up);
        }
        result += ch;
      }
      return result;
    }

    function hasConsecutiveDuplicateLetters(str) {
      const cleaned = (str || '').toUpperCase().replace(/[^A-Z]/g, '');
      return /([A-Z])\1/.test(cleaned);
    }

    function stripConsecutiveDuplicateLetters(str) {
      if (!str) return '';
      let result = '';
      let prevLetter = '';
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if (/[a-zA-Z]/.test(ch)) {
          const up = ch.toUpperCase();
          if (up === prevLetter) continue;
          prevLetter = up;
        }
        result += ch;
      }
      return result;
    }

    const EggMathCipher = {
      eggMapTheme2: {
        1: "assets/theme 2/eggs/42.png",
        2: "assets/theme 2/eggs/39.png",
        3: "assets/theme 2/eggs/41.png",
        4: "assets/theme 2/eggs/38.png",
        5: "assets/theme 2/eggs/40.png"
      },
      eggMapTheme1: {
        1: "assets/graphics/theme1/3.png",
        2: "assets/graphics/theme1/5.png",
        3: "assets/graphics/theme1/6.png",
        4: "assets/graphics/theme1/4.png",
        5: "assets/graphics/theme1/2.png"
      },
      eggMapTheme3: {
        1: "assets/graphics/clue10/design3/1.png",
        2: "assets/graphics/clue10/design3/2.png",
        3: "assets/graphics/clue10/design3/3.png",
        4: "assets/graphics/clue10/design3/4.png",
        5: "assets/graphics/clue10/design3/5.png"
      },
      getEggMap(themeId = 1) {
        if (themeId === 3) return this.eggMapTheme3;
        if (themeId === 1) return this.eggMapTheme1;
        return this.eggMapTheme2;
      },
      eggMap: {
        1: "assets/theme 2/eggs/42.png",
        2: "assets/theme 2/eggs/39.png",
        3: "assets/theme 2/eggs/41.png",
        4: "assets/theme 2/eggs/38.png",
        5: "assets/theme 2/eggs/40.png"
      },

      library: {
        0: { eggA: 2, op1: "+", eggB: 1, op2: "−", eggC: 3 },
        1: { eggA: 1, op1: "×", eggB: 1, op2: "×", eggC: 1 },
        2: { eggA: 1, op1: "+", eggB: 2, op2: "−", eggC: 1 },
        3: { eggA: 1, op1: "+", eggB: 1, op2: "+", eggC: 1 },
        4: { eggA: 2, op1: "×", eggB: 2, op2: "×", eggC: 1 },
        5: { eggA: 3, op1: "+", eggB: 4, op2: "−", eggC: 2 },
        6: { eggA: 2, op1: "×", eggB: 3, op2: "×", eggC: 1 },
        7: { eggA: 2, op1: "×", eggB: 4, op2: "−", eggC: 1 },
        8: { eggA: 2, op1: "×", eggB: 1, op2: "×", eggC: 4 },
        9: { eggA: 3, op1: "×", eggB: 3, op2: "×", eggC: 1 },
        10: { eggA: 2, op1: "×", eggB: 5, op2: "×", eggC: 1 },
        11: { eggA: 3, op1: "×", eggB: 4, op2: "−", eggC: 1 },
        12: { eggA: 3, op1: "×", eggB: 4, op2: "×", eggC: 1 },
        13: { eggA: 3, op1: "×", eggB: 4, op2: "+", eggC: 1 },
        14: { eggA: 3, op1: "×", eggB: 5, op2: "−", eggC: 1 },
        15: { eggA: 4, op1: "×", eggB: 4, op2: "−", eggC: 1 },
        16: { eggA: 4, op1: "×", eggB: 5, op2: "−", eggC: 4 },
        17: { eggA: 3, op1: "×", eggB: 5, op2: "+", eggC: 2 },
        18: { eggA: 4, op1: "×", eggB: 5, op2: "−", eggC: 2 },
        19: { eggA: 4, op1: "×", eggB: 5, op2: "−", eggC: 1 },
        20: { eggA: 4, op1: "×", eggB: 5, op2: "×", eggC: 1 },
        21: { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 4 },
        22: { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 3 },
        23: { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 2 },
        24: { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 1 },
        25: { eggA: 5, op1: "×", eggB: 5, op2: "×", eggC: 1 }
      },

      refCharNums: { 'L': 15, 'A': 17, 'U': 8, 'N': 21, 'D': 5, 'R': 0, 'Y': 16 },
      numPool: [15, 17, 8, 21, 5, 0, 16, 4, 12, 18, 14, 7, 24, 10, 9, 6, 2, 11, 20],

      generateData(targetWord) {
        const cleanWord = (targetWord || 'LAUNDRY').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 7) || 'LAUNDRY';
        const isRefLaundry = (cleanWord === 'LAUNDRY');

        let equations = [];
        let cipherTable = [];

        if (isRefLaundry) {
          equations = [
            { eggA: 4, op1: "×", eggB: 4, op2: "−", eggC: 1, ans: 15, letter: "L" },
            { eggA: 3, op1: "×", eggB: 5, op2: "+", eggC: 2, ans: 17, letter: "A" },
            { eggA: 2, op1: "×", eggB: 1, op2: "×", eggC: 4, ans: 8, letter: "U" },
            { eggA: 5, op1: "×", eggB: 5, op2: "−", eggC: 4, ans: 21, letter: "N" },
            { eggA: 3, op1: "+", eggB: 4, op2: "−", eggC: 2, ans: 5, letter: "D" },
            { eggA: 2, op1: "+", eggB: 1, op2: "−", eggC: 3, ans: 0, letter: "R" },
            { eggA: 4, op1: "×", eggB: 5, op2: "−", eggC: 4, ans: 16, letter: "Y" }
          ];
          cipherTable = [
            { num: 15, letter: "L", isSolution: true },
            { num: 8, letter: "U", isSolution: true },
            { num: 5, letter: "D", isSolution: true },
            { num: 21, letter: "N", isSolution: true },
            { num: 16, letter: "Y", isSolution: true },
            { num: 4, letter: "G", isSolution: false },
            { num: 17, letter: "A", isSolution: true },
            { num: 0, letter: "R", isSolution: true },
            { num: 9, letter: "S", isSolution: false },
            { num: 6, letter: "P", isSolution: false }
          ];
        } else {
          const letterToNum = {};
          const usedNums = new Set();

          for (const char of cleanWord) {
            if (letterToNum[char] === undefined) {
              let assignedNum = (this.refCharNums[char] !== undefined && !usedNums.has(this.refCharNums[char])) ? this.refCharNums[char] : null;
              if (assignedNum === null) {
                assignedNum = this.numPool.find(n => !usedNums.has(n)) ?? Math.floor(Math.random() * 25);
              }
              letterToNum[char] = assignedNum;
              usedNums.add(assignedNum);
            }
          }

          for (const char of cleanWord) {
            const ans = letterToNum[char];
            const formula = this.library[ans] || { eggA: 1, op1: "+", eggB: 1, op2: "+", eggC: 1 };
            equations.push({
              eggA: formula.eggA,
              op1: formula.op1,
              eggB: formula.eggB,
              op2: formula.op2,
              eggC: formula.eggC,
              ans: ans,
              letter: char
            });
          }

          for (const [char, num] of Object.entries(letterToNum)) {
            cipherTable.push({ num: num, letter: char, isSolution: true });
          }

          const decoyPool = 'BCFGHJKMPQSVWXZ'.split('').filter(c => letterToNum[c] === undefined);
          const availNums = this.numPool.filter(n => !usedNums.has(n));
          let dIdx = 0;
          while (cipherTable.length < 10 && dIdx < decoyPool.length && availNums.length > 0) {
            cipherTable.push({
              num: availNums.shift(),
              letter: decoyPool[dIdx++],
              isSolution: false
            });
          }

          let seed = 0;
          for (let i = 0; i < cleanWord.length; i++) {
            seed = (seed * 31 + cleanWord.charCodeAt(i)) & 0xffffffff;
          }
          function seededRandom() {
            seed = (seed * 1664525 + 1013904223) & 0xffffffff;
            return (seed >>> 0) / 4294967296;
          }
          for (let i = cipherTable.length - 1; i > 0; i--) {
            const j = Math.floor(seededRandom() * (i + 1));
            [cipherTable[i], cipherTable[j]] = [cipherTable[j], cipherTable[i]];
          }
        }

        return { equations, cipherTable };
      }
    };

    const EggShapeCipher = {
      eggImgsTheme2: [
        "assets/theme 2/eggs/E2.png",
        "assets/theme 2/eggs/E12.png",
        "assets/theme 2/eggs/E18.png",
        "assets/theme 2/eggs/E19.png",
        "assets/theme 2/eggs/E2.png",
        "assets/theme 2/eggs/E2.png"
      ],
      cakeImgs: [
        "assets/graphics/clue11/design1/1.png",
        "assets/graphics/clue11/design1/2.png",
        "assets/graphics/clue11/design1/3.png",
        "assets/graphics/clue11/design1/4.png",
        "assets/graphics/clue11/design1/5.png",
        "assets/graphics/clue11/design1/6.png"
      ],
      eggImgsTheme3: [
        "assets/graphics/clue11/design3/1.png",
        "assets/graphics/clue11/design3/2.png",
        "assets/graphics/clue11/design3/3.png",
        "assets/graphics/clue11/design3/4.png",
        "assets/graphics/clue11/design3/5.png",
        "assets/graphics/clue11/design3/6.png"
      ],

      shapes: ["square", "triangle", "circle", "pentagon", "heart", "star"],

      getItemImgs(themeId) {
        const theme = parseInt(themeId) || (typeof AppState !== 'undefined' ? AppState.selectedTheme : 1) || 1;
        if (theme === 1) return this.cakeImgs;
        if (theme === 3) return this.eggImgsTheme3;
        return this.eggImgsTheme2;
      },

      refDecoder: [
        { shape: "square", letter: "G" },
        { shape: "triangle", letter: "A" },
        { shape: "circle", letter: "R" },
        { shape: "pentagon", letter: "A" },
        { shape: "heart", letter: "G" },
        { shape: "star", letter: "E" }
      ],

      wordBank: {
        'A': ["APPLE", "DANCE", "PARTY", "BASKET", "CARROT"],
        'B': ["BUNNY", "BASKET", "BLOOM", "RABBIT", "BIRD"],
        'C': ["COOKIE", "CANDY", "CHICK", "CARROT", "CLOVER"],
        'D': ["GARDEN", "DANCE", "CANDY", "MEADOW", "DUCK"],
        'E': ["EASTER", "COOKIE", "SWEET", "GREEN", "FLOWER"],
        'F': ["FLOWER", "FOREST", "FROST", "FUNNY", "FROG"],
        'G': ["GARDEN", "GREAT", "GREEN", "SPRING", "GRASS"],
        'H': ["HATCH", "HONEY", "CHICK", "HEART", "HUNT"],
        'I': ["RABBIT", "SPRING", "CHICK", "TULIP", "COOKIE"],
        'J': ["JELLY", "JOYFUL", "JUMP"],
        'K': ["COOKIE", "BASKET", "CHICK", "KITE"],
        'L': ["APPLE", "FLOWER", "TULIP", "BLOOM", "JELLY"],
        'M': ["MEADOW", "BLOOM", "MAGIC", "SMILE"],
        'N': ["GARDEN", "DANCE", "BUNNY", "GREEN", "SPRING"],
        'O': ["COOKIE", "BLOOM", "FLOWER", "CARROT", "CLOVER"],
        'P': ["PARTY", "APPLE", "TULIP", "SPRING", "PETAL"],
        'Q': ["QUICK", "QUIET", "QUEEN"],
        'R': ["PARTY", "GREAT", "GARDEN", "CARROT", "SPRING"],
        'S': ["SPRING", "SWEET", "EASTER", "BASKET", "SUNNY"],
        'T': ["GREAT", "PARTY", "EASTER", "TULIP", "CARROT"],
        'U': ["BUNNY", "TULIP", "SUNNY", "DUCK", "HUNT"],
        'V': ["CLOVER", "VIOLET", "RIVER"],
        'W': ["FLOWER", "SWEET", "MEADOW", "WATER"],
        'X': ["EXTRA", "PIXEL", "RELAX"],
        'Y': ["PARTY", "CANDY", "BUNNY", "SUNNY", "JELLY"],
        'Z': ["BREEZE", "PUZZLE", "BLIZZARD"]
      },

      scrambleWord(word, seedVal = 42) {
        const chars = word.split('');
        let seed = seedVal;
        for (let i = 0; i < word.length; i++) {
          seed = (seed * 33 + word.charCodeAt(i)) & 0xffffffff;
        }
        function rnd() {
          seed = (seed * 1664525 + 1013904223) & 0xffffffff;
          return (seed >>> 0) / 4294967296;
        }
        for (let i = chars.length - 1; i > 0; i--) {
          const j = Math.floor(rnd() * (i + 1));
          [chars[i], chars[j]] = [chars[j], chars[i]];
        }
        if (chars.join('') === word) chars.reverse();
        return chars.join(' ');
      },
      generateData(targetWord, themeId) {
        const itemImgs = this.getItemImgs(themeId);
        const clean = (targetWord || "GARAGE").toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6) || "GARAGE";

        const refEggs = [
          { id: 1, eggImg: itemImgs[0], scrambled: "R D E G A N", word: "GARDEN", shapeIndex: 0, shape: "square", shapeChar: "G" },
          { id: 2, eggImg: itemImgs[1], scrambled: "P L P E A", word: "APPLE", shapeIndex: 0, shape: "triangle", shapeChar: "A" },
          { id: 3, eggImg: itemImgs[2], scrambled: "A R T Y P", word: "PARTY", shapeIndex: 2, shape: "circle", shapeChar: "R" },
          { id: 4, eggImg: itemImgs[3], scrambled: "A N E C D", word: "DANCE", shapeIndex: 1, shape: "pentagon", shapeChar: "A" },
          { id: 5, eggImg: itemImgs[4], scrambled: "T R G E A", word: "GREAT", shapeIndex: 0, shape: "heart", shapeChar: "G" },
          { id: 6, eggImg: itemImgs[5], scrambled: "C K O I O E", word: "COOKIE", shapeIndex: 5, shape: "star", shapeChar: "E" }
        ];

        if (clean === "GARAGE") {
          return {
            eggs: refEggs,
            decoder: this.refDecoder
          };
        }

        if (clean === "SHOWER") {
          return {
            eggs: [
              { id: 1, eggImg: itemImgs[0], scrambled: "H L O S O C", word: "SCHOOL", shapeIndex: 0, shape: "square", shapeChar: "S" },
              { id: 2, eggImg: itemImgs[1], scrambled: "E Y H O N", word: "HONEY", shapeIndex: 0, shape: "triangle", shapeChar: "H" },
              { id: 3, eggImg: itemImgs[2], scrambled: "C K O I O E", word: "COOKIE", shapeIndex: 1, shape: "circle", shapeChar: "O" },
              { id: 4, eggImg: itemImgs[3], scrambled: "H S E W I S", word: "WISHES", shapeIndex: 0, shape: "pentagon", shapeChar: "W" },
              { id: 5, eggImg: itemImgs[4], scrambled: "S E W S T E", word: "SWEETS", shapeIndex: 2, shape: "heart", shapeChar: "E" },
              { id: 6, eggImg: itemImgs[5], scrambled: "A R T Y P", word: "PARTY", shapeIndex: 2, shape: "star", shapeChar: "R" }
            ],
            decoder: [
              { shape: "square", letter: "S" },
              { shape: "triangle", letter: "H" },
              { shape: "circle", letter: "O" },
              { shape: "pentagon", letter: "W" },
              { shape: "heart", letter: "E" },
              { shape: "star", letter: "R" }
            ]
          };
        }

        const eggs = [];
        const decoder = [];
        const usedWords = new Set();

        for (let i = 0; i < clean.length; i++) {
          const targetChar = clean[i];
          const shape = this.shapes[i];
          const eggImg = itemImgs[i];

          const candidates = this.wordBank[targetChar] || ["EASTER"];
          let chosenWord = candidates.find(w => !usedWords.has(w)) || candidates[0];
          usedWords.add(chosenWord);

          let shapeIndex = chosenWord.indexOf(targetChar);
          if (shapeIndex === -1) shapeIndex = 0;

          const scrambled = this.scrambleWord(chosenWord, i * 7 + 13);

          eggs.push({
            id: i + 1,
            eggImg: eggImg,
            scrambled: scrambled,
            word: chosenWord,
            shapeIndex: shapeIndex,
            shape: shape,
            shapeChar: targetChar
          });

          decoder.push({
            shape: shape,
            letter: targetChar
          });
        }

        return { eggs, decoder };
      }
    };

    const GridArrowCipher = {
      gridLetters: [
        ["M", "P", "N", "S", "I", "K"],
        ["O", "B", "D", "Y", "Z", "A"],
        ["E", "F", "J", "G", "U", "Q"],
        ["N", "R", "O", "T", "W", "H"],
        ["X", "C", "L", "V", "I", "T"]
      ],

      refArrowSteps: [
        { letter: "D", arrows: ["right", "right", "right", "down"] },
        { letter: "I", arrows: ["right", "right", "up"] },
        { letter: "N", arrows: ["left", "left"] },
        { letter: "I", arrows: ["down", "down", "down", "down", "right", "right"] },
        { letter: "N", arrows: ["up", "left", "left", "left", "left"] },
        { letter: "G", arrows: ["up", "right", "right", "right"] },
        { letter: "T", arrows: ["down"] },
        { letter: "A", arrows: ["right", "right", "up", "up"] },
        { letter: "B", arrows: ["left", "left", "left", "left"] },
        { letter: "L", arrows: ["down", "down", "down", "right"] },
        { letter: "E", arrows: ["left", "left", "up", "up"] }
      ],

      charPositions: {
        'A': [{ r: 1, c: 5 }],
        'B': [{ r: 1, c: 1 }],
        'C': [{ r: 4, c: 1 }],
        'D': [{ r: 1, c: 2 }],
        'E': [{ r: 2, c: 0 }],
        'F': [{ r: 2, c: 1 }],
        'G': [{ r: 2, c: 3 }],
        'H': [{ r: 3, c: 5 }],
        'I': [{ r: 0, c: 4 }, { r: 4, c: 4 }],
        'J': [{ r: 2, c: 2 }],
        'K': [{ r: 0, c: 5 }],
        'L': [{ r: 4, c: 2 }],
        'M': [{ r: 0, c: 0 }],
        'N': [{ r: 0, c: 2 }, { r: 3, c: 0 }],
        'O': [{ r: 1, c: 0 }, { r: 3, c: 2 }],
        'P': [{ r: 0, c: 1 }],
        'Q': [{ r: 2, c: 5 }],
        'R': [{ r: 3, c: 1 }],
        'S': [{ r: 0, c: 3 }],
        'T': [{ r: 3, c: 3 }, { r: 4, c: 5 }],
        'U': [{ r: 2, c: 4 }],
        'V': [{ r: 4, c: 3 }],
        'W': [{ r: 3, c: 4 }],
        'X': [{ r: 4, c: 0 }],
        'Y': [{ r: 1, c: 3 }],
        'Z': [{ r: 1, c: 4 }]
      },

      getGridArrows(r1, c1, r2, c2) {
        const dc = c2 - c1;
        const dr = r2 - r1;

        if (dc === 0 && dr === 0) {
          return (c1 + 1 < 6) ? ["right", "left"] : ["left", "right"];
        }

        const h = [];
        if (dc > 0) for (let i = 0; i < dc; i++) h.push("right");
        if (dc < 0) for (let i = 0; i < -dc; i++) h.push("left");

        const v = [];
        if (dr > 0) for (let i = 0; i < dr; i++) v.push("down");
        if (dr < 0) for (let i = 0; i < -dr; i++) v.push("up");

        return (Math.abs(dc) >= Math.abs(dr)) ? [...h, ...v] : [...v, ...h];
      },

      generateSteps(targetWord) {
        const clean = (targetWord || "DINING TABLE").toUpperCase().replace(/[^A-Z]/g, '').slice(0, 11);
        if (clean === "DININGTABLE") {
          return this.refArrowSteps;
        }

        let currR = 0;
        let currC = -1; // Starts left of row 0 where "GO" arrow is positioned
        const steps = [];

        for (const char of clean) {
          const positions = this.charPositions[char] || [{ r: 0, c: 0 }];
          let chosen = null;
          let minDist = 999;

          for (const pos of positions) {
            if (pos.r === currR && pos.c === currC && positions.length > 1) {
              continue;
            }
            const dist = Math.abs(pos.r - currR) + Math.abs(pos.c - currC);
            if (dist < minDist) {
              minDist = dist;
              chosen = pos;
            }
          }
          if (!chosen) chosen = positions[0];

          const arrows = this.getGridArrows(currR, currC, chosen.r, chosen.c);
          steps.push({
            letter: char,
            arrows: arrows
          });

          currR = chosen.r;
          currC = chosen.c;
        }

        return steps;
      }
    };

    const SecretEggCipher = {
      theme2EggConfig: {
        "A": "42", "B": "E16", "C": "E17", "D": "E1", "E": "38",
        "F": "43", "G": "40", "H": "E5", "I": "39", "J": "E19",
        "K": "41", "L": "E2", "M": "45", "N": "E3", "O": "E11",
        "P": "E7", "Q": "46", "R": "44", "S": "47", "T": "49",
        "U": "E10", "V": "E15", "W": "E12", "X": "E6", "Y": "48",
        "Z": "E18"
      },

      alphabetEggConfig: {
        "A": "39", "B": "E16", "C": "E17", "D": "E1", "E": "38",
        "F": "43", "G": "E3", "H": "44", "I": "42", "J": "E19",
        "K": "41", "L": "E7", "M": "45", "N": "40", "O": "E11",
        "P": "E2", "Q": "46", "R": "E5", "S": "47", "T": "48",
        "U": "E10", "V": "E15", "W": "E12", "X": "E6", "Y": "49",
        "Z": "E18"
      },

      theme1Graphics: {
        "A": "assets/graphics/clue13/design1/H.png",
        "B": "assets/graphics/clue13/design1/B.png",
        "C": "assets/graphics/theme1/10.png",
        "D": "assets/graphics/theme3/8(1).png",
        "E": "assets/graphics/theme1/2.png",
        "F": "assets/graphics/clue13/design1/F.png",
        "G": "assets/graphics/theme1/22.png",
        "H": "assets/graphics/theme1/3.png",
        "I": "assets/graphics/theme1/6.png",
        "J": "assets/graphics/clue13/design1/J.png",
        "K": "assets/graphics/clue11/design1/5.png",
        "L": "assets/graphics/clue13/design1/L.png",
        "M": "assets/graphics/clue13/design1/M.png",
        "N": "assets/graphics/theme3/11.png",
        "O": "assets/graphics/clue13/design1/O.png",
        "P": "assets/graphics/clue13/design1/P.png",
        "Q": "assets/graphics/clue13/design1/Q.png",
        "R": "assets/graphics/theme1/5.png",
        "S": "assets/graphics/clue13/design1/S.png",
        "T": "assets/graphics/theme1/4.png",
        "U": "assets/graphics/theme3/8.png",
        "V": "assets/graphics/clue13/design1/V.png",
        "W": "assets/graphics/clue13/design1/W.png",
        "X": "assets/graphics/clue13/design1/X.png",
        "Y": "assets/graphics/theme3/12.png",
        "Z": "assets/graphics/clue13/design1/Z.png"
      },

      theme3Graphics: {
        "A": "assets/graphics/clue13/design1/L.png",
        "B": "assets/graphics/clue13/design1/B.png",
        "C": "assets/graphics/theme1/10.png",
        "D": "assets/graphics/theme3/8(1).png",
        "E": "assets/graphics/theme1/2.png",
        "F": "assets/graphics/theme1/6.png",
        "G": "assets/graphics/theme3/11.png",
        "H": "assets/graphics/theme3/8.png",
        "I": "assets/graphics/clue13/design1/F.png",
        "J": "assets/graphics/clue13/design1/J.png",
        "K": "assets/graphics/clue11/design1/5.png",
        "L": "assets/graphics/clue13/design1/H.png",
        "M": "assets/graphics/clue13/design1/M.png",
        "N": "assets/graphics/theme1/22.png",
        "O": "assets/graphics/clue13/design1/O.png",
        "P": "assets/graphics/clue13/design1/P.png",
        "Q": "assets/graphics/clue13/design1/Q.png",
        "R": "assets/graphics/theme1/5.png",
        "S": "assets/graphics/clue13/design1/S.png",
        "T": "assets/graphics/theme3/12.png",
        "U": "assets/graphics/theme1/3.png",
        "V": "assets/graphics/clue13/design1/V.png",
        "W": "assets/graphics/clue13/design1/W.png",
        "X": "assets/graphics/clue13/design1/X.png",
        "Y": "assets/graphics/theme1/4.png",
        "Z": "assets/graphics/clue13/design1/Z.png"
      },

      decoderRows: [
        ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"],
        ["K", "L", "M", "N", "O", "P", "Q", "R", "S", "T"],
        ["U", "V", "W", "X", "Y", "Z"]
      ],

      getEggSrc(letter, themeId = 1) {
        const u = (letter || '').toUpperCase();
        if (themeId === 3) {
          return this.theme3Graphics[u] || '';
        } else if (themeId === 1) {
          return this.theme1Graphics[u] || '';
        } else if (themeId === 2) {
          const eggId = this.theme2EggConfig[u];
          return eggId ? `assets/theme 2/eggs/${eggId}.png` : '';
        } else {
          const eggId = this.alphabetEggConfig[u];
          return eggId ? `assets/theme 2/eggs/${eggId}.png` : '';
        }
      },

      getWordRows(word) {
        const clean = (word || 'PANTRY').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8);
        if (clean.length <= 4) {
          return [clean.split('')];
        } else if (clean.length === 5) {
          return [clean.slice(0, 3).split(''), clean.slice(3).split('')];
        } else if (clean.length === 6) {
          return [clean.slice(0, 4).split(''), clean.slice(4).split('')];
        } else {
          return [clean.slice(0, 4).split(''), clean.slice(4).split('')];
        }
      }
    };

    const MirrorGridCipher = {
      colorMap: {
        colorPink: "#e6a9bb",
        colorGreen: "#90b48e",
        colorBlue: "#bbd1f6",
        colorYellow: "#f6cf8a",
        colorPeach: "#d49e82"
      },

      colorMapTheme2And4: {
        colorPink: "rgb(216, 0, 0)",
        colorGreen: "#90b48e",
        colorBlue: "#1e293b",
        colorYellow: "rgb(78, 70, 70)",
        colorPeach: "#d49e82"
      },

      themeCellColors: {
        1: [
          ['rgb(128,141,206)', 'rgb(198,211,160)', 'rgb(251,205,115)', 'rgb(153,223,251)', 'rgb(236,185,165)', 'rgb(251,114,159)'],
          ['rgb(251,114,159)', 'rgb(251,205,115)', 'rgb(251,114,159)', 'rgb(128,141,206)', 'rgb(251,205,115)', 'rgb(120,213,203)'],
          ['rgb(251,114,159)', 'rgb(128,141,206)', 'rgb(251,114,159)', 'rgb(198,211,160)', 'rgb(251,114,159)', 'rgb(251,205,115)']
        ],
        3: [
          ['rgb(128,141,206)', 'rgb(198,211,160)', 'rgb(251,205,115)', 'rgb(153,223,251)', 'rgb(236,185,165)', 'rgb(251,114,159)'],
          ['rgb(251,114,159)', 'rgb(251,205,115)', 'rgb(251,114,159)', 'rgb(128,141,206)', 'rgb(251,205,115)', 'rgb(120,213,203)'],
          ['rgb(251,114,159)', 'rgb(128,141,206)', 'rgb(251,114,159)', 'rgb(198,211,160)', 'rgb(251,114,159)', 'rgb(251,205,115)']
        ],
        2: [
          ['rgb(6,6,6)', 'rgb(119,61,26)', 'rgb(132,185,139)', 'rgb(77,72,71)', 'rgb(224,155,118)', 'rgb(218,0,0)'],
          ['rgb(218,0,0)', 'rgb(132,185,139)', 'rgb(218,0,0)', 'rgb(6,6,6)', 'rgb(132,185,139)', 'rgb(224,155,118)'],
          ['rgb(218,0,0)', 'rgb(6,6,6)', 'rgb(218,0,0)', 'rgb(119,61,26)', 'rgb(218,0,0)', 'rgb(132,185,139)']
        ],
        4: [
          ['#bbd1f6', '#f6cf8a', '#90b48e', '#f6cf8a', '#d49e82', '#e6a9bb'],
          ['#e6a9bb', '#90b48e', '#e6a9bb', '#bbd1f6', '#90b48e', '#d49e82'],
          ['#e6a9bb', '#f6cf8a', '#e6a9bb', '#bbd1f6', '#e6a9bb', '#90b48e']
        ]
      },

      getColorMap(themeId) {
        const theme = parseInt(themeId) || 1;
        return (theme === 2) ? this.colorMapTheme2And4 : this.colorMap;
      },

      canonicalFridgeRows: [
        [
          { char: 'I', isTarget: false },
          { char: 'C', isTarget: false },
          { char: 'R', isTarget: false },
          { char: 'H', isTarget: false },
          { char: 'B', isTarget: false },
          { char: 'F', isTarget: true }
        ],
        [
          { char: 'I', isTarget: true },
          { char: 'K', isTarget: false },
          { char: 'R', isTarget: true },
          { char: 'M', isTarget: false },
          { char: 'D', isTarget: false },
          { char: 'L', isTarget: false }
        ],
        [
          { char: 'E', isTarget: true },
          { char: 'O', isTarget: false },
          { char: 'G', isTarget: true },
          { char: 'S', isTarget: false },
          { char: 'D', isTarget: true },
          { char: 'M', isTarget: false }
        ]
      ],

      generateMirrorGrid(targetWord, rowsSetting = 'auto', themeId = 1) {
        const cleanWord = (targetWord || 'FRIDGE').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10) || 'FRIDGE';
        const L = cleanWord.length;
        const theme = parseInt(themeId) || 1;
        const themeColors = this.themeCellColors[theme] || this.themeCellColors[1];

        let R = 3;
        if (rowsSetting === 4 || (rowsSetting === 'auto' && L > 6)) {
          R = 4;
        } else if (rowsSetting === 3) {
          R = 3;
        } else {
          R = (L > 6) ? 4 : 3;
        }

        if (cleanWord === 'FRIDGE' && R === 3) {
          return this.canonicalFridgeRows.map((row, rIdx) =>
            row.map((cell, cIdx) => ({
              ...cell,
              color: (themeColors && themeColors[rIdx] && themeColors[rIdx][cIdx]) ? themeColors[rIdx][cIdx] : undefined
            }))
          );
        }

        let dist;
        if (R === 3) {
          if (L <= 3) dist = [1, 1, 1];
          else if (L === 4) dist = [1, 1, 2];
          else if (L === 5) dist = [1, 2, 2];
          else if (L === 6) dist = [1, 2, 3];
          else if (L === 7) dist = [2, 2, 3];
          else if (L === 8) dist = [2, 3, 3];
          else if (L === 9) dist = [3, 3, 3];
          else dist = [3, 3, 4];
        } else {
          if (L <= 3) dist = [1, 1, 1, 0];
          else if (L === 4) dist = [1, 1, 2, 0];
          else if (L === 5) dist = [1, 2, 2, 0];
          else if (L === 6) dist = [1, 2, 3, 0];
          else if (L === 7) dist = [1, 2, 3, 1];
          else if (L === 8) dist = [1, 2, 3, 2];
          else if (L === 9) dist = [1, 2, 3, 3];
          else dist = [1, 2, 3, 4];
        }

        const targetColor = (theme === 2) ? 'rgb(218, 0, 0)' : ((theme === 4) ? '#e6a9bb' : 'rgb(251, 114, 159)');
        const decoyColors = (theme === 2)
          ? ['rgb(6,6,6)', 'rgb(132,185,139)', 'rgb(77,72,71)', 'rgb(224,155,118)', 'rgb(119,61,26)']
          : ((theme === 4)
            ? ['#90b48e', '#bbd1f6', '#f6cf8a', '#d49e82']
            : ['rgb(128,141,206)', 'rgb(251,205,115)', 'rgb(153,223,251)', 'rgb(236,185,165)', 'rgb(198,211,160)', 'rgb(120,213,203)']);
        const DECOY_LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

        let seed = 0;
        for (let i = 0; i < cleanWord.length; i++) {
          seed += cleanWord.charCodeAt(i) * (i + 1) * 31;
        }
        function prng() {
          seed = (seed * 9301 + 49297) % 233280;
          return seed / 233280;
        }

        function getTargetCols(k, r) {
          if (k <= 0) return [];
          if (k === 1) {
            const opts = [5, 4, 3, 5];
            return [opts[r % opts.length]];
          }
          if (k === 2) {
            if (r === 1) return [2, 0];
            const opts = [[4, 1], [5, 2], [4, 0], [3, 0]];
            return opts[r % opts.length];
          }
          if (k === 3) {
            return [4, 2, 0];
          }
          if (k === 4) {
            return [5, 3, 2, 0];
          }
          return [5, 4, 3, 2, 1, 0].slice(0, k);
        }

        const grid = [];
        let charIdx = 0;

        for (let r = 0; r < R; r++) {
          if (cleanWord === 'FRIDGE' && r < 3) {
            grid.push(this.canonicalFridgeRows[r].map((cell, cIdx) => ({
              ...cell,
              color: (themeColors && themeColors[r] && themeColors[r][cIdx]) ? themeColors[r][cIdx] : undefined
            })));
            charIdx += (r === 0 ? 1 : (r === 1 ? 2 : 3));
            continue;
          }

          const rowCells = new Array(6).fill(null);
          const k = dist[r] || 0;
          const targetCols = getTargetCols(k, r);

          for (let i = 0; i < targetCols.length; i++) {
            const col = targetCols[i];
            if (charIdx < cleanWord.length) {
              rowCells[col] = {
                char: cleanWord[charIdx],
                color: targetColor,
                isTarget: true
              };
              charIdx++;
            }
          }

          for (let c = 0; c < 6; c++) {
            if (!rowCells[c]) {
              const dChar = DECOY_LETTERS[Math.floor(prng() * DECOY_LETTERS.length)];
              const color = decoyColors[Math.floor(prng() * decoyColors.length)];
              rowCells[c] = {
                char: dChar,
                color: color,
                isTarget: false
              };
            }
          }

          grid.push(rowCells);
        }

        return grid;
      }
    };

    const ClockCipher = {
      tableData: {
        block1: {
          numbers: ["1", "2", "9", "4", "5", "11"],
          letters: ["T", "R", "C", "O", "L", "N"]
        },
        block2: {
          numbers: ["12", "7", "10", "6", "3", "8"],
          letters: ["H", "A", "M", "B", "I", "R"]
        }
      },

      sinkTableData: {
        block1: {
          numbers: ["11", "2", "9", "4", "5", "7"],
          letters: ["T", "R", "S", "O", "L", "N"]
        },
        block2: {
          numbers: ["12", "1", "10", "6", "3", "8"],
          letters: ["I", "A", "M", "B", "K", "R"]
        }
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
      }
    };

    const BrailleCipher = {
      code: {
        'A': [1, 0, 0, 0, 0, 0],
        'B': [1, 0, 1, 0, 0, 0],
        'C': [1, 1, 0, 0, 0, 0],
        'D': [1, 1, 0, 1, 0, 0],
        'E': [1, 0, 0, 1, 0, 0],
        'F': [1, 1, 1, 0, 0, 0],
        'G': [1, 1, 1, 1, 0, 0],
        'H': [1, 0, 1, 1, 0, 0],
        'I': [0, 1, 1, 0, 0, 0],
        'J': [0, 1, 1, 1, 0, 0],
        'K': [1, 0, 0, 0, 1, 0],
        'L': [1, 0, 1, 0, 1, 0],
        'M': [1, 1, 0, 0, 1, 0],
        'N': [1, 1, 0, 1, 1, 0],
        'O': [1, 0, 0, 1, 1, 0],
        'P': [1, 1, 1, 0, 1, 0],
        'Q': [1, 1, 1, 1, 1, 0],
        'R': [1, 0, 1, 1, 1, 0],
        'S': [0, 1, 1, 0, 1, 0],
        'T': [0, 1, 1, 1, 1, 0],
        'U': [1, 0, 1, 0, 0, 1],
        'V': [1, 0, 0, 0, 0, 1],
        'W': [0, 0, 0, 0, 1, 1],
        'X': [0, 0, 0, 1, 1, 1],
        'Y': [1, 1, 0, 1, 1, 1],
        'Z': [1, 0, 0, 1, 1, 1]
      }
    };

    const EasterEggCountWheel = {
      REFERENCE_WHEEL_NUMBERS: {
        'A': 17, 'B': 16, 'C': 19, 'D': 15, 'E': 3,
        'F': 18, 'G': 20, 'H': 1, 'I': 23, 'J': 21,
        'K': 9, 'L': 12, 'M': 2, 'N': 25, 'O': 4,
        'P': 13, 'Q': 11, 'R': 6, 'S': 5, 'T': 10,
        'U': 7, 'V': 22, 'W': 8, 'X': 24, 'Y': 14,
        'Z': 26
      },

      ITEM_COUNTS: [5, 1, 4, 8, 3, 6],

      getWheelMapping(targetWord) {
        const clean = (targetWord || 'SHOWER').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 6) || 'SHOWER';
        if (clean === 'SHOWER') {
          return { ...this.REFERENCE_WHEEL_NUMBERS };
        }

        const map = {};
        const usedNumbers = new Set();
        const usedLetters = new Set();

        for (let i = 0; i < clean.length; i++) {
          const letter = clean[i];
          if (!usedLetters.has(letter)) {
            const count = this.ITEM_COUNTS[i] !== undefined ? this.ITEM_COUNTS[i] : (i + 1);
            map[letter] = count;
            usedNumbers.add(count);
            usedLetters.add(letter);
          }
        }

        const remainingNumbers = [];
        for (let n = 1; n <= 26; n++) {
          if (!usedNumbers.has(n)) {
            remainingNumbers.push(n);
          }
        }

        let rIdx = 0;
        for (let c = 65; c <= 90; c++) {
          const char = String.fromCharCode(c);
          if (!map[char]) {
            map[char] = remainingNumbers[rIdx++];
          }
        }

        return map;
      }
    };

    const ArrowGridPathCode = {
      DEFAULT_TABLE_PAIRS: [
        { num: 4, letter: 'L' },
        { num: 9, letter: 'U' },
        { num: 5, letter: 'D' },
        { num: 7, letter: 'N' },
        { num: 1, letter: 'Y' },
        { num: 11, letter: 'G' },
        { num: 6, letter: 'A' },
        { num: 2, letter: 'R' },
        { num: 8, letter: 'S' },
        { num: 3, letter: 'P' }
      ],

      DEFAULT_ARROWS: [
        { dir: 'down', colorType: 'tan' },
        { dir: 'right', colorType: 'black' },
        { dir: 'right', colorType: 'tan' },
        { dir: 'down', colorType: 'tan' },
        { dir: 'left', colorType: 'black' },
        { dir: 'left', colorType: 'tan' },
        { dir: 'up', colorType: 'black' },
        { dir: 'right', colorType: 'tan' },
        { dir: 'up', colorType: 'tan' },
        { dir: 'left', colorType: 'tan' }
      ],

      computePuzzleModel(word) {
        const target = (word || 'LAUNDRY').toUpperCase().replace(/[^A-Z]/g, '') || 'LAUNDRY';

        if (target === 'LAUNDRY') {
          return {
            word: 'LAUNDRY',
            tablePairs: this.DEFAULT_TABLE_PAIRS,
            arrows: this.DEFAULT_ARROWS
          };
        }

        const letters = target.split('');
        const uniqueLetters = Array.from(new Set(letters));
        const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

        const letterToPos = {};
        const posToLetter = {};
        const availablePositions = [4, 6, 9, 7, 5, 2, 1, 8, 3];

        uniqueLetters.forEach((char, idx) => {
          if (idx < 9) {
            const pos = availablePositions[idx] || (idx + 1);
            letterToPos[char] = pos;
            posToLetter[pos] = char;
          } else {
            const fallbackPos = availablePositions[(idx - 9) % availablePositions.length];
            letterToPos[char] = fallbackPos;
          }
        });

        let alphaIdx = 0;
        for (let p = 1; p <= 9; p++) {
          if (!posToLetter[p]) {
            while (alphaIdx < alphabet.length && uniqueLetters.includes(alphabet[alphaIdx])) {
              alphaIdx++;
            }
            const filler = alphabet[alphaIdx] || 'X';
            posToLetter[p] = filler;
            letterToPos[filler] = p;
            alphaIdx++;
          }
        }

        while (alphaIdx < alphabet.length && uniqueLetters.includes(alphabet[alphaIdx])) {
          alphaIdx++;
        }
        const distractor = alphabet[alphaIdx] || 'Z';

        const tablePairs = [
          { num: 4, letter: posToLetter[4] || 'L' },
          { num: 9, letter: posToLetter[9] || 'U' },
          { num: 5, letter: posToLetter[5] || 'D' },
          { num: 7, letter: posToLetter[7] || 'N' },
          { num: 1, letter: posToLetter[1] || 'Y' },
          { num: 11, letter: distractor },
          { num: 6, letter: posToLetter[6] || 'A' },
          { num: 2, letter: posToLetter[2] || 'R' },
          { num: 8, letter: posToLetter[8] || 'S' },
          { num: 3, letter: posToLetter[3] || 'P' }
        ];

        let curPos = 1;
        const arrows = [];

        letters.forEach(char => {
          const destPos = letterToPos[char] || 1;
          const r1 = Math.floor((curPos - 1) / 3);
          const c1 = (curPos - 1) % 3;
          const r2 = Math.floor((destPos - 1) / 3);
          const c2 = (destPos - 1) % 3;

          const pathSteps = [];
          let r = r1;
          let c = c1;

          while (r < r2) { pathSteps.push('down'); r++; }
          while (r > r2) { pathSteps.push('up'); r--; }

          while (c < c2) { pathSteps.push('right'); c++; }
          while (c > c2) { pathSteps.push('left'); c--; }

          if (pathSteps.length > 0) {
            pathSteps.forEach((dir, sIdx) => {
              const isLast = (sIdx === pathSteps.length - 1);
              arrows.push({
                dir,
                colorType: isLast ? 'tan' : 'black'
              });
            });
          }
          curPos = destPos;
        });

        return {
          word: target,
          tablePairs,
          arrows
        };
      }
    };

    const LockAndKeyCipher = {
      KEY_DATA: [
        { id: 1, img: "assets/graphics/clue23/design1/Key 1.png", number: 2, stemX: 72, stemY: 19, offsetX: 0, offsetY: 0 },
        { id: 2, img: "assets/graphics/clue23/design1/Key 2.png", number: 12, stemX: 49, stemY: 32, offsetX: 2, offsetY: 0 },
        { id: 3, img: "assets/graphics/clue23/design1/Key 3.png", number: 8, stemX: 24.9, stemY: 22.5, offsetX: 12.5, offsetY: 0 },
        { id: 4, img: "assets/graphics/clue23/design1/Key 4.png", number: 9, stemX: 47, stemY: 23.5, offsetX: -21, offsetY: 0 },
        { id: 5, img: "assets/graphics/clue23/design1/Key 5.png", number: 7, stemX: 52, stemY: 31, offsetX: -20, offsetY: 0 }
      ],

      DEFAULT_DECODER_DATA: [
        { num: 9, letter: 'O' },
        { num: 12, letter: 'C' },
        { num: 4, letter: 'J' },
        { num: 7, letter: 'C' },
        { num: 8, letter: 'H' },
        { num: 2, letter: 'U' },
        { num: 1, letter: 'G' },
        { num: 5, letter: 'S' },
        { num: 20, letter: 'K' },
        { num: 6, letter: 'N' }
      ],

      computeDecoderData(targetWord) {
        const clean = (targetWord || 'COUCH').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5) || 'COUCH';
        if (clean === 'COUCH') {
          return [...this.DEFAULT_DECODER_DATA];
        }

        const keyNumbers = [12, 9, 2, 7, 8];
        const wordLetters = clean.split('');

        const mapping = {};
        for (let i = 0; i < wordLetters.length; i++) {
          mapping[keyNumbers[i]] = wordLetters[i];
        }

        return this.DEFAULT_DECODER_DATA.map(col => {
          if (mapping.hasOwnProperty(col.num)) {
            return { num: col.num, letter: mapping[col.num] };
          }
          return { ...col };
        });
      }
    };


    const BunnyChickDicePuzzle = {
      CURATED_DINING_TABLE: {
        decoder: [
          { letter: 'A', num: 1 },
          { letter: 'B', num: 8 },
          { letter: 'N', num: 3 },
          { letter: 'I', num: 4 },
          { letter: 'C', num: 18 },
          { letter: 'D', num: 6 },
          { letter: 'L', num: 9 },
          { letter: 'N', num: 2 },
          { letter: 'E', num: 7 },
          { letter: 'T', num: 10 },
          { letter: 'I', num: 11 },
          { letter: 'G', num: 5 }
        ],
        rows: [
          [
            { letter: 'D', left: { type: 'A', file: '4.png' }, op: '+', right: { type: 'B', file: '2.png' } },
            { letter: 'I', left: { type: 'B', file: '3.png' }, op: '+', right: { type: 'A', file: '1.png' } },
            { letter: 'N', left: { type: 'B', file: '2.png' }, op: '+', right: { type: 'A', file: '1.png' } }
          ],
          [
            { letter: 'I', left: { type: 'B', file: '5.png' }, op: '+', right: { type: 'A', file: '6.png' } },
            { letter: 'N', left: { type: 'B', file: '5.png' }, op: '-', right: { type: 'A', file: '3.png' } },
            { letter: 'G', left: { type: 'B', file: '1.png' }, op: '+', right: { type: 'A', file: '4.png' } }
          ],
          [
            { letter: 'T', left: { type: 'A', file: '6.png' }, op: '+', right: { type: 'B', file: '4.png' } },
            { letter: 'A', left: { type: 'B', file: '2.png' }, op: '-', right: { type: 'A', file: '1.png' } },
            { letter: 'B', left: { type: 'A', file: '5.png' }, op: '+', right: { type: 'B', file: '3.png' } }
          ],
          [
            { letter: 'L', left: { type: 'B', file: '5.png' }, op: '+', right: { type: 'A', file: '4.png' } },
            { letter: 'E', left: { type: 'B', file: '2.png' }, op: '+', right: { type: 'A', file: '5.png' } }
          ]
        ]
      },

      getPuzzleData(word) {
        const cleanWord = (word || "DINING TABLE").toUpperCase().replace(/[^A-Z]/g, '').slice(0, 12);
        if (cleanWord === "DININGTABLE" || !cleanWord) {
          return this.CURATED_DINING_TABLE;
        }
        if (cleanWord === "DININGTABLES") {
          return {
            decoder: [
              ...this.CURATED_DINING_TABLE.decoder.filter(d => d.letter !== 'C'),
              { letter: 'S', num: 12 }
            ],
            rows: [
              this.CURATED_DINING_TABLE.rows[0],
              this.CURATED_DINING_TABLE.rows[1],
              this.CURATED_DINING_TABLE.rows[2],
              [
                ...this.CURATED_DINING_TABLE.rows[3],
                { letter: 'S', left: { type: 'A', file: '6.png' }, op: '+', right: { type: 'B', file: '6.png' } }
              ]
            ]
          };
        }

        // Seeded deterministic PRNG (stable across previews & PDF exports)
        let seed = 2166136261;
        for (let i = 0; i < cleanWord.length; i++) {
          seed ^= cleanWord.charCodeAt(i);
          seed = Math.imul(seed, 16777619);
        }
        const rand = () => {
          seed = (seed + 0x6D2B79F5) | 0;
          let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
          t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
          return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
        const shuffle = (arr) => {
          for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(rand() * (i + 1));
            const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
          }
          return arr;
        };

        const letters = cleanWord.split('');
        const uniqueLetters = [...new Set(letters)];
        const pool = [...uniqueLetters];
        const decoys = ['C', 'K', 'M', 'X', 'P', 'R', 'S', 'T', 'B', 'L', 'D', 'G'];
        const targetDecLen = Math.min(12, Math.max(10, uniqueLetters.length));
        for (const dl of decoys) {
          if (pool.length >= targetDecLen) break;
          if (!pool.includes(dl)) pool.push(dl);
        }

        const nums = shuffle(Array.from({ length: pool.length }, (_, i) => i + 1));
        const letterToNum = {};
        const decoder = pool.map((ltr, i) => {
          letterToNum[ltr] = nums[i];
          return { letter: ltr, num: nums[i] };
        });

        shuffle(decoder);
        // Ensure top row never accidentally spells the start of the word or counts 1..N
        for (let attempt = 0; attempt < 4; attempt++) {
          const joined = decoder.map(x => x.letter).join('');
          const firstNums = decoder.slice(0, 3).map(x => x.num).join(',');
          if ((cleanWord.length >= 3 && joined.includes(cleanWord.slice(0, 3))) || firstNums === '1,2,3') {
            shuffle(decoder);
          } else break;
        }

        let prevKey = '';
        const rows = [];
        for (let i = 0; i < letters.length; i += 3) {
          const rowSlice = letters.slice(i, i + 3);
          const eqRow = rowSlice.map((ltr, idx) => {
            const targetSum = letterToNum[ltr] || 5;
            const isALeft = ((i + idx) % 2 === 0);
            const plusPairs = [];
            const minusPairs = [];
            for (let a = 1; a <= 6; a++) {
              for (let b = 1; b <= 6; b++) {
                if (a + b === targetSum) plusPairs.push({ a, op: '+', b });
                if (a - b === targetSum) minusPairs.push({ a, op: '-', b });
              }
            }
            const useMinus = minusPairs.length > 0 && (plusPairs.length === 0 || rand() < 0.4);
            const choices = useMinus ? minusPairs : plusPairs;
            let pick = choices[Math.floor(rand() * choices.length)] || { a: 3, op: '+', b: 2 };
            const key = `${pick.a}${pick.op}${pick.b}`;
            if (choices.length > 1 && key === prevKey) {
              pick = choices[(choices.indexOf(pick) + 1) % choices.length];
            }
            prevKey = `${pick.a}${pick.op}${pick.b}`;
            return {
              letter: ltr,
              left: { type: isALeft ? 'A' : 'B', file: `${pick.a}.png` },
              op: pick.op,
              right: { type: isALeft ? 'B' : 'A', file: `${pick.b}.png` }
            };
          });
          rows.push(eqRow);
        }

        return { decoder, rows };
      }
    };

    let currentPreviewClue = 1;
    let cluePreviewMode = 'game';


// Register globals expected by clue drawers
Object.assign(globalThis, {
  EmbeddedAssets,
  EggMathCipher,
  EggShapeCipher,
  GridArrowCipher,
  SecretEggCipher,
  MirrorGridCipher,
  ClockCipher,
  BrailleCipher,
  EasterEggCountWheel,
  ArrowGridPathCode,
  LockAndKeyCipher,
  BunnyChickDicePuzzle,
  limitToMaxLetters
});

function canWordUseSlot(word, slot) {
  const len = getLetterCount(word);
  if (len > slot.maxLen) return false;
  if ((slot.puzzleId === 6 || slot.puzzleId === 20) && hasAnyDuplicateLetter(word)) return false;
  if (slot.puzzleId === 21 && (hasConsecutiveDuplicateLetters(word) || getUniqueLetterCount(word) > 9)) return false;
  return true;
}

function isFeasibleMapping(words, pool) {
  const sortedWords = [...words].sort((a, b) => getLetterCount(b) - getLetterCount(a));
  const match = new Array(pool.length).fill(-1);
  function tryAssign(wIdx, visited) {
    for (let sIdx = 0; sIdx < pool.length; sIdx++) {
      if (canWordUseSlot(sortedWords[wIdx], pool[sIdx]) && !visited[sIdx]) {
        visited[sIdx] = true;
        if (match[sIdx] === -1 || tryAssign(match[sIdx], visited)) {
          match[sIdx] = wIdx;
          return true;
        }
      }
    }
    return false;
  }
  for (let i = 0; i < sortedWords.length; i++) {
    if (!tryAssign(i, new Array(pool.length).fill(false))) return false;
  }
  return true;
}

function computeMaxCapForIndex(clues, slotIndex) {
  if (typeof slotIndex !== 'number' || !clues[slotIndex] || clues[slotIndex].disabled) return 15;
  const currentLoc = (clues[slotIndex].location || '').trim().toUpperCase();
  const staticMatch = MASTER_STATIC_PUZZLES.find(sp =>
    sp.location === currentLoc || (Array.isArray(sp.aliases) && sp.aliases.includes(currentLoc))
  );
  if (staticMatch) return staticMatch.maxLen;

  const otherWordLens = [];
  clues.forEach((c, idx) => {
    if (c.disabled || idx === slotIndex) return;
    const loc = (c.location || '').trim();
    if (!loc) return;
    const up = loc.toUpperCase();
    if (MASTER_STATIC_PUZZLES.some(sp => sp.location === up || (Array.isArray(sp.aliases) && sp.aliases.includes(up)))) return;
    const ll = getLetterCount(loc);
    if (ll > 0) otherWordLens.push(ll);
  });

  const isLenFeasible = (wLens, pLens) => {
    const ws = [...wLens].sort((a, b) => b - a);
    const ps = [...pLens].sort((a, b) => b - a);
    if (ws.length > ps.length) return false;
    for (let i = 0; i < ws.length; i++) if (ps[i] < ws[i]) return false;
    return true;
  };

  const sortedPool = [...MASTER_DYNAMIC_PUZZLES].sort((a, b) => b.maxLen - a.maxLen);
  for (let i = 0; i < sortedPool.length; i++) {
    const cand = sortedPool[i];
    const poolAfter = MASTER_DYNAMIC_PUZZLES.map(p => p.maxLen);
    const rmIdx = poolAfter.indexOf(cand.maxLen);
    if (rmIdx !== -1) poolAfter.splice(rmIdx, 1);
    if (isLenFeasible(otherWordLens, poolAfter)) return cand.maxLen;
  }
  return 15;
}

function getDefaultClues(edition = 'standard') {
  const src = edition === 'easter' ? DEFAULT_CLUES_24 : DEFAULT_CLUES_32;
  const list = src.map(item => ({
    ...item,
    selectedForHunt: !item.disabled && (item.isStatic ? item.staticChecked !== false : getLetterCount(item.location) > 0)
  }));
  list.forEach((c, i) => { c.maxCap = computeMaxCapForIndex(list, i); });
  return list;
}

/**
 * Pure dynamic clue-mapping solver for both 32-clue standard and 24-clue Easter editions.
 * Preserves exact F02/F05/F08 constraints without mutating input objects.
 */
function mapHuntClues(rawClues, edition = 'standard') {
  const isEaster = edition === 'easter';
  const baseList = Array.isArray(rawClues) && rawClues.length > 0 ? rawClues : getDefaultClues(edition);
  const clues = baseList.map((c, idx) => ({
    puzzleId: Number(c.puzzleId) || (idx + 1),
    name: String(c.name || ''),
    location: normalizeLocationCanonical(String(c.location || '')),
    maxLen: Number(c.maxLen) || 12,
    placeholder: String(c.placeholder || 'e.g. Sofa'),
    disabled: !!c.disabled,
    isStatic: !!c.isStatic,
    staticChecked: c.staticChecked !== false,
    selectedForHunt: typeof c.selectedForHunt === 'boolean' ? c.selectedForHunt : (!c.disabled && (c.isStatic ? c.staticChecked !== false : getLetterCount(c.location) > 0))
  }));

  if (!isEaster) {
    if (clues.length === DEFAULT_CLUES_32.length) {
      clues.forEach((c, idx) => {
        const def = DEFAULT_CLUES_32[idx];
        if (def) {
          c.puzzleId = def.puzzleId;
          c.name = def.name;
          c.maxLen = def.maxLen;
          c.isStatic = !!def.isStatic;
          if (!c.placeholder || c.placeholder.includes('Missing') || c.placeholder.includes('Decoder') || c.placeholder.includes('Cipher') || c.placeholder.includes('Maze') || c.placeholder.includes('Scramble') || c.placeholder.includes('Paths')) {
            c.placeholder = def.placeholder || `Location #${idx + 1}`;
          }
        }
      });
    }
    clues.forEach((c, i) => { c.maxCap = computeMaxCapForIndex(clues, i); });
    const activeClues = clues.filter(c => {
      if (c.disabled) return false;
      return c.isStatic ? (c.staticChecked !== false) : !!c.selectedForHunt;
    });
    return { edition: 'standard', clues, activeClues };
  }

  const usedStaticIds = new Set();
  const availableDynamic = [...MASTER_DYNAMIC_PUZZLES];
  const dynamicEntries = [];

  for (const c of clues) {
    if (c.disabled) continue;
    const upper = c.location.trim().toUpperCase();
    const staticMatch = MASTER_STATIC_PUZZLES.find(sp =>
      !usedStaticIds.has(sp.puzzleId) &&
      (upper === sp.location || (Array.isArray(sp.aliases) && sp.aliases.includes(upper)))
    );
    if (staticMatch) {
      usedStaticIds.add(staticMatch.puzzleId);
      c.puzzleId = staticMatch.puzzleId;
      c.name = staticMatch.name;
      c.maxLen = staticMatch.maxLen;
      c.isStatic = true;
    } else {
      c.isStatic = false;
      dynamicEntries.push(c);
    }
  }

  // Assign dynamic puzzles greedily while keeping the remaining words feasible
  const sortedEntries = [...dynamicEntries].sort((a, b) => getLetterCount(b.location) - getLetterCount(a.location));
  const usedIds = new Set(usedStaticIds);
  for (const entry of sortedEntries) {
    const word = entry.location;
    // Prefer keeping current puzzleId if it fits and remains feasible
    const curPoolIdx = availableDynamic.findIndex(p => p.puzzleId === entry.puzzleId && !usedIds.has(p.puzzleId));
    let chosenIdx = -1;
    if (curPoolIdx !== -1 && canWordUseSlot(word, availableDynamic[curPoolIdx])) {
      const restWords = sortedEntries.filter(e => e !== entry && !usedIds.has(e.__assignedId)).map(e => e.location);
      const restPool = availableDynamic.filter((p, i) => i !== curPoolIdx && !usedIds.has(p.puzzleId));
      if (isFeasibleMapping(restWords, restPool)) chosenIdx = curPoolIdx;
    }
    if (chosenIdx === -1) {
      const cands = availableDynamic
        .map((p, i) => ({ p, i }))
        .filter(({ p }) => !usedIds.has(p.puzzleId) && canWordUseSlot(word, p))
        .sort((a, b) => a.p.maxLen - b.p.maxLen);
      for (const { i } of cands) {
        const restWords = sortedEntries.filter(e => e !== entry && !e.__assignedId).map(e => e.location);
        const restPool = availableDynamic.filter((p, pi) => pi !== i && !usedIds.has(p.puzzleId));
        if (isFeasibleMapping(restWords, restPool)) { chosenIdx = i; break; }
      }
      if (chosenIdx === -1 && cands.length > 0) chosenIdx = cands[0].i;
    }
    if (chosenIdx !== -1) {
      const p = availableDynamic[chosenIdx];
      usedIds.add(p.puzzleId);
      entry.__assignedId = p.puzzleId;
      entry.puzzleId = p.puzzleId;
      entry.name = p.name;
      entry.maxLen = p.maxLen;
    }
  }
  for (const c of clues) delete c.__assignedId;
  clues.forEach((c, i) => { c.maxCap = computeMaxCapForIndex(clues, i); });

  const activeClues = clues.filter(c => {
    if (c.disabled) return false;
    return c.isStatic ? (c.staticChecked !== false) : !!c.selectedForHunt;
  });
  return { edition: isEaster ? 'easter' : 'standard', clues, activeClues };
}

export {
  EmbeddedAssets,
  DEFAULT_CLUES_32,
  DEFAULT_CLUES_24,
  MASTER_DYNAMIC_PUZZLES,
  MASTER_STATIC_PUZZLES,
  sanitizeLocationInput,
  normalizeLocationCanonical,
  getLetterCount,
  limitToMaxLetters,
  getUniqueLetterCount,
  hasAnyDuplicateLetter,
  stripDuplicateLetters,
  hasConsecutiveDuplicateLetters,
  stripConsecutiveDuplicateLetters,
  limitToMaxUniqueLetters,
  canWordUseSlot,
  isFeasibleMapping,
  getDefaultClues,
  mapHuntClues
};
