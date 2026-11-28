import { dayKey } from "../../lib/format";
import type { AppData, CheckIn } from "../../lib/types";
import { moodInfo } from "../checkin/moods";
import { FEEDING_LABELS } from "../feeding/feedingTypes";

export interface DaySummary {
  label: string; // weekday initial
  mood: number | null; // average 1-5
  stress: number | null; // average 0-10
}

/** Average mood and stress for each of the last 7 days, oldest first. */
export function buildWeek(checkIns: CheckIn[], today = new Date()): DaySummary[] {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (6 - i));
    const day = checkIns.filter((c) => dayKey(c.createdAt) === dayKey(d));
    const avg = (f: (c: CheckIn) => number) => (day.length ? day.reduce((a, c) => a + f(c), 0) / day.length : null);
    return { label: d.toLocaleDateString([], { weekday: "narrow" }), mood: avg((c) => c.mood), stress: avg((c) => c.stress) };
  });
}

export interface TimelineItem {
  id: string;
  at: string;
  icon: string;
  title: string;
  detail?: string;
}

const join = (...parts: (string | number | false | undefined | null)[]) => parts.filter(Boolean).join(" · ") || undefined;

/** Every check-in, journal entry and feed as one list, newest first. */
export function buildTimelineItems(data: Pick<AppData, "checkIns" | "journal" | "feedings">): TimelineItem[] {
  return [
    ...data.checkIns.map((c) => {
      const m = moodInfo(c.mood);
      return {
        id: c.id, at: c.createdAt, icon: m.emoji,
        title: `Felt ${m.label.toLowerCase()} · stress ${c.stress}/10`,
        detail: join(c.sleepHours != null && `${c.sleepHours}h sleep`, c.note),
      };
    }),
    ...data.journal.map((j) => ({
      id: j.id, at: j.createdAt, icon: "📖", title: "Journal entry",
      detail: j.body.length > 80 ? `${j.body.slice(0, 80)}…` : j.body,
    })),
    ...data.feedings.map((f) => ({
      id: f.id, at: f.startedAt, icon: "🍼", title: FEEDING_LABELS[f.type],
      detail: join(f.durationMin && `${f.durationMin} min`, f.amountMl && `${f.amountMl} ml`),
    })),
  ].sort((a, b) => b.at.localeCompare(a.at));
}
