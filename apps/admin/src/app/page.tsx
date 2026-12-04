import { AppLayout } from "../components/layout/AppLayout";
import { DashboardPage } from "../features/dashboard/DashboardPage";

export default function Page() {
  return (
    <AppLayout>
      <DashboardPage />
    </AppLayout>
  );
}
