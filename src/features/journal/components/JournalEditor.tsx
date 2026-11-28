import { useState } from "react";
import { Button, Card, TextArea } from "../../../components/ui";
import { nextPrompt, promptForDay } from "../prompts";

export function JournalEditor({ onSave }: { onSave: (body: string, prompt?: string) => Promise<unknown> }) {
  const [prompt, setPrompt] = useState<string | undefined>(() => promptForDay());
  const [body, setBody] = useState("");

  const save = async () => {
    if (!body.trim()) return;
    await onSave(body.trim(), prompt);
    setBody("");
  };

  return (
    <Card className="space-y-3">
      {prompt ? (
        <div className="flex items-start justify-between gap-3">
          <p className="font-semibold text-blush-800">{prompt}</p>
          <div className="flex gap-1 shrink-0 text-xs">
            <button type="button" onClick={() => setPrompt(nextPrompt(prompt))} className="rounded-full bg-blush-50 px-2 py-1">New prompt</button>
            <button type="button" onClick={() => setPrompt(undefined)} className="rounded-full bg-blush-50 px-2 py-1">Skip</button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setPrompt(nextPrompt())} className="text-sm text-blush-600 font-semibold">+ Use a prompt</button>
      )}
      <TextArea
        className="min-h-40"
        aria-label="Journal entry"
        placeholder="Write freely. There's no wrong way to do this."
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <Button full disabled={!body.trim()} onClick={save}>Save entry</Button>
    </Card>
  );
}
