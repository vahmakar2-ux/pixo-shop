export function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-brand px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wide text-white shadow-md sm:px-5 sm:py-2.5 sm:text-sm ${className}`}>
      {children}
    </span>
  );
}
