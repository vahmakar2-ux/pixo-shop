import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { listCategories } from "@/lib/store";
import { ProductForm } from "../ProductForm";

export default async function NewProduct() {
  await requireAdmin();
  const categories = await listCategories();
  return (
    <div>
      <Link href="/admin/products" className="font-bold text-gray-500 hover:text-brand">← Все товары</Link>
      <h1 className="mt-2 text-3xl font-black">Новый товар</h1>
      <ProductForm categories={categories} />
    </div>
  );
}
