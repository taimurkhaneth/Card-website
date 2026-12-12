export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 40" className={className} aria-hidden>
      <path d="M3 38 V17 C3 9 9 5 16 2 C23 5 29 9 29 17 V38 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <g transform="translate(16 22)" fill="#C8A04A">
        <rect x="-4.5" y="-4.5" width="9" height="9" />
        <rect x="-4.5" y="-4.5" width="9" height="9" transform="rotate(45)" />
      </g>
    </svg>
  );
}

export function Logo({ name, light = false }: { name: string; light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${light ? "text-paper" : "text-kohl"}`}>
      <LogoMark className="h-8 w-7 text-anaar" />
      <span className="font-display text-[26px] leading-none translate-y-[3px]">{name}</span>
    </span>
  );
}
