import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { AppData, CheckIn, Feeding, JournalEntry } from "./types";

// All data stays on this device (localStorage). To sync across devices later,
// replace load/save with Supabase calls — the rest of the app only uses useStore().
const KEY = "babybumpgo:v1";

const empty: AppData = { version: 1, checkIns: [], journal: [], feedings: [], profile: {} };

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
}

function save(data: AppData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage full or blocked — app keeps working in memory */
  }
}

const uid = () => crypto.randomUUID();

type Without<T> = Omit<T, "id" | "createdAt">;

interface Store {
  data: AppData;
  addCheckIn: (c: Without<CheckIn>) => void;
  addJournal: (j: Without<JournalEntry>) => void;
  updateJournal: (id: string, body: string) => void;
  addFeeding: (f: Omit<Feeding, "id">) => void;
  remove: (kind: "checkIns" | "journal" | "feedings", id: string) => void;
  setProfile: (p: AppData["profile"]) => void;
  exportJson: () => string;
  deleteAll: () => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(load);
  useEffect(() => save(data), [data]);

  const now = () => new Date().toISOString();
  const store: Store = {
    data,
    addCheckIn: (c) => setData((d) => ({ ...d, checkIns: [{ ...c, id: uid(), createdAt: now() }, ...d.checkIns] })),
    addJournal: (j) => setData((d) => ({ ...d, journal: [{ ...j, id: uid(), createdAt: now() }, ...d.journal] })),
    updateJournal: (id, body) =>
      setData((d) => ({ ...d, journal: d.journal.map((j) => (j.id === id ? { ...j, body } : j)) })),
    addFeeding: (f) =>
      setData((d) => ({
        ...d,
        feedings: [{ ...f, id: uid() }, ...d.feedings].sort((a, b) => b.startedAt.localeCompare(a.startedAt)),
      })),
    remove: (kind, id) => setData((d) => ({ ...d, [kind]: (d[kind] as { id: string }[]).filter((x) => x.id !== id) })),
    setProfile: (profile) => setData((d) => ({ ...d, profile })),
    exportJson: () => JSON.stringify(data, null, 2),
    deleteAll: () => {
      localStorage.removeItem(KEY);
      setData(empty);
    },
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
}
