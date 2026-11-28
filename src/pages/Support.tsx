export default function SupportPage() {
  return (
    <div className="space-y-5">
      <h1 className="h1">You don't have to do this alone</h1>

      <section className="card border-red-200 bg-red-50">
        <p className="font-bold text-red-800">If you or your baby are in danger right now</p>
        <p className="text-sm text-red-800 mt-1">
          Call your local emergency number (911 in the US) or go to the nearest emergency room.
        </p>
      </section>

      <section className="card space-y-3">
        <p className="font-semibold">Talk to someone (US)</p>
        <a href="tel:988" className="block rounded-2xl bg-sage-50 p-4">
          <p className="font-semibold text-sage-800">988 Suicide & Crisis Lifeline</p>
          <p className="text-sm text-sage-600">Call or text 988 · 24/7</p>
        </a>
        <a href="tel:18339436262" className="block rounded-2xl bg-sage-50 p-4">
          <p className="font-semibold text-sage-800">National Maternal Mental Health Hotline</p>
          <p className="text-sm text-sage-600">Call or text 1-833-TLC-MAMA (1-833-852-6262) · 24/7</p>
        </a>
        <a href="https://postpartum.net" target="_blank" rel="noreferrer" className="block rounded-2xl bg-sage-50 p-4">
          <p className="font-semibold text-sage-800">Postpartum Support International</p>
          <p className="text-sm text-sage-600">Helpline, support groups and local providers · postpartum.net</p>
        </a>
        <p className="text-xs text-stone-400">Outside the US? Your doctor, midwife or health visitor can point you to local services.</p>
      </section>

      <section className="card space-y-2">
        <p className="font-semibold">When to reach out to your care provider</p>
        <p className="text-sm text-stone-600">
          Many parents feel emotional in the first weeks after birth. If low mood, anxiety, or feeling
          overwhelmed lasts more than two weeks, gets in the way of daily life, or just doesn't feel right to you,
          it's worth talking to your doctor or midwife. Reaching out is a sign of strength.
        </p>
      </section>

      <p className="text-xs text-stone-500">
        Baby Bump GO is a support and tracking tool. It doesn't diagnose conditions or provide medical advice.
      </p>
    </div>
  );
}
