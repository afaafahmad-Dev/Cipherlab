// TEMPORARY demo logic for the Quick Test on the landing page.
// It will be replaced by the real Scytale cipher code from the registry
// once the team member delivers it.
//
// How it works:
//   1. keep letters only, uppercase
//   2. cols = ceil(length / rows)
//   3. pad with X until rows * cols letters
//   4. fill a grid row by row
//   5. read the grid column by column -> ciphertext

export function cleanText(text) {
  return text.replace(/[^a-zA-Z]/g, "").toUpperCase();
}

export function scytaleDemo(text, rows) {
  const clean = cleanText(text);
  if (clean.length === 0) {
    return { clean, rows, cols: 0, padded: "", output: "", outputCells: [], steps: [] };
  }

  const cols = Math.ceil(clean.length / rows);
  const padded = clean.padEnd(rows * cols, "X");

  // Read column by column
  const outputCells = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const inputIndex = r * cols + c;
      outputCells.push({
        letter: padded[inputIndex],
        isPad: inputIndex >= clean.length, // true for the added X letters
      });
    }
  }
  const output = outputCells.map((cell) => cell.letter).join("");

  // One step per real input letter: where does it go?
  const steps = [];
  for (let i = 0; i < clean.length; i++) {
    const row = Math.floor(i / cols);
    const col = i % cols;
    steps.push({
      inputIndex: i,
      letter: clean[i],
      row: row + 1, // shown to people, so counting starts at 1
      column: col + 1,
      outputIndex: col * rows + row, // position in the output (starts at 0)
    });
  }

  return { clean, rows, cols, padded, output, outputCells, steps };
}
