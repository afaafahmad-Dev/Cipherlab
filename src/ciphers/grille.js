// GRILLE CIPHER (turning grille)
//
// WHERE THIS FILE GOES
//   Put it here:  src/ciphers/grille.js   (the name must stay "grille.js")
//   Nothing else needs to change. The Grille page, the grid animation, the step
//   table and the Code tab work by themselves, and the "soon" tag disappears.
//   If the page still says "Coming soon", stop the dev server (Ctrl + C)
//   and start it again with:  npm run dev
//
// THE KEY IS THE GRILLE (a card with holes)
//   It is typed as text:   X = hole      . = solid card      / = next row
//   Default (4 x 4):       X.../...X/..X./.X..
//        X . . .
//        . . . X
//        . . X .
//        . X . .
//   The card must be a square with an even size (4, 6, 8 or 10), and it needs
//   exactly (size x size) / 4 holes. The holes must be placed so that, when the
//   card is turned a quarter turn four times, every cell of the grid is under a
//   hole exactly once. If the grille is wrong, the page says which holes clash.
//   Another valid 4 x 4 grille:  XX../XX../..../....
//
// ENCRYPT
//   1. Lay the grille on the empty grid. Write the first letters into the holes,
//      left to right, top to bottom.
//   2. Turn the grille a quarter turn clockwise and write the next letters.
//   3. Do this 4 times so the whole grid is full. (Empty cells at the end get X.)
//   4. Take the grille away and read the grid row by row. That is the ciphertext.
//
// DECRYPT
//   Write the ciphertext into the grid row by row, lay the grille on it, read the
//   letters through the holes, turn, and repeat 4 times.
//   The ciphertext must have exactly (size x size) letters.

import { cleanText } from "../lib/text.js";

// A quarter turn clockwise moves the cell (row, col) of an n x n grid to (col, n + 1 - row).
function turn([row, col], n) {
  return [col, n + 1 - row];
}

function sortRowMajor(cells) {
  return [...cells].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}

function randomGrille(current) {
  const rows = String(current ?? "").trim().split(/[\s/]+/).filter(Boolean);
  const n = rows.length >= 4 && rows.length <= 10 && rows.length % 2 === 0 ? rows.length : 4;
  const visited = new Set();
  const holes = [];

  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      const id = `${row},${col}`;
      if (visited.has(id)) continue;

      const orbit = [];
      let cell = [row, col];
      for (let rotation = 0; rotation < 4; rotation++) {
        const [r, c] = cell;
        visited.add(`${r},${c}`);
        orbit.push(cell);
        cell = [c, n - 1 - r];
      }
      holes.push(orbit[Math.floor(Math.random() * orbit.length)]);
    }
  }

  const grid = Array.from({ length: n }, () => Array(n).fill("."));
  holes.forEach(([row, col]) => {
    grid[row][col] = "X";
  });
  return grid.map((row) => row.join("")).join("/");
}

// Where the holes are in each of the 4 positions of the grille.
// Each list is in reading order (left to right, top to bottom).
function holesByRotation(holes, n) {
  const result = [];
  let current = holes;
  for (let k = 0; k < 4; k++) {
    result.push(sortRowMajor(current));
    current = current.map((cell) => turn(cell, n));
  }
  return result;
}

const listHoles = (cells) => cells.map(([r, c]) => `(${r},${c})`).join(" ");

