import { fmtDate, fmtTime, groupByDay, plural } from "../../../lib/format";
import type { Feeding } from "../../../lib/types";
import { FEEDING_LABELS } from "../feedingTypes";

export function FeedList({ feedings, onDelete }: { feedings: Feeding[]; onDelete: (id: string) => void }) {
  return (
    <>
      {groupByDay(feedings, (f) => f.startedAt).map(({ day, items }) => (
        <section key={day}>
          <p className="text-sm font-semibold text-stone-500 mb-2">{fmtDate(items[0].startedAt)} · {plural(items.length, "feed")}</p>
          <ul className="bg-white rounded-3xl shadow-sm border border-blush-100 divide-y divide-blush-100">
            {items.map((f) => (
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
                <button type="button" aria-label="Delete feed" className="text-stone-300 hover:text-red-500"
                  onClick={() => confirm("Delete this feed?") && onDelete(f.id)}>✕</button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
