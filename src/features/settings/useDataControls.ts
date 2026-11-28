import { useData } from "../../lib/data/DataProvider";
import { emptyData } from "../../lib/types";

export function useDataControls() {
  const { repo, setData } = useData();
  return {
    /** Downloads everything as a JSON file. */
    download: async () => {
      const blob = new Blob([JSON.stringify(await repo.exportAll(), null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `baby-bump-go-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
    },
    deleteAll: async () => {
      await repo.deleteAll();
      setData(emptyData());
    },
  };
}
