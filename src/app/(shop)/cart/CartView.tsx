"use client";

import Link from "next/link";
import { QtyStepper } from "@/components/BuyBox";
import { ProductImage } from "@/components/ProductImage";
import { BagIcon, TrashIcon } from "@/components/icons";
import { useCart } from "@/lib/cart";
import { deliveryCost, shop } from "@/lib/config";
import { formatPrice } from "@/lib/format";

export function CartView() {
  const { items, ready, subtotal, setQty, remove, clear } = useCart();
  const delivery = deliveryCost(subtotal);
  const left = shop.freeDeliveryFrom - subtotal;

  if (!ready) return <div className="mx-auto max-w-5xl px-5 py-16" />;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand-light text-brand">
          <BagIcon className="h-12 w-12" />
        </div>
        <h1 className="mt-6 text-3xl font-black">Корзина пуста</h1>
        <p className="mt-2 font-medium text-gray-500">Загляните в каталог — там много интересного.</p>
        <Link href="/#catalog" className="btn-primary mt-8">Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-3xl font-black sm:text-5xl">Корзина</h1>
        <button onClick={clear} className="font-bold text-gray-400 transition hover:text-red-500">Очистить</button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="flex flex-col gap-4">
          {items.map((i) => (
            <li key={i.productId} className="flex gap-4 rounded-[2rem] border-4 border-brand bg-card p-3 shadow-card sm:p-4">
              <Link href={`/product/${i.slug}`} className="h-24 w-24 shrink-0 rounded-3xl bg-white p-2 sm:h-28 sm:w-28">
                <ProductImage src={i.image} alt={i.name} className="h-full w-full" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/product/${i.slug}`} className="font-extrabold leading-snug hover:text-brand sm:text-lg">{i.name}</Link>
                  <button onClick={() => remove(i.productId)} aria-label="Удалить" className="-mr-1 -mt-1 rounded-full p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-500">
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </div>
                <p className="text-sm font-semibold text-gray-500">{formatPrice(i.price)} / шт.</p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                  <QtyStepper small value={i.qty} onChange={(v) => setQty(i.productId, v)} />
                  <span className="text-lg font-extrabold">{formatPrice(i.price * i.qty)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-[2rem] bg-brand-light p-6 lg:sticky lg:top-28">
          <h2 className="text-2xl font-black">Итого</h2>
          <dl className="mt-4 space-y-2 font-semibold">
            <div className="flex justify-between"><dt className="text-gray-600">Товары</dt><dd>{formatPrice(subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-gray-600">Доставка</dt><dd>{delivery === 0 ? "Бесплатно" : formatPrice(delivery)}</dd></div>
          </dl>
          {left > 0 && (
            <p className="mt-3 rounded-2xl bg-white px-4 py-3 text-sm font-bold text-brand">
              Добавьте товаров ещё на {formatPrice(left)} — и доставка будет бесплатной
            </p>
          )}
          <div className="mt-4 flex items-baseline justify-between border-t-2 border-white pt-4">
            <span className="text-lg font-extrabold">К оплате</span>
            <span className="text-3xl font-black">{formatPrice(subtotal + delivery)}</span>
          </div>
          <Link href="/checkout" className="btn-primary mt-6 w-full !py-4 text-lg">Оформить заказ</Link>
          <Link href="/#catalog" className="mt-3 block text-center font-bold text-brand">Продолжить покупки</Link>
        </aside>
      </div>
    </div>
  );
}
