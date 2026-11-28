import { describe, expect, it } from "vitest";
import { babyAge, groupByDay, plural, timeAgo } from "./format";

const DAY = 86400000;

describe("format", () => {
  it("pluralizes", () => {
    expect(plural(1, "entry", "entries")).toBe("1 entry");
    expect(plural(3, "entry", "entries")).toBe("3 entries");
    expect(plural(0, "feed")).toBe("0 feeds");
  });

  it("describes baby age in days, weeks, then months", () => {
    const now = new Date("2026-06-01T12:00:00Z").getTime();
    const ago = (days: number) => new Date(now - days * DAY).toISOString();
    expect(babyAge(ago(1), now)).toBe("1 day old");
    expect(babyAge(ago(10), now)).toBe("10 days old");
    expect(babyAge(ago(21), now)).toBe("3 weeks old");
    expect(babyAge(ago(120), now)).toBe("3 months old");
    expect(babyAge(undefined, now)).toBeNull();
    expect(babyAge(ago(-5), now)).toBeNull(); // future date
  });

  it("formats time ago", () => {
    const now = new Date("2026-06-01T12:00:00Z").getTime();
    expect(timeAgo(new Date(now - 20_000).toISOString(), now)).toBe("just now");
    expect(timeAgo(new Date(now - 25 * 60_000).toISOString(), now)).toBe("25 min ago");
    expect(timeAgo(new Date(now - 150 * 60_000).toISOString(), now)).toBe("2h 30m ago");
  });

  it("groups items by day, keeping order", () => {
    const items = [
      { id: "a", at: "2026-06-02T15:00:00" },
      { id: "b", at: "2026-06-02T09:00:00" },
      { id: "c", at: "2026-06-01T20:00:00" },
    ];
    const groups = groupByDay(items, (i) => i.at);
    expect(groups.map((g) => g.items.map((i) => i.id))).toEqual([["a", "b"], ["c"]]);
  });
});