// Reads the typed grille and checks it. Returns { n, holes } or { error }.
function parseGrille(raw) {
  const rows = String(raw ?? "").trim().split(/[\s/]+/).filter(Boolean);
  const n = rows.length;

  if (n < 4 || n > 10 || n % 2 !== 0) {
    return { error: `The grille has ${n} row${n === 1 ? "" : "s"}. It must be a square with an even size: 4, 6, 8 or 10 rows. Use / between rows.` };
  }

  const holes = [];
  for (let r = 0; r < n; r++) {
    if (rows[r].length !== n) {
      return { error: `Row ${r + 1} of the grille has ${rows[r].length} characters, but every row needs ${n}.` };
    }
    for (let c = 0; c < n; c++) {
      const ch = rows[r][c];
      if (ch === "X" || ch === "x" || ch === "#") {
        holes.push([r + 1, c + 1]);
      } else if (ch !== "." && ch !== "-" && ch !== "_") {
        return { error: `"${ch}" is not allowed in the grille. Use X for a hole and . for solid card.` };
      }
    }
  }

  const needed = (n * n) / 4;
  if (holes.length !== needed) {
    return { error: `The grille has ${holes.length} holes. A ${n} × ${n} grille needs exactly ${needed}.` };
  }

  // Turn every hole 4 times. Each cell of the grid must be hit exactly once.
  const owner = new Map();
  for (const hole of holes) {
    let cell = hole;
    for (let k = 0; k < 4; k++) {
      const id = cell.join(",");
      if (owner.has(id)) {
        const other = owner.get(id);
        return {
          error: `The holes at row ${other[0]}, column ${other[1]} and row ${hole[0]}, column ${hole[1]} land on the same cell when the grille is turned. Move one of them.`,
        };
      }
      owner.set(id, hole);
      cell = turn(cell, n);
    }
  }

  return { n, holes };
}

