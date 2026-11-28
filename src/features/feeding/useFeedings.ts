import { useCollection } from "../../lib/data/DataProvider";

export function useFeedings() {
  const { items, add, remove } = useCollection("feedings");
  return { feedings: items, addFeeding: add, removeFeeding: remove };
}
