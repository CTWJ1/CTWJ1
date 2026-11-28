import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { AppData } from "../types";
import { SORT_FIELD, type Collection, type CollectionKey, type NewItem, type Repository } from "./repository";

interface DataContext {
  data: AppData;
  repo: Repository;
  setData: Dispatch<SetStateAction<AppData>>;
}

const Ctx = createContext<DataContext | null>(null);

/** Loads everything once from the repository and keeps an in-memory copy for the screens. */
export function DataProvider({ repo, children }: { repo: Repository; children: ReactNode }) {
  const [data, setData] = useState<AppData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    repo.exportAll().then(setData).catch((e) => setError(String(e)));
  }, [repo]);

  if (error) return <p className="p-6 text-center text-red-700">Couldn't load your data: {error}</p>;
  if (!data) return <p className="p-6 text-center text-stone-400">Loading…</p>;
  const update: Dispatch<SetStateAction<AppData>> = (action) =>
    setData((d) => (d === null ? d : typeof action === "function" ? action(d) : action));
  return <Ctx.Provider value={{ data, repo, setData: update }}>{children}</Ctx.Provider>;
}

export function useData() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useData must be used inside DataProvider");
  return ctx;
}

const newestFirst = <T,>(items: T[], field: string) =>
  [...items].sort((a, b) =>
    String((b as Record<string, unknown>)[field]).localeCompare(String((a as Record<string, unknown>)[field]))
  );

/** List + add/update/remove for one collection. Feature hooks (useCheckIns, useFeedings…) wrap this. */
export function useCollection<K extends CollectionKey>(key: K) {
  type T = AppData[K][number];
  const { data, repo, setData } = useData();
  const col = repo[key] as unknown as Collection<T>;
  const replace = (fn: (items: T[]) => T[]) => setData((d) => ({ ...d, [key]: fn(d[key] as T[]) }));

  return {
    items: data[key] as T[],
    add: async (item: NewItem<T>) => {
      const saved = await col.add(item);
      replace((items) => newestFirst([saved, ...items], SORT_FIELD[key]));
      return saved;
    },
    update: async (id: string, patch: Partial<NewItem<T>>) => {
      const saved = await col.update(id, patch);
      replace((items) => items.map((x) => (x.id === id ? saved : x)));
      return saved;
    },
    remove: async (id: string) => {
      await col.remove(id);
      replace((items) => items.filter((x) => x.id !== id));
    },
  };
}
