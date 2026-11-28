import { emptyData, type AppData } from "../types";
import type { Collection, NewItem, Repository } from "./repository";

// On-device storage. Keeps the same key as the original MVP so existing data still loads.
export const STORAGE_KEY = "babybumpgo:v1";

type KeyValueStore = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function createLocalRepo(
  storage: KeyValueStore = localStorage,
  newId: () => string = () => crypto.randomUUID()
): Repository {
  const read = (): AppData => {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      return raw ? { ...emptyData(), ...JSON.parse(raw) } : emptyData();
    } catch {
      return emptyData();
    }
  };
  const write = (data: AppData) => {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      /* storage full or blocked: the app keeps working in memory */
    }
  };

  function collection<T extends { id: string }>(
    get: (d: AppData) => T[],
    set: (d: AppData, items: T[]) => AppData
  ): Collection<T> {
    return {
      async list() {
        return get(read());
      },
      async add(item: NewItem<T>) {
        const d = read();
        const saved = { ...item, id: newId() } as T;
        write(set(d, [saved, ...get(d)]));
        return saved;
      },
      async update(id, patch) {
        const d = read();
        const current = get(d).find((x) => x.id === id);
        if (!current) throw new Error(`Item ${id} not found`);
        const saved = { ...current, ...patch, id } as T;
        write(set(d, get(d).map((x) => (x.id === id ? saved : x))));
        return saved;
      },
      async remove(id) {
        const d = read();
        write(set(d, get(d).filter((x) => x.id !== id)));
      },
    };
  }

  return {
    checkIns: collection((d) => d.checkIns, (d, checkIns) => ({ ...d, checkIns })),
    journal: collection((d) => d.journal, (d, journal) => ({ ...d, journal })),
    feedings: collection((d) => d.feedings, (d, feedings) => ({ ...d, feedings })),
    async getProfile() {
      return read().profile;
    },
    async saveProfile(profile) {
      write({ ...read(), profile });
      return profile;
    },
    async exportAll() {
      return read();
    },
    async deleteAll() {
      storage.removeItem(STORAGE_KEY);
    },
  };
}
