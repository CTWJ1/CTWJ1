import { Card, PageHeader } from "../../components/ui";
import { useData } from "../../lib/data/DataProvider";
import { fmtDate, fmtTime, groupByDay } from "../../lib/format";
import { buildTimelineItems, buildWeek } from "./buildTimeline";
import { WeekChart } from "./components/WeekChart";

export function TimelinePage() {
  const { data } = useData();
  const items = buildTimelineItems(data);

  return (
    <div className="space-y-5">
      <PageHeader title="Your timeline" />
      <WeekChart days={buildWeek(data.checkIns)} />

      {items.length === 0 && (
        <p className="text-center text-stone-500">Your check-ins, journal entries and feeds will appear here.</p>
      )}

      {groupByDay(items, (it) => it.at).map(({ day, items }) => (
        <section key={day}>
          <p className="text-sm font-semibold text-stone-500 mb-2">{fmtDate(items[0].at)}</p>
          <ul className="space-y-2">
            {items.map((it) => (
              <li key={it.id}>
                <Card className="flex gap-3 py-3">
                  <span className="text-xl" aria-hidden>{it.icon}</span>
                  <div className="min-w-0">
                    <p className="font-semibold">
                      {it.title} <span className="text-xs text-stone-400 font-normal">{fmtTime(it.at)}</span>
                    </p>
                    {it.detail && <p className="text-sm text-stone-500 truncate">{it.detail}</p>}
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
