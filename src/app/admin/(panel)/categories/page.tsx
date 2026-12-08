import { requireAdmin } from "@/lib/auth";
import { listCategories, listProducts } from "@/lib/store";
import { deleteCategoryAction, renameCategoryAction } from "../../actions";
import { CreateCategoryForm } from "./CreateCategoryForm";

export default async function CategoriesPage() {
  await requireAdmin();
  const [categories, products] = await Promise.all([listCategories(), listProducts({ includeHidden: true })]);
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-black">Категории</h1>
      <CreateCategoryForm />
      <div className="mt-6 grid gap-3">
        {categories.map((c) => {
          const count = products.filter((p) => p.category_id === c.id).length;
          return (
            <div key={c.id} className="flex flex-wrap items-center gap-3 rounded-3xl bg-white p-4 shadow-sm">
              <form action={renameCategoryAction} className="flex min-w-0 flex-1 gap-2">
                <input type="hidden" name="id" value={c.id} />
                <input name="name" defaultValue={c.name} className="field !py-2" aria-label="Название категории" />
                <button className="btn-outline shrink-0 !px-4 !py-2 text-sm">Сохранить</button>
              </form>
              <span className="text-sm font-bold text-gray-500">{count} тов.</span>
              <form action={deleteCategoryAction}>
                <input type="hidden" name="id" value={c.id} />
                <button className="btn !px-4 !py-2 text-sm text-red-500 hover:bg-red-50" title="Товары останутся, но без категории">Удалить</button>
              </form>
            </div>
          );
        })}
        {categories.length === 0 && <p className="rounded-3xl bg-white p-6 font-semibold text-gray-500">Категорий пока нет.</p>}
      </div>
      <p className="mt-4 text-sm font-semibold text-gray-500">При удалении категории её товары не удаляются, а остаются «Без категории». На сайте показываются только категории, в которых есть товары.</p>
    </div>
  );
}
