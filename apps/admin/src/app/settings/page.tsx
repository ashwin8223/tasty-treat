import { AppLayout } from "../../components/layout/AppLayout";
import { SettingsPage } from "../../features/settings/SettingsPage";

export default function Page() {
  return (
    <AppLayout>
      <SettingsPage />
    </AppLayout>
  );
}
