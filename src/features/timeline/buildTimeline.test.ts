import { describe, expect, it } from "vitest";
import { buildTimelineItems, buildWeek } from "./buildTimeline";
import type { CheckIn } from "../../lib/types";

describe("timeline", () => {
  it("averages mood and stress per day over the last 7 days", () => {
    const today = new Date("2026-06-07T12:00:00");
    const checkIns: CheckIn[] = [
      { id: "1", createdAt: new Date("2026-06-07T09:00:00").toISOString(), mood: 4, stress: 2 },
      { id: "2", createdAt: new Date("2026-06-07T20:00:00").toISOString(), mood: 2, stress: 8 },
      { id: "3", createdAt: new Date("2026-05-20T09:00:00").toISOString(), mood: 5, stress: 0 }, // too old
    ];
    const week = buildWeek(checkIns, today);
    expect(week).toHaveLength(7);
    expect(week[6]).toMatchObject({ mood: 3, stress: 5 });
    expect(week.slice(0, 6).every((d) => d.mood === null && d.stress === null)).toBe(true);
  });

  it("merges everything newest first with readable titles", () => {
    const items = buildTimelineItems({
      checkIns: [{ id: "c", createdAt: "2026-06-07T09:00:00Z", mood: 2, stress: 7, sleepHours: 4 }],
      journal: [{ id: "j", createdAt: "2026-06-07T11:00:00Z", body: "x".repeat(100) }],
      feedings: [{ id: "f", startedAt: "2026-06-07T10:00:00Z", type: "bottle", amountMl: 120 }],
    });
    expect(items.map((i) => i.id)).toEqual(["j", "f", "c"]);
    expect(items[0].detail).toHaveLength(81); // 80 chars + ellipsis
    expect(items[1]).toMatchObject({ title: "Bottle", detail: "120 ml" });
    expect(items[2]).toMatchObject({ title: "Felt low · stress 7/10", detail: "4h sleep" });
  });
});
