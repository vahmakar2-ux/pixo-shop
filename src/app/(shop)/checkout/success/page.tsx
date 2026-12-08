import Link from "next/link";
import type { Metadata } from "next";
import { CheckIcon } from "@/components/icons";
import { shop } from "@/lib/config";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Заказ оформлен" };

export default async function SuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  const sp = await searchParams;
  const order = String(sp.order ?? "").replace(/\D/g, "");
  const total = Number(String(sp.total ?? "").replace(/\D/g, ""));
  return (
    <div className="mx-auto max-w-xl px-5 py-16 text-center sm:py-24">
      <div className="mx-auto grid h-24 w-24 animate-pop place-items-center rounded-full bg-brand text-white shadow-card">
        <CheckIcon className="h-12 w-12" />
      </div>
      <h1 className="mt-6 text-3xl font-black sm:text-4xl">Спасибо за заказ!</h1>
      {order && <p className="mt-3 text-xl font-extrabold text-brand">Заказ № {order} принят</p>}
      {total > 0 && <p className="mt-1 font-bold text-gray-600">Сумма к оплате при получении: {formatPrice(total)}</p>}
      <p className="mt-4 font-medium text-gray-600">
        Мы свяжемся с вами в ближайшее время, чтобы подтвердить заказ и согласовать доставку. Если есть вопросы — звоните: <a className="font-bold text-ink" href={`tel:${shop.phone.replace(/[^\d+]/g, "")}`}>{shop.phone}</a>
      </p>
      <Link href="/" className="btn-primary mt-8">Вернуться в магазин</Link>
    </div>
  );
}
