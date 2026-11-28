import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "../../app/routes";
import { Button, Card, Field, Input, PageHeader, TextArea } from "../../components/ui";
import type { Mood } from "../../lib/types";
import { MoodPicker } from "./components/MoodPicker";
import { StressSlider } from "./components/StressSlider";
import { isLowMood } from "./moods";
import { useCheckIns } from "./useCheckIns";

export function CheckInPage() {
  const { addCheckIn } = useCheckIns();
  const nav = useNavigate();
  const [mood, setMood] = useState<Mood | null>(null);
  const [stress, setStress] = useState(5);
  const [sleep, setSleep] = useState("");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const submit = async () => {
    if (!mood) return;
    await addCheckIn({ mood, stress, sleepHours: sleep ? Number(sleep) : undefined, note: note.trim() || undefined });
    setSaved(true);
  };

  if (saved && mood) {
    return (
      <Card className="text-center space-y-4 mt-6">
        <p className="text-4xl">💗</p>
        <PageHeader title="Thank you for checking in" />
        <p className="text-stone-500">Noticing how you feel is an act of care. Every feeling is welcome here.</p>
        {isLowMood(mood) && (
          <p className="text-sm bg-sage-50 text-sage-800 rounded-2xl p-3">
            If things feel heavy, you don't have to carry it alone.{" "}
            <Link to={ROUTES.support} className="underline font-semibold">See support options</Link>.
          </p>
        )}
        <div className="flex gap-3 justify-center">
          <Button variant="soft" onClick={() => nav(ROUTES.journal)}>Write about it</Button>
          <Button onClick={() => nav(ROUTES.today)}>Done</Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <PageHeader title="How are you, really?" />
      <Card>
        <p className="block text-sm font-semibold text-stone-600 mb-2">Mood</p>
        <MoodPicker value={mood} onChange={setMood} />
      </Card>
      <Card>
        <StressSlider value={stress} onChange={setStress} />
      </Card>
      <Card className="space-y-4">
        <Field label="Sleep in the last 24h (hours, optional)" htmlFor="sleep">
          <Input id="sleep" inputMode="decimal" type="number" min={0} max={24} step={0.5}
            value={sleep} onChange={(e) => setSleep(e.target.value)} />
        </Field>
        <Field label="Anything on your mind? (optional)" htmlFor="note">
          <TextArea id="note" value={note} onChange={(e) => setNote(e.target.value)} />
        </Field>
      </Card>
      <Button full disabled={!mood} onClick={submit}>Save check-in</Button>
    </div>
  );
}
