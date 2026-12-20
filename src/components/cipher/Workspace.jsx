import { useEffect, useState } from "react";
import InputCard from "./InputCard.jsx";
import Stage from "./Stage.jsx";
import StepTable from "./StepTable.jsx";
import InfoTabs from "./InfoTabs.jsx";
import { runCipher } from "../../lib/runCipher.js";
import useStepPlayer from "../../lib/useStepPlayer.js";

// The working part of a cipher page. It is the same for every cipher:
// all that changes is the "logic" object that comes from src/ciphers/<id>.js
export default function Workspace({ logic, source }) {
  const defaultKey = Object.fromEntries(logic.keyFields.map((f) => [f.name, f.default]));

  const [mode, setMode] = useState("encrypt");
  const [text, setText] = useState(logic.sample ?? "");
  const [keyValues, setKeyValues] = useState(defaultKey);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const player = useStepPlayer(result ? result.steps.length : 0);

  function runWith(nextMode, nextText, nextKey) {
    const outcome = runCipher(logic, nextMode, nextText, nextKey);
    if (outcome.error) {
      setError(outcome.error);
      setResult(null);
      return;
    }
    setError(null);
    setResult(outcome);

    // People who turned animations off see the finished result straight away
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) player.jumpTo(outcome.steps.length);
    else player.restart();
  }

  // Run once when the page opens, so the stage is not empty
  useEffect(() => {
    runWith(mode, text, keyValues);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleKey(name, value) {
    setKeyValues((old) => ({ ...old, [name]: value }));
  }

  // Take the output, make it the new input, and switch Encrypt/Decrypt
  function handleSwap() {
    const nextMode = mode === "encrypt" ? "decrypt" : "encrypt";
    setMode(nextMode);
    setText(result.output);
    runWith(nextMode, result.output, keyValues);
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)] xl:items-start">
        <InputCard
          logic={logic}
          mode={mode}
          onMode={setMode}
          text={text}
          onText={setText}
          keyValues={keyValues}
          onKey={handleKey}
          onRun={() => runWith(mode, text, keyValues)}
          onSwap={handleSwap}
          error={error}
          result={result}
        />

        <div className="min-w-0 space-y-6">
          {result ? (
            <>
              <Stage logic={logic} result={result} player={player} />
              <StepTable steps={result.steps} done={player.index} />
            </>
          ) : (
            <div className="flex min-h-[260px] items-center justify-center rounded-2xl border-2 border-dashed border-deep/20 p-8 text-center text-deep/65">
              Fix the input and press Run to see the animation.
            </div>
          )}
        </div>
      </div>

      <InfoTabs logic={logic} source={source} />
    </div>
  );
}
