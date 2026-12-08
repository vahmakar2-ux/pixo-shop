import { formatPrice } from "@/lib/format";

export function Price({ price, old, size = "md" }: { price: number; old: number | null; size?: "md" | "lg" }) {
  const big = size === "lg";
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={`font-extrabold text-ink ${big ? "text-3xl sm:text-4xl" : "text-base sm:text-lg"}`}>{formatPrice(price)}</span>
      {old && old > price && (
        <span className={`font-bold text-gray-400 line-through decoration-2 ${big ? "text-xl" : "text-sm sm:text-base"}`}>{formatPrice(old)}</span>
      )}
    </div>
  );
}
