import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listOrders } from "@/lib/store";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/types";
import { OrderCard } from "./OrderCard";

export default async function OrdersPage({ searchParams }: PageProps<"/admin/orders">) {
  await requireAdmin();
  const sp = await searchParams;
  const status = ORDER_STATUSES.find((s) => s.value === sp.status)?.value as OrderStatus | undefined;
  const orders = await listOrders(status);
  const tabs = [{ value: undefined, label: "Все" }, ...ORDER_STATUSES];
  return (
    <div>
      <h1 className="text-3xl font-black">Заказы</h1>
      <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto">
        {tabs.map((t) => (
          <Link key={t.label} href={t.value ? `/admin/orders?status=${t.value}` : "/admin/orders"}
            className={`shrink-0 rounded-full px-4 py-2 font-bold ${status === t.value ? "bg-brand text-white" : "bg-white text-gray-700 hover:bg-brand-light"}`}>
            {t.label}
          </Link>
        ))}
      </div>
      {orders.length === 0 ? (
        <p className="mt-6 rounded-3xl bg-white p-6 font-semibold text-gray-500">Заказов нет.</p>
      ) : (
        <div className="mt-6 grid gap-4">{orders.map((o) => <OrderCard key={o.id} order={o} />)}</div>
      )}
    </div>
  );
}
