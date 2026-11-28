import { useState } from "react";
import { Button, Card, PageHeader } from "../../components/ui";
import { timeAgo } from "../../lib/format";
import type { FeedingType } from "../../lib/types";
import { FeedList } from "./components/FeedList";
import { FeedTimer } from "./components/FeedTimer";
import { FeedTypePicker } from "./components/FeedTypePicker";
import { ManualFeedForm } from "./components/ManualFeedForm";
import { durationMinutes } from "./feedingTypes";
import { useFeedings } from "./useFeedings";
import { useFeedTimer } from "./useFeedTimer";

export function FeedingPage() {
  const { feedings, addFeeding, removeFeeding } = useFeedings();
  const timer = useFeedTimer();
  const [type, setType] = useState<FeedingType>("breast-left");
  const [manual, setManual] = useState(false);

  const stopTimer = () => {
    const startedAt = timer.stop();
    if (startedAt === null) return;
    void addFeeding({ type, startedAt: new Date(startedAt).toISOString(), durationMin: durationMinutes(startedAt, Date.now()) });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Feeding log"
        subtitle={feedings[0] ? `Last feed ${timeAgo(feedings[0].startedAt)}` : "Log feeds by timer or by hand."}
      />

      <Card className="space-y-4">
        <FeedTypePicker value={type} onChange={setType} />
        {timer.running ? (
          <FeedTimer elapsedSeconds={timer.elapsedSeconds} onStop={stopTimer} />
        ) : manual ? (
          <ManualFeedForm
            onCancel={() => setManual(false)}
            onSave={(details) => { void addFeeding({ type, ...details }); setManual(false); }}
          />
        ) : (
          <div className="flex gap-3">
            <Button className="flex-1" onClick={timer.start}>▶ Start timer</Button>
            <Button variant="soft" className="flex-1" onClick={() => setManual(true)}>Add manually</Button>
          </div>
        )}
      </Card>

      <FeedList feedings={feedings} onDelete={removeFeeding} />

      <p className="text-xs text-stone-400">
        This log is for your records only. For questions about how much or how often to feed, talk with your
        pediatrician, midwife, or a lactation consultant.
      </p>
    </div>
  );
}
