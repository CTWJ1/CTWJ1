import { PageHeader } from "../../components/ui";
import { JournalEditor } from "./components/JournalEditor";
import { JournalEntryCard } from "./components/JournalEntryCard";
import { useJournal } from "./useJournal";

export function JournalPage() {
  const { entries, addEntry, removeEntry } = useJournal();
  return (
    <div className="space-y-5">
      <PageHeader title="Journal" subtitle="Private, and saved only on this device." />
      <JournalEditor onSave={addEntry} />
      <div className="space-y-3">
        {entries.map((e) => (
          <JournalEntryCard key={e.id} entry={e} onDelete={() => removeEntry(e.id)} />
        ))}
      </div>
    </div>
  );
}
