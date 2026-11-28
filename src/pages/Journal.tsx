import { useState } from "react";
import { useStore } from "../lib/store";
import { fmtDate, fmtTime } from "../lib/format";

const PROMPTS = [
  "What's one small thing that went okay today?",
  "What do you wish someone knew about how you're feeling?",
  "What does your body need right now?",
  "A moment with your baby you want to remember:",
  "What's weighing on you that you could set down, even for a minute?",
  "Who or what helped you today?",
  "How has your sense of yourself changed since birth?",
];

export default function JournalPage() {
  const { data, addJournal, remove } = useStore();
  const [prompt, setPrompt] = useState<string | undefined>(() => PROMPTS[new Date().getDate() % PROMPTS.length]);
  const [body, setBody] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const nextPrompt = () => {
    const i = prompt ? PROMPTS.indexOf(prompt) : -1;
    setPrompt(PROMPTS[(i + 1) % PROMPTS.length]);
  };

  const save = () => {
    if (!body.trim()) return;
    addJournal({ prompt, body: body.trim() });
    setBody("");
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="h1">Journal</h1>
        <p className="text-sm text-stone-500">Private, and saved only on this device.</p>
      </div>

      <section className="card space-y-3">
        {prompt ? (
          <div className="flex items-start justify-between gap-3">
            <p className="font-semibold text-blush-800">{prompt}</p>
            <div className="flex gap-1 shrink-0 text-xs">
              <button onClick={nextPrompt} className="rounded-full bg-blush-50 px-2 py-1">New prompt</button>
              <button onClick={() => setPrompt(undefined)} className="rounded-full bg-blush-50 px-2 py-1">Skip</button>
            </div>
          </div>
        ) : (
          <button onClick={nextPrompt} className="text-sm text-blush-600 font-semibold">+ Use a prompt</button>
        )}
        <textarea
          className="input min-h-40"
          placeholder="Write freely. There's no wrong way to do this."
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />
        <button className="btn-primary w-full" disabled={!body.trim()} onClick={save}>Save entry</button>
      </section>

      <section className="space-y-3">
        {data.journal.map((j) => (
          <article key={j.id} className="card">
            <button className="w-full text-left" onClick={() => setOpen(open === j.id ? null : j.id)}>
              <p className="text-xs text-stone-400">{fmtDate(j.createdAt)} · {fmtTime(j.createdAt)}</p>
              {j.prompt && <p className="text-sm font-semibold text-blush-600 mt-1">{j.prompt}</p>}
              <p className={`mt-1 whitespace-pre-wrap ${open === j.id ? "" : "line-clamp-3"}`}>{j.body}</p>
            </button>
            {open === j.id && (
              <button className="text-xs text-red-600 mt-3"
                onClick={() => confirm("Delete this entry?") && remove("journal", j.id)}>
                Delete entry
              </button>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
