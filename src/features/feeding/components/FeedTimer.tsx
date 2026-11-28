import { Button } from "../../../components/ui";
import { formatElapsed } from "../feedingTypes";

export function FeedTimer({ elapsedSeconds, onStop }: { elapsedSeconds: number; onStop: () => void }) {
  return (
    <div className="text-center space-y-3">
      <p className="text-5xl font-bold tabular-nums text-blush-800" aria-live="off">{formatElapsed(elapsedSeconds)}</p>
      <Button full onClick={onStop}>Stop & save</Button>
    </div>
  );
}
