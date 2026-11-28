import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import CheckInPage from "./pages/CheckIn";
import JournalPage from "./pages/Journal";
import FeedingPage from "./pages/Feeding";
import BreathePage from "./pages/Breathe";
import TimelinePage from "./pages/Timeline";
import SupportPage from "./pages/Support";
import SettingsPage from "./pages/Settings";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="check-in" element={<CheckInPage />} />
        <Route path="journal" element={<JournalPage />} />
        <Route path="feeding" element={<FeedingPage />} />
        <Route path="breathe" element={<BreathePage />} />
        <Route path="timeline" element={<TimelinePage />} />
        <Route path="support" element={<SupportPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}
