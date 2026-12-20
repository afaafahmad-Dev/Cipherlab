// ROUTE CIPHER
//
// WHERE THIS FILE GOES
//   Put it here:  src/ciphers/route.js   (the name must stay "route.js")
//   It REPLACES the unfinished route.js that is already there.
//   (If you wrote something in the old file, copy it somewhere safe first.)
//   Nothing else needs to change. The Route page, the grid animation, the step
//   table and the Code tab work by themselves, and the "soon" tag disappears.
//   If the page still says "Coming soon", stop the dev server (Ctrl + C)
//   and start it again with:  npm run dev
//
// HOW THE CIPHER WORKS
//   1. Write the message into a grid, row by row. Empty cells are filled with X.
//   2. Read the letters out along a ROUTE. The reading order is the ciphertext.
//   The key is: number of rows, number of columns, and the route.
//
//   Routes (all start in the top-left cell):
//     spiral-cw    right along the top, down the right side, left along the bottom,
//                  up the left side, then the same again inside
//     spiral-ccw   the opposite: down the left side first, then right, up, left
//     zigzag       down the first column, up the second, down the third ...
//
// DECRYPT
//   Build the same grid, write the ciphertext letters ALONG the route,
//   then read the grid row by row. The ciphertext must have exactly rows x columns letters.

import { cleanText } from "../lib/text.js";

const ROUTES = ["spiral-cw", "spiral-ccw", "zigzag"];

// Returns the list of cells [row, column] in the order the route visits them.
// Rows and columns start at 1. Every cell is visited exactly once.
function routeOrder(rows, cols, route) {
  const order = [];

  if (route === "zigzag") {
    for (let c = 1; c <= cols; c++) {
      if (c % 2 === 1) {
        for (let r = 1; r <= rows; r++) order.push([r, c]); // odd column: go down
      } else {
        for (let r = rows; r >= 1; r--) order.push([r, c]); // even column: go up
      }
    }
    return order;
  }

  // The four borders of the part of the grid that is still unvisited.
  // After each side is done, that border moves inward.
  let top = 1;
  let bottom = rows;
  let left = 1;
  let right = cols;

  if (route === "spiral-cw") {
    while (top <= bottom && left <= right) {
      for (let c = left; c <= right; c++) order.push([top, c]); // top row, going right
      top++;
      for (let r = top; r <= bottom; r++) order.push([r, right]); // right column, going down
      right--;
      if (top <= bottom) {
        for (let c = right; c >= left; c--) order.push([bottom, c]); // bottom row, going left
        bottom--;
      }
      if (left <= right) {
        for (let r = bottom; r >= top; r--) order.push([r, left]); // left column, going up
        left++;
      }
    }
  } else {
    while (top <= bottom && left <= right) {
      for (let r = top; r <= bottom; r++) order.push([r, left]); // left column, going down
      left++;
      for (let c = left; c <= right; c++) order.push([bottom, c]); // bottom row, going right
      bottom--;
      if (left <= right) {
        for (let r = bottom; r >= top; r--) order.push([r, right]); // right column, going up
        right--;
      }
      if (top <= bottom) {
        for (let c = right; c >= left; c--) order.push([top, c]); // top row, going left
        top++;
      }
    }
  }
  return order;
}

