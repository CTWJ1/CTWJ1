import { NavLink } from "react-router-dom";
import { ROUTES } from "../../app/routes";

const TABS = [
  { to: ROUTES.today, label: "Today", icon: "🏡" },
  { to: ROUTES.journal, label: "Journal", icon: "📖" },
  { to: ROUTES.feeding, label: "Feeding", icon: "🍼" },
  { to: ROUTES.breathe, label: "Breathe", icon: "🌿" },
  { to: ROUTES.timeline, label: "Timeline", icon: "🗓️" },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-blush-100">
      <ul className="mx-auto max-w-md grid grid-cols-5">
        {TABS.map((t) => (
          <li key={t.to}>
            <NavLink
              to={t.to}
              end={t.to === ROUTES.today}
              className={({ isActive }) =>
                `flex flex-col items-center py-2.5 text-xs font-semibold ${isActive ? "text-blush-600" : "text-stone-400"}`
              }
            >
              <span className="text-xl" aria-hidden>{t.icon}</span>
              {t.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
