export const fmtTime = (iso: string) => new Date(iso).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
export const isToday = (iso: string) => new Date(iso).toDateString() === new Date().toDateString();
export const dayKey = (iso: string) => new Date(iso).toDateString();

export function timeAgo(iso: string) {
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (min < 1) return "just now";
  if (min < 60) return `${min} min ago`;
  const h = Math.floor(min / 60);
  return h < 24 ? `${h}h ${min % 60}m ago` : fmtDate(iso);
}

export function babyAge(birth?: string) {
  if (!birth) return null;
  const days = Math.floor((Date.now() - new Date(birth).getTime()) / 86400000);
  if (days < 0) return null;
  if (days < 14) return `${days} day${days === 1 ? "" : "s"} old`;
  if (days < 84) return `${Math.floor(days / 7)} weeks old`;
  return `${Math.floor(days / 30.4)} months old`;
}
