"use client";

import { useTransition } from "react";
import { setOrderStatusAction } from "../../actions";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/types";

export function StatusSelect({ id, status }: { id: string; status: OrderStatus }) {
  const [pending, start] = useTransition();
  return (
    <select
      aria-label="Статус заказа"
      defaultValue={status}
      disabled={pending}
      onChange={(e) => {
        const fd = new FormData();
        fd.set("id", id);
        fd.set("status", e.target.value);
        start(() => setOrderStatusAction(fd));
      }}
      className="rounded-full border-2 border-brand bg-white px-4 py-2 text-sm font-extrabold text-brand outline-none disabled:opacity-50"
    >
      {ORDER_STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
    </select>
  );
}
