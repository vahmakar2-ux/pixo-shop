import type { Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";

/** Раздел «Популярное» / «Новинки»: горизонтальная лента на телефоне, сетка на компьютере */
export function ProductRow({ id, title, subtitle, products }: { id: string; title: string; subtitle: string; products: Product[] }) {
  if (products.length === 0) return null;
  return (
    <section id={id} className="mx-auto mt-16 max-w-7xl scroll-mt-24 sm:mt-20">
      <div className="px-5 sm:px-8">
        <h2 className="text-3xl font-black sm:text-4xl">{title}</h2>
        <p className="mt-1 font-semibold text-gray-500">{subtitle}</p>
      </div>
      <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-8 pt-2 sm:px-8 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {products.slice(0, 8).map((p) => (
          <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[30%] lg:w-auto">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
