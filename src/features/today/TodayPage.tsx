import { Link } from "react-router-dom";
import { ROUTES } from "../../app/routes";
import { Disclaimer } from "../../components/layout/Disclaimer";
import { cardClass, PageHeader } from "../../components/ui";
import { babyAge, isToday, plural, timeAgo } from "../../lib/format";
import { moodInfo } from "../checkin/moods";
import { useCheckIns } from "../checkin/useCheckIns";
import { FEEDING_LABELS } from "../feeding/feedingTypes";
import { useFeedings } from "../feeding/useFeedings";
import { useJournal } from "../journal/useJournal";
import { useProfile } from "../settings/useProfile";
import { greeting } from "./greeting";

export function TodayPage() {
  const { checkIns } = useCheckIns();
  const { feedings } = useFeedings();
  const { entries } = useJournal();
  const { profile } = useProfile();

  const todayCheckIn = checkIns.find((c) => isToday(c.createdAt));
  const lastFeed = feedings[0];
  const age = babyAge(profile.babyBirthDate);

  return (
    <div className="space-y-4">
      <PageHeader
        title={`${greeting()}${profile.name ? `, ${profile.name}` : ""} 💗`}
        subtitle={`${age ? `${profile.babyName || "Baby"} is ${age}. ` : ""}You're doing more than you know.`}
      />

      <Link to={ROUTES.checkIn} className={`${cardClass} bg-gradient-to-br from-blush-100 to-white`}>
        <p className="text-sm font-semibold text-blush-600">{todayCheckIn ? "Today's check-in" : "Daily check-in"}</p>
        {todayCheckIn ? (
          <>
            <p className="text-lg mt-1">
              {moodInfo(todayCheckIn.mood).emoji} {moodInfo(todayCheckIn.mood).label} · stress {todayCheckIn.stress}/10
            </p>
            <p className="text-sm text-stone-500 mt-1">Tap to check in again — feelings change, and that's okay.</p>
          </>
        ) : (
          <>
            <p className="text-lg mt-1">How are you feeling right now?</p>
            <p className="text-sm text-stone-500 mt-1">Takes about 30 seconds.</p>
          </>
        )}
      </Link>

      <div className="grid grid-cols-2 gap-4">
        <Link to={ROUTES.feeding} className={cardClass}>
          <p className="text-2xl">🍼</p>
          <p className="font-semibold mt-2">Last feed</p>
          <p className="text-sm text-stone-500">
            {lastFeed ? `${FEEDING_LABELS[lastFeed.type]} · ${timeAgo(lastFeed.startedAt)}` : "Nothing logged yet"}
          </p>
          <p className="text-xs text-stone-400 mt-1">{feedings.filter((f) => isToday(f.startedAt)).length} today</p>
        </Link>
        <Link to={ROUTES.journal} className={cardClass}>
          <p className="text-2xl">📖</p>
          <p className="font-semibold mt-2">Journal</p>
          <p className="text-sm text-stone-500">{entries.length ? plural(entries.length, "entry", "entries") : "Write a few words"}</p>
        </Link>
      </div>

      <Link to={ROUTES.breathe} className={`${cardClass} flex items-center gap-4 bg-sage-50 border-sage-100`}>
        <span className="text-3xl" aria-hidden>🌿</span>
        <div>
          <p className="font-semibold text-sage-800">One-minute breather</p>
          <p className="text-sm text-sage-600">A gentle guided breath while baby naps — or doesn't.</p>
        </div>
      </Link>

      <Disclaimer />
    </div>
  );
}
