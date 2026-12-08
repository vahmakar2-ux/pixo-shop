"use client";

export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-3xl font-black">Что-то пошло не так</h1>
      <p className="mt-2 font-medium text-gray-500">Ошибка при работе с базой. Проверьте ключи Supabase в настройках и то, что выполнен файл supabase/schema.sql.</p>
      <button onClick={reset} className="btn-primary mt-8">Попробовать снова</button>
    </div>
  );
}
