import { Link } from "react-router-dom";
import { useStore } from "../lib/store";
import { MOODS, FEEDING_LABELS } from "../lib/types";
import { babyAge, isToday, timeAgo } from "../lib/format";
import Disclaimer from "../components/Disclaimer";

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "Up in the quiet hours";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function Home() {
  const { data } = useStore();
  const todayCheckIn = data.checkIns.find((c) => isToday(c.createdAt));
  const lastFeed = data.feedings[0];
  const feedsToday = data.feedings.filter((f) => isToday(f.startedAt)).length;
  const age = babyAge(data.profile.babyBirthDate);

  return (
    <div className="space-y-4">
      <section>
        <h1 className="h1">{greeting()}{data.profile.name ? `, ${data.profile.name}` : ""} 💗</h1>
        <p className="text-stone-500 mt-1">
          {age ? `${data.profile.babyName || "Baby"} is ${age}. ` : ""}You're doing more than you know.
        </p>
      </section>

      <Link to="/check-in" className="card block bg-gradient-to-br from-blush-100 to-white">
        {todayCheckIn ? (
          <>
            <p className="text-sm font-semibold text-blush-600">Today's check-in</p>
            <p className="text-lg mt-1">
              {MOODS.find((m) => m.value === todayCheckIn.mood)?.emoji}{" "}
              {MOODS.find((m) => m.value === todayCheckIn.mood)?.label} · stress {todayCheckIn.stress}/10
            </p>
            <p className="text-sm text-stone-500 mt-1">Tap to check in again — feelings change, and that's okay.</p>
          </>
        ) : (
          <>
            <p className="text-sm font-semibold text-blush-600">Daily check-in</p>
            <p className="text-lg mt-1">How are you feeling right now?</p>
            <p className="text-sm text-stone-500 mt-1">Takes about 30 seconds.</p>
          </>
        )}
      </Link>

      <div className="grid grid-cols-2 gap-4">
        <Link to="/feeding" className="card">
          <p className="text-2xl">🍼</p>
          <p className="font-semibold mt-2">Last feed</p>
          <p className="text-sm text-stone-500">
            {lastFeed ? `${FEEDING_LABELS[lastFeed.type]} · ${timeAgo(lastFeed.startedAt)}` : "Nothing logged yet"}
          </p>
          <p className="text-xs text-stone-400 mt-1">{feedsToday} today</p>
        </Link>
        <Link to="/journal" className="card">
          <p className="text-2xl">📖</p>
          <p className="font-semibold mt-2">Journal</p>
          <p className="text-sm text-stone-500">{data.journal.length ? `${data.journal.length} ${data.journal.length === 1 ? "entry" : "entries"}` : "Write a few words"}</p>
        </Link>
      </div>

      <Link to="/breathe" className="card flex items-center gap-4 bg-sage-50 border-sage-100">
        <span className="text-3xl">🌿</span>
        <div>
          <p className="font-semibold text-sage-800">One-minute breather</p>
          <p className="text-sm text-sage-600">A gentle guided breath while baby naps — or doesn't.</p>
        </div>
      </Link>

      <Disclaimer />
    </div>
  );
}
