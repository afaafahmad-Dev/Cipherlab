// One key input. The type comes from the cipher file: "number", "text" or "select".
const inputClass =
  "min-h-[44px] w-full rounded-xl border border-deep/15 bg-surface px-3 text-base outline-none focus:border-sea";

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
          <div className="flex gap-2">
            <input
              id={id}
              type="text"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              autoComplete="off"
              spellCheck="false"
              className={`${inputClass} min-w-0 flex-1 font-mono tracking-wider`}
            />
            {field.randomize && (
              <button
                type="button"
                onClick={() => onChange(field.randomize(value))}
                className="min-h-[44px] shrink-0 rounded-xl bg-foam px-3 text-sm font-semibold hover:bg-seafoam/60"
              >
                Random
              </button>
            )}
          </div>
        )}

        {field.type === "select" && (
          <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
            {field.options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
