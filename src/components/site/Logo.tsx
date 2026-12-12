/* eslint-disable @next/next/no-img-element */

/** The NR monogram from the Noor-e-Rasm logo. `gold` is for dark backgrounds. */
export function LogoMark({ className = "", gold = false }: { className?: string; gold?: boolean }) {
  return <img src={gold ? "/brand/monogram-gold.webp" : "/brand/monogram.webp"} alt="" aria-hidden className={className} width={360} height={216} />;
}

/** Header lockup: monogram plus the business name set like the logo's wordmark. */
export function Logo({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 ${light ? "text-paper" : "text-kohl"}`}>
      <LogoMark gold={light} className="h-12 w-auto" />
      <span className="font-display font-semibold uppercase tracking-[0.2em] text-[18px] leading-none translate-y-[1px] whitespace-nowrap">{name}</span>
    </span>
  );
}

/** The full logo with its tagline, for large placements. */
export function LogoFull({ gold = false, className = "" }: { gold?: boolean; className?: string }) {
  return <img src={gold ? "/brand/logo-gold.webp" : "/brand/logo.webp"} alt="Noor-e-Rasm, digital wedding invitations" className={className} width={640} height={493} />;
}
