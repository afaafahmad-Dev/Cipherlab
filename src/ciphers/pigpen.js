// PIGPEN CIPHER
//
// WHERE THIS FILE GOES
//   Put it here:  src/ciphers/pigpen.js   (the name must stay "pigpen.js")
//   Nothing else needs to change. The Pigpen page, the animation, the step table
//   and the Code tab appear by themselves, and the "soon" tag disappears.
//   If the page still says "Coming soon", stop the dev server (Ctrl + C)
//   and start it again with:  npm run dev
//
// HOW THE SYMBOLS ARE SHOWN
//   Pigpen uses drawn symbols. On this website they are written with text
//   characters that look like them, and a dot is written as  •
//   Grid 1  A B C / D E F / G H I        no dot
//   Grid 2  J K L / M N O / P Q R        same shapes with a dot
//   X 1     S (top) T (left) U (right) V (bottom)      no dot
//   X 2     W (top) X (left) Y (right) Z (bottom)      with a dot
//   Every letter becomes the lines around its place in the grid.
//
// DECRYPT
//   Paste the symbols into the text box, or press "Use as input" after Encrypt.
//   There is no key.

import { cleanText } from "../lib/text.js";

// The shapes of a 3 x 3 grid, in reading order (left to right, top to bottom)
const GRID_SHAPES = [
  { symbol: "┘", place: "top-left cell", lines: "its right and bottom sides" },
  { symbol: "⊔", place: "top-middle cell", lines: "its left, right and bottom sides" },
  { symbol: "└", place: "top-right cell", lines: "its left and bottom sides" },
  { symbol: "⊐", place: "middle-left cell", lines: "its top, right and bottom sides" },
  { symbol: "□", place: "centre cell", lines: "all four sides" },
  { symbol: "⊏", place: "middle-right cell", lines: "its top, left and bottom sides" },
  { symbol: "┐", place: "bottom-left cell", lines: "its top and right sides" },
  { symbol: "⊓", place: "bottom-middle cell", lines: "its top, left and right sides" },
  { symbol: "┌", place: "bottom-right cell", lines: "its top and left sides" },
];

// The four parts of an X: top, left, right, bottom
const X_SHAPES = [
  { symbol: "∨", place: "top part", lines: "the two lines going up from the centre" },
  { symbol: ">", place: "left part", lines: "the two lines going left from the centre" },
  { symbol: "<", place: "right part", lines: "the two lines going right from the centre" },
  { symbol: "∧", place: "bottom part", lines: "the two lines going down from the centre" },
];

const DOT = "•";
const DOT_CHARS = ["•", "·", "."]; // all accepted when decrypting

// Build the table for all 26 letters
const TABLE = [];
for (let i = 0; i < 26; i++) {
  const letter = String.fromCharCode(65 + i);
  let shape, dotted, grid;
  if (i < 9) {
    shape = GRID_SHAPES[i]; dotted = false; grid = "tic-tac-toe grid";
  } else if (i < 18) {
    shape = GRID_SHAPES[i - 9]; dotted = true; grid = "tic-tac-toe grid with a dot";
  } else if (i < 22) {
    shape = X_SHAPES[i - 18]; dotted = false; grid = "X";
  } else {
    shape = X_SHAPES[i - 22]; dotted = true; grid = "X with a dot";
  }
  const token = shape.symbol + (dotted ? DOT : "");
  const reason = `${shape.place} of the ${grid}. The symbol is drawn with ${shape.lines}${dotted ? ", plus the dot" : ""}.`;
  TABLE.push({ letter, token, reason });
}

const BY_LETTER = Object.fromEntries(TABLE.map((row) => [row.letter, row]));
const BY_TOKEN = Object.fromEntries(TABLE.map((row) => [row.token, row]));
const BASE_SYMBOLS = new Set([...GRID_SHAPES, ...X_SHAPES].map((s) => s.symbol));

// Splits pasted symbols into tokens like "┘" or "└•".
// Returns { tokens } or { error }.
function parseSymbols(text) {
  const tokens = [];
  for (const ch of Array.from(text)) {
    if (/\s/.test(ch)) continue;
    if (DOT_CHARS.includes(ch)) {
      const last = tokens[tokens.length - 1];
      if (!last) return { error: "A dot must come right after a symbol." };
      if (last.dotted) return { error: "A symbol can have only one dot." };
      last.dotted = true;
      continue;
    }
    if (!BASE_SYMBOLS.has(ch)) {
      return { error: `"${ch}" is not a Pigpen symbol. Use Encrypt first, then press "Use as input".` };
    }
    tokens.push({ base: ch, dotted: false });
  }
  return { tokens: tokens.map((t) => t.base + (t.dotted ? DOT : "")) };
}

const pigpen = {
  ready: true,
  scene: "mapping",
  sample: "PIGPEN CIPHER",

  keyFields: [], // Pigpen has no key

  validateKey(key, text, mode) {
    if (mode === "encrypt") {
      return cleanText(text).length === 0 ? "Type at least one letter from A to Z." : null;
    }
    const parsed = parseSymbols(text);
    if (parsed.error) return parsed.error;
    if (parsed.tokens.length === 0) return "Paste Pigpen symbols, or press Encrypt first and use its output.";
    return null;
  },

  // Every letter becomes its symbol
  encrypt(text, key) {
    const steps = cleanText(text)
      .split("")
      .map((letter) => {
        const row = BY_LETTER[letter];
        return {
          from: letter,
          to: row.token,
          text: `${letter} is in the ${row.reason}`,
        };
      });
    return { output: steps.map((s) => s.to).join(""), steps };
  },

  // Every symbol becomes its letter
  decrypt(text, key) {
    const { tokens } = parseSymbols(text);
    const steps = tokens.map((token) => {
      const row = BY_TOKEN[token];
      return {
        from: token,
        to: row.letter,
        text: `${token} matches the ${row.reason} It stands for ${row.letter}.`,
      };
    });
    return { output: steps.map((s) => s.to).join(""), steps };
  },

  explain: {
    how: [
      "Pigpen (also called the Freemason's cipher) replaces every letter with a symbol instead of another letter.",
      "The 26 letters are placed in four drawings: a tic-tac-toe grid (A to I), the same grid with dots (J to R), an X (S to V), and the same X with dots (W to Z).",
      "A letter is replaced by the lines around its place in the drawing. For example A sits in the top-left cell, so its symbol has lines on its right and bottom sides.",
      "The dot tells you which drawing a shape comes from: no dot means the first one, a dot means the second one.",
      "On this website the symbols are written with text characters that look like them (┘ ⊔ └ ...) and a dot is written as •.",
      "To decrypt, find each symbol in the drawings and write down its letter. There is no key: the secret is only the drawing.",
    ],
    weakness: [
      "It is a simple substitution cipher: the same letter always becomes the same symbol, so frequency analysis breaks it (E is the most common letter in English).",
      "There is no key. Once someone knows the drawing, they can read every message.",
      "Word lengths and repeated patterns in short messages are easy to guess.",
    ],
  },

  tests: [
    { mode: "encrypt", text: "ABC", key: {}, expected: "┘⊔└" },
    { mode: "encrypt", text: "HELLO", key: {}, expected: "⊓□└•└•⊏•" },
    { mode: "encrypt", text: "STUV", key: {}, expected: "∨><∧" },
    { mode: "encrypt", text: "XYZ", key: {}, expected: ">•<•∧•" },
    { mode: "decrypt", text: "⊓□└•└•⊏•", key: {}, expected: "HELLO" },
  ],
};

export default pigpen;
