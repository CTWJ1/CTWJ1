import { Card } from "../../../components/ui";
import type { DaySummary } from "../buildTimeline";

const bar = (value: number | null, max: number) => (value != null ? `${(value / max) * 100}%` : 2);

export function WeekChart({ days }: { days: DaySummary[] }) {
  return (
    <Card>
      <p className="font-semibold mb-1">This week</p>
      <p className="text-xs text-stone-400 mb-3">
        <span className="inline-block w-2.5 h-2.5 rounded-sm bg-blush-400 mr-1" />Mood
        <span className="inline-block w-2.5 h-2.5 rounded-sm bg-sage-400 ml-3 mr-1" />Stress
      </p>
      <div className="grid grid-cols-7 gap-2 h-32 items-end">
        {days.map((d, i) => (
          <div key={i} className="flex flex-col items-center gap-1 h-full justify-end">
            <div className="flex gap-0.5 items-end h-full">
              <div className="w-2.5 rounded-t bg-blush-400" style={{ height: bar(d.mood, 5) }}
                title={d.mood != null ? `Mood ${d.mood.toFixed(1)}/5` : "No check-in"} />
              <div className="w-2.5 rounded-t bg-sage-400" style={{ height: bar(d.stress, 10) }}
                title={d.stress != null ? `Stress ${d.stress.toFixed(1)}/10` : "No check-in"} />
            </div>
            <span className="text-xs text-stone-400">{d.label}</span>
          </div>
        ))}
      </div>
      <p className="text-xs text-stone-400 mt-3">A record for you — not a judgment. Ups and downs are normal.</p>
    </Card>
  );
}
