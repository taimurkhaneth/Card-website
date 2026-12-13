/* Hand-drawn SVG ornaments for the site: blossom sprigs, silk drape, line icons. */

type P = { className?: string; style?: React.CSSProperties };

/** Five-petal blossom used in the sprigs. */
function Blossom({ x, y, r, rot = 0, tone = 0 }: { x: number; y: number; r: number; rot?: number; tone?: number }) {
  const fills = ["#E8BFC5", "#F2D9D8", "#DDA3AE"];
  const petals = Array.from({ length: 5 }, (_, i) => i * 72 + rot);
  return (
    <g transform={`translate(${x} ${y})`}>
      {petals.map(a => (
        <ellipse key={a} cx={0} cy={-r * 0.62} rx={r * 0.42} ry={r * 0.62} fill={fills[tone % 3]} stroke="#C98C9A" strokeOpacity=".35" strokeWidth=".6" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.22} fill="#C49A62" />
      {petals.map(a => <circle key={`d${a}`} cx={0} cy={-r * 0.34} r={r * 0.06} fill="#A9783F" transform={`rotate(${a + 36})`} />)}
    </g>
  );
}

/** A cherry-blossom branch. Mirror it with CSS (scale-x-[-1]) for the other side. */
export function BlossomSprig({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 320 260" className={className} style={style} aria-hidden fill="none">
      <path d="M0 18 C70 30 110 60 150 104 S220 190 300 214" stroke="#8C6A55" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M96 58 C110 30 132 18 160 14" stroke="#8C6A55" strokeWidth="2" strokeLinecap="round" />
      <path d="M176 140 C200 128 222 104 236 78" stroke="#8C6A55" strokeWidth="2" strokeLinecap="round" />
      <path d="M60 34 C58 60 64 84 80 104" stroke="#8C6A55" strokeWidth="1.6" strokeLinecap="round" />
      {[
        [40, 26, 14, 10, 0], [92, 52, 17, 30, 1], [160, 14, 12, 0, 2], [132, 34, 10, 50, 0], [150, 104, 18, 12, 1],
        [80, 104, 13, 40, 2], [236, 78, 15, 22, 0], [214, 112, 11, 5, 1], [252, 196, 16, 44, 2], [300, 214, 12, 18, 0],
        [190, 160, 13, 60, 0], [112, 80, 8, 0, 2], [276, 170, 9, 20, 1],
      ].map(([x, y, r, rot, t], i) => <Blossom key={i} x={x} y={y} r={r} rot={rot} tone={t} />)}
      {[[66, 18], [124, 66], [200, 92], [230, 140], [178, 126], [286, 196]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.6" fill="#E8BFC5" stroke="#C98C9A" strokeOpacity=".4" strokeWidth=".6" />
      ))}
    </svg>
  );
}

/** Folded aubergine silk for the hero pedestal. */
export function Silk({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 600 260" className={className} style={style} aria-hidden preserveAspectRatio="none">
      <defs>
        <linearGradient id="silk-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8E4A6B" />
          <stop offset=".45" stopColor="#54263F" />
          <stop offset=".7" stopColor="#7A3E5C" />
          <stop offset="1" stopColor="#3F1B2F" />
        </linearGradient>
        <linearGradient id="silk-b" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 210 C120 150 200 200 300 150 S470 60 600 40 L600 260 L0 260Z" fill="url(#silk-a)" />
      <path d="M60 230 C170 170 250 215 340 170 S500 90 600 80 L600 110 C500 120 420 190 330 210 S160 220 60 250Z" fill="url(#silk-b)" />
      <path d="M180 260 C260 220 330 230 420 170 S540 110 600 120" stroke="#2E1424" strokeOpacity=".35" strokeWidth="2" fill="none" />
    </svg>
  );
}

/** A small champagne flourish placed either side of section titles. */
export function Flourish({ className = "", flip = false }: P & { flip?: boolean }) {
  return (
    <svg viewBox="0 0 90 14" className={className} style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden fill="none">
      <path d="M2 7 H62" stroke="#C49A62" strokeWidth="1" />
      <path d="M62 7 C68 1 74 1 78 7 C74 13 68 13 62 7Z" stroke="#C49A62" strokeWidth="1" />
      <circle cx="85" cy="7" r="2" fill="#C49A62" />
    </svg>
  );
}

export function SectionTitle({ children, light = false, as: Tag = "h2" }: { children: React.ReactNode; light?: boolean; as?: "h2" | "h3" }) {
  return (
    <div className="flex items-center justify-center gap-4">
      <Flourish className="w-14 sm:w-20 shrink-0" flip />
      <Tag className={`font-display text-[32px] sm:text-[42px] leading-tight text-center ${light ? "text-paper" : "text-kohl"}`}>{children}</Tag>
      <Flourish className="w-14 sm:w-20 shrink-0" />
    </div>
  );
}

/* ----------------------------- Line icons ----------------------------- */
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function OccasionIcon({ name, className = "w-7 h-7" }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    wedding: <><circle cx="9" cy="14" r="5.5" {...stroke} /><circle cx="15" cy="14" r="5.5" {...stroke} /><path d="M10.5 5.5 12 3.5 13.5 5.5 12 7.5Z" {...stroke} /></>,
    birthday: <><path d="M4 20h16M5 20v-6h14v6M7 14v-3h10v3" {...stroke} /><path d="M9 11V8.5M12 11V8.5M15 11V8.5M9 6.5c-.6-.8 0-1.6 0-2.3.8.6 1 1.6 0 2.3ZM12 6.5c-.6-.8 0-1.6 0-2.3.8.6 1 1.6 0 2.3ZM15 6.5c-.6-.8 0-1.6 0-2.3.8.6 1 1.6 0 2.3Z" {...stroke} /></>,
    eid: <><path d="M15.5 4.5a8 8 0 1 0 4 12.8A6.5 6.5 0 1 1 15.5 4.5Z" {...stroke} /><path d="M18 7.5l.6 1.4 1.4.6-1.4.6-.6 1.4-.6-1.4-1.4-.6 1.4-.6Z" {...stroke} /></>,
    milad: <><path d="M12 2.5v2M9 6.5h6l1.5 3v6.5l-2 3.5h-5l-2-3.5V9.5Z" {...stroke} /><path d="M7.5 9.5h9M10 20h4M12 11.5c-1 1.2-1 2.8 0 4 1-1.2 1-2.8 0-4Z" {...stroke} /></>,
    bridal: <><circle cx="12" cy="10" r="2.2" {...stroke} /><path d="M12 7.8c-1-2.8 2.5-4 3-1.5 2.5-.3 3 3 .6 3.7 1.6 2-.9 4.4-2.6 2.6M12 7.8c1-2.8-2.5-4-3-1.5-2.5-.3-3 3-.6 3.7-1.6 2 .9 4.4 2.6 2.6M12 12.2V21M12 17c-2 0-3.5-1-4-2.5M12 18.5c2 0 3.5-1 4-2.5" {...stroke} /></>,
    bachelor: <><path d="M4 9.5h16l-1.5 9h-13Z" {...stroke} /><path d="M7 9.5 9 4.5M17 9.5 15 4.5M4 13h16" {...stroke} /></>,
    aqiqah: <><path d="M5 20V11a7 7 0 0 1 14 0v9" {...stroke} /><path d="M3.5 20h17M12 4V2.5M9 20v-5a3 3 0 0 1 6 0v5" {...stroke} /></>,
    baby: <><circle cx="12" cy="8" r="4.5" {...stroke} /><path d="M12 12.5v7.5M9 20h6M8.5 5.5 6.5 4M15.5 5.5 17.5 4" {...stroke} /></>,
    anniversary: <path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z" {...stroke} />,
    corporate: <><rect x="3.5" y="7.5" width="17" height="12" rx="2" {...stroke} /><path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3.5 12.5h17" {...stroke} /></>,
    celebration: <><path d="M4 20 9.5 8.5l6 6Z" {...stroke} /><path d="M14 4.5v2M18.5 6.5 17 8M19.5 11h-2M13 9.5c1.5-1.5 1.5-3 1-4.5M15 11.5c1.5-.6 3-.4 4 .5" {...stroke} /></>,
  };
  return <svg viewBox="0 0 24 24" className={className} aria-hidden>{paths[name] ?? paths.celebration}</svg>;
}

export function StepIcon({ name, className = "w-8 h-8" }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    browse: <><rect x="4" y="4" width="16" height="16" rx="2.5" {...stroke} /><path d="M4 9h16M9 9v11M12 13h5M12 16h3" {...stroke} /></>,
    personalise: <><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" {...stroke} /><circle cx="15" cy="7" r="2" {...stroke} /><circle cx="9" cy="12" r="2" {...stroke} /><circle cx="17" cy="17" r="2" {...stroke} /></>,
    preview: <><circle cx="12" cy="12" r="8.5" {...stroke} /><path d="M10 8.5v7l5.5-3.5Z" {...stroke} /></>,
    activate: <><rect x="4.5" y="10.5" width="15" height="10" rx="2" {...stroke} /><path d="M8 10.5V7.5a4 4 0 0 1 7.7-1.5M12 14.5v2.5" {...stroke} /></>,
    share: <><path d="M5 19.5 6.2 16A7.8 7.8 0 1 1 9 18.6Z" {...stroke} /><path d="M9.3 9.2c.2-.6.6-.7 1-.7l.6 1.4-.6.8c.5 1 1.3 1.8 2.3 2.3l.8-.6 1.4.6c0 .4-.1.8-.7 1-1.8.7-5.5-3-4.8-4.8Z" {...stroke} /></>,
    instant: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6Z" {...stroke} />,
    palette: <><path d="M12 3.5a8.5 8.5 0 0 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.4-1.3-1.6-1.3-2.8 0-1 .8-1.7 1.8-1.7h2.2a4 4 0 0 0 4-4c0-3.8-3.8-6.8-8.5-6.8Z" {...stroke} /><circle cx="8" cy="11" r="1" fill="currentColor" /><circle cx="10.5" cy="7.5" r="1" fill="currentColor" /><circle cx="15" cy="7.5" r="1" fill="currentColor" /></>,
  };
  return <svg viewBox="0 0 24 24" className={className} aria-hidden>{paths[name]}</svg>;
}
