import Link from "next/link";
import { ProductImage } from "@/components/ProductImage";
import { requireAdmin } from "@/lib/auth";
import { formatPrice } from "@/lib/format";
import { listCategories, listProducts } from "@/lib/store";
import { toggleProductFlag } from "../../actions";
import { DeleteButton } from "./DeleteButton";

function Flag({ id, flag, on, label }: { id: string; flag: string; on: boolean; label: string }) {
  return (
    <form action={toggleProductFlag}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="flag" value={flag} />
      <button className={`rounded-full px-3 py-1 text-xs font-extrabold transition ${on ? "bg-brand text-white" : "bg-gray-100 text-gray-500 hover:bg-brand-light"}`} title="Нажмите, чтобы переключить">
        {label}
      </button>
    </form>
  );
}

export default async function ProductsAdmin({ searchParams }: PageProps<"/admin/products">) {
  await requireAdmin();
  const sp = await searchParams;
  const [products, categories] = await Promise.all([listProducts({ includeHidden: true }), listCategories()]);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-black">Товары</h1>
        <span className="rounded-full bg-white px-3 py-1 font-bold text-gray-500">{products.length}</span>
        <Link href="/admin/products/new" className="btn-primary ml-auto">+ Добавить товар</Link>
      </div>
      {sp.saved && <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 font-bold text-emerald-700">Товар сохранён</p>}
      <div className="mt-6 grid gap-3">
        {products.map((p) => (
          <div key={p.id} className={`flex flex-wrap items-center gap-4 rounded-3xl bg-white p-4 shadow-sm ${p.is_active ? "" : "opacity-60"}`}>
            <div className="h-16 w-16 shrink-0 rounded-2xl bg-card p-1"><ProductImage src={p.images[0]} alt={p.name} className="h-full w-full" /></div>
            <div className="min-w-0 flex-1">
              <Link href={`/admin/products/${p.id}`} className="font-extrabold hover:text-brand">{p.name}</Link>
              <p className="text-sm font-semibold text-gray-500">
                {categories.find((c) => c.id === p.category_id)?.name ?? "Без категории"} · {formatPrice(p.price)}
                {p.old_price ? <span className="ml-1 line-through">{formatPrice(p.old_price)}</span> : null}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                <Flag id={p.id} flag="is_popular" on={p.is_popular} label="Популярно" />
                <Flag id={p.id} flag="is_new" on={p.is_new} label="Новинка" />
                <Flag id={p.id} flag="is_active" on={p.is_active} label={p.is_active ? "На сайте" : "Скрыт"} />
              </div>
            </div>
            <div className="flex gap-2">
              <Link href={`/admin/products/${p.id}`} className="btn-outline !px-4 !py-2 text-sm">Изменить</Link>
              <DeleteButton id={p.id} />
            </div>
          </div>
        ))}
        {products.length === 0 && <p className="rounded-3xl bg-white p-6 font-semibold text-gray-500">Товаров пока нет.</p>}
      </div>
    </div>
  );
}
