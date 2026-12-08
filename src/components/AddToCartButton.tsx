"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/types";
import { BagIcon, CheckIcon } from "./icons";

export function AddToCartButton({
  product,
  qty = 1,
  className = "",
  label = "В корзину",
}: {
  product: Pick<Product, "id" | "slug" | "name" | "price" | "images">;
  qty?: number;
  className?: string;
  label?: string;
}) {
  const { add } = useCart();
  const [done, setDone] = useState(false);

  return (
    <button
      type="button"
      onClick={() => {
        add({ productId: product.id, slug: product.slug, name: product.name, price: product.price, image: product.images[0] ?? null }, qty);
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
      className={`btn-primary ${className}`}
    >
      {done ? <CheckIcon className="h-5 w-5" /> : <BagIcon className="h-5 w-5" />}
      {done ? "Добавлено" : label}
    </button>
  );
}
