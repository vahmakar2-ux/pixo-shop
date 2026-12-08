import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getProductById, listCategories } from "@/lib/store";
import { ProductForm } from "../ProductForm";

export default async function EditProduct({ params }: PageProps<"/admin/products/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const [product, categories] = await Promise.all([getProductById(id), listCategories()]);
  if (!product) notFound();
  return (
    <div>
      <Link href="/admin/products" className="font-bold text-gray-500 hover:text-brand">← Все товары</Link>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-black">{product.name}</h1>
        {product.is_active && <Link href={`/product/${product.slug}`} target="_blank" className="font-bold text-brand">Открыть на сайте ↗</Link>}
      </div>
      <ProductForm categories={categories} product={product} />
    </div>
  );
}
