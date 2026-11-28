import type { AppData, CheckIn, Feeding, JournalEntry, Profile } from "../types";

// The only way the app reads or writes data. Screens and hooks depend on this
// interface, never on localStorage or Supabase directly. To add cloud sync,
// write a supabaseRepo.ts that implements Repository and pass it to DataProvider.

export type NewItem<T> = Omit<T, "id">;

export interface Collection<T extends { id: string }> {
  list(): Promise<T[]>;
  add(item: NewItem<T>): Promise<T>;
  update(id: string, patch: Partial<NewItem<T>>): Promise<T>;
  remove(id: string): Promise<void>;
}

export interface Repository {
  checkIns: Collection<CheckIn>;
  journal: Collection<JournalEntry>;
  feedings: Collection<Feeding>;
  getProfile(): Promise<Profile>;
  saveProfile(profile: Profile): Promise<Profile>;
  /** Everything the person has stored, for loading the app and for "Download my data". */
  exportAll(): Promise<AppData>;
  /** Permanently removes all of the person's data. */
  deleteAll(): Promise<void>;
}

export type CollectionKey = "checkIns" | "journal" | "feedings";

/** Field each collection is sorted by, newest first. */
export const SORT_FIELD: Record<CollectionKey, string> = {
  checkIns: "createdAt",
  journal: "createdAt",
  feedings: "startedAt",
};
