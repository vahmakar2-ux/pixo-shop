/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { shop } from "@/lib/config";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-8 sm:pt-8">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-brand px-6 pb-56 pt-8 text-white sm:px-12 sm:py-14 md:pb-14">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-white/10" />
        <div className="relative max-w-md md:max-w-lg">
          <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-bold">Сделано с любовью</span>
          <h1 className="mt-4 text-[2.1rem] font-black leading-[1.05] sm:text-5xl lg:text-6xl">Игрушки и декор, которые двигаются</h1>
          <p className="mt-4 text-base font-semibold text-white/85 sm:text-lg">{shop.tagline}. Шарнирные фигурки, брелоки и вещи для дома.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="#catalog" className="btn bg-white text-brand hover:bg-brand-light">В каталог</Link>
            <Link href="#popular" className="btn border-2 border-white/60 text-white hover:bg-white/10">Хиты продаж</Link>
          </div>
        </div>
        <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-full sm:h-72 md:h-full md:w-1/2">
          <img src="/products/octopus-yellow.svg" alt="" className="absolute bottom-[-10px] left-[2%] w-[48%] max-w-[260px] rotate-[-8deg] md:bottom-6 md:left-[0%]" />
          <img src="/products/cat-astronaut.svg" alt="" className="absolute bottom-[-6px] right-[24%] w-[42%] max-w-[240px] md:bottom-16 md:right-[28%]" />
          <img src="/products/dragon-green.svg" alt="" className="absolute bottom-[-14px] right-[-4%] w-[46%] max-w-[280px] rotate-[6deg] md:bottom-4" />
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const text = `Доставка бесплатно при заказе от ${shop.freeDeliveryFrom.toLocaleString("ru-RU")} ₽!`;
  const items = Array.from({ length: 8 }, (_, i) => (
    <span key={i} className="flex items-center gap-6 pr-6">
      {text}
      <span className="h-2 w-2 rounded-full bg-white" />
    </span>
  ));
  return (
    <div className="mt-8 overflow-hidden bg-brand py-4 text-white sm:py-5">
      <div className="flex w-max animate-marquee whitespace-nowrap text-xl font-extrabold sm:text-2xl">
        {items}
        {items}
      </div>
    </div>
  );
}
