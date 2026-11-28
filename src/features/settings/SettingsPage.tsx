import { PageHeader } from "../../components/ui";
import { DataControls } from "./components/DataControls";
import { ProfileForm } from "./components/ProfileForm";
import { useProfile } from "./useProfile";

export function SettingsPage() {
  const { profile, saveProfile } = useProfile();
  return (
    <div className="space-y-5">
      <PageHeader title="Settings" />
      <ProfileForm profile={profile} onSave={saveProfile} />
      <DataControls />
    </div>
  );
}
