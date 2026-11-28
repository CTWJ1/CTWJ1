import { describe, expect, it } from "vitest";
import { durationMinutes, formatElapsed } from "./feedingTypes";

describe("feeding helpers", () => {
  it("rounds durations to whole minutes, at least 1", () => {
    expect(durationMinutes(0, 10_000)).toBe(1);
    expect(durationMinutes(0, 14 * 60_000 + 40_000)).toBe(15);
  });

  it("formats a running timer", () => {
    expect(formatElapsed(0)).toBe("00:00");
    expect(formatElapsed(65)).toBe("01:05");
    expect(formatElapsed(3600)).toBe("60:00");
  });
});
