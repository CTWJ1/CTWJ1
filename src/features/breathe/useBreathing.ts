import { useEffect, useState } from "react";
import { startState, tick, type BreathStep } from "./patterns";

export function useBreathing(steps: BreathStep[]) {
  const [running, setRunning] = useState(false);
  const [state, setState] = useState(() => startState(steps));

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setState((s) => tick(s, steps)), 1000);
    return () => clearInterval(t);
  }, [running, steps]);

  return {
    running,
    ...state,
    current: steps[state.step],
    start: () => { setState(startState(steps)); setRunning(true); },
    stop: () => setRunning(false),
  };
}
