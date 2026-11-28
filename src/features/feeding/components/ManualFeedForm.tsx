import { useState } from "react";
import { Button, Field, Input } from "../../../components/ui";
import { localInputValue } from "../../../lib/format";
import type { Feeding } from "../../../lib/types";

type Details = Omit<Feeding, "id" | "type">;

export function ManualFeedForm({ onSave, onCancel }: { onSave: (d: Details) => void; onCancel: () => void }) {
  const [when, setWhen] = useState(localInputValue());
  const [duration, setDuration] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  return (
    <div className="space-y-3">
      <Field label="Start time" htmlFor="feed-when">
        <Input id="feed-when" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Minutes" htmlFor="feed-min">
          <Input id="feed-min" type="number" min={0} value={duration} onChange={(e) => setDuration(e.target.value)} />
        </Field>
        <Field label="Amount (ml)" htmlFor="feed-ml">
          <Input id="feed-ml" type="number" min={0} value={amount} onChange={(e) => setAmount(e.target.value)} />
        </Field>
      </div>
      <Field label="Note" htmlFor="feed-note">
        <Input id="feed-note" value={note} onChange={(e) => setNote(e.target.value)} />
      </Field>
      <div className="flex gap-3">
        <Button variant="soft" className="flex-1" onClick={onCancel}>Cancel</Button>
        <Button
          className="flex-1"
          onClick={() =>
            onSave({
              startedAt: new Date(when).toISOString(),
              durationMin: duration ? Number(duration) : undefined,
              amountMl: amount ? Number(amount) : undefined,
              note: note.trim() || undefined,
            })
          }
        >
          Save
        </Button>
      </div>
    </div>
  );
}
