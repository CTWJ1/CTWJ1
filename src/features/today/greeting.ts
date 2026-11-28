export function greeting(hour = new Date().getHours()) {
  if (hour < 5) return "Up in the quiet hours";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}
