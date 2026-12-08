"use client";

import { useActionState, useEffect, useRef } from "react";
import { createCategoryAction, type FormState } from "../../actions";

export function CreateCategoryForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createCategoryAction, {});
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.ok) ref.current?.reset();
  }, [state]);
  return (
    <form ref={ref} action={action} className="mt-6 rounded-3xl bg-white p-5 shadow-sm">
      <p className="mb-3 font-extrabold">Новая категория</p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input name="name" required placeholder="Например, Подарки" className="field" />
        <button disabled={pending} className="btn-primary shrink-0">{pending ? "Создаём…" : "Создать"}</button>
      </div>
      {state.error && <p className="mt-2 text-sm font-bold text-red-500">{state.error}</p>}
      {state.ok && state.message && <p className="mt-2 text-sm font-bold text-emerald-600">{state.message}</p>}
    </form>
  );
}
