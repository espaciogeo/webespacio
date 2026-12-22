// Sello "12 años compartiendo y multiplicando" (home: Manifiesto).
export function Sello({ className = '' }: { className?: string }) {
  return <img src="/img/sello-12-anios.webp" alt="12 años compartiendo y multiplicando" loading="lazy" decoding="async" className={`h-auto ${className}`} />;
}
