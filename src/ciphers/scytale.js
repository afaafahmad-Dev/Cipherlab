// TEMPORARY DEMO LOGIC for the Scytale cipher.
// It is here so the cipher page can be tested. Replace the logic with the
// real code from the team member who owns Scytale (keep the same shape).
//
// How the page uses this file:
//   keyFields  -> the page builds the key inputs from this list
//   validateKey -> returns a message if the key is wrong, or null if it is fine
//   encrypt / decrypt -> return { output, steps, grid }
//   explain    -> text for the "How it works" and "Weakness" tabs
//   tests      -> checked by:  npm run test:ciphers

import { cleanText } from "../lib/text.js";

const scytale = {
  ready: true,
  scene: "grid", // "grid" or "mapping": which animation the page shows
  sample: "HELLO WORLD", // text that is filled in when the page opens

  keyFields: [
    { name: "rows", label: "Rows (turns around the rod)", type: "number", min: 2, max: 10, default: 3 },
  ],

  validateKey(key, text, mode) {
    if (!Number.isInteger(key.rows) || key.rows < 2 || key.rows > 10) {
      return "Rows must be a whole number from 2 to 10.";
    }
    const length = cleanText(text).length;
    if (length === 0) {
      return "Type some letters first. Only A to Z are used.";
    }
    if (mode === "decrypt" && length % key.rows !== 0) {
      return `The ciphertext has ${length} letters. It must be a multiple of ${key.rows} rows. Check the text or the rows.`;
    }
    return null;
  },

  // Write the text row by row, read it column by column.
  encrypt(text, key) {
    const rows = key.rows;
    const clean = cleanText(text);
    const cols = Math.ceil(clean.length / rows);
    const padded = clean.padEnd(rows * cols, "X");
    const steps = [];

    for (let i = 0; i < padded.length; i++) {
      const row = Math.floor(i / cols) + 1;
      const col = (i % cols) + 1;
      const note = i >= clean.length ? " (padding)" : "";
      steps.push({
        phase: "write", row, col, letter: padded[i],
        text: `Write ${padded[i]}${note} in row ${row}, column ${col}.`,
      });
    }

    let output = "";
    for (let c = 1; c <= cols; c++) {
      for (let r = 1; r <= rows; r++) {
        const letter = padded[(r - 1) * cols + (c - 1)];
        output += letter;
        steps.push({
          phase: "read", row: r, col: c, letter,
          text: `Read ${letter} from row ${r}, column ${c}.`,
        });
      }
    }
    return { output, steps, grid: { rows, cols } };
  },

  // Write the ciphertext column by column, read it row by row.
  decrypt(text, key) {
    const rows = key.rows;
    const clean = cleanText(text);
    const cols = clean.length / rows;
    const steps = [];

    for (let k = 0; k < clean.length; k++) {
      const col = Math.floor(k / rows) + 1;
      const row = (k % rows) + 1;
      steps.push({
        phase: "write", row, col, letter: clean[k],
        text: `Write ${clean[k]} in row ${row}, column ${col}.`,
      });
    }

    let output = "";
    for (let r = 1; r <= rows; r++) {
      for (let c = 1; c <= cols; c++) {
        const letter = clean[(c - 1) * rows + (r - 1)];
        output += letter;
        steps.push({
          phase: "read", row: r, col: c, letter,
          text: `Read ${letter} from row ${r}, column ${c}.`,
        });
      }
    }
    return { output, steps, grid: { rows, cols } };
  },

  explain: {
    how: [
      "A scytale is a rod. The sender wraps a strip of parchment around it and writes the message along the rod, row by row.",
      "When the strip is unwound, the letters look mixed up because neighbours on the rod are now far apart on the strip.",
      "On this website the rod is a grid. The key is the number of rows. We write the text row by row, then read the grid column by column.",
      "If the last row is not full, X letters fill the empty cells.",
      "To decrypt, write the ciphertext column by column and read the grid row by row.",
    ],
    weakness: [
      "There are very few keys. The number of rows is small, so an attacker can try every one (brute force).",
      "It only rearranges letters. Letter frequencies stay the same as in normal text, which shows that it is a transposition cipher.",
      "Anyone who guesses the number of rows can read the message.",
    ],
  },

  tests: [
    { mode: "encrypt", text: "HELLO", key: { rows: 2 }, expected: "HLEOLX" },
    { mode: "encrypt", text: "HELLO WORLD", key: { rows: 3 }, expected: "HOLEWDLOXLRX" },
    { mode: "decrypt", text: "HLEOLX", key: { rows: 2 }, expected: "HELLOX" },
  ],
};

export default scytale;
