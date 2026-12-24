import GridScene from "./GridScene.jsx";
import MappingScene from "./MappingScene.jsx";
import PlayerBar from "./PlayerBar.jsx";

// The big animation card: scene, a note about the current step, and the player.
export default function Stage({ logic, result, player }) {
  const total = result.steps.length;
  const current = player.index > 0 ? result.steps[player.index - 1] : null;

  const phaseLabel =
    logic.scene === "grid" && current ? (current.phase === "write" ? "Writing the grid" : "Reading the grid") : null;

  return (
    <section className="rounded-2xl bg-surface p-5 shadow-lg shadow-shade/10" aria-labelledby="stage-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="stage-title" className="text-lg font-bold">
          Animation
        </h2>
        {phaseLabel && (
          <span className="rounded-full bg-sea/15 px-3 py-1 text-xs font-semibold text-seaDark">{phaseLabel}</span>
        )}
      </div>

      <div className="mt-4 flex min-h-[260px] items-center justify-center rounded-xl bg-foam px-3 py-6">
        {logic.scene === "grid" ? (
          <GridScene steps={result.steps} done={player.index} grid={result.grid} />
        ) : (
          <MappingScene steps={result.steps} done={player.index} reference={result.reference} />
        )}
      </div>

      {/* A short note about the step that just happened */}
      <p
        key={player.index}
        aria-live="polite"
        className="mt-4 min-h-[40px] animate-pop-in rounded-xl bg-seafoam px-4 py-2 text-sm font-semibold"
      >
        {current ? current.text : "Press play to watch every step."}
      </p>

      <PlayerBar player={player} total={total} />
    </section>
  );
}
