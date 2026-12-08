/* eslint-disable @next/next/no-img-element -- фото могут быть из Supabase Storage или data URL */
export function ProductImage({ src, alt, className = "" }: { src?: string | null; alt: string; className?: string }) {
  if (!src) {
    return (
      <div className={`grid place-items-center text-sm font-bold text-gray-400 ${className}`}>
        Нет фото
      </div>
    );
  }
  return <img src={src} alt={alt} loading="lazy" decoding="async" className={`object-contain ${className}`} />;
}
