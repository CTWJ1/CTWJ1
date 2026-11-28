import { Chip } from "../../../components/ui";
import type { FeedingType } from "../../../lib/types";
import { FEEDING_LABELS, FEEDING_TYPES } from "../feedingTypes";

export function FeedTypePicker({ value, onChange }: { value: FeedingType; onChange: (t: FeedingType) => void }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Feeding type">
      {FEEDING_TYPES.map((t) => (
        <Chip key={t} active={value === t} onClick={() => onChange(t)}>{FEEDING_LABELS[t]}</Chip>
      ))}
    </div>
  );
}
