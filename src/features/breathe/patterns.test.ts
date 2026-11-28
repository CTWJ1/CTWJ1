import { describe, expect, it } from "vitest";
import { PATTERNS, startState, tick } from "./patterns";

describe("breathing patterns", () => {
  it("counts down, moves to the next step, and counts full cycles", () => {
    const steps = PATTERNS.calm.steps; // in 4s, out 6s
    let s = startState(steps);
    expect(s).toEqual({ step: 0, secondsLeft: 4, cycles: 0 });

    for (let i = 0; i < 3; i++) s = tick(s, steps);
    expect(s).toEqual({ step: 0, secondsLeft: 1, cycles: 0 });

    s = tick(s, steps);
    expect(s).toEqual({ step: 1, secondsLeft: 6, cycles: 0 });

    for (let i = 0; i < 6; i++) s = tick(s, steps);
    expect(s).toEqual({ step: 0, secondsLeft: 4, cycles: 1 });
  });

  it("box breathing keeps the circle large on the first hold and small on the second", () => {
    expect(PATTERNS.box.steps.map((s) => s.expanded)).toEqual([true, true, false, false]);
  });
});
