import { useState } from "react";
import { Card } from "../../../components/ui";
import { fmtDate, fmtTime } from "../../../lib/format";
import type { JournalEntry } from "../../../lib/types";

export function JournalEntryCard({ entry, onDelete }: { entry: JournalEntry; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <Card>
      <button type="button" className="w-full text-left" onClick={() => setOpen(!open)} aria-expanded={open}>
        <p className="text-xs text-stone-400">{fmtDate(entry.createdAt)} · {fmtTime(entry.createdAt)}</p>
        {entry.prompt && <p className="text-sm font-semibold text-blush-600 mt-1">{entry.prompt}</p>}
        <p className={`mt-1 whitespace-pre-wrap ${open ? "" : "line-clamp-3"}`}>{entry.body}</p>
      </button>
      {open && (
        <button type="button" className="text-xs text-red-600 mt-3" onClick={() => confirm("Delete this entry?") && onDelete()}>
          Delete entry
        </button>
      )}
    </Card>
  );
}
