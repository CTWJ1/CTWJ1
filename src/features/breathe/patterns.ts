export interface BreathStep {
  label: "Breathe in" | "Hold" | "Breathe out";
  seconds: number;
  /** Whether the circle is large during this step. */
  expanded: boolean;
}

export const PATTERNS = {
  calm: {
    name: "Calm (4-6)",
    steps: [
      { label: "Breathe in", seconds: 4, expanded: true },
      { label: "Breathe out", seconds: 6, expanded: false },
    ],
  },
  box: {
    name: "Box (4-4-4-4)",
    steps: [
      { label: "Breathe in", seconds: 4, expanded: true },
      { label: "Hold", seconds: 4, expanded: true },
      { label: "Breathe out", seconds: 4, expanded: false },
      { label: "Hold", seconds: 4, expanded: false },
    ],
  },
} satisfies Record<string, { name: string; steps: BreathStep[] }>;

export type PatternKey = keyof typeof PATTERNS;

export interface BreathState {
  step: number;
  secondsLeft: number;
  cycles: number;
}

export const startState = (steps: BreathStep[]): BreathState => ({ step: 0, secondsLeft: steps[0].seconds, cycles: 0 });

/** Advances the exercise by one second. */
export function tick(state: BreathState, steps: BreathStep[]): BreathState {
  if (state.secondsLeft > 1) return { ...state, secondsLeft: state.secondsLeft - 1 };
  const next = (state.step + 1) % steps.length;
  return { step: next, secondsLeft: steps[next].seconds, cycles: next === 0 ? state.cycles + 1 : state.cycles };
}
