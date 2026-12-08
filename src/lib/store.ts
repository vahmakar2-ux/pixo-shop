import "server-only";
import { randomUUID } from "node:crypto";
import { demoCategories, demoProducts } from "./demo-data";
import { env, isSupabaseConfigured } from "./env";
import { getSupabase } from "./supabase";
import type { Category, NewOrder, Order, OrderStatus, Product, ProductInput } from "./types";

/*
 * Единый слой доступа к данным.
 * - Если заданы SUPABASE_URL и SUPABASE_SERVICE_ROLE_KEY — всё хранится в Supabase.
 * - Иначе работает демо-режим: данные в памяти сервера (сбрасываются при перезапуске).
 */

type DemoDb = { categories: Category[]; products: Product[]; orders: Order[]; nextOrder: number };
const g = globalThis as unknown as { __demoDb?: DemoDb };
function demo(): DemoDb {
  if (!g.__demoDb) {
    g.__demoDb = {
      categories: structuredClone(demoCategories),
      products: structuredClone(demoProducts),
      orders: [],
      nextOrder: 1001,
    };
  }
  return g.__demoDb;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const isUuid = (v: string) => UUID.test(v);

function check<T>(res: { data: T | null; error: { message: string } | null }): T {
  if (res.error) throw new Error(`Supabase: ${res.error.message}`);
  return res.data as T;
}

const normProduct = (p: Product): Product => ({
  ...p,
  images: p.images ?? [],
  old_price: p.old_price ?? null,
  description: p.description ?? "",
});

/* ---------------- Категории ---------------- */

export async function listCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured) return [...demo().categories].sort((a, b) => a.sort_order - b.sort_order);
  return check(await getSupabase().from("categories").select("*").order("sort_order").order("name"));
}

export async function createCategory(name: string, slug: string) {
  if (!isSupabaseConfigured) {
    const db = demo();
    if (db.categories.some((c) => c.slug === slug)) throw new Error("Категория с таким адресом уже есть");
    const sort = Math.max(0, ...db.categories.map((c) => c.sort_order)) + 1;
    db.categories.push({ id: randomUUID(), name, slug, sort_order: sort });
    return;
  }
  const sb = getSupabase();
  const max = check(await sb.from("categories").select("sort_order").order("sort_order", { ascending: false }).limit(1)) as { sort_order: number }[];
  check(await sb.from("categories").insert({ name, slug, sort_order: (max[0]?.sort_order ?? 0) + 1 }));
}

export async function updateCategory(id: string, name: string) {
  if (isSupabaseConfigured && !isUuid(id)) return;
  if (!isSupabaseConfigured) {
    const c = demo().categories.find((x) => x.id === id);
    if (c) c.name = name;
    return;
  }
  check(await getSupabase().from("categories").update({ name }).eq("id", id));
}

export async function deleteCategory(id: string) {
  if (isSupabaseConfigured && !isUuid(id)) return;
  if (!isSupabaseConfigured) {
    const db = demo();
    db.categories = db.categories.filter((c) => c.id !== id);
    db.products.forEach((p) => p.category_id === id && (p.category_id = null));
    return;
  }
  check(await getSupabase().from("categories").delete().eq("id", id));
}

/* ---------------- Товары ---------------- */

export async function listProducts(opts: { includeHidden?: boolean } = {}): Promise<Product[]> {
  if (!isSupabaseConfigured) {
    return demo()
      .products.filter((p) => opts.includeHidden || p.is_active)
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  }
  let q = getSupabase().from("products").select("*").order("created_at", { ascending: false });
  if (!opts.includeHidden) q = q.eq("is_active", true);
  return (check(await q) as Product[]).map(normProduct);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured) return demo().products.find((p) => p.slug === slug && p.is_active) ?? null;
  const rows = check(await getSupabase().from("products").select("*").eq("slug", slug).eq("is_active", true).limit(1)) as Product[];
  return rows[0] ? normProduct(rows[0]) : null;
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!isSupabaseConfigured) return demo().products.find((p) => p.id === id) ?? null;
  if (!isUuid(id)) return null;
  const rows = check(await getSupabase().from("products").select("*").eq("id", id).limit(1)) as Product[];
  return rows[0] ? normProduct(rows[0]) : null;
}

export async function getProductsByIds(ids: string[]): Promise<Product[]> {
  if (ids.length === 0) return [];
  if (!isSupabaseConfigured) return demo().products.filter((p) => ids.includes(p.id));
  const valid = ids.filter(isUuid);
  if (valid.length === 0) return [];
  return (check(await getSupabase().from("products").select("*").in("id", valid)) as Product[]).map(normProduct);
}

