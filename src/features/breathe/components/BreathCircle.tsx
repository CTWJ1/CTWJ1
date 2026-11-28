import type { BreathStep } from "../patterns";

export function BreathCircle({ running, step, secondsLeft }: { running: boolean; step: BreathStep; secondsLeft: number }) {
  const size = running && step.expanded ? 260 : 140;
  return (
    <div className="flex items-center justify-center h-72">
      <div
        className="rounded-full bg-sage-400/30 flex items-center justify-center"
        style={{ width: size, height: size, transition: `all ${running ? step.seconds : 0.5}s ease-in-out` }}
      >
        <div className="rounded-full bg-sage-400/60 w-28 h-28 flex flex-col items-center justify-center text-white" aria-live="polite">
          {running ? (
            <>
              <span className="font-semibold">{step.label}</span>
              <span className="text-2xl font-bold">{secondsLeft}</span>
            </>
          ) : (
            <span aria-hidden>🌿</span>
          )}
        </div>
      </div>
    </div>
  );
}
