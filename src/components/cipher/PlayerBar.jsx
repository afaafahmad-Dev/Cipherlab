// Play, pause, step forward and back, speed and a progress slider.
function IconButton({ label, onClick, disabled, children, big }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-full transition active:translate-y-px disabled:opacity-35 ${
        big ? "h-12 w-12 bg-sea text-white hover:bg-seaHover" : "h-11 w-11 bg-foam hover:bg-seafoam/60"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        {children}
      </svg>
    </button>
  );
}

export default function PlayerBar({ player, total }) {
  const finished = player.index >= total;

  return (
    <div className="mt-5 rounded-xl bg-foam px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <IconButton label="Start again" onClick={player.restart}>
            <path d="M12 5a7 7 0 1 1-6.7 9h2.1A5 5 0 1 0 12 7v3L7 6l5-4v3z" />
          </IconButton>
          <IconButton label="Previous step" onClick={player.prev} disabled={player.index === 0}>
            <path d="M6 5h2v14H6zM20 5v14L9.5 12z" />
          </IconButton>
          <IconButton label={player.playing ? "Pause" : finished ? "Play again" : "Play"} onClick={player.toggle} big>
            {player.playing ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}
          </IconButton>
          <IconButton label="Next step" onClick={player.next} disabled={finished}>
            <path d="M16 5h2v14h-2zM4 5v14l10.5-7z" />
          </IconButton>
        </div>

        <div className="flex items-center gap-1" role="group" aria-label="Speed">
          {[0.5, 1, 2].map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={player.speed === s}
              onClick={() => player.setSpeed(s)}
              className={`min-h-[36px] rounded-full px-3 font-mono text-xs font-semibold ${
                player.speed === s ? "bg-deep text-foam" : "text-deep/70 hover:bg-surface"
              }`}
            >
              {s}×
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <input
          type="range"
          min="0"
          max={total}
          value={player.index}
          onChange={(e) => player.jumpTo(Number(e.target.value))}
          aria-label="Step progress"
          className="w-full accent-sea"
        />
        <span className="shrink-0 font-mono text-xs text-deep/65">
          {player.index} / {total}
        </span>
      </div>
    </div>
  );
}
