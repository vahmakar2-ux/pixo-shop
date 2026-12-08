"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./AddToCartButton";
import { MinusIcon, PlusIcon } from "./icons";

export function QtyStepper({ value, onChange, small = false }: { value: number; onChange: (v: number) => void; small?: boolean }) {
  const s = small ? "h-9 w-9" : "h-12 w-12";
  return (
    <div className="inline-flex items-center rounded-full border-2 border-gray-200 bg-white p-1">
      <button type="button" onClick={() => onChange(value - 1)} aria-label="Меньше" className={`grid ${s} place-items-center rounded-full transition hover:bg-gray-100`}>
        <MinusIcon className="h-5 w-5" />
      </button>
      <span className={`min-w-8 text-center font-extrabold ${small ? "text-base" : "text-lg"}`}>{value}</span>
      <button type="button" onClick={() => onChange(value + 1)} aria-label="Больше" className={`grid ${s} place-items-center rounded-full transition hover:bg-gray-100`}>
        <PlusIcon className="h-5 w-5" />
      </button>
    </div>
  );
}

export function BuyBox({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const router = useRouter();
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="self-start sm:self-auto">
        <QtyStepper value={qty} onChange={(v) => setQty(Math.max(1, Math.min(99, v)))} />
      </div>
      <AddToCartButton product={product} qty={qty} label="Добавить в корзину" className="flex-1 !py-4 text-lg" />
      <button
        type="button"
        onClick={() => {
          add({ productId: product.id, slug: product.slug, name: product.name, price: product.price, image: product.images[0] ?? null }, qty);
          router.push("/cart");
        }}
        className="btn-outline !py-4 text-lg"
      >
        Купить сейчас
      </button>
    </div>
  );
}
