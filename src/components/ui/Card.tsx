import type { HTMLAttributes } from "react";

/** Also used directly on <Link> cards: className={cardClass}. */
export const cardClass = "block bg-white rounded-3xl p-5 shadow-sm border border-blush-100";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={`${cardClass} ${className}`} {...props} />;
}
