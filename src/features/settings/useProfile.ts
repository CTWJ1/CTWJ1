import { useData } from "../../lib/data/DataProvider";
import type { Profile } from "../../lib/types";

export function useProfile() {
  const { data, repo, setData } = useData();
  return {
    profile: data.profile,
    saveProfile: async (p: Profile) => {
      const saved = await repo.saveProfile(p);
      setData((d) => ({ ...d, profile: saved }));
    },
  };
}
