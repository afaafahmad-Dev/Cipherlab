import { useCallback, useEffect, useState } from "react";

// Controls the animation. "index" is how many steps are already done (0 = none).
export default function useStepPlayer(total) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  // While playing, move one step forward after a short wait
  useEffect(() => {
    if (!playing) return;
    if (index >= total) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setIndex((i) => Math.min(i + 1, total)), 900 / speed);
    return () => clearTimeout(timer);
  }, [playing, index, total, speed]);

  const restart = useCallback(() => {
    setIndex(0);
    setPlaying(true);
  }, []);

  const jumpTo = useCallback((n) => {
    setPlaying(false);
    setIndex(n);
  }, []);

  const next = useCallback(() => {
    setPlaying(false);
    setIndex((i) => Math.min(i + 1, total));
  }, [total]);

  const prev = useCallback(() => {
    setPlaying(false);
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  const toggle = useCallback(() => {
    if (index >= total) {
      setIndex(0);
      setPlaying(true);
    } else {
      setPlaying((p) => !p);
    }
  }, [index, total]);

  return { index, playing, speed, setSpeed, restart, jumpTo, next, prev, toggle };
}
