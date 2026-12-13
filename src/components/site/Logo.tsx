/* eslint-disable @next/next/no-img-element */
/** Noor-e-Rasm wordmark: the sage and gold monogram with the name in English and Urdu. */
export function LogoMark({ className = "h-9 w-auto", light = false, gold = false }: { className?: string; gold?: boolean; light?: boolean }) {
  return <img src={light || gold ? "/home/monogram.webp" : "/brand/mark-sage.webp"} alt="" className={className} />;
}

export function Logo({ name, light = false }: { name: string; light?: boolean; tagline?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap ${light ? "text-[#F8F5EF]" : "text-[#2F3B2C]"}`}>
      <LogoMark light={light} className="h-8 w-auto" />
      <span className="font-display text-[22px] leading-none">{name}</span>
      <span className="hidden sm:inline font-urdu text-[15px] leading-none text-[#9C7B45] translate-y-[3px]" lang="ur">نورِ رسم</span>
    </span>
  );
}

export function LogoFull({ className = "w-56 h-auto", gold = false }: { className?: string; light?: boolean; gold?: boolean }) {
  return <img src={gold ? "/home/logo-full.webp" : "/brand/logo-sage.webp"} alt="Noor-e-Rasm" className={className} />;
}
