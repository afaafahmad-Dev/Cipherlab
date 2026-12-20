// TEMPLATE for a new cipher. Copy this file and rename the copy to  <id>.js
// (for example  keyword.js). The id must match an item in src/data/ciphers.js.
// Files starting with "_" are ignored by the website.
//
// SCENES
//   "grid"    letters are written into / read from a grid (Route, Scytale, Grille)
//   "mapping" every letter is replaced by something else (Pigpen, Keyword)
//
// STEP SHAPE (every step needs a text):
//   grid:    { phase: "write" | "read", row: 1, col: 1, letter: "H", text: "Write H in row 1, column 1." }
//            row and col start at 1. Also return  grid: { rows, cols }.
//   mapping: { from: "H", to: "K", text: "H becomes K." }
//            Optional: return reference: { top: "ABC...", bottom: "XYZ..." }
//            to show the two alphabets above each other.
//
// KEY FIELD TYPES: "number" (min, max, default), "text" (default), "select" (options, default)

import { cleanText } from "../lib/text.js";

const template = {
  ready: false, // change to true when the code works
  scene: "mapping",
  sample: "HELLO",

  keyFields: [
    // { name: "shift", label: "Shift", type: "number", min: 1, max: 25, default: 3 },
  ],

  validateKey(key, text, mode) {
    return null; // or a message such as "The keyword must have letters only."
  },

  encrypt(text, key) {
    const clean = cleanText(text);
    // ...do the work, and fill steps with one object per step
    return { output: clean, steps: [] };
  },

  decrypt(text, key) {
    const clean = cleanText(text);
    return { output: clean, steps: [] };
  },

  explain: {
    how: ["Point 1", "Point 2"],
    weakness: ["Point 1", "Point 2"],
  },

  tests: [
    // { mode: "encrypt", text: "HELLO", key: {}, expected: "..." },
  ],
};

export default template;
