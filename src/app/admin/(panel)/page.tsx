import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import { listOrders, listProducts, orderStats } from "@/lib/store";
import { OrderCard } from "./orders/OrderCard";

export default async function AdminHome() {
  await requireAdmin();
  const [stats, products, orders] = await Promise.all([orderStats(), listProducts({ includeHidden: true }), listOrders("new")]);
  const cards = [
    { label: "Новые заказы", value: stats.new, href: "/admin/orders?status=new", accent: true },
    { label: "В обработке", value: stats.processing, href: "/admin/orders?status=processing" },
    { label: "Отправлены", value: stats.shipped, href: "/admin/orders?status=shipped" },
    { label: "Завершены", value: stats.completed, href: "/admin/orders?status=completed" },
    { label: "Выручка (завершённые)", value: formatPrice(stats.revenue), href: "/admin/orders?status=completed" },
    { label: "Товаров в каталоге", value: products.length, href: "/admin/products" },
  ];
  return (
    <div>
      <h1 className="text-3xl font-black">Обзор</h1>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} href={c.href} className={`rounded-3xl p-5 shadow-sm transition hover:-translate-y-0.5 ${c.accent ? "bg-brand text-white" : "bg-white"}`}>
            <p className={`text-sm font-bold ${c.accent ? "text-white/80" : "text-gray-500"}`}>{c.label}</p>
            <p className="mt-1 text-2xl font-black sm:text-3xl">{c.value}</p>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/admin/products/new" className="btn-primary">+ Добавить товар</Link>
        <Link href="/admin/categories" className="btn-outline">Категории</Link>
      </div>
      <h2 className="mt-10 text-2xl font-black">Новые заказы</h2>
      {orders.length === 0 ? (
        <p className="mt-4 rounded-3xl bg-white p-6 font-semibold text-gray-500">Новых заказов пока нет. Оформите тестовый заказ на сайте, чтобы проверить.</p>
      ) : (
        <div className="mt-4 grid gap-4">{orders.slice(0, 5).map((o) => <OrderCard key={o.id} order={o} />)}</div>
      )}
    </div>
  );
}
