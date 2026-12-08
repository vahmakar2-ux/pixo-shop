"use server";

import { headers } from "next/headers";
import { deliveryCost } from "@/lib/config";
import { createOrder, getProductsByIds } from "@/lib/store";
import type { OrderItem } from "@/lib/types";

export type CheckoutState = {
  ok: boolean;
  number?: number;
  total?: number;
  error?: string;
  fields?: Partial<Record<"name" | "phone" | "city" | "address" | "comment", string>>;
  values?: Record<string, string>;
};

const recent = new Map<string, number[]>();

export async function placeOrder(_prev: CheckoutState, form: FormData): Promise<CheckoutState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const values = { name: get("name"), phone: get("phone"), city: get("city"), address: get("address"), comment: get("comment") };

  // ловушка для ботов: скрытое поле должно остаться пустым
  if (get("website")) return { ok: false, error: "Не удалось отправить заказ", values };

  // не более 10 заказов за 10 минут с одного адреса
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (times.length >= 10) return { ok: false, error: "Слишком много заказов подряд. Попробуйте позже.", values };

  const fields: CheckoutState["fields"] = {};
  if (values.name.length < 2 || values.name.length > 80) fields.name = "Введите имя";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) fields.phone = "Введите номер телефона полностью";
  if (values.city.length < 2 || values.city.length > 80) fields.city = "Введите город";
  if (values.address.length < 5 || values.address.length > 300) fields.address = "Введите адрес доставки";
  if (values.comment.length > 1000) fields.comment = "Комментарий слишком длинный";
  if (Object.keys(fields).length) return { ok: false, fields, error: "Проверьте поля формы", values };

  let raw: { productId: string; qty: number }[] = [];
  try {
    raw = JSON.parse(get("items"));
  } catch {}
  raw = Array.isArray(raw) ? raw.filter((i) => i && typeof i.productId === "string").slice(0, 100) : [];
  if (raw.length === 0) return { ok: false, error: "Корзина пуста", values };

  // цены берём из базы, а не из браузера
  const products = await getProductsByIds(raw.map((i) => i.productId));
  const items: OrderItem[] = [];
  for (const r of raw) {
    const p = products.find((x) => x.id === r.productId && x.is_active);
    if (!p) return { ok: false, error: "Некоторые товары больше не продаются. Обновите корзину.", values };
    const qty = Math.max(1, Math.min(99, Math.floor(Number(r.qty) || 1)));
    items.push({ product_id: p.id, name: p.name, price: p.price, qty, image: p.images[0]?.startsWith("data:") ? null : (p.images[0] ?? null) });
  }
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = deliveryCost(subtotal);

  try {
    const number = await createOrder({
      customer_name: values.name,
      phone: values.phone,
      city: values.city,
      address: values.address,
      comment: values.comment,
      items,
      subtotal,
      delivery,
      total: subtotal + delivery,
    });
    times.push(now);
    recent.set(ip, times);
    return { ok: true, number, total: subtotal + delivery };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Не удалось сохранить заказ. Попробуйте ещё раз или позвоните нам.", values };
  }
}
