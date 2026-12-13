/* Hand-built botanical artwork for the homepage, in the brand palette.
   plum #35213F · dusty lavender #80658C · bloom #C7B2CD · sage #71816B · champagne #E8D4A8 */

type P = { className?: string; style?: React.CSSProperties };
type Pt = [number, number];

const PLUM = "#35213F", DUSTY = "#80658C", BLOOM = "#C7B2CD", SAGE = "#71816B", CHAMP = "#E8D4A8";

/* quadratic bezier point and tangent angle */
function qb(p0: Pt, c: Pt, p1: Pt, t: number): { p: Pt; a: number } {
  const x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0];
  const y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1];
  const dx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
  const dy = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
  return { p: [x, y], a: (Math.atan2(dy, dx) * 180) / Math.PI };
}
const f = (n: number) => Math.round(n * 10) / 10;

/** An almond leaf pointing along +x, with a midrib. */
function Leaf({ at, angle, len, w, op = .55, line = false }: { at: Pt; angle: number; len: number; w: number; op?: number; line?: boolean }) {
  const d = `M0 0 C ${f(len * .3)} ${f(-w)}, ${f(len * .75)} ${f(-w * .8)}, ${f(len)} 0 C ${f(len * .75)} ${f(w * .8)}, ${f(len * .3)} ${f(w)}, 0 0Z`;
  return (
    <g transform={`translate(${f(at[0])} ${f(at[1])}) rotate(${f(angle)})`}>
      <path d={d} fill={line ? "none" : SAGE} fillOpacity={op} stroke={SAGE} strokeWidth=".9" strokeOpacity=".85" />
      <path d={`M1 0 Q ${f(len * .5)} ${f(-w * .12)} ${f(len * .92)} 0`} fill="none" stroke={SAGE} strokeWidth=".7" strokeOpacity=".9" />
    </g>
  );
}

/** A curved stem with leaves set alternately along it, tapering toward the tip. */
export function Branch({ from, ctrl, to, leaves = 9, size = 1, line = false }: { from: Pt; ctrl: Pt; to: Pt; leaves?: number; size?: number; line?: boolean }) {
  const items = Array.from({ length: leaves }, (_, i) => {
    const t = 0.12 + (i / leaves) * 0.86;
    const { p, a } = qb(from, ctrl, to, t);
    const side = i % 2 ? 1 : -1;
    const k = 1 - t * 0.55;
    return <Leaf key={i} at={p} angle={a + side * 48} len={30 * k * size} w={9 * k * size} op={.32 + (i % 3) * .14} line={line} />;
  });
  const tip = qb(from, ctrl, to, 1);
  return (
    <g>
      <path d={`M${f(from[0])} ${f(from[1])} Q ${f(ctrl[0])} ${f(ctrl[1])} ${f(to[0])} ${f(to[1])}`} fill="none" stroke={SAGE} strokeWidth={1.3 * size} strokeLinecap="round" />
      {items}
      <Leaf at={tip.p} angle={tip.a} len={20 * size} w={6 * size} op={.5} line={line} />
    </g>
  );
}

/** A lavender sprig. */
export function Lavender({ from, angle, len }: { from: Pt; angle: number; len: number }) {
  const n = 12;
  return (
    <g transform={`translate(${f(from[0])} ${f(from[1])}) rotate(${f(angle)})`}>
      <path d={`M0 0 Q ${f(len * .5)} ${f(-len * .04)} ${f(len)} 0`} fill="none" stroke={SAGE} strokeWidth="1.1" strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const t = .45 + (i / n) * .55; const x = len * t; const s = 4.2 * (1 - (i / n) * .55);
        return (
          <g key={i}>
            <ellipse cx={f(x)} cy={f(-s * .7)} rx={f(s)} ry={f(s * .55)} transform={`rotate(-35 ${f(x)} ${f(-s * .7)})`} fill={i % 2 ? DUSTY : "#9A80A5"} />
            <ellipse cx={f(x + s * .5)} cy={f(s * .7)} rx={f(s)} ry={f(s * .55)} transform={`rotate(35 ${f(x + s * .5)} ${f(s * .7)})`} fill={i % 2 ? "#9A80A5" : DUSTY} />
          </g>
        );
      })}
    </g>
  );
}

/** A garden rose from above: cupped petals in layers, darker toward the heart. */
export function Rose({ at, r, rot = 0, tone = 0 }: { at: Pt; r: number; rot?: number; tone?: 0 | 1 | 2 }) {
  const shades = [
    ["#EDE4F0", "#D8C8DE", "#BFA7C8", "#9F86AA"],
    ["#D3C1DA", BLOOM, "#A88EB2", DUSTY],
    ["#F7F1F4", "#EADFE8", "#D6C3D6", "#B49BB9"],
  ][tone];
  const layers = [
    { k: 1, n: 5, off: 0 }, { k: .78, n: 5, off: 36 }, { k: .56, n: 4, off: 10 }, { k: .36, n: 3, off: 60 },
  ];
  return (
    <g transform={`translate(${f(at[0])} ${f(at[1])}) rotate(${rot})`}>
      {layers.map((L, li) => Array.from({ length: L.n }, (_, i) => {
        const a = L.off + (360 / L.n) * i; const R = r * L.k;
        const d = `M ${f(-R * .62)} ${f(-R * .08)} C ${f(-R * .7)} ${f(-R * 1.02)}, ${f(R * .7)} ${f(-R * 1.02)}, ${f(R * .62)} ${f(-R * .08)} C ${f(R * .3)} ${f(-R * .3)}, ${f(-R * .3)} ${f(-R * .3)}, ${f(-R * .62)} ${f(-R * .08)}Z`;
        return <path key={`${li}-${i}`} d={d} transform={`rotate(${f(a)})`} fill={shades[li]} stroke={PLUM} strokeOpacity=".28" strokeWidth=".8" />;
      }))}
      <circle r={f(r * .2)} fill={shades[3]} />
      <path d={`M ${f(-r * .1)} 0 a ${f(r * .1)} ${f(r * .1)} 0 1 1 ${f(r * .14)} ${f(r * .06)} a ${f(r * .17)} ${f(r * .17)} 0 1 1 ${f(-r * .3)} ${f(-r * .1)}`} fill="none" stroke={PLUM} strokeOpacity=".45" strokeWidth=".9" strokeLinecap="round" />
    </g>
  );
}

