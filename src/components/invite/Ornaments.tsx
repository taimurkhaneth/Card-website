/* Hand-drawn SVG ornaments used by the invitation layouts. All colours come from CSS variables. */
import type { CSSProperties } from "react";

export function Star8({ size = 18, style }: { size?: number; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={style} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="5" y="5" width="14" height="14" />
        <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function StarDivider() {
  return (
    <div className="orn-divider" aria-hidden>
      <span className="orn-line" />
      <Star8 size={16} />
      <span className="orn-line" />
    </div>
  );
}

/** Pointed Mughal arch. Used as the frame for the mehrab cover and as event panels. */
export function ArchFrame({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 420" preserveAspectRatio="none" aria-hidden>
      <path d="M8 412 V170 C8 92 80 46 150 8 C220 46 292 92 292 170 V412 Z" fill="none" stroke="currentColor" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
      <path d="M20 400 V174 C20 104 86 62 150 24 C214 62 280 104 280 174 V400 Z" fill="none" stroke="currentColor" strokeWidth="0.8" opacity=".7" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Interlaced star lattice, the "jaali" used on the mehrab doors. */
export function JaaliPattern({ id }: { id: string }) {
  return (
    <svg width="100%" height="100%" aria-hidden style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id={id} width="44" height="44" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1" opacity=".55">
            <rect x="11" y="11" width="22" height="22" />
            <rect x="11" y="11" width="22" height="22" transform="rotate(45 22 22)" />
            <path d="M0 22 H11 M33 22 H44 M22 0 V11 M22 33 V44" />
            <circle cx="22" cy="22" r="3" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Gold filigree corner for the curtain / royal layout. Rotate with CSS for each corner. */
export function Filigree({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M4 116 V40 C4 18 18 4 40 4 H116" />
        <path d="M12 116 V46 C12 26 26 12 46 12 H116" opacity=".6" />
        <path d="M24 24 C40 24 52 36 52 52 C52 62 44 68 36 66 C28 64 28 54 34 52" />
        <path d="M24 24 C24 40 36 52 52 52" opacity=".7" />
        <path d="M60 12 C66 22 76 26 88 22" />
        <path d="M12 60 C22 66 26 76 22 88" />
        <circle cx="24" cy="24" r="4" fill="currentColor" />
        <circle cx="92" cy="20" r="2.2" fill="currentColor" />
        <circle cx="20" cy="92" r="2.2" fill="currentColor" />
      </g>
    </svg>
  );
}

export function Flourish({ width = 180 }: { width?: number }) {
  return (
    <svg width={width} height={width * 0.14} viewBox="0 0 200 28" aria-hidden className="orn-flourish">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M100 14 C88 2 70 2 64 12 C60 20 70 24 74 18" />
        <path d="M100 14 C112 2 130 2 136 12 C140 20 130 24 126 18" />
        <path d="M60 14 H4 M140 14 H196" opacity=".6" />
        <path d="M100 6 L106 14 L100 22 L94 14 Z" fill="currentColor" />
      </g>
    </svg>
  );
}

/** Painted rose cluster with leaves for the floral layout. */
export function RoseCluster({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 220 200" aria-hidden style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <g>
        <path d="M30 150 C60 120 90 110 130 118 C100 128 70 140 30 150 Z" fill="var(--accent2)" opacity=".85" />
        <path d="M60 60 C70 30 100 20 120 28 C104 40 84 52 60 60 Z" fill="var(--accent2)" opacity=".75" />
        <path d="M150 160 C170 140 196 136 214 146 C196 154 176 160 150 160 Z" fill="var(--accent2)" opacity=".7" />
        <path d="M18 92 C24 70 44 58 62 62 C50 76 36 86 18 92 Z" fill="var(--accent2)" opacity=".6" />
      </g>
      {[
        { cx: 92, cy: 92, r: 44 },
        { cx: 150, cy: 118, r: 30 },
        { cx: 52, cy: 128, r: 24 },
      ].map((f, i) => (
        <g key={i} transform={`translate(${f.cx} ${f.cy})`}>
          <circle r={f.r} fill="var(--accent)" opacity=".92" />
          <path d={`M${-f.r * 0.7} ${-f.r * 0.1} C${-f.r * 0.5} ${-f.r * 0.8} ${f.r * 0.6} ${-f.r * 0.8} ${f.r * 0.72} 0`} fill="none" stroke="var(--surface)" strokeOpacity=".55" strokeWidth={f.r * 0.07} strokeLinecap="round" />
          <path d={`M${-f.r * 0.55} ${f.r * 0.2} C${-f.r * 0.3} ${-f.r * 0.45} ${f.r * 0.35} ${-f.r * 0.45} ${f.r * 0.5} ${f.r * 0.15}`} fill="none" stroke="var(--surface)" strokeOpacity=".45" strokeWidth={f.r * 0.06} strokeLinecap="round" />
          <path d={`M${-f.r * 0.32} ${f.r * 0.1} C${-f.r * 0.1} ${-f.r * 0.25} ${f.r * 0.2} ${-f.r * 0.2} ${f.r * 0.25} ${f.r * 0.12}`} fill="none" stroke="var(--surface)" strokeOpacity=".5" strokeWidth={f.r * 0.05} strokeLinecap="round" />
          <circle r={f.r * 0.12} fill="var(--surface)" opacity=".35" />
          <path d={`M${-f.r * 0.85} ${f.r * 0.35} C${-f.r * 0.4} ${f.r * 0.95} ${f.r * 0.45} ${f.r * 0.95} ${f.r * 0.88} ${f.r * 0.32}`} fill="none" stroke="var(--ink)" strokeOpacity=".12" strokeWidth={f.r * 0.05} />
        </g>
      ))}
      <g fill="var(--gold)" opacity=".8">
        <circle cx="186" cy="92" r="4" /><circle cx="196" cy="104" r="3" /><circle cx="22" cy="176" r="3.5" /><circle cx="118" cy="168" r="3" />
      </g>
    </svg>
  );
}

export function LeafSprig({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 30" aria-hidden>
      <path d="M6 15 H154" stroke="var(--accent2)" strokeWidth="1.2" />
      {[24, 48, 72, 96, 120].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 15 C${x + 6} 4 ${x + 16} 2 ${x + 20} 4 C${x + 16} 12 ${x + 8} 15 ${x} 15 Z`} fill="var(--accent2)" opacity={0.6 + (i % 2) * 0.25} />
          <path d={`M${x + 8} 15 C${x + 14} 26 ${x + 24} 28 ${x + 28} 26 C${x + 24} 18 ${x + 16} 15 ${x + 8} 15 Z`} fill="var(--accent2)" opacity={0.45 + (i % 2) * 0.25} />
        </g>
      ))}
      <circle cx="80" cy="15" r="4" fill="var(--accent)" />
    </svg>
  );
}

/** A single marigold (genda phool). */
export function Marigold({ size = 40, tone = "var(--accent)" }: { size?: number; tone?: string }) {
  const petals = Array.from({ length: 14 });
  return (
    <svg width={size} height={size} viewBox="-20 -20 40 40" aria-hidden>
      {petals.map((_, i) => (
        <ellipse key={i} rx="5.5" ry="9" cy="-9" fill={tone} transform={`rotate(${(360 / petals.length) * i})`} opacity=".95" />
      ))}
      {petals.map((_, i) => (
        <ellipse key={`b${i}`} rx="4" ry="6.5" cy="-5.5" fill={tone} transform={`rotate(${(360 / petals.length) * i + 12})`} style={{ filter: "brightness(1.12)" }} />
      ))}
      <circle r="4.5" fill="#B5620C" opacity=".55" />
    </svg>
  );
}

/** A hanging string of marigolds alternating with small pink buds. */
export function Garland({ count = 9, size = 26 }: { count?: number; size?: number }) {
  return (
    <div className="garland" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="garland-item" style={{ width: size, height: size }}>
          <Marigold size={size} tone={i % 3 === 2 ? "var(--accent2)" : "var(--accent)"} />
        </div>
      ))}
    </div>
  );
}

/** Triangular toran / bunting for the top of the mehndi cover. */
export function Bunting() {
  const colors = ["var(--accent)", "var(--accent2)", "var(--gold)"];
  return (
    <svg className="bunting" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden>
      <path d="M0 6 Q200 34 400 6" fill="none" stroke="var(--ink)" strokeOpacity=".4" strokeWidth="1" />
      {Array.from({ length: 13 }).map((_, i) => {
        const x = 10 + i * 30;
        const t = x / 400;
        const y = 6 + 28 * 4 * t * (1 - t) * 0.9;
        return <path key={i} d={`M${x - 10} ${y} L${x + 10} ${y + 1} L${x} ${y + 24} Z`} fill={colors[i % 3]} />;
      })}
    </svg>
  );
}

export function Balloon({ color, className, style }: { color: string; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 60 130" aria-hidden>
      <path d="M30 78 C30 92 22 98 30 110 C38 122 26 126 30 130" fill="none" stroke="var(--muted)" strokeWidth="1" />
      <ellipse cx="30" cy="36" rx="26" ry="32" fill={color} />
      <path d="M26 68 L34 68 L30 76 Z" fill={color} />
      <ellipse cx="20" cy="24" rx="6" ry="10" fill="#fff" opacity=".35" transform="rotate(-20 20 24)" />
    </svg>
  );
}

export function Seal({ initials }: { initials: string }) {
  return (
    <svg viewBox="0 0 120 120" className="seal" aria-hidden>
      <defs>
        <radialGradient id="sealg" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="var(--accent)" style={{ filter: "brightness(1.2)" }} />
          <stop offset="1" stopColor="var(--accent)" />
        </radialGradient>
      </defs>
      <path d="M60 4 C74 6 80 2 90 10 C100 18 110 20 112 34 C114 46 120 52 114 66 C110 78 114 88 104 98 C94 108 86 112 72 114 C60 118 50 118 38 112 C24 108 16 102 10 90 C4 78 2 68 6 54 C8 40 6 30 16 20 C26 10 42 2 60 4 Z" fill="url(#sealg)" />
      <circle cx="60" cy="60" r="38" fill="none" stroke="#000" strokeOpacity=".18" strokeWidth="3" />
      <circle cx="60" cy="60" r="34" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="1" />
      <text x="60" y="70" textAnchor="middle" fontSize="30" fill="#fff" fillOpacity=".9" style={{ fontFamily: "var(--f-script)" }}>{initials}</text>
    </svg>
  );
}
