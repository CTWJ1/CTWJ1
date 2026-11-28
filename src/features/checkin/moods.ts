import type { Mood } from "../../lib/types";

export const MOODS: { value: Mood; emoji: string; label: string }[] = [
  { value: 1, emoji: "😢", label: "Really hard" },
  { value: 2, emoji: "😟", label: "Low" },
  { value: 3, emoji: "😐", label: "Okay" },
  { value: 4, emoji: "🙂", label: "Good" },
  { value: 5, emoji: "😊", label: "Great" },
];

export const moodInfo = (mood: Mood) => MOODS.find((m) => m.value === mood)!;

/** Low-mood check-ins show a gentle link to support. Not a diagnosis. */
export const isLowMood = (mood: Mood) => mood <= 2;
