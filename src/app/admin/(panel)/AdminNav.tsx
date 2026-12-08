"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "Обзор" },
  { href: "/admin/orders", label: "Заказы" },
  { href: "/admin/products", label: "Товары" },
  { href: "/admin/categories", label: "Категории" },
];

export function AdminNav() {
  const path = usePathname();
  return (
    <nav className="no-scrollbar mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 pb-2 sm:px-5">
      {items.map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} className={`shrink-0 rounded-full px-4 py-2 font-bold transition ${active ? "bg-white text-brand" : "text-white/85 hover:bg-white/15"}`}>
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
