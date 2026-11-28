import { useCollection } from "../../lib/data/DataProvider";

export function useJournal() {
  const { items, add, update, remove } = useCollection("journal");
  return {
    entries: items,
    addEntry: (body: string, prompt?: string) => add({ body, prompt, createdAt: new Date().toISOString() }),
    editEntry: (id: string, body: string) => update(id, { body, updatedAt: new Date().toISOString() }),
    removeEntry: remove,
  };
}
