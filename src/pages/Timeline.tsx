import { useStore } from "../lib/store";
import { MOODS, FEEDING_LABELS } from "../lib/types";
import { dayKey, fmtDate, fmtTime } from "../lib/format";

type Item = { at: string; icon: string; title: string; detail?: string };

export default function TimelinePage() {
  const { data } = useStore();

  // Last 7 days of mood + stress for a simple chart
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toDateString();
    const cs = data.checkIns.filter((c) => dayKey(c.createdAt) === key);
    const avg = (f: (c: (typeof cs)[0]) => number) => (cs.length ? cs.reduce((a, c) => a + f(c), 0) / cs.length : null);
    return { label: d.toLocaleDateString([], { weekday: "narrow" }), mood: avg((c) => c.mood), stress: avg((c) => c.stress) };
  });

  const items: Item[] = [
    ...data.checkIns.map((c) => {
      const m = MOODS.find((x) => x.value === c.mood)!;
      return { at: c.createdAt, icon: m.emoji, title: `Felt ${m.label.toLowerCase()} · stress ${c.stress}/10`,
        detail: [c.sleepHours != null && `${c.sleepHours}h sleep`, c.note].filter(Boolean).join(" · ") };
    }),
    ...data.journal.map((j) => ({ at: j.createdAt, icon: "📖", title: "Journal entry", detail: j.body.slice(0, 80) + (j.body.length > 80 ? "…" : "") })),
    ...data.feedings.map((f) => ({ at: f.startedAt, icon: "🍼", title: FEEDING_LABELS[f.type],
      detail: [f.durationMin && `${f.durationMin} min`, f.amountMl && `${f.amountMl} ml`].filter(Boolean).join(" · ") })),
  ].sort((a, b) => b.at.localeCompare(a.at));

  const grouped = items.reduce<Record<string, Item[]>>((acc, it) => ((acc[dayKey(it.at)] ||= []).push(it), acc), {});

  return (
    <div className="space-y-5">
      <h1 className="h1">Your timeline</h1>

      <section className="card">
        <p className="font-semibold mb-1">This week</p>
        <p className="text-xs text-stone-400 mb-3">
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-blush-400 mr-1" />Mood
          <span className="inline-block w-2.5 h-2.5 rounded-sm bg-sage-400 ml-3 mr-1" />Stress
        </p>
        <div className="grid grid-cols-7 gap-2 h-32 items-end">
          {days.map((d, i) => (
            <div key={i} className="flex flex-col items-center gap-1 h-full justify-end">
              <div className="flex gap-0.5 items-end h-full">
                <div className="w-2.5 rounded-t bg-blush-400" style={{ height: d.mood ? `${(d.mood / 5) * 100}%` : 2 }} title={d.mood ? `Mood ${d.mood.toFixed(1)}/5` : "No check-in"} />
                <div className="w-2.5 rounded-t bg-sage-400" style={{ height: d.stress != null ? `${(d.stress / 10) * 100}%` : 2 }} title={d.stress != null ? `Stress ${d.stress.toFixed(1)}/10` : "No check-in"} />
              </div>
              <span className="text-xs text-stone-400">{d.label}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-stone-400 mt-3">A record for you — not a judgment. Ups and downs are normal.</p>
      </section>

      {items.length === 0 && <p className="text-center text-stone-500">Your check-ins, journal entries and feeds will appear here.</p>}

      {Object.entries(grouped).map(([day, its]) => (
        <section key={day}>
          <p className="text-sm font-semibold text-stone-500 mb-2">{fmtDate(its[0].at)}</p>
          <ul className="space-y-2">
            {its.map((it, i) => (
              <li key={i} className="card flex gap-3 py-3">
                <span className="text-xl">{it.icon}</span>
                <div className="min-w-0">
                  <p className="font-semibold">{it.title} <span className="text-xs text-stone-400 font-normal">{fmtTime(it.at)}</span></p>
                  {it.detail && <p className="text-sm text-stone-500 truncate">{it.detail}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
