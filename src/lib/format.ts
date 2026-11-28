export const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
export const dayKey = (iso: string | Date) => new Date(iso).toDateString();
export const isToday = (iso: string, now = new Date()) => dayKey(iso) === dayKey(now);
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function timeAgo(iso: string, now = Date.now()) {
  const min = Math.round((now - new Date(iso).getTime()) / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  return h < 24 ? `${h}h ${min % 60}m ago` : fmtDate(iso);
}

export function babyAge(birth?: string, now = Date.now()) {
  if (!birth) return null;
  const days = Math.floor((now - new Date(birth).getTime()) / 86400000);
  if (days < 0) return null;
  if (days < 14) return `${plural(days, "day")} old`;
  if (days < 84) return `${Math.floor(days / 7)} weeks old`;
  return `${Math.floor(days / 30.4)} months old`;
}

/** Groups items into days (newest day first), keeping each item's order. */
export function groupByDay<T>(items: T[], getDate: (item: T) => string): { day: string; items: T[] }[] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = dayKey(getDate(item));
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(item);
  }
  return [...groups].map(([day, items]) => ({ day, items }));
}

/** Value for a <input type="datetime-local"> in the person's own time zone. */
export function localInputValue(d = new Date()) {
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}
