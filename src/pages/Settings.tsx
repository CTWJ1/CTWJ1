import { useState } from "react";
import { useStore } from "../lib/store";

export default function SettingsPage() {
  const { data, setProfile, exportJson, deleteAll } = useStore();
  const [p, setP] = useState(data.profile);
  const [saved, setSaved] = useState(false);

  const download = () => {
    const blob = new Blob([exportJson()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `baby-bump-go-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="space-y-5">
      <h1 className="h1">Settings</h1>

      <section className="card space-y-3">
        <p className="font-semibold">About you</p>
        <div><label className="label">Your name (optional)</label>
          <input className="input" value={p.name ?? ""} onChange={(e) => setP({ ...p, name: e.target.value })} /></div>
        <div><label className="label">Baby's name (optional)</label>
          <input className="input" value={p.babyName ?? ""} onChange={(e) => setP({ ...p, babyName: e.target.value })} /></div>
        <div><label className="label">Baby's birth date (optional)</label>
          <input type="date" className="input" value={p.babyBirthDate ?? ""} onChange={(e) => setP({ ...p, babyBirthDate: e.target.value })} /></div>
        <button className="btn-primary w-full" onClick={() => { setProfile(p); setSaved(true); setTimeout(() => setSaved(false), 1500); }}>
          {saved ? "Saved ✓" : "Save"}
        </button>
      </section>

      <section className="card space-y-3">
        <p className="font-semibold">Your data</p>
        <p className="text-sm text-stone-500">
          Everything you enter is stored only in this browser on this device. Nothing is sent to a server.
        </p>
        <button className="btn-soft w-full" onClick={download}>Download my data (JSON)</button>
        <button className="btn w-full bg-red-50 text-red-700 hover:bg-red-100"
          onClick={() => confirm("Permanently delete all check-ins, journal entries and feeds on this device?") && deleteAll()}>
          Delete all my data
        </button>
      </section>
    </div>
  );
}