export async function isSlugTaken(slug: string, exceptId?: string) {
  if (!isSupabaseConfigured) return demo().products.some((p) => p.slug === slug && p.id !== exceptId);
  let q = getSupabase().from("products").select("id").eq("slug", slug);
  if (exceptId) q = q.neq("id", exceptId);
  return (check(await q) as unknown[]).length > 0;
}

export async function saveProduct(id: string | null, input: ProductInput): Promise<string> {
  if (!isSupabaseConfigured) {
    const db = demo();
    if (id) {
      const p = db.products.find((x) => x.id === id);
      if (!p) throw new Error("Товар не найден");
      Object.assign(p, input);
      return id;
    }
    const newId = randomUUID();
    db.products.push({ ...input, id: newId, popularity: 0, created_at: new Date().toISOString() });
    return newId;
  }
  const sb = getSupabase();
  if (id) {
    check(await sb.from("products").update(input).eq("id", id));
    return id;
  }
  const row = check(await sb.from("products").insert(input).select("id").single()) as { id: string };
  return row.id;
}

export async function deleteProduct(id: string) {
  if (isSupabaseConfigured && !isUuid(id)) return;
  if (!isSupabaseConfigured) {
    const db = demo();
    db.products = db.products.filter((p) => p.id !== id);
    return;
  }
  const sb = getSupabase();
  const product = await getProductById(id);
  check(await sb.from("products").delete().eq("id", id));
  // удаляем загруженные фото из хранилища
  if (product) {
    const marker = `/storage/v1/object/public/${env.storageBucket}/`;
    const paths = product.images.filter((u) => u.includes(marker)).map((u) => u.split(marker)[1]);
    if (paths.length) await sb.storage.from(env.storageBucket).remove(paths);
  }
}

/** Загрузка фото. В Supabase — в Storage, в демо-режиме — data URL в памяти. */
export async function uploadImage(file: File): Promise<string> {
  const buf = Buffer.from(await file.arrayBuffer());
  if (!isSupabaseConfigured) return `data:${file.type};base64,${buf.toString("base64")}`;
  const ext = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const path = `products/${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${ext}`;
  const sb = getSupabase();
  const { error } = await sb.storage.from(env.storageBucket).upload(path, buf, { contentType: file.type, upsert: false });
  if (error) throw new Error(`Не удалось загрузить фото: ${error.message}`);
  return sb.storage.from(env.storageBucket).getPublicUrl(path).data.publicUrl;
}

/* ---------------- Заказы ---------------- */

export async function createOrder(order: NewOrder): Promise<number> {
  if (!isSupabaseConfigured) {
    const db = demo();
    const number = db.nextOrder++;
    db.orders.unshift({ ...order, id: randomUUID(), number, status: "new", created_at: new Date().toISOString() });
    for (const it of order.items) {
      const p = db.products.find((x) => x.id === it.product_id);
      if (p) p.popularity += it.qty;
    }
    return number;
  }
  const sb = getSupabase();
  const row = check(await sb.from("orders").insert(order).select("number").single()) as { number: number };
  // увеличиваем «популярность» купленных товаров (для сортировки)
  await Promise.all(order.items.map((it) => sb.rpc("increment_popularity", { pid: it.product_id, amount: it.qty })));
  return row.number;
}

export async function listOrders(status?: OrderStatus): Promise<Order[]> {
  if (!isSupabaseConfigured) return demo().orders.filter((o) => !status || o.status === status);
  let q = getSupabase().from("orders").select("*").order("created_at", { ascending: false }).limit(500);
  if (status) q = q.eq("status", status);
  return check(await q) as Order[];
}

export async function updateOrderStatus(id: string, status: OrderStatus) {
  if (isSupabaseConfigured && !isUuid(id)) return;
  if (!isSupabaseConfigured) {
    const o = demo().orders.find((x) => x.id === id);
    if (o) o.status = status;
    return;
  }
  check(await getSupabase().from("orders").update({ status }).eq("id", id));
}

export async function orderStats() {
  const orders = await listOrders();
  const count = (s: OrderStatus) => orders.filter((o) => o.status === s).length;
  return {
    total: orders.length,
    new: count("new"),
    processing: count("processing"),
    shipped: count("shipped"),
    completed: count("completed"),
    revenue: orders.filter((o) => o.status === "completed").reduce((s, o) => s + o.total, 0),
  };
}
