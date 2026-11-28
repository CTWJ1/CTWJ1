import { Route, Routes } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { ROUTES } from "./routes";
import { TodayPage } from "../features/today/TodayPage";
import { CheckInPage } from "../features/checkin/CheckInPage";
import { JournalPage } from "../features/journal/JournalPage";
import { FeedingPage } from "../features/feeding/FeedingPage";
import { BreathePage } from "../features/breathe/BreathePage";
import { TimelinePage } from "../features/timeline/TimelinePage";
import { SupportPage } from "../features/support/SupportPage";
import { SettingsPage } from "../features/settings/SettingsPage";

export function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route path={ROUTES.today} element={<TodayPage />} />
        <Route path={ROUTES.checkIn} element={<CheckInPage />} />
        <Route path={ROUTES.journal} element={<JournalPage />} />
        <Route path={ROUTES.feeding} element={<FeedingPage />} />
        <Route path={ROUTES.breathe} element={<BreathePage />} />
        <Route path={ROUTES.timeline} element={<TimelinePage />} />
        <Route path={ROUTES.support} element={<SupportPage />} />
        <Route path={ROUTES.settings} element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}