const route = {
  ready: true,
  scene: "grid",
  sample: "WEAREDISCOVERED",

  keyFields: [
    { name: "rows", label: "Rows", type: "number", min: 2, max: 10, default: 3 },
    { name: "cols", label: "Columns", type: "number", min: 2, max: 10, default: 5 },
    {
      name: "route",
      label: "Route",
      type: "select",
      options: [
        { value: "spiral-cw", label: "Spiral, clockwise" },
        { value: "spiral-ccw", label: "Spiral, counter-clockwise" },
        { value: "zigzag", label: "Zigzag down and up the columns" },
      ],
      default: "spiral-cw",
    },
  ],

  validateKey(key, text, mode) {
    const { rows, cols } = key;
    if (!Number.isInteger(rows) || rows < 2 || rows > 10) {
      return "Rows must be a whole number from 2 to 10.";
    }
    if (!Number.isInteger(cols) || cols < 2 || cols > 10) {
      return "Columns must be a whole number from 2 to 10.";
    }
    if (!ROUTES.includes(key.route)) {
      return "Choose a route.";
    }

    const length = cleanText(text).length;
    const cells = rows * cols;
    if (length === 0) {
      return "Type some letters first. Only A to Z are used.";
    }
    if (mode === "encrypt" && length > cells) {
      return `The text has ${length} letters but a ${rows} × ${cols} grid has only ${cells} cells. Use more rows or columns.`;
    }
    if (mode === "decrypt" && length !== cells) {
      return `The ciphertext has ${length} letters, but a ${rows} × ${cols} grid has ${cells} cells. Change the rows or columns so they multiply to ${length}.`;
    }
    return null;
  },

  // Write row by row, read along the route.
  encrypt(text, key) {
    const { rows, cols } = key;
    const clean = cleanText(text);
    const padded = clean.padEnd(rows * cols, "X");
    const steps = [];

    // 1. Write the grid, row by row
    for (let i = 0; i < padded.length; i++) {
      const row = Math.floor(i / cols) + 1;
      const col = (i % cols) + 1;
      const note = i >= clean.length ? " (padding)" : "";
      steps.push({
        phase: "write", row, col, letter: padded[i],
        text: `Write ${padded[i]}${note} in row ${row}, column ${col}.`,
      });
    }

    // 2. Read the grid along the route
    let output = "";
    routeOrder(rows, cols, key.route).forEach(([row, col], k) => {
      const letter = padded[(row - 1) * cols + (col - 1)];
      output += letter;
      steps.push({
        phase: "read", row, col, letter,
        text: `Read ${letter} from row ${row}, column ${col}. It is cell ${k + 1} of the route.`,
      });
    });

    return { output, steps, grid: { rows, cols } };
  },

  // Write along the route, read row by row.
  decrypt(text, key) {
    const { rows, cols } = key;
    const clean = cleanText(text);
    const cells = new Array(rows * cols);
    const steps = [];

    // 1. Write the ciphertext letters along the route
    routeOrder(rows, cols, key.route).forEach(([row, col], k) => {
      cells[(row - 1) * cols + (col - 1)] = clean[k];
      steps.push({
        phase: "write", row, col, letter: clean[k],
        text: `Write ${clean[k]} in row ${row}, column ${col}. It is cell ${k + 1} of the route.`,
      });
    });

    // 2. Read the grid row by row
    let output = "";
    for (let row = 1; row <= rows; row++) {
      for (let col = 1; col <= cols; col++) {
        const letter = cells[(row - 1) * cols + (col - 1)];
        output += letter;
        steps.push({
          phase: "read", row, col, letter,
          text: `Read ${letter} from row ${row}, column ${col}.`,
        });
      }
    }

    return { output, steps, grid: { rows, cols } };
  },

  explain: {
    how: [
      "The Route cipher is a transposition cipher: no letter is changed, only the positions of the letters change.",
      "The key has three parts: the number of rows, the number of columns, and the route.",
      "First the message is written into the grid, row by row. If the grid is bigger than the message, the empty cells are filled with X.",
      "Then the letters are read out along the route, for example in a spiral. The letters in the order they are read are the ciphertext.",
      "The small number in the corner of each cell shows in which order it was read.",
      "To decrypt, build the same grid, write the ciphertext letters along the same route, and read the grid row by row.",
      "The Union army used route ciphers in the American Civil War.",
    ],
    weakness: [
      "It only rearranges letters. Every letter keeps its value, so the letter frequencies of normal text stay the same. This shows an attacker that it is a transposition cipher.",
      "There are not many keys. The grid size has to match the message length, and there are only a few common routes, so an attacker can try them all (brute force).",
      "If the attacker guesses a word in the message, the position of its letters in the ciphertext can reveal the grid size and the route.",
    ],
  },

  // Worked out by hand first. Grid for WEAREDISCOVERED (3 rows, 5 columns):
  //   W E A R E
  //   D I S C O
  //   V E R E D
  tests: [
    { mode: "encrypt", text: "WEAREDISCOVERED", key: { rows: 3, cols: 5, route: "spiral-cw" }, expected: "WEAREODEREVDISC" },
    { mode: "encrypt", text: "WEAREDISCOVERED", key: { rows: 3, cols: 5, route: "spiral-ccw" }, expected: "WDVEREDOERAEISC" },
    { mode: "encrypt", text: "WEAREDISCOVERED", key: { rows: 3, cols: 5, route: "zigzag" }, expected: "WDVEIEASRECREOD" },
    { mode: "encrypt", text: "HELLO", key: { rows: 2, cols: 3, route: "spiral-cw" }, expected: "HELXOL" },
    { mode: "decrypt", text: "WEAREODEREVDISC", key: { rows: 3, cols: 5, route: "spiral-cw" }, expected: "WEAREDISCOVERED" },
    { mode: "decrypt", text: "WDVEIEASRECREOD", key: { rows: 3, cols: 5, route: "zigzag" }, expected: "WEAREDISCOVERED" },
    { mode: "decrypt", text: "HELXOL", key: { rows: 2, cols: 3, route: "spiral-cw" }, expected: "HELLOX" },
  ],
};

export default route;
