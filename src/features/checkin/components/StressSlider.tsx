export function StressSlider({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-stone-600 mb-2" htmlFor="stress">
        Stress level: <span className="text-blush-600">{value}/10</span>
      </label>
      <input id="stress" type="range" min={0} max={10} value={value} onChange={(e) => onChange(+e.target.value)}
        className="w-full accent-blush-600" />
      <div className="flex justify-between text-xs text-stone-400"><span>Calm</span><span>Overwhelmed</span></div>
    </div>
  );
}
