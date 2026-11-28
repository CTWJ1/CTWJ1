import { describe, expect, it } from "vitest";
import { createLocalRepo, STORAGE_KEY } from "./localRepo";

function memoryStorage(initial: Record<string, string> = {}) {
  const m = new Map(Object.entries(initial));
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    raw: m,
  };
}

const ids = () => { let n = 0; return () => `id-${++n}`; };

describe("localRepo", () => {
  it("adds, lists, updates and removes items", async () => {
    const repo = createLocalRepo(memoryStorage(), ids());
    const a = await repo.journal.add({ body: "first", createdAt: "2026-01-01T10:00:00Z" });
    await repo.journal.add({ body: "second", createdAt: "2026-01-02T10:00:00Z" });
    expect((await repo.journal.list()).map((j) => j.body)).toEqual(["second", "first"]);

    const edited = await repo.journal.update(a.id, { body: "edited" });
    expect(edited).toMatchObject({ id: "id-1", body: "edited", createdAt: "2026-01-01T10:00:00Z" });

    await repo.journal.remove(a.id);
    expect((await repo.journal.list()).map((j) => j.body)).toEqual(["second"]);
  });

  it("throws when updating something that doesn't exist", async () => {
    const repo = createLocalRepo(memoryStorage(), ids());
    await expect(repo.feedings.update("nope", { note: "x" })).rejects.toThrow();
  });

  it("keeps collections separate", async () => {
    const repo = createLocalRepo(memoryStorage(), ids());
    await repo.checkIns.add({ createdAt: "2026-01-01T10:00:00Z", mood: 4, stress: 3 });
    await repo.feedings.add({ startedAt: "2026-01-01T09:00:00Z", type: "bottle", amountMl: 90 });
    const all = await repo.exportAll();
    expect(all.checkIns).toHaveLength(1);
    expect(all.feedings).toHaveLength(1);
    expect(all.journal).toHaveLength(0);
  });

  it("saves the profile and deletes everything", async () => {
    const storage = memoryStorage();
    const repo = createLocalRepo(storage, ids());
    await repo.saveProfile({ name: "Sam", babyBirthDate: "2026-10-01" });
    expect(await repo.getProfile()).toEqual({ name: "Sam", babyBirthDate: "2026-10-01" });
    await repo.deleteAll();
    expect(storage.raw.has(STORAGE_KEY)).toBe(false);
    expect((await repo.exportAll()).profile).toEqual({});
  });

  it("loads data saved by the original MVP", async () => {
    const legacy = { version: 1, checkIns: [{ id: "x", createdAt: "2026-01-01T00:00:00Z", mood: 3, stress: 5 }], journal: [], feedings: [], profile: {} };
    const repo = createLocalRepo(memoryStorage({ [STORAGE_KEY]: JSON.stringify(legacy) }));
    expect(await repo.checkIns.list()).toEqual(legacy.checkIns);
  });

  it("recovers from corrupted storage", async () => {
    const repo = createLocalRepo(memoryStorage({ [STORAGE_KEY]: "{not json" }));
    expect((await repo.exportAll()).checkIns).toEqual([]);
  });
});
