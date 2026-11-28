import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary: "bg-blush-600 text-white hover:bg-blush-800",
  soft: "bg-blush-100 text-blush-800 hover:bg-blush-200",
  calm: "bg-sage-600 text-white hover:bg-sage-800",
  danger: "bg-red-50 text-red-700 hover:bg-red-100",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof variants; full?: boolean };

export function Button({ variant = "primary", full, className = "", ...props }: Props) {
  return (
    <button
      type="button"
      className={`rounded-2xl px-5 py-3 font-semibold transition active:scale-[0.98] disabled:opacity-50 ${variants[variant]} ${full ? "w-full" : ""} ${className}`}
      {...props}
    />
  );
}
