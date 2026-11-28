import { useEffect, useState } from "react";

const PATTERNS = {
  calm: { name: "Calm (4-6)", steps: [["Breathe in", 4], ["Breathe out", 6]] },
  box: { name: "Box (4-4-4-4)", steps: [["Breathe in", 4], ["Hold", 4], ["Breathe out", 4], ["Hold", 4]] },
} as const;
type Key = keyof typeof PATTERNS;

export default function BreathePage() {
  const [pattern, setPattern] = useState<Key>("calm");
  const [running, setRunning] = useState(false);
  const [state, setState] = useState({ step: 0, left: 0, cycles: 0 });
  const steps = PATTERNS[pattern].steps;

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setState(({ step, left, cycles }) => {
        if (left > 1) return { step, left: left - 1, cycles };
        const next = (step + 1) % steps.length;
        return { step: next, left: steps[next][1], cycles: next === 0 ? cycles + 1 : cycles };
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, steps]);

  const start = () => { setState({ step: 0, left: steps[0][1], cycles: 0 }); setRunning(true); };
  const { step, left, cycles } = state;
  const [label, dur] = steps[step];
  // Circle grows on inhale, stays big on the hold after it, shrinks on exhale.
  const expanded = running && (label === "Breathe in" || (label === "Hold" && step === 1));

  return (
    <div className="space-y-6 text-center">
      <div>
        <h1 className="h1">Breathe</h1>
        <p className="text-sm text-stone-500">Even a minute counts. You can do this holding your baby.</p>
      </div>

      <div className="flex justify-center gap-2">
        {(Object.keys(PATTERNS) as Key[]).map((k) => (
          <button key={k} disabled={running} onClick={() => setPattern(k)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${pattern === k ? "bg-sage-600 text-white" : "bg-sage-100 text-sage-800"}`}>
            {PATTERNS[k].name}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-center h-72">
        <div
          className="rounded-full bg-sage-400/30 flex items-center justify-center ease-in-out"
          style={{
            width: expanded ? 260 : 140, height: expanded ? 260 : 140,
            transition: `all ${running ? dur : 0.5}s ease-in-out`,
          }}
        >
          <div className="rounded-full bg-sage-400/60 w-28 h-28 flex flex-col items-center justify-center text-white">
            {running ? (<><span className="font-semibold">{label}</span><span className="text-2xl font-bold">{left}</span></>) : <span>🌿</span>}
          </div>
        </div>
      </div>

      {running ? (
        <div className="space-y-2">
          <p className="text-sm text-stone-500">{cycles} breath{cycles === 1 ? "" : "s"} completed</p>
          <button className="btn-soft" onClick={() => setRunning(false)}>I'm done</button>
        </div>
      ) : (
        <button className="btn-primary bg-sage-600 hover:bg-sage-800" onClick={start}>Begin</button>
      )}
    </div>
  );
}
