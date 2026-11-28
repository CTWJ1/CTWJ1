export type Mood = 1 | 2 | 3 | 4 | 5;

export interface CheckIn {
  id: string;
  createdAt: string; // ISO
  mood: Mood;
  stress: number; // 0-10
  sleepHours?: number;
  note?: string;
}

export interface JournalEntry {
  id: string;
  createdAt: string;
  prompt?: string;
  body: string;
}

export type FeedingType = "breast-left" | "breast-right" | "bottle" | "pumping" | "solids";

export interface Feeding {
  id: string;
  startedAt: string;
  durationMin?: number;
  type: FeedingType;
  amountMl?: number;
  note?: string;
}

export interface AppData {
  version: 1;
  checkIns: CheckIn[];
  journal: JournalEntry[];
  feedings: Feeding[];
  profile: { name?: string; babyName?: string; babyBirthDate?: string };
}

export const MOODS: { value: Mood; emoji: string; label: string }[] = [
  { value: 1, emoji: "😢", label: "Really hard" },
  { value: 2, emoji: "😟", label: "Low" },
  { value: 3, emoji: "😐", label: "Okay" },
  { value: 4, emoji: "🙂", label: "Good" },
  { value: 5, emoji: "😊", label: "Great" },
];

export const FEEDING_LABELS: Record<FeedingType, string> = {
  "breast-left": "Breast (left)",
  "breast-right": "Breast (right)",
  bottle: "Bottle",
  pumping: "Pumping",
  solids: "Solids",
};
