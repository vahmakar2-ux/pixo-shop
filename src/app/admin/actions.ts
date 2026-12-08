"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  createSession, destroySession, loginAllowed, registerFailedLogin, requireAdmin, resetLogin, verifyPassword,
} from "@/lib/auth";
import { slugify } from "@/lib/format";
import * as store from "@/lib/store";
import { ORDER_STATUSES, type OrderStatus } from "@/lib/types";

export type FormState = { ok?: boolean; error?: string; message?: string };

/* ---------- Вход ---------- */

export async function loginAction(_prev: FormState, form: FormData): Promise<FormState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!loginAllowed(ip)) return { error: "Слишком много попыток. Подождите 10 минут." };
  const password = String(form.get("password") ?? "");
  const ok = password.length > 0 && password.length < 200 && (await verifyPassword(password));
  if (!ok) {
    registerFailedLogin(ip);
    await new Promise((r) => setTimeout(r, 600));
    return { error: "Неверный пароль" };
  }
  resetLogin(ip);
  await createSession();
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------- Товары ---------- */

const ALLOWED_IMAGES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

export async function saveProductAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const s = (k: string) => String(form.get(k) ?? "").trim();
  const id = s("id") || null;
  const name = s("name");
  const description = s("description");
  const price = Math.round(Number(s("price").replace(",", ".")));
  const oldRaw = s("old_price");
  const old_price = oldRaw ? Math.round(Number(oldRaw.replace(",", "."))) : null;
  const slug = slugify(s("slug") || name);

  if (name.length < 2 || name.length > 120) return { error: "Название: от 2 до 120 символов" };
  if (!slug) return { error: "Укажите адрес страницы (латиницей)" };
  if (!Number.isFinite(price) || price < 0 || price > 10_000_000) return { error: "Укажите корректную цену" };
  if (old_price !== null && (!Number.isFinite(old_price) || old_price < 0)) return { error: "Некорректная старая цена" };
  if (description.length > 5000) return { error: "Описание слишком длинное" };
  if (await store.isSlugTaken(slug, id ?? undefined)) return { error: "Товар с таким адресом страницы уже есть — измените его" };

  // порядок фото: существующие URL и маркеры "__new__:N" для новых файлов
  let order: string[] = [];
  try {
    order = JSON.parse(s("image_order") || "[]");
  } catch {}
  order = Array.isArray(order) ? order.filter((u) => typeof u === "string").slice(0, 10) : [];
  if (id) {
    // разрешаем оставить только те URL, что уже были у товара
    const existing = (await store.getProductById(id))?.images ?? [];
    order = order.filter((u) => u.startsWith("__new__:") || existing.includes(u));
  } else {
    order = order.filter((u) => u.startsWith("__new__:"));
  }

  const files = form.getAll("new_images").filter((f): f is File => f instanceof File && f.size > 0);
  for (const f of files) {
    if (!ALLOWED_IMAGES.includes(f.type)) return { error: `Формат файла «${f.name}» не поддерживается (нужен JPG, PNG, WEBP или GIF)` };
    if (f.size > 4 * 1024 * 1024) return { error: `Файл «${f.name}» больше 4 МБ` };
  }

  try {
    const uploaded: string[] = [];
    for (const f of files) uploaded.push(await store.uploadImage(f));
    const images = order
      .map((u) => (u.startsWith("__new__:") ? uploaded[Number(u.slice(8))] : u))
      .filter((u): u is string => Boolean(u));
    const categoryId = s("category_id") || null;
    await store.saveProduct(id, {
      name,
      slug,
      description,
      price,
      old_price: old_price && old_price > 0 ? old_price : null,
      category_id: categoryId,
      images: images.slice(0, 10),
      is_popular: form.get("is_popular") === "on",
      is_new: form.get("is_new") === "on",
      is_active: form.get("is_active") === "on",
    });
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Не удалось сохранить товар" };
  }
  revalidatePath("/", "layout");
  redirect("/admin/products?saved=1");
}

export async function deleteProductAction(form: FormData) {
  await requireAdmin();
  await store.deleteProduct(String(form.get("id")));
  revalidatePath("/", "layout");
}

export async function toggleProductFlag(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id"));
  const flag = String(form.get("flag"));
  if (!["is_popular", "is_new", "is_active"].includes(flag)) return;
  const p = await store.getProductById(id);
  if (!p) return;
  const { id: _id, created_at: _c, popularity: _p, ...rest } = p;
  void _id; void _c; void _p;
  await store.saveProduct(id, { ...rest, [flag]: !p[flag as "is_new"] });
  revalidatePath("/", "layout");
}

/* ---------- Категории ---------- */

export async function createCategoryAction(_prev: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const name = String(form.get("name") ?? "").trim();
  const slug = slugify(String(form.get("slug") ?? "").trim() || name);
  if (name.length < 2 || name.length > 60) return { error: "Название категории: от 2 до 60 символов" };
  if (!slug) return { error: "Не удалось составить адрес категории" };
  try {
    await store.createCategory(name, slug);
  } catch (e) {
    return { error: e instanceof Error && e.message.includes("duplicate") ? "Такая категория уже есть" : e instanceof Error ? e.message : "Ошибка" };
  }
  revalidatePath("/", "layout");
  return { ok: true, message: `Категория «${name}» создана` };
}

export async function renameCategoryAction(form: FormData) {
  await requireAdmin();
  const name = String(form.get("name") ?? "").trim();
  if (name.length < 2 || name.length > 60) return;
  await store.updateCategory(String(form.get("id")), name);
  revalidatePath("/", "layout");
}

export async function deleteCategoryAction(form: FormData) {
  await requireAdmin();
  await store.deleteCategory(String(form.get("id")));
  revalidatePath("/", "layout");
}

/* ---------- Заказы ---------- */

export async function setOrderStatusAction(form: FormData) {
  await requireAdmin();
  const status = String(form.get("status")) as OrderStatus;
  if (!ORDER_STATUSES.some((s) => s.value === status)) return;
  await store.updateOrderStatus(String(form.get("id")), status);
  revalidatePath("/admin", "layout");
}
