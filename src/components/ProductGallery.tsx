"use client";

import { useState } from "react";
import { ProductImage } from "./ProductImage";

export function ProductGallery({ images, name, badge }: { images: string[]; name: string; badge?: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const list = images.length ? images : [""];
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-[2.5rem] border-[6px] border-brand bg-card p-6 shadow-card">
        <ProductImage key={active} src={list[active]} alt={name} className="h-full w-full animate-pop" />
        {badge && <div className="absolute right-4 top-4">{badge}</div>}
      </div>
      {list.length > 1 && (
        <div className="no-scrollbar mt-4 flex gap-3 overflow-x-auto pb-2">
          {list.map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Фото ${i + 1}`}
              className={`h-20 w-20 shrink-0 rounded-2xl border-4 bg-card p-1.5 transition ${i === active ? "border-brand" : "border-transparent hover:border-brand-sky"}`}
            >
              <ProductImage src={src} alt="" className="h-full w-full" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
