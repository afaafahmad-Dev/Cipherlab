import { useEffect, useRef, useState } from "react";

// One key input. The type comes from the cipher file: "number", "text" or "select".
const inputClass =
  "min-h-[44px] w-full rounded-xl border border-deep/15 bg-white px-3 text-base outline-none focus:border-sea";

function SelectField({ id, options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    function onPointerDown(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function onKeyDown(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border bg-white px-3.5 text-left text-base font-medium text-deep transition ${
          open ? "border-sea ring-2 ring-sea/15" : "border-deep/15 hover:border-sea/50"
        }`}
      >
        <span className="truncate">{selected?.label}</span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-sea transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M5 7.5l5 5 5-5" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="absolute left-0 right-0 z-30 mt-1.5 max-h-60 overflow-auto rounded-2xl border border-deep/10 bg-white p-1.5 shadow-xl shadow-deep/15"
        >
          {options.map((option) => {
            const active = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                  className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm transition ${
                    active
                      ? "bg-seafoam/70 font-semibold text-seaDark"
                      : "text-deep/80 hover:bg-foam hover:text-deep"
                  }`}
                >
                  <span>{option.label}</span>
                  {active && (
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-seaDark"
                    >
                      <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function KeyField({ field, value, onChange }) {
  const id = `key-${field.name}`;

  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-deep/80">
        {field.label}
      </label>

      <div className="mt-1.5">
        {field.type === "number" && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={`Decrease ${field.label}`}
              onClick={() => onChange(Math.max(field.min ?? -Infinity, (Number(value) || 0) - 1))}
              className="h-11 w-11 shrink-0 rounded-xl bg-foam text-lg font-semibold hover:bg-seafoam/60"
            >
              −
            </button>
            <input
              id={id}
              type="number"
              inputMode="numeric"
              min={field.min}
              max={field.max}
              value={value}
              onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))}
              className={`${inputClass} text-center font-mono`}
            />
            <button
              type="button"
              aria-label={`Increase ${field.label}`}
              onClick={() => onChange(Math.min(field.max ?? Infinity, (Number(value) || 0) + 1))}
              className="h-11 w-11 shrink-0 rounded-xl bg-foam text-lg font-semibold hover:bg-seafoam/60"
            >
              +
            </button>
          </div>
        )}

        {field.type === "text" && (
          <input
            id={id}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            autoComplete="off"
            spellCheck="false"
            className={`${inputClass} font-mono tracking-wider`}
          />
        )}

        {field.type === "select" && (
          <SelectField id={id} options={field.options} value={value} onChange={onChange} />
        )}
      </div>
    </div>
  );
}
