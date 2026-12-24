// Scene for ciphers that write into a grid and read from it (Scytale, Route, Grille...).
// Everything shown is worked out from the steps, so any cipher that follows
// the step shape gets this animation for free.

function buildState(steps, done, grid) {
  const cells = Array.from({ length: grid.rows }, () =>
    Array.from({ length: grid.cols }, () => ({ letter: "", read: false, order: 0 }))
  );
  const output = [];

  for (let i = 0; i < done; i++) {
    const step = steps[i];
    const cell = cells[step.row - 1]?.[step.col - 1];
    if (!cell) continue;
    if (step.phase === "write") {
      cell.letter = step.letter;
    } else {
      cell.read = true;
      if (!cell.letter) cell.letter = step.letter;
      output.push(step.letter);
      cell.order = output.length; // 1st, 2nd, 3rd letter read...
    }
  }
  return { cells, output, current: done > 0 ? steps[done - 1] : null };
}

export default function GridScene({ steps, done, grid }) {
  if (!grid || !grid.rows || !grid.cols) {
    return <p className="text-sm">This cipher must also return grid: {"{ rows, cols }"}.</p>;
  }

  const { cells, output, current } = buildState(steps, done, grid);

  return (
    <div className="w-full">
      <div
        className="mx-auto w-fit max-w-full overflow-x-auto pb-1"
        style={{ "--cell": `clamp(28px, calc((100vw - 7rem) / ${grid.cols + 1}), 52px)` }}
      >
        {/* Column numbers */}
        <div
          className="grid gap-1.5 pl-[calc(var(--cell)*0.6)]"
          style={{ gridTemplateColumns: `repeat(${grid.cols}, var(--cell))` }}
          aria-hidden="true"
        >
          {Array.from({ length: grid.cols }, (_, c) => (
            <span key={c} className="text-center font-mono text-[11px] text-deep/45">
              {c + 1}
            </span>
          ))}
        </div>

        {cells.map((row, r) => (
          <div key={r} className="mt-1.5 flex items-center gap-1.5">
            <span className="w-[calc(var(--cell)*0.6-0.375rem)] text-right font-mono text-[11px] text-deep/45" aria-hidden="true">
              {r + 1}
            </span>
            <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${grid.cols}, var(--cell))` }}>
              {row.map((cell, c) => {
                const isCurrent = current && current.row === r + 1 && current.col === c + 1;
                const style = isCurrent
                  ? "border-coral bg-coral text-white"
                  : cell.read
                  ? "border-sea/40 bg-seafoam/70 text-deep"
                  : cell.letter
                  ? "border-deep/15 bg-surface text-deep"
                  : "border-dashed border-deep/20 bg-surface/50 text-transparent";
                return (
                  <span
                    key={c}
                    className={`relative flex items-center justify-center rounded-lg border font-mono text-base font-medium transition-colors duration-300 sm:text-lg ${style}`}
                    style={{ height: "var(--cell)" }}
                  >
                    {cell.read && !isCurrent && (
                      <span className="absolute left-1 top-0.5 font-mono text-[9px] leading-none text-deep/50" aria-hidden="true">
                        {cell.order}
                      </span>
                    )}
                    {cell.letter && (
                      <span key={cell.letter + done} className={isCurrent ? "animate-pop-in" : ""}>
                        {cell.letter}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Letters read so far */}
      <div className="mt-5 flex min-h-[44px] flex-wrap items-center justify-center gap-1" aria-label="Letters read so far">
        {output.length === 0 ? (
          <span className="text-sm text-deep/45">Letters appear here when the grid is read.</span>
        ) : (
          output.map((letter, i) => (
            <span
              key={i}
              className="inline-flex h-9 w-8 items-center justify-center rounded-lg bg-seafoam font-mono text-lg font-medium"
            >
              {letter}
            </span>
          ))
        )}
      </div>
    </div>
  );
}
