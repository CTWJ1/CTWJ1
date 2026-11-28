import { useState } from "react";
import { Button, Chip, PageHeader } from "../../components/ui";
import { plural } from "../../lib/format";
import { BreathCircle } from "./components/BreathCircle";
import { PATTERNS, type PatternKey } from "./patterns";
import { useBreathing } from "./useBreathing";

export function BreathePage() {
  const [pattern, setPattern] = useState<PatternKey>("calm");
  const b = useBreathing(PATTERNS[pattern].steps);

  return (
    <div className="space-y-6 text-center">
      <PageHeader title="Breathe" subtitle="Even a minute counts. You can do this holding your baby." />

      <div className="flex justify-center gap-2">
        {(Object.keys(PATTERNS) as PatternKey[]).map((k) => (
          <Chip key={k} tone="sage" active={pattern === k} disabled={b.running} onClick={() => setPattern(k)}>
            {PATTERNS[k].name}
          </Chip>
        ))}
      </div>

      <BreathCircle running={b.running} step={b.current} secondsLeft={b.secondsLeft} />

      {b.running ? (
        <div className="space-y-2">
          <p className="text-sm text-stone-500">{plural(b.cycles, "breath")} completed</p>
          <Button variant="soft" onClick={b.stop}>I'm done</Button>
        </div>
      ) : (
        <Button variant="calm" onClick={b.start}>Begin</Button>
      )}
    </div>
  );
}
