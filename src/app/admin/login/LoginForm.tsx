"use client";

import { useActionState } from "react";
import { loginAction, type FormState } from "../actions";

export function LoginForm({ disabled }: { disabled: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(loginAction, {});
  return (
    <form action={action} className="mt-6 flex flex-col gap-4">
      <label className="block">
        <span className="mb-1.5 block font-extrabold">Пароль</span>
        <input name="password" type="password" autoComplete="current-password" required className="field" disabled={disabled} autoFocus />
      </label>
      {state.error && <p className="rounded-2xl bg-red-50 px-4 py-2.5 text-sm font-bold text-red-600">{state.error}</p>}
      <button className="btn-primary w-full !py-4" disabled={pending || disabled}>{pending ? "Проверяем…" : "Войти"}</button>
    </form>
  );
}
