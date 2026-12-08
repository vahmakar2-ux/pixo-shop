import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { shop } from "@/lib/config";
import { isSupabaseConfigured } from "@/lib/env";
import { logoutAction } from "../actions";
import { AdminNav } from "./AdminNav";

export const metadata: Metadata = { title: "Админ-панель", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="min-h-dvh bg-gray-50">
      <header className="sticky top-0 z-30 bg-brand text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6">
          <Link href="/admin" className="text-xl font-black sm:text-2xl">{shop.name} <span className="font-bold text-white/70">· админ</span></Link>
          <div className="ml-auto flex items-center gap-1 sm:gap-2">
            <Link href="/" target="_blank" className="rounded-full px-3 py-2 text-sm font-bold hover:bg-white/15">На сайт ↗</Link>
            <form action={logoutAction}>
              <button className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold hover:bg-white/25">Выйти</button>
            </form>
          </div>
        </div>
        <AdminNav />
      </header>
      {!isSupabaseConfigured && (
        <div className="bg-amber-100 px-4 py-2.5 text-center text-sm font-semibold text-amber-900">
          Демо-режим: база данных не подключена, изменения хранятся в памяти сервера и пропадут после перезапуска.
        </div>
      )}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </div>
  );
}
