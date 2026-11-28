import { useEffect, useState } from "react";
import { useStore } from "../lib/store";
import { FEEDING_LABELS, type FeedingType } from "../lib/types";
import { dayKey, fmtDate, fmtTime, timeAgo } from "../lib/format";

const TYPES = Object.keys(FEEDING_LABELS) as FeedingType[];
const TIMER_KEY = "babybumpgo:timer";

function useNow(active: boolean) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [active]);
  return now;
}

function localInputValue(d = new Date()) {
  const off = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - off).toISOString().slice(0, 16);
}

export default function FeedingPage() {
  const { data, addFeeding, remove } = useStore();
  const [type, setType] = useState<FeedingType>("breast-left");
  const [timerStart, setTimerStart] = useState<number | null>(() => {
    try { const v = localStorage.getItem(TIMER_KEY); return v ? Number(v) : null; } catch { return null; }
  });
  const now = useNow(timerStart !== null);
  const [manual, setManual] = useState(false);
  const [when, setWhen] = useState(localInputValue());
  const [duration, setDuration] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const startTimer = () => {
    const t = Date.now();
    setTimerStart(t);
    try { localStorage.setItem(TIMER_KEY, String(t)); } catch { /* ignore */ }
  };
  const stopTimer = () => {
    if (timerStart === null) return;
    addFeeding({ type, startedAt: new Date(timerStart).toISOString(), durationMin: Math.max(1, Math.round((Date.now() - timerStart) / 60000)) });
    setTimerStart(null);
    try { localStorage.removeItem(TIMER_KEY); } catch { /* ignore */ }
  };
  const saveManual = () => {
    addFeeding({
      type,
      startedAt: new Date(when).toISOString(),
      durationMin: duration ? Number(duration) : undefined,
      amountMl: amount ? Number(amount) : undefined,
      note: note.trim() || undefined,
    });
    setDuration(""); setAmount(""); setNote(""); setManual(false); setWhen(localInputValue());
  };

  const elapsed = timerStart ? Math.floor((now - timerStart) / 1000) : 0;
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  const byDay = data.feedings.reduce<Record<string, typeof data.feedings>>((acc, f) => {
    (acc[dayKey(f.startedAt)] ||= []).push(f);
    return acc;
  }, {});

  return (
    <div className="space-y-5">
      <div>
        <h1 className="h1">Feeding log</h1>
        <p className="text-sm text-stone-500">
          {data.feedings[0] ? `Last feed ${timeAgo(data.feedings[0].startedAt)}` : "Log feeds by timer or by hand."}
        </p>
      </div>

      <section className="card space-y-4">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button key={t} onClick={() => setType(t)} aria-pressed={type === t}
              className={`rounded-full px-3 py-1.5 text-sm font-semibold ${type === t ? "bg-blush-600 text-white" : "bg-blush-50 text-blush-800"}`}>
              {FEEDING_LABELS[t]}
            </button>
          ))}
        </div>

        {timerStart !== null ? (
          <div className="text-center space-y-3">
            <p className="text-5xl font-bold tabular-nums text-blush-800">{mm}:{ss}</p>
            <button className="btn-primary w-full" onClick={stopTimer}>Stop & save</button>
          </div>
        ) : manual ? (
          <div className="space-y-3">
            <div><label className="label">Start time</label>
              <input type="datetime-local" className="input" value={when} onChange={(e) => setWhen(e.target.value)} /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="label">Minutes</label>
                <input type="number" min={0} className="input" value={duration} onChange={(e) => setDuration(e.target.value)} /></div>
              <div><label className="label">Amount (ml)</label>
                <input type="number" min={0} className="input" value={amount} onChange={(e) => setAmount(e.target.value)} /></div>
            </div>
            <div><label className="label">Note</label>
              <input className="input" value={note} onChange={(e) => setNote(e.target.value)} /></div>
            <div className="flex gap-3">
              <button className="btn-soft flex-1" onClick={() => setManual(false)}>Cancel</button>
              <button className="btn-primary flex-1" onClick={saveManual}>Save</button>
            </div>
          </div>
        ) : (
          <div className="flex gap-3">
            <button className="btn-primary flex-1" onClick={startTimer}>▶ Start timer</button>
            <button className="btn-soft flex-1" onClick={() => setManual(true)}>Add manually</button>
          </div>
        )}
      </section>

      {Object.entries(byDay).map(([day, feeds]) => (
        <section key={day}>
          <p className="text-sm font-semibold text-stone-500 mb-2">{fmtDate(feeds[0].startedAt)} · {feeds.length} feeds</p>
          <ul className="card divide-y divide-blush-100 p-0">
            {feeds.map((f) => (
              <li key={f.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="font-semibold">{FEEDING_LABELS[f.type]}</p>
                  <p className="text-sm text-stone-500">
                    {fmtTime(f.startedAt)}
                    {f.durationMin ? ` · ${f.durationMin} min` : ""}
                    {f.amountMl ? ` · ${f.amountMl} ml` : ""}
                    {f.note ? ` · ${f.note}` : ""}
                  </p>
                </div>
                <button aria-label="Delete feed" className="text-stone-300 hover:text-red-500"
                  onClick={() => confirm("Delete this feed?") && remove("feedings", f.id)}>✕</button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <p className="text-xs text-stone-400">
        This log is for your records only. For questions about how much or how often to feed, talk with your
        pediatrician, midwife, or a lactation consultant.
      </p>
    </div>
  );
}
