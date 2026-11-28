import { useState } from "react";
import { Button, Card, Field, Input } from "../../../components/ui";
import type { Profile } from "../../../lib/types";

export function ProfileForm({ profile, onSave }: { profile: Profile; onSave: (p: Profile) => Promise<void> }) {
  const [p, setP] = useState(profile);
  const [saved, setSaved] = useState(false);

  const save = async () => {
    await onSave(p);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <Card className="space-y-3">
      <p className="font-semibold">About you</p>
      <Field label="Your name (optional)" htmlFor="name">
        <Input id="name" value={p.name ?? ""} onChange={(e) => setP({ ...p, name: e.target.value })} />
      </Field>
      <Field label="Baby's name (optional)" htmlFor="baby-name">
        <Input id="baby-name" value={p.babyName ?? ""} onChange={(e) => setP({ ...p, babyName: e.target.value })} />
      </Field>
      <Field label="Baby's birth date (optional)" htmlFor="baby-birth">
        <Input id="baby-birth" type="date" value={p.babyBirthDate ?? ""} onChange={(e) => setP({ ...p, babyBirthDate: e.target.value })} />
      </Field>
      <Button full onClick={save}>{saved ? "Saved ✓" : "Save"}</Button>
    </Card>
  );
}
