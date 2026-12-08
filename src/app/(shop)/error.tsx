"use client";

export default function ShopError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="text-3xl font-black">Что-то пошло не так</h1>
      <p className="mt-2 font-medium text-gray-500">Не удалось загрузить данные магазина. Попробуйте обновить страницу через минуту.</p>
      <button onClick={reset} className="btn-primary mt-8">Попробовать снова</button>
    </div>
  );
}
