import type { Mood } from "../../../lib/types";
import { MOODS } from "../moods";

export function MoodPicker({ value, onChange }: { value: Mood | null; onChange: (m: Mood) => void }) {
  return (
    <div className="grid grid-cols-5 gap-2" role="group" aria-label="Mood">
      {MOODS.map((m) => (
        <button
          key={m.value}
          type="button"
          onClick={() => onChange(m.value)}
          aria-pressed={value === m.value}
          className={`flex flex-col items-center rounded-2xl py-3 text-xs transition ${
            value === m.value ? "bg-blush-100 ring-2 ring-blush-400" : "bg-blush-50"
          }`}
        >
          <span className="text-3xl">{m.emoji}</span>
          <span className="mt-1 text-stone-600">{m.label}</span>
        </button>
      ))}
    </div>
  );
}
