import { AppLayout } from "../../components/layout/AppLayout";
import { OrdersPage } from "../../features/orders/OrdersPage";

export default function Page() {
  return (
    <AppLayout>
      <OrdersPage />
    </AppLayout>
  );
}
