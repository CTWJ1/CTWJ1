import type { FeedingType } from "../../lib/types";

export const FEEDING_LABELS: Record<FeedingType, string> = {
  "breast-left": "Breast (left)",
  "breast-right": "Breast (right)",
  bottle: "Bottle",
  pumping: "Pumping",
  solids: "Solids",
};

export const FEEDING_TYPES = Object.keys(FEEDING_LABELS) as FeedingType[];

/** Minutes between two timestamps, at least 1. */
export const durationMinutes = (startMs: number, endMs: number) => Math.max(1, Math.round((endMs - startMs) / 60000));

export const formatElapsed = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
