import type { ButtonHTMLAttributes } from "react";

const tones = {
  blush: { on: "bg-blush-600 text-white", off: "bg-blush-50 text-blush-800" },
  sage: { on: "bg-sage-600 text-white", off: "bg-sage-100 text-sage-800" },
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean; tone?: keyof typeof tones };

/** A pill-shaped toggle, e.g. feeding type or breathing pattern. */
export function Chip({ active = false, tone = "blush", className = "", ...props }: Props) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`rounded-full px-3 py-1.5 text-sm font-semibold disabled:opacity-50 ${tones[tone][active ? "on" : "off"]} ${className}`}
      {...props}
    />
  );
}
