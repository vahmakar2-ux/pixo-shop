"use client";

/* eslint-disable @next/next/no-img-element */
import { useActionState, useRef, useState, startTransition } from "react";
import { slugify } from "@/lib/format";
import type { Category, Product } from "@/lib/types";
import { saveProductAction, type FormState } from "../../actions";

type Img = { key: string; url?: string; file?: File; preview: string };

/** Уменьшаем фото в браузере до 1600px, чтобы загрузка была быстрой */
async function compress(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
    if (scale === 1 && file.size < 1_500_000) return file;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bmp.width * scale);
    canvas.height = Math.round(bmp.height * scale);
    canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const type = file.type === "image/png" ? "image/png" : "image/jpeg";
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, type, 0.85));
    return blob ? new File([blob], file.name.replace(/\.\w+$/, type === "image/png" ? ".png" : ".jpg"), { type }) : file;
  } catch {
    return file;
  }
}

export function ProductForm({ categories, product }: { categories: Category[]; product?: Product }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveProductAction, {});
  const [name, setName] = useState(product?.name ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [images, setImages] = useState<Img[]>((product?.images ?? []).map((url) => ({ key: url, url, preview: url })));
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const addFiles = async (list: FileList | null) => {
    if (!list) return;
    setBusy(true);
    const next: Img[] = [];
    for (const f of Array.from(list).slice(0, 10 - images.length)) {
      const file = await compress(f);
      next.push({ key: `${Date.now()}-${Math.random()}`, file, preview: URL.createObjectURL(file) });
    }
    setImages((prev) => [...prev, ...next]);
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
  };

  const move = (i: number, dir: -1 | 1) =>
    setImages((prev) => {
      const a = [...prev];
      const j = i + dir;
      if (j < 0 || j >= a.length) return a;
      [a[i], a[j]] = [a[j], a[i]];
      return a;
    });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    fd.delete("files");
    let n = 0;
    const order = images.map((img) => {
      if (img.file) {
        fd.append("new_images", img.file);
        return `__new__:${n++}`;
      }
      return img.url!;
    });
    fd.set("image_order", JSON.stringify(order));
    startTransition(() => action(fd));
  };

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
      {product && <input type="hidden" name="id" value={product.id} />}
      <div className="flex flex-col gap-5 rounded-3xl bg-white p-5 shadow-sm sm:p-6">
        <label className="block">
          <span className="mb-1.5 block font-extrabold">Название *</span>
          <input name="name" required value={name} onChange={(e) => { setName(e.target.value); if (!slugTouched) setSlug(slugify(e.target.value)); }} className="field" />
        </label>
        <label className="block">
          <span className="mb-1.5 block font-extrabold">Адрес страницы</span>
          <div className="flex items-center gap-2">
            <span className="shrink-0 font-semibold text-gray-400">/product/</span>
            <input name="slug" value={slug} onChange={(e) => { setSlug(e.target.value); setSlugTouched(true); }} className="field" placeholder="sozdaetsya-avtomaticheski" />
          </div>
        </label>
        <label className="block">
          <span className="mb-1.5 block font-extrabold">Описание</span>
          <textarea name="description" defaultValue={product?.description} rows={7} className="field" placeholder="Материал, размеры, особенности. Пустая строка — новый абзац." />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block font-extrabold">Цена, ₽ *</span>
            <input name="price" required inputMode="numeric" defaultValue={product?.price} className="field" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-extrabold">Старая цена, ₽</span>
            <input name="old_price" inputMode="numeric" defaultValue={product?.old_price ?? ""} className="field" placeholder="Если есть скидка" />
          </label>
        </div>

        <div>
          <span className="mb-1.5 block font-extrabold">Фотографии</span>
          <p className="mb-3 text-sm font-semibold text-gray-500">Первое фото — главное. JPG, PNG, WEBP или GIF, до 10 штук.</p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {images.map((img, i) => (
              <div key={img.key} className={`relative rounded-2xl border-4 bg-card p-2 ${i === 0 ? "border-brand" : "border-transparent"}`}>
                <img src={img.preview} alt="" className="aspect-square w-full object-contain" />
                {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-extrabold text-white">ГЛАВНОЕ</span>}
                <div className="mt-2 flex justify-between gap-1">
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="rounded-full bg-white px-2.5 py-1 text-sm font-bold disabled:opacity-30" aria-label="Левее">←</button>
                  <button type="button" onClick={() => setImages((p) => p.filter((x) => x.key !== img.key))} className="rounded-full bg-white px-2.5 py-1 text-sm font-bold text-red-500">Убрать</button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === images.length - 1} className="rounded-full bg-white px-2.5 py-1 text-sm font-bold disabled:opacity-30" aria-label="Правее">→</button>
                </div>
              </div>
            ))}
            {images.length < 10 && (
              <button type="button" onClick={() => fileRef.current?.click()} className="grid aspect-square place-items-center rounded-2xl border-4 border-dashed border-brand-sky text-center font-extrabold text-brand transition hover:bg-brand-light">
                {busy ? "Обработка…" : "+ Загрузить фото"}
              </button>
            )}
          </div>
          <input ref={fileRef} name="files" type="file" accept="image/jpeg,image/png,image/webp,image/gif" multiple hidden onChange={(e) => addFiles(e.target.files)} />
        </div>
      </div>

      <div className="flex h-fit flex-col gap-5 rounded-3xl bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-32">
        <label className="block">
          <span className="mb-1.5 block font-extrabold">Категория</span>
          <select name="category_id" defaultValue={product?.category_id ?? ""} className="field">
            <option value="">Без категории</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <div className="flex flex-col gap-3">
          {[
            { n: "is_popular", l: "Популярный товар", d: product?.is_popular ?? false },
            { n: "is_new", l: "Новинка", d: product?.is_new ?? true },
            { n: "is_active", l: "Показывать на сайте", d: product?.is_active ?? true },
          ].map((c) => (
            <label key={c.n} className="flex cursor-pointer items-center gap-3 rounded-2xl bg-gray-50 px-4 py-3 font-bold">
              <input type="checkbox" name={c.n} defaultChecked={c.d} className="h-5 w-5 accent-brand" />
              {c.l}
            </label>
          ))}
        </div>
        {state.error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600">{state.error}</p>}
        <button disabled={pending || busy} className="btn-primary w-full !py-4">{pending ? "Сохраняем…" : product ? "Сохранить изменения" : "Добавить товар"}</button>
      </div>
    </form>
  );
}
