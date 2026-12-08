import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Badge } from "@/components/Badge";
import { BuyBox } from "@/components/BuyBox";
import { ProductCard } from "@/components/ProductCard";
import { Price } from "@/components/Price";
import { ProductGallery } from "@/components/ProductGallery";
import { ArrowLeftIcon, TruckIcon } from "@/components/icons";
import { shop } from "@/lib/config";
import { discountPercent } from "@/lib/format";
import { getProductBySlug, listCategories, listProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProductBySlug(slug);
  return p ? { title: p.name, description: p.description.slice(0, 160) } : { title: "Товар не найден" };
}

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [categories, all] = await Promise.all([listCategories(), listProducts()]);
  const category = categories.find((c) => c.id === product.category_id);
  const related = all.filter((p) => p.id !== product.id && p.category_id === product.category_id).slice(0, 4);
  const discount = discountPercent(product.price, product.old_price);

  const badges = (
    <div className="flex flex-col items-end gap-2">
      {product.is_popular && <Badge>Популярно</Badge>}
      {product.is_new && <Badge>Новинка</Badge>}
      {discount > 0 && <Badge>Скидка −{discount}%</Badge>}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-6 sm:px-8 sm:py-10">
      <Link href="/#catalog" className="inline-flex items-center gap-2 font-bold text-gray-500 hover:text-brand">
        <ArrowLeftIcon className="h-5 w-5" /> Назад в каталог
      </Link>

      <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-12">
        <ProductGallery images={product.images} name={product.name} badge={badges} />

        <div className="flex flex-col">
          {category && <p className="font-bold text-brand">{category.name}</p>}
          <h1 className="mt-2 text-3xl font-black leading-tight sm:text-5xl">{product.name}</h1>
          <div className="mt-5">
            <Price price={product.price} old={product.old_price} size="lg" />
          </div>
          <div className="mt-6">
            <BuyBox product={product} />
          </div>
          <div className="mt-6 flex items-start gap-3 rounded-3xl bg-brand-light p-5 font-semibold text-gray-700">
            <TruckIcon className="mt-0.5 h-6 w-6 shrink-0 text-brand" />
            <p>Бесплатная доставка от {shop.freeDeliveryFrom.toLocaleString("ru-RU")} ₽. Оплата при получении.</p>
          </div>
          <h2 className="mt-8 text-xl font-extrabold">Описание</h2>
          <div className="mt-2 space-y-3 text-lg font-medium leading-relaxed text-gray-700">
            {product.description.split(/\n+/).filter(Boolean).map((para, i) => <p key={i}>{para}</p>)}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-3xl font-black">Похожие товары</h2>
          <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 md:grid-cols-[repeat(auto-fill,minmax(230px,1fr))]">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
