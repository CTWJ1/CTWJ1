import { NavLink, Outlet, Link } from "react-router-dom";

const tabs = [
  { to: "/", label: "Today", icon: "🏡" },
  { to: "/journal", label: "Journal", icon: "📖" },
  { to: "/feeding", label: "Feeding", icon: "🍼" },
  { to: "/breathe", label: "Breathe", icon: "🌿" },
  { to: "/timeline", label: "Timeline", icon: "🗓️" },
];

export default function Layout() {
  return (
    <div className="mx-auto max-w-md min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-5 pt-5 pb-2">
        <Link to="/" className="text-lg font-bold text-blush-800">Baby Bump GO</Link>
        <div className="flex gap-2">
          <Link to="/support" className="rounded-full bg-sage-100 text-sage-800 px-3 py-1.5 text-sm font-semibold">
            Get support
          </Link>
          <Link to="/settings" aria-label="Settings" className="rounded-full bg-white border border-blush-100 px-3 py-1.5">⚙️</Link>
        </div>
      </header>
      <main className="flex-1 px-5 pb-28 pt-2">
        <Outlet />
      </main>
      <nav className="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-blush-100">
        <ul className="mx-auto max-w-md grid grid-cols-5">
          {tabs.map((t) => (
            <li key={t.to}>
              <NavLink
                to={t.to}
                end={t.to === "/"}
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
    </div>
  );
}
