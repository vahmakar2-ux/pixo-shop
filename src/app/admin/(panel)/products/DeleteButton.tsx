"use client";

import { useState, useTransition } from "react";
import { deleteProductAction } from "../../actions";

export function DeleteButton({ id }: { id: string }) {
  const [confirm, setConfirm] = useState(false);
  const [pending, start] = useTransition();
  if (!confirm) {
    return <button onClick={() => setConfirm(true)} className="btn !px-4 !py-2 text-sm text-red-500 hover:bg-red-50">Удалить</button>;
  }
  return (
    <div className="flex gap-1">
      <button
        disabled={pending}
        onClick={() => {
          const fd = new FormData();
          fd.set("id", id);
          start(() => deleteProductAction(fd));
        }}
        className="btn bg-red-500 !px-4 !py-2 text-sm text-white hover:bg-red-600"
      >
        {pending ? "Удаляем…" : "Точно удалить"}
      </button>
      <button onClick={() => setConfirm(false)} className="btn !px-3 !py-2 text-sm text-gray-500 hover:bg-gray-100">Отмена</button>
    </div>
  );
}
