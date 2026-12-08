"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import type { Category, Product } from "@/lib/types";
import { ProductCard } from "./ProductCard";
import { CloseIcon, FilterIcon, SearchIcon, SortIcon, CheckIcon } from "./icons";

type Sort = "popular" | "price-asc" | "price-desc" | "new";
const SORTS: { value: Sort; label: string }[] = [
  { value: "popular", label: "По популярности" },
  { value: "price-asc", label: "Сначала дешевле" },
  { value: "price-desc", label: "Сначала дороже" },
  { value: "new", label: "Сначала новые" },
];

export function Catalog({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("popular");
  const [searchOpen, setSearchOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [onlySale, setOnlySale] = useState(false);
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyPopular, setOnlyPopular] = useState(false);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!sortOpen) return;
    const close = (e: MouseEvent) => {
      if (!sortRef.current?.contains(e.target as Node)) setSortOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [sortOpen]);

  // категории, в которых есть товары
  const visibleCategories = categories.filter((c) => products.some((p) => p.category_id === c.id));

  const activeFilters = [onlySale, onlyNew, onlyPopular, !!minPrice, !!maxPrice].filter(Boolean).length;

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const min = Number(minPrice) || 0;
    const max = Number(maxPrice) || Infinity;
    const res = products.filter((p) => {
      if (category !== "all" && p.category_id !== category) return false;
      if (q && !`${p.name} ${p.description}`.toLowerCase().includes(q)) return false;
      if (onlySale && !(p.old_price && p.old_price > p.price)) return false;
      if (onlyNew && !p.is_new) return false;
      if (onlyPopular && !p.is_popular) return false;
      return p.price >= min && p.price <= max;
    });
    return res.sort((a, b) => {
      switch (sort) {
        case "price-asc": return a.price - b.price;
        case "price-desc": return b.price - a.price;
        case "new": return b.created_at.localeCompare(a.created_at);
        default: return Number(b.is_popular) - Number(a.is_popular) || b.popularity - a.popularity;
      }
    });
  }, [products, category, query, sort, onlySale, onlyNew, onlyPopular, minPrice, maxPrice]);

  const resetAll = () => {
    setCategory("all"); setQuery(""); setOnlySale(false); setOnlyNew(false); setOnlyPopular(false); setMinPrice(""); setMaxPrice("");
  };

  const chip = (active: boolean, onClick: () => void, label: string) => (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 text-sm font-bold transition ${active ? "border-brand bg-brand text-white" : "border-gray-200 bg-white hover:border-brand"}`}
    >
      {active && <CheckIcon className="h-4 w-4" />}
      {label}
    </button>
  );

  return (
    <section id="catalog" className="mx-auto max-w-7xl scroll-mt-24 px-5 sm:px-8">
      {/* Категории */}
      <div className="flex flex-wrap gap-x-7 gap-y-3 sm:gap-x-10">
        {[{ id: "all", name: "Все" }, ...visibleCategories].map((c) => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`relative text-lg font-extrabold transition sm:text-xl ${category === c.id ? "text-brand" : "text-ink hover:text-brand"}`}
          >
            {c.name}
            <span className={`absolute -bottom-1.5 left-0 h-1 rounded-full bg-brand transition-all ${category === c.id ? "w-full" : "w-0"}`} />
          </button>
        ))}
      </div>

      {/* Панель: фильтры, сортировка, поиск */}
      <div className="mt-8 flex items-center gap-2">
        <button onClick={() => setFiltersOpen((v) => !v)} className="flex items-center gap-3 rounded-full py-2 pr-3 text-lg font-extrabold sm:text-xl" aria-expanded={filtersOpen}>
          <FilterIcon className="h-8 w-8" />
          Фильтры
          {activeFilters > 0 && <span className="grid h-6 min-w-6 place-items-center rounded-full bg-brand px-1.5 text-xs text-white">{activeFilters}</span>}
        </button>

        <div className="ml-auto flex items-center gap-1">
          <div ref={sortRef} className="relative">
            <button onClick={() => setSortOpen((v) => !v)} aria-label="Сортировка" className={`rounded-full p-2.5 transition hover:bg-gray-100 ${sort !== "popular" ? "text-brand" : ""}`}>
              <SortIcon className="h-7 w-7" />
            </button>
            {sortOpen && (
              <div className="absolute right-0 top-full z-20 mt-2 w-60 animate-pop overflow-hidden rounded-3xl border-2 border-brand bg-white p-2 shadow-card">
                {SORTS.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => { setSort(s.value); setSortOpen(false); }}
                    className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-bold transition hover:bg-brand-light ${sort === s.value ? "text-brand" : ""}`}
                  >
                    {s.label}
                    {sort === s.value && <CheckIcon className="h-5 w-5" />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button onClick={() => setSearchOpen((v) => !v)} aria-label="Поиск" className={`rounded-full p-2.5 transition hover:bg-gray-100 ${query ? "text-brand" : ""}`}>
            <SearchIcon className="h-7 w-7" />
          </button>
        </div>
      </div>

      {(searchOpen || query) && (
        <div className="relative mt-3 animate-pop">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найти товар…"
            className="field !rounded-full !pl-12 !pr-12"
            type="search"
          />
          {query && (
            <button onClick={() => setQuery("")} aria-label="Очистить" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-gray-500 hover:bg-gray-100">
              <CloseIcon className="h-5 w-5" />
            </button>
          )}
        </div>
      )}

      {filtersOpen && (
        <div className="mt-3 animate-pop rounded-[2rem] border-2 border-brand-light bg-white p-5 shadow-card">
          <p className="mb-3 font-extrabold">Показать</p>
          <div className="flex flex-wrap gap-2">
            {chip(onlySale, () => setOnlySale((v) => !v), "Со скидкой")}
            {chip(onlyNew, () => setOnlyNew((v) => !v), "Новинки")}
            {chip(onlyPopular, () => setOnlyPopular((v) => !v), "Популярные")}
          </div>
          <p className="mb-3 mt-5 font-extrabold">Цена, ₽</p>
          <div className="flex items-center gap-3">
            <input inputMode="numeric" value={minPrice} onChange={(e) => setMinPrice(e.target.value.replace(/\D/g, ""))} placeholder="от" className="field" />
            <span className="font-bold text-gray-400">—</span>
            <input inputMode="numeric" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value.replace(/\D/g, ""))} placeholder="до" className="field" />
          </div>
          <div className="mt-5 flex gap-2">
            <button onClick={() => setFiltersOpen(false)} className="btn-primary flex-1">Показать {list.length}</button>
            <button onClick={() => { setOnlySale(false); setOnlyNew(false); setOnlyPopular(false); setMinPrice(""); setMaxPrice(""); }} className="btn-outline">Сбросить</button>
          </div>
        </div>
      )}

      {/* Сетка товаров: 2 колонки на телефоне, дальше — автоматически по ширине */}
      {list.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 md:grid-cols-[repeat(auto-fill,minmax(230px,1fr))]">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-[2rem] bg-card p-10 text-center">
          <p className="text-xl font-extrabold">Ничего не нашлось</p>
          <p className="mt-2 font-medium text-gray-500">Попробуйте изменить запрос или сбросить фильтры.</p>
          <button onClick={resetAll} className="btn-primary mt-5">Сбросить всё</button>
        </div>
      )}
    </section>
  );
}
