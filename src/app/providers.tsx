import type { ReactNode } from "react";
import { HashRouter } from "react-router-dom";
import { DataProvider } from "../lib/data/DataProvider";
import { createLocalRepo } from "../lib/data/localRepo";

// Swap this for a Supabase repository in phase 2 — nothing else needs to change.
const repo = createLocalRepo();

export function Providers({ children }: { children: ReactNode }) {
  return (
    <DataProvider repo={repo}>
      <HashRouter>{children}</HashRouter>
    </DataProvider>
  );
}
