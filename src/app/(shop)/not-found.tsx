import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-24 text-center">
      <p className="text-7xl font-black text-brand">404</p>
      <h1 className="mt-4 text-3xl font-black">Страница не найдена</h1>
      <p className="mt-2 font-medium text-gray-500">Возможно, товар был снят с продажи.</p>
      <Link href="/" className="btn-primary mt-8">На главную</Link>
    </div>
  );
}
