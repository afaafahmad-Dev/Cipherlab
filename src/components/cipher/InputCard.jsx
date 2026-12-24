import { useState } from "react";
import KeyField from "./KeyField.jsx";

const MAX_LENGTH = 120;

export default function InputCard({
  logic, mode, onMode, text, onText, keyValues, onKey, onRun, onSwap, error, result,
}) {
  const [copied, setCopied] = useState(false);
  const hasInvalidPlainText = mode === "encrypt" && /[^a-zA-Z\s]/.test(text);

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // The browser can block the clipboard. Nothing else to do.
    }
  }

  const modeButton = (value, label) => (
    <button
      type="button"
      aria-pressed={mode === value}
      onClick={() => onMode(value)}
      className={`min-h-[40px] flex-1 rounded-full px-4 text-sm font-semibold transition ${
        mode === value ? "bg-sea text-white" : "text-deep/70 hover:bg-surface"
      }`}
    >
      {label}
    </button>
  );

  return (
    <form
      noValidate
      className="rounded-2xl bg-surface p-5 shadow-lg shadow-shade/10"
      onSubmit={(e) => {
        e.preventDefault();
        onRun();
      }}
    >
      <div className="flex rounded-full bg-foam p-1" role="group" aria-label="Mode">
        {modeButton("encrypt", "Encrypt")}
        {modeButton("decrypt", "Decrypt")}
      </div>

      <div className="mt-5">
        <label htmlFor="cipher-text" className="text-sm font-medium text-deep/80">
          {mode === "encrypt" ? "Plain text" : "Cipher text"}
        </label>
        <input
          id="cipher-text"
          type="text"
          value={text}
          onChange={(e) => onText(e.target.value.slice(0, MAX_LENGTH))}
          autoComplete="off"
          spellCheck="false"
          className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-surface px-3 font-mono text-base tracking-wider outline-none ${
            hasInvalidPlainText ? "border-coral focus:border-coral" : "border-deep/15 focus:border-sea"
          }`}
        />
        {hasInvalidPlainText && (
          <p role="alert" className="mt-1.5 text-xs font-medium text-coral">
            Numbers and special characters are not allowed in plain text.
          </p>
        )}
      </div>

      {logic.keyFields.length > 0 && (
        <div className="mt-4 space-y-4">
          {logic.keyFields.map((field) => (
            <KeyField
              key={field.name}
              field={field}
              value={keyValues[field.name]}
              onChange={(value) => onKey(field.name, value)}
            />
          ))}
        </div>
      )}

      <button
        type="submit"
        className="mt-5 min-h-[48px] w-full rounded-full bg-sea px-6 text-base font-semibold text-white transition hover:bg-seaHover active:translate-y-px"
      >
        Run
      </button>

      {error && (
        <p role="alert" className="mt-4 rounded-xl border-l-4 border-coral bg-coral/10 px-4 py-3 text-sm">
          {error}
        </p>
      )}

      {result && !error && (
        <div className="mt-5">
          <span className="text-sm font-medium text-deep/80">Output</span>
          <div className="mt-1.5 flex items-center justify-between gap-2 rounded-xl bg-seafoam/60 px-3 py-2">
            <p className="min-w-0 break-all font-mono text-base tracking-wider" data-testid="output">
              {result.output}
            </p>
            <div className="flex shrink-0">
              <button
                type="button"
                onClick={copyOutput}
                aria-label="Copy output"
                className="inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg px-2 text-xs font-semibold text-seaDark hover:bg-surface/70"
              >
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                type="button"
                onClick={onSwap}
                className="inline-flex h-10 items-center justify-center rounded-lg px-2 text-xs font-semibold text-seaDark hover:bg-surface/70"
              >
                Use as input
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
