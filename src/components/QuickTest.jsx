import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { scytaleDemo, cleanText } from "../lib/quickDemo.js";

const MAX_LETTERS = 20;

// One letter in a row. The active letter is coral.
function Tile({ letter, active, faded }) {
  return (
    <span
      className={`inline-flex h-9 w-7 items-center justify-center rounded-lg font-mono text-lg font-medium transition-colors duration-300 sm:w-8 ${
        active ? "bg-coral text-white" : faded ? "text-deep/35" : "text-deep"
      }`}
    >
      {letter}
    </span>
  );
}

export default function QuickTest() {
  const [text, setText] = useState("HELLO");
  const [rows, setRows] = useState(2);
  const [active, setActive] = useState(0); // which letter is highlighted
  const [editing, setEditing] = useState(false); // typing in the text box
  const [holding, setHolding] = useState(false); // dragging the slider
  const [copied, setCopied] = useState(false);
  const lastChange = useRef(0);

  const demo = useMemo(() => scytaleDemo(text, rows), [text, rows]);
  const stepCount = demo.steps.length;
  const step = demo.steps[Math.min(active, stepCount - 1)];

  // Move the highlight to the next letter every 800ms (paused while the user is busy)
  useEffect(() => {
    if (stepCount === 0) return;
    const timer = setInterval(() => {
      const justChanged = Date.now() - lastChange.current < 1500;
      if (editing || holding || justChanged) return;
      setActive((a) => (a + 1) % stepCount);
    }, 800);
    return () => clearInterval(timer);
  }, [stepCount, editing, holding]);

  function handleText(e) {
    // letters only, uppercase, max 20
    setText(cleanText(e.target.value).slice(0, MAX_LETTERS));
    setActive(0);
    lastChange.current = Date.now();
  }

  function handleRows(e) {
    setRows(Number(e.target.value));
    lastChange.current = Date.now();
  }

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(demo.output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be blocked by the browser; nothing else to do
    }
  }

  return (
    <section className="px-4 pt-24 md:px-8" aria-labelledby="quick-test-title">
      <div className="mx-auto max-w-[880px] rounded-2xl bg-surface p-5 shadow-lg shadow-shade/10 sm:p-8">
        <h2 id="quick-test-title" className="text-xl font-bold">
          Quick Test
        </h2>
        <p className="mt-1 text-sm text-deep/65">Try a cipher right here. (Scytale demo)</p>

        <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_auto_1.1fr] md:items-start">
          {/* Left: input and rows */}
          <div>
            <label htmlFor="qt-input" className="text-sm font-medium text-deep/80">
              Input
            </label>
            <div className="relative mt-1.5 flex min-h-[56px] items-center rounded-xl border border-deep/15 bg-surface px-3">
              {/* While not typing we show letter tiles, so the active letter can be coral */}
              {!editing && stepCount > 0 && (
                <div className="pointer-events-none flex flex-wrap" aria-hidden="true">
                  {demo.clean.split("").map((letter, i) => (
                    <Tile key={i} letter={letter} active={i === active} />
                  ))}
                </div>
              )}
              <input
                id="qt-input"
                type="text"
                value={text}
                onChange={handleText}
                onFocus={() => setEditing(true)}
                onBlur={() => setEditing(false)}
                maxLength={MAX_LETTERS}
                autoComplete="off"
                spellCheck="false"
                placeholder="Type letters"
                className={`absolute inset-0 w-full rounded-xl bg-transparent px-3 font-mono text-lg tracking-[0.25em] outline-none placeholder:tracking-normal placeholder:text-deep/40 ${
                  editing || stepCount === 0 ? "" : "text-transparent caret-transparent"
                }`}
              />
            </div>

            <label htmlFor="qt-rows" className="mt-5 flex items-center justify-between text-sm font-medium text-deep/80">
              <span>Rows</span>
              <span className="font-mono text-base text-deep">{rows}</span>
            </label>
            <input
              id="qt-rows"
              type="range"
              min="2"
              max="5"
              step="1"
              value={rows}
              onChange={handleRows}
              onPointerDown={() => setHolding(true)}
              onPointerUp={() => setHolding(false)}
              onBlur={() => setHolding(false)}
              className="mt-2 w-full accent-sea"
            />
          </div>

          {/* Middle: arrow and trace line */}
          <div className="flex flex-col items-center gap-1 text-center md:w-[150px] md:pt-8">
            <span className="text-2xl text-sea" aria-hidden="true">→</span>
            <p className="min-h-[2.5rem] font-mono text-xs text-deep/65" aria-live="off">
              {step
                ? `${step.letter}: row ${step.row}, column ${step.column} → output position ${step.outputIndex + 1}`
                : "Type a few letters to begin."}
            </p>
          </div>

          {/* Right: output */}
          <div>
            <span className="text-sm font-medium text-deep/80">Ciphertext</span>
            <div className="mt-1.5 flex min-h-[56px] items-center justify-between gap-2 rounded-xl bg-seafoam/60 px-3">
              <div className="flex flex-wrap" aria-label={`Ciphertext: ${demo.output}`}>
                {demo.outputCells.map((cell, i) => (
                  <Tile
                    key={i}
                    letter={cell.letter}
                    active={step ? i === step.outputIndex : false}
                    faded={cell.isPad}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={copyOutput}
                disabled={!demo.output}
                aria-label="Copy ciphertext"
                className="inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg px-2 text-xs font-semibold text-seaDark hover:bg-surface/70 disabled:opacity-40"
              >
                {copied ? (
                  "Copied"
                ) : (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="11" height="11" rx="2" />
                    <path d="M5 15V6a2 2 0 0 1 2-2h9" />
                  </svg>
                )}
              </button>
            </div>
            <p className="mt-2 text-xs text-deep/55">The extra X letters only fill the empty grid cells.</p>
          </div>
        </div>

        <Link
          to="/cipher/scytale"
          className="mt-6 inline-flex min-h-[44px] items-center text-sm font-semibold text-seaDark underline decoration-sea/40 underline-offset-4 hover:decoration-sea"
        >
          Open the full Scytale page →
        </Link>
      </div>
    </section>
  );
}
