"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { ProductImage } from "@/components/ProductImage";
import { useCart } from "@/lib/cart";
import { deliveryCost } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import { placeOrder, type CheckoutState } from "./actions";

function Field({
  name, label, error, defaultValue, textarea, ...rest
}: { name: string; label: string; error?: string; defaultValue?: string; textarea?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-extrabold">{label}</span>
      {textarea ? (
        <textarea name={name} defaultValue={defaultValue} rows={3} maxLength={1000} className="field resize-none" placeholder={rest.placeholder} />
      ) : (
        <input name={name} defaultValue={defaultValue} className={`field ${error ? "!border-red-400" : ""}`} {...rest} />
      )}
      {error && <span className="mt-1 block text-sm font-bold text-red-500">{error}</span>}
    </label>
  );
}

export function CheckoutForm() {
  const { items, ready, subtotal, clear } = useCart();
  const router = useRouter();
  const [state, action, pending] = useActionState<CheckoutState, FormData>(placeOrder, { ok: false });
  const delivery = deliveryCost(subtotal);

  useEffect(() => {
    if (state.ok && state.number) {
      clear();
      window.scrollTo(0, 0);
      router.replace(`/checkout/success?order=${state.number}&total=${state.total ?? ""}`);
    }
  }, [state, clear, router]);

  if (!ready) return <div className="py-20" />;

  if (items.length === 0 && !state.ok) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <h1 className="text-3xl font-black">Корзина пуста</h1>
        <Link href="/#catalog" className="btn-primary mt-8">В каталог</Link>
      </div>
    );
  }

  const v = state.values ?? {};
  const f = state.fields ?? {};

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <h1 className="text-3xl font-black sm:text-5xl">Оформление заказа</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <form action={action} className="flex flex-col gap-5 rounded-[2rem] border-4 border-brand bg-white p-5 shadow-card sm:p-8" noValidate>
          <input type="hidden" name="items" value={JSON.stringify(items.map((i) => ({ productId: i.productId, qty: i.qty })))} />
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field name="name" label="Имя" placeholder="Как к вам обращаться" autoComplete="name" required defaultValue={v.name} error={f.name} />
            <Field name="phone" label="Телефон" placeholder="+7 900 000-00-00" type="tel" inputMode="tel" autoComplete="tel" required defaultValue={v.phone} error={f.phone} />
          </div>
          <Field name="city" label="Город" placeholder="Например, Москва" autoComplete="address-level2" required defaultValue={v.city} error={f.city} />
          <Field name="address" label="Адрес доставки" placeholder="Улица, дом, квартира или пункт выдачи" autoComplete="street-address" required defaultValue={v.address} error={f.address} />
          <Field name="comment" label="Комментарий к заказу" placeholder="Цвет, удобное время звонка, пожелания…" textarea defaultValue={v.comment} error={f.comment} />

          {state.error && !state.ok && <p className="rounded-2xl bg-red-50 px-4 py-3 font-bold text-red-600">{state.error}</p>}

          <button type="submit" disabled={pending} className="btn-primary w-full !py-4 text-lg">
            {pending ? "Отправляем…" : `Подтвердить заказ на ${formatPrice(subtotal + delivery)}`}
          </button>
          <p className="text-center text-sm font-medium text-gray-500">Оплата при получении. Мы позвоним для подтверждения заказа.</p>
        </form>

        <aside className="h-fit rounded-[2rem] bg-brand-light p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl font-black">Ваш заказ</h2>
          <ul className="mt-4 space-y-3">
            {items.map((i) => (
              <li key={i.productId} className="flex items-center gap-3">
                <div className="h-14 w-14 shrink-0 rounded-2xl bg-white p-1"><ProductImage src={i.image} alt={i.name} className="h-full w-full" /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold">{i.name}</p>
                  <p className="text-sm font-semibold text-gray-500">{i.qty} × {formatPrice(i.price)}</p>
                </div>
                <span className="font-extrabold">{formatPrice(i.qty * i.price)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t-2 border-white pt-4 font-semibold">
            <div className="flex justify-between"><dt className="text-gray-600">Товары</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-600">Доставка</dt><dd>{delivery === 0 ? "Бесплатно" : formatPrice(delivery)}</dd></div>
            <div className="flex items-baseline justify-between pt-2"><dt className="text-lg font-extrabold">Итого</dt><dd className="text-2xl font-black">{formatPrice(subtotal + delivery)}</dd></div>
          </dl>
          <Link href="/cart" className="mt-4 block text-center font-bold text-brand">Изменить корзину</Link>
        </aside>
      </div>
    </div>
  );
}
