import { formatDate, formatPrice } from "@/lib/format";
import { ORDER_STATUSES, type Order } from "@/lib/types";
import { StatusSelect } from "./StatusSelect";

const colors: Record<string, string> = {
  new: "bg-brand text-white",
  processing: "bg-amber-100 text-amber-800",
  shipped: "bg-violet-100 text-violet-800",
  completed: "bg-emerald-100 text-emerald-800",
};

export function OrderCard({ order }: { order: Order }) {
  const label = ORDER_STATUSES.find((s) => s.value === order.status)?.label;
  return (
    <article className="rounded-3xl bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-black">№ {order.number}</h3>
        <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${colors[order.status]}`}>{label}</span>
        <span className="text-sm font-semibold text-gray-500">{formatDate(order.created_at)}</span>
        <div className="ml-auto"><StatusSelect id={order.id} status={order.status} /></div>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <dl className="space-y-1 text-sm font-semibold">
          <div><dt className="inline text-gray-500">Имя: </dt><dd className="inline">{order.customer_name}</dd></div>
          <div><dt className="inline text-gray-500">Телефон: </dt><dd className="inline"><a className="text-brand" href={`tel:${order.phone.replace(/[^\d+]/g, "")}`}>{order.phone}</a></dd></div>
          <div><dt className="inline text-gray-500">Город: </dt><dd className="inline">{order.city}</dd></div>
          <div><dt className="inline text-gray-500">Адрес: </dt><dd className="inline">{order.address}</dd></div>
          {order.comment && <div><dt className="inline text-gray-500">Комментарий: </dt><dd className="inline whitespace-pre-line">{order.comment}</dd></div>}
        </dl>
        <div className="rounded-2xl bg-gray-50 p-4">
          <ul className="space-y-1 text-sm font-semibold">
            {order.items.map((i) => (
              <li key={i.product_id} className="flex justify-between gap-3"><span>{i.name} × {i.qty}</span><span className="shrink-0">{formatPrice(i.price * i.qty)}</span></li>
            ))}
          </ul>
          <div className="mt-2 flex justify-between border-t border-gray-200 pt-2 text-sm font-semibold text-gray-500"><span>Доставка</span><span>{order.delivery ? formatPrice(order.delivery) : "бесплатно"}</span></div>
          <div className="mt-1 flex justify-between font-black"><span>Итого</span><span>{formatPrice(order.total)}</span></div>
        </div>
      </div>
    </article>
  );
}
