// Shared data shapes. These map 1:1 to the planned Supabase tables.

export type Mood = 1 | 2 | 3 | 4 | 5;

export interface CheckIn {
  id: string;
  createdAt: string; // ISO timestamp
  mood: Mood;
  stress: number; // 0-10
  sleepHours?: number;
  note?: string;
}

export interface JournalEntry {
  id: string;
  createdAt: string;
  updatedAt?: string;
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

export interface Profile {
  name?: string;
  babyName?: string;
  babyBirthDate?: string; // YYYY-MM-DD
}

export interface AppData {
  version: 1;
  checkIns: CheckIn[];
  journal: JournalEntry[];
  feedings: Feeding[];
  profile: Profile;
}

export const emptyData = (): AppData => ({ version: 1, checkIns: [], journal: [], feedings: [], profile: {} });