/** A closed rosebud with its sepals, pointing along +x. */
function Bud({ at, angle, s = 1 }: { at: Pt; angle: number; s?: number }) {
  return (
    <g transform={`translate(${f(at[0])} ${f(at[1])}) rotate(${f(angle)}) scale(${s})`}>
      <path d="M0 0 C 8 -9, 20 -8, 24 0 C 20 8, 8 9, 0 0Z" fill="#A88EB2" stroke={PLUM} strokeOpacity=".3" strokeWidth=".8" />
      <path d="M0 0 C 6 -6, 12 -9, 16 -9 C 11 -5, 6 -2, 0 0ZM0 0 C 6 6, 12 9, 16 9 C 11 5, 6 2, 0 0Z" fill={SAGE} />
    </g>
  );
}

/** Fine champagne flourishes. */
function Gold({ paths, dots }: { paths: string[]; dots: Pt[] }) {
  return (
    <g fill="none" stroke={CHAMP} strokeWidth="1.1" strokeLinecap="round">
      {paths.map((d, i) => <path key={i} d={d} />)}
      {dots.map(([x, y], i) => <circle key={`d${i}`} cx={x} cy={y} r="1.9" fill={CHAMP} stroke="none" />)}
    </g>
  );
}

/** A spray entering from the top-left corner. Mirror with CSS for other corners. */
export function CornerBouquet({ className = "", style }: P) {
  return (
    <svg viewBox="0 0 360 320" className={className} style={style} aria-hidden>
      <Branch from={[10, 20]} ctrl={[150, 10]} to={[330, 70]} leaves={11} />
      <Branch from={[20, 10]} ctrl={[60, 150]} to={[70, 300]} leaves={10} />
      <Branch from={[30, 30]} ctrl={[170, 90]} to={[250, 210]} leaves={8} size={.9} line />
      <Lavender from={[40, 40]} angle={22} len={190} />
      <Lavender from={[34, 50]} angle={58} len={170} />
      <Lavender from={[44, 36]} angle={8} len={150} />
      <Bud at={[200, 52]} angle={-12} s={1.1} />
      <Bud at={[86, 200]} angle={75} />
      <Rose at={[70, 62]} r={48} rot={12} tone={1} />
      <Rose at={[142, 40]} r={30} rot={40} tone={2} />
      <Rose at={[44, 140]} r={30} rot={-10} tone={0} />
      <Gold paths={["M110 120 C 150 140, 190 130, 220 150", "M250 30 c 14 -10 30 0 24 12 c -5 8 -15 4 -12 -3", "M120 250 c 10 14 28 14 36 2"]} dots={[[230, 110], [180, 190], [300, 120], [128, 160]]} />
    </svg>
  );
}

/** A long trailing vine with small blooms, for hanging frames from. */
export function Vine({ className = "", style }: P) {
  const n = 28;
  return (
    <svg viewBox="0 0 1200 70" preserveAspectRatio="none" className={className} style={style} aria-hidden>
      <path d="M0 26 C 150 52, 300 4, 450 28 S 750 52, 900 24 S 1100 8, 1200 30" fill="none" stroke={SAGE} strokeWidth="1.3" />
      {Array.from({ length: n }, (_, i) => {
        const x = 18 + i * 43; const y = 27 + Math.sin(i * 1.1) * 11; const s = i % 2 ? 1 : -1;
        return <Leaf key={i} at={[x, y]} angle={s * 40 + (s > 0 ? 0 : 180) - 10} len={16} w={5} op={.35 + (i % 3) * .15} />;
      })}
      {[90, 310, 520, 760, 980, 1150].map((x, i) => <Rose key={i} at={[x, 27 + Math.sin(((x - 18) / 43) * 1.1) * 11]} r={8} rot={i * 30} tone={(i % 3) as 0 | 1 | 2} />)}
    </svg>
  );
}

/** A small divider: a champagne line with a rose and two leaves. */
export function Sprig({ className = "" }: P) {
  return (
    <svg viewBox="0 0 180 40" className={className} aria-hidden>
      <path d="M8 20 H70 M110 20 H172" stroke={CHAMP} strokeWidth="1" />
      <Leaf at={[78, 20]} angle={200} len={18} w={5} op={.5} />
      <Leaf at={[102, 20]} angle={-20} len={18} w={5} op={.5} />
      <Rose at={[90, 20]} r={10} tone={1} />
    </svg>
  );
}
