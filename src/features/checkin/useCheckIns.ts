import { useCollection } from "../../lib/data/DataProvider";
import type { CheckIn } from "../../lib/types";

export function useCheckIns() {
  const { items, add, remove } = useCollection("checkIns");
  return {
    checkIns: items,
    addCheckIn: (c: Omit<CheckIn, "id" | "createdAt">) => add({ ...c, createdAt: new Date().toISOString() }),
    removeCheckIn: remove,
  };
}
