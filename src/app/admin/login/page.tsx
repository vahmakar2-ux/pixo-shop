import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { authMode, isAdmin } from "@/lib/auth";
import { shop } from "@/lib/config";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Вход в админ-панель", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  const mode = authMode();
  return (
    <div className="grid min-h-dvh place-items-center bg-brand px-5 py-10">
      <div className="w-full max-w-sm rounded-[2.5rem] bg-white p-8 shadow-2xl">
        <p className="text-center text-3xl font-black text-brand">{shop.name}</p>
        <h1 className="mt-1 text-center text-lg font-extrabold text-gray-500">Админ-панель</h1>
        {mode === "demo" && (
          <p className="mt-5 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
            Демо-режим: пароль <b>demo12345</b>. Задайте свой пароль в настройках перед запуском магазина.
          </p>
        )}
        {mode === "misconfigured" && (
          <p className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
            Вход отключён: не заданы ADMIN_PASSWORD_HASH и ADMIN_SESSION_SECRET (не короче 32 символов). Смотрите инструкцию в README.
          </p>
        )}
        <LoginForm disabled={mode === "misconfigured"} />
      </div>
    </div>
  );
}
