import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useStore } from "../lib/store";
import { MOODS, type Mood } from "../lib/types";

export default function CheckInPage() {
  const { addCheckIn } = useStore();
  const nav = useNavigate();
  const [mood, setMood] = useState<Mood | null>(null);
  const [stress, setStress] = useState(5);
  const [sleep, setSleep] = useState("");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const submit = () => {
    if (!mood) return;
    addCheckIn({ mood, stress, sleepHours: sleep ? Number(sleep) : undefined, note: note.trim() || undefined });
    setSaved(true);
  };

  if (saved) {
    return (
      <div className="card text-center space-y-4 mt-6">
        <p className="text-4xl">💗</p>
        <h1 className="h1">Thank you for checking in</h1>
        <p className="text-stone-500">Noticing how you feel is an act of care. Every feeling is welcome here.</p>
        {mood! <= 2 && (
          <p className="text-sm bg-sage-50 text-sage-800 rounded-2xl p-3">
            If things feel heavy, you don't have to carry it alone.{" "}
            <Link to="/support" className="underline font-semibold">See support options</Link>.
          </p>
        )}
        <div className="flex gap-3 justify-center">
          <button className="btn-soft" onClick={() => nav("/journal")}>Write about it</button>
          <button className="btn-primary" onClick={() => nav("/")}>Done</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h1 className="h1">How are you, really?</h1>

      <section className="card">
        <p className="label">Mood</p>
        <div className="grid grid-cols-5 gap-2">
          {MOODS.map((m) => (
            <button
              key={m.value}
              onClick={() => setMood(m.value)}
              aria-pressed={mood === m.value}
              className={`flex flex-col items-center rounded-2xl py-3 text-xs transition ${
                mood === m.value ? "bg-blush-100 ring-2 ring-blush-400" : "bg-blush-50"
              }`}
            >
              <span className="text-3xl">{m.emoji}</span>
              <span className="mt-1 text-stone-600">{m.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <label className="label" htmlFor="stress">Stress level: <span className="text-blush-600">{stress}/10</span></label>
        <input id="stress" type="range" min={0} max={10} value={stress} onChange={(e) => setStress(+e.target.value)}
          className="w-full accent-blush-600" />
        <div className="flex justify-between text-xs text-stone-400"><span>Calm</span><span>Overwhelmed</span></div>
      </section>

      <section className="card space-y-4">
        <div>
          <label className="label" htmlFor="sleep">Sleep in the last 24h (hours, optional)</label>
          <input id="sleep" className="input" inputMode="decimal" type="number" min={0} max={24} step={0.5}
            value={sleep} onChange={(e) => setSleep(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="note">Anything on your mind? (optional)</label>
          <textarea id="note" className="input min-h-24" value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
      </section>

      <button className="btn-primary w-full" disabled={!mood} onClick={submit}>Save check-in</button>
    </div>
  );
}
