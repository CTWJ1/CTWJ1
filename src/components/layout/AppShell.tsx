import { Link, Outlet } from "react-router-dom";
import { ROUTES } from "../../app/routes";
import { BottomNav } from "./BottomNav";

export function AppShell() {
  return (
    <div className="mx-auto max-w-md min-h-screen flex flex-col">
      <header className="flex items-center justify-between px-5 pt-5 pb-2">
        <Link to={ROUTES.today} className="text-lg font-bold text-blush-800">Baby Bump GO</Link>
        <div className="flex gap-2">
          <Link to={ROUTES.support} className="rounded-full bg-sage-100 text-sage-800 px-3 py-1.5 text-sm font-semibold">
            Get support
          </Link>
          <Link to={ROUTES.settings} aria-label="Settings" className="rounded-full bg-white border border-blush-100 px-3 py-1.5">
            ⚙️
          </Link>
        </div>
      </header>
      <main className="flex-1 px-5 pb-28 pt-2">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
