import { Card, PageHeader } from "../../components/ui";
import { US_RESOURCES } from "./resources";

export function SupportPage() {
  const r = US_RESOURCES;
  return (
    <div className="space-y-5">
      <PageHeader title="You don't have to do this alone" />

      <Card className="border-red-200 bg-red-50">
        <p className="font-bold text-red-800">If you or your baby are in danger right now</p>
        <p className="text-sm text-red-800 mt-1">{r.emergency}</p>
      </Card>

      <Card className="space-y-3">
        <p className="font-semibold">Talk to someone ({r.region})</p>
        {r.hotlines.map((h) => (
          <a key={h.name} href={h.href} className="block rounded-2xl bg-sage-50 p-4"
            {...(h.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
            <p className="font-semibold text-sage-800">{h.name}</p>
            <p className="text-sm text-sage-600">{h.detail}</p>
          </a>
        ))}
        <p className="text-xs text-stone-400">Outside the US? Your doctor, midwife or health visitor can point you to local services.</p>
      </Card>

      <Card className="space-y-2">
        <p className="font-semibold">When to reach out to your care provider</p>
        <p className="text-sm text-stone-600">
          Many parents feel emotional in the first weeks after birth. If low mood, anxiety, or feeling
          overwhelmed lasts more than two weeks, gets in the way of daily life, or just doesn't feel right to you,
          it's worth talking to your doctor or midwife. Reaching out is a sign of strength.
        </p>
      </Card>

      <p className="text-xs text-stone-500">
        Baby Bump GO is a support and tracking tool. It doesn't diagnose conditions or provide medical advice.
      </p>
    </div>
  );
}
