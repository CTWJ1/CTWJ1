import { useEffect, useState } from "react";

// The start time is kept on the device so a running feed survives closing the app.
const TIMER_KEY = "babybumpgo:timer";

const readStart = () => {
  try {
    const v = localStorage.getItem(TIMER_KEY);
    return v ? Number(v) : null;
  } catch {
    return null;
  }
};

export function useFeedTimer() {
  const [startedAt, setStartedAt] = useState<number | null>(readStart);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    if (startedAt === null) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [startedAt]);

  const start = () => {
    const t = Date.now();
    setStartedAt(t);
    setNow(t);
    try { localStorage.setItem(TIMER_KEY, String(t)); } catch { /* ignore */ }
  };

  /** Stops the timer and returns when it started, or null if it wasn't running. */
  const stop = () => {
    const s = startedAt;
    setStartedAt(null);
    try { localStorage.removeItem(TIMER_KEY); } catch { /* ignore */ }
    return s;
  };

  return {
    running: startedAt !== null,
    elapsedSeconds: startedAt ? Math.max(0, Math.floor((now - startedAt) / 1000)) : 0,
    start,
    stop,
  };
}