const grille = {
  ready: true,
  scene: "grid",
  sample: "ATTACK AT DAWN NOW",

  keyFields: [
    {
      name: "grille",
      label: "Grille (X = hole, . = solid, / = next row)",
      type: "text",
      default: "X.../...X/..X./.X..",
      randomize: randomGrille,
    },
  ],

  validateKey(key, text, mode) {
    const parsed = parseGrille(key.grille);
    if (parsed.error) return parsed.error;

    const cells = parsed.n * parsed.n;
    const length = cleanText(text).length;
    if (length === 0) {
      return "Type some letters first. Only A to Z are used.";
    }
    if (mode === "encrypt" && length > cells) {
      return `The text has ${length} letters but a ${parsed.n} × ${parsed.n} grille holds only ${cells}. Shorten the text or use a bigger grille.`;
    }
    if (mode === "decrypt" && length !== cells) {
      return `The ciphertext has ${length} letters, but a ${parsed.n} × ${parsed.n} grille needs exactly ${cells}.`;
    }
    return null;
  },

  // Write through the holes (turning the grille 4 times), then read the grid row by row.
  encrypt(text, key) {
    const { n, holes } = parseGrille(key.grille);
    const clean = cleanText(text);
    const padded = clean.padEnd(n * n, "X");
    const grid = new Array(n * n);
    const steps = [];
    let next = 0; // which letter of the text comes next

    holesByRotation(holes, n).forEach((cells, k) => {
      const list = listHoles(cells);
      cells.forEach(([row, col], i) => {
        const letter = padded[next];
        const note = next >= clean.length ? " (padding)" : "";
        next++;
        grid[(row - 1) * n + (col - 1)] = letter;

        let text;
        if (i === 0) {
          const turnNote = k === 0 ? "" : "Turn the grille a quarter turn clockwise. ";
          text = `${turnNote}Rotation ${k + 1} of 4. The holes are at ${list}. Write ${letter}${note} in row ${row}, column ${col}.`;
        } else {
          text = `Rotation ${k + 1} of 4: write ${letter}${note} in row ${row}, column ${col}.`;
        }
        steps.push({ phase: "write", row, col, letter, text });
      });
    });

    let output = "";
    for (let row = 1; row <= n; row++) {
      for (let col = 1; col <= n; col++) {
        const letter = grid[(row - 1) * n + (col - 1)];
        output += letter;
        const lead = row === 1 && col === 1 ? "Take the grille away and read the grid row by row. " : "";
        steps.push({ phase: "read", row, col, letter, text: `${lead}Read ${letter} from row ${row}, column ${col}.` });
      }
    }

    return { output, steps, grid: { rows: n, cols: n } };
  },

  // Write the ciphertext row by row, then read through the holes (turning the grille 4 times).
  decrypt(text, key) {
    const { n, holes } = parseGrille(key.grille);
    const clean = cleanText(text);
    const steps = [];

    for (let row = 1; row <= n; row++) {
      for (let col = 1; col <= n; col++) {
        const letter = clean[(row - 1) * n + (col - 1)];
        const lead = row === 1 && col === 1 ? "Write the ciphertext into the grid, row by row. " : "";
        steps.push({ phase: "write", row, col, letter, text: `${lead}Write ${letter} in row ${row}, column ${col}.` });
      }
    }

    let output = "";
    holesByRotation(holes, n).forEach((cells, k) => {
      const list = listHoles(cells);
      cells.forEach(([row, col], i) => {
        const letter = clean[(row - 1) * n + (col - 1)];
        output += letter;

        let text;
        if (i === 0) {
          const lead = k === 0 ? "Lay the grille on the grid. " : "Turn the grille a quarter turn clockwise. ";
          text = `${lead}Rotation ${k + 1} of 4. The holes are at ${list}. Read ${letter} from row ${row}, column ${col}.`;
        } else {
          text = `Rotation ${k + 1} of 4: read ${letter} from row ${row}, column ${col}.`;
        }
        steps.push({ phase: "read", row, col, letter, text });
      });
    });

    return { output, steps, grid: { rows: n, cols: n } };
  },

  explain: {
    how: [
      "The Grille cipher is a transposition cipher: the letters are not changed, only moved to other places.",
      "The key is a card with holes, called the grille. It is laid over a square grid. The holes are placed so that, when the card is turned a quarter turn four times, every cell of the grid appears under exactly one hole.",
      "To encrypt, lay the grille on the empty grid and write the first letters into the holes, left to right and top to bottom. Turn the grille 90° clockwise and write the next letters. Do this four times, until the grid is full. If the text is too short, the end is filled with X.",
      "Then take the grille away and read the grid row by row. These letters are the ciphertext.",
      "On this website the grille is typed as text: X is a hole, . is solid card and / starts a new row. The step table lists where the holes are in each of the four positions.",
      "To decrypt, write the ciphertext into the grid row by row, lay the grille on it, read the letters through the holes, turn the grille, and repeat four times.",
    ],
    weakness: [
      "It only rearranges letters, so the letter frequencies of normal text stay the same. This shows an attacker that it is a transposition cipher.",
      "The number of possible grilles is small for small grids. A 4 × 4 grille has only 256 patterns and a 6 × 6 grille has 262,144, which a computer can try quickly.",
      "The grille is the key. Anyone who gets the card can read every message, so it must be kept secret and safe.",
    ],
  },

  // Worked out by hand first, with the default grille X.../...X/..X./.X..
  // Its holes in the 4 positions (row, column):
  //   position 1: (1,1) (2,4) (3,3) (4,2)      position 2: (1,4) (2,1) (3,2) (4,3)
  //   position 3: (1,3) (2,2) (3,1) (4,4)      position 4: (1,2) (2,3) (3,4) (4,1)
  // So A B C D ... P ends up in the grid as   A M I E / F J N B / K G C O / P D H L
  tests: [
    { mode: "encrypt", text: "ABCDEFGHIJKLMNOP", key: { grille: "X.../...X/..X./.X.." }, expected: "AMIEFJNBKGCOPDHL" },
    { mode: "decrypt", text: "AMIEFJNBKGCOPDHL", key: { grille: "X.../...X/..X./.X.." }, expected: "ABCDEFGHIJKLMNOP" },
    { mode: "encrypt", text: "HELLO", key: { grille: "X.../...X/..X./.X.." }, expected: "HXXOXXXEXXLXXLXX" }, // the empty end is filled with X
    { mode: "decrypt", text: "HXXOXXXEXXLXXLXX", key: { grille: "X.../...X/..X./.X.." }, expected: "HELLOXXXXXXXXXXX" },
    { mode: "encrypt", text: "ABCDEFGHIJKLMNOP", key: { grille: "XX../XX../..../...." }, expected: "ABEFCDGHMNIJOPKL" },
    { mode: "decrypt", text: "ABEFCDGHMNIJOPKL", key: { grille: "XX../XX../..../...." }, expected: "ABCDEFGHIJKLMNOP" },
  ],
};

export default grille;
