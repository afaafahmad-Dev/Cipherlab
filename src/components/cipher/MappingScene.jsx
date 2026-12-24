// Scene for ciphers that replace letters (Pigpen, Keyword...).
// Each step is { from, to, text }. A cipher can also return
// reference: { top, bottom } to show two alphabets above each other.

function Tile({ children, active, big }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg font-mono font-medium transition-colors duration-300 ${
        big ? "min-h-[56px] min-w-[56px] px-3 text-3xl" : "h-9 min-w-[2rem] px-1 text-lg"
      } ${active ? "bg-coral text-white" : "bg-surface text-deep"}`}
    >
      {children}
    </span>
  );
}

export default function MappingScene({ steps, done, reference }) {
  const current = done > 0 ? steps[done - 1] : null;
  const currentIndex = current && reference ? reference.top.indexOf(current.from) : -1;

  return (
    <div className="w-full space-y-5 text-center">
      {/* Optional alphabets: the columns share the width, so they always fit */}
      {reference && (
        <div className="mx-auto w-full max-w-xl space-y-1">
          {[reference.top, reference.bottom].map((line, row) => (
            <div
              key={row}
              className="grid gap-0.5"
              style={{ gridTemplateColumns: `repeat(${line.length}, minmax(0, 1fr))` }}
            >
              {line.split("").map((ch, i) => (
                <span
                  key={i}
                  className={`flex h-6 items-center justify-center rounded text-[10px] font-medium sm:text-xs ${
                    i === currentIndex ? "bg-coral text-white" : "bg-surface text-deep/80"
                  }`}
                >
                  {ch}
                </span>
              ))}
            </div>
          ))}
        </div>
      )}

      {/* The letter that is being replaced right now */}
      <div className="flex min-h-[64px] items-center justify-center gap-4">
        {current ? (
          <>
            <Tile big active>{current.from}</Tile>
            <span className="text-2xl text-sea" aria-hidden="true">→</span>
            <Tile big>{current.to}</Tile>
          </>
        ) : (
          <span className="text-sm text-deep/45">Press play to start.</span>
        )}
      </div>

      {/* Input letters and output so far */}
      <div className="space-y-2">
        <div className="flex flex-wrap justify-center gap-1" aria-label="Input letters">
          {steps.map((step, i) => (
            <Tile key={i} active={i === done - 1}>{step.from}</Tile>
          ))}
        </div>
        <div className="flex min-h-[40px] flex-wrap justify-center gap-1" aria-label="Output so far">
          {steps.slice(0, done).map((step, i) => (
            <span
              key={i}
              className="inline-flex h-9 min-w-[2rem] items-center justify-center rounded-lg bg-seafoam px-1 font-mono text-lg font-medium"
            >
              {step.to}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
