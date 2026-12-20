"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import { demoData } from "@/lib/demo";
import { occasionForTemplate } from "@/lib/occasions";
import { phShow } from "@/lib/ph";
import { money } from "@/lib/format";
import { FORMATS, type Format, type TemplateRow } from "@/lib/types";

type Occ = "all" | "wedding" | "islamic" | "birthday" | "baby" | "anniversary" | "corporate";
const OCC: { id: Occ; label: string; img: string }[] = [
  { id: "all", label: "All occasions", img: "/designs/show/royal-mughal.webp" },
  { id: "wedding", label: "Weddings", img: "/designs/show/lily-arch.webp" },
  { id: "islamic", label: "Islamic", img: "/designs/show/olive-blessing.webp" },
  { id: "birthday", label: "Birthdays", img: "/designs/show/petal-cake.webp" },
  { id: "baby", label: "Baby & family", img: "/designs/show/little-lilac-bear.webp" },
  { id: "anniversary", label: "Anniversaries", img: "/designs/show/golden-bands.webp" },
  { id: "corporate", label: "Corporate", img: "/designs/show/sealed-with-grace.webp" },
];
type Tab = Format | "website" | "sample";
const TABS: { id: Tab; label: string; blurb: string }[] = [
  ...FORMATS,
  { id: "website", label: "Custom website", blurb: "A website for any occasion, made for you" },
  { id: "sample", label: "Sample website", blurb: "Weddings and birthdays to explore" },
];
const SITE_FEATURES: [string, string][] = [
  ["A link for every family", "Each invitation opens with the family's own name, for example “Rehman family, you are invited”."],
  ["Seats per family", "You decide how many people each invitation is for, so the headcount stays in your hands."],
  ["A guest list for each event", "Mehndi, Nikah, Baraat and Walima: every family sees only the events they are invited to."],
  ["Replies for every event", "Guests tell you who is coming to each event in one tap."],
  ["Venues and directions", "Google Maps, timings, dress code and parking notes for every venue."],
  ["Your guest list dashboard", "See who is coming to which event, and send links and reminders on WhatsApp."],
  ["Your story", "An optional section for how you met, the proposal and the families coming together."],
  ["English and Urdu", "Guests can read the whole website in either language."],
  ["Countdown, music and duas", "A countdown to the day, your chosen song, and wishes from your guests."],
];
const SITE_STEPS = ["Tell us about your occasion, your theme and your colours", "We design and build your website", "You send each family their own link", "You follow the replies in your dashboard"];
const SAMPLES = [
  { slug: "zavian-inaya", name: "Zavian & Inaya", img: "/sites/zavian-inaya/closed.webp",
    line: "Truck Art Shaadi. Guests tap to drop open a painted truck's dala, follow the shaadi route stop by stop, and hop on a rickshaw to reply.",
    families: [["zavian-inaya-01", "Dar family", "All six stops, 4 seats"], ["zavian-inaya-10", "Rashid family", "Four stops, 2 seats"]] },
  { slug: "shahveer-eshal", name: "Shahveer & Eshal", img: "/sites/shahveer-eshal/folded.webp",
    line: "The City Map. A folded map opens onto the city, the map flies from venue to venue as guests scroll, and a guest pass opens the reply.",
    families: [["shahveer-eshal-01", "Nizami family", "All six stops, 4 seats"], ["shahveer-eshal-10", "Saeed family", "Four stops, 2 seats"]] },
  { slug: "faris-noor", name: "Faris & Noor", img: "/sites/faris-noor/garden.webp",
    line: "Shalimar Bagh. Guests tap to start the fountains, walk down the Mughal garden terrace by terrace, and float a diya across the night pool to reply.",
    families: [["faris-noor-01", "Amin family", "Five celebrations, 3 seats"], ["faris-noor-04", "Mir family", "Five celebrations, 4 seats"]] },
  { slug: "haider-sana", name: "Haider & Sana", img: "/sites/haider-sana/embroidered.webp",
    line: "Phulkari. Guests run a finger over plain khaddar and the embroidery appears, each celebration is a stitched patch, and they tap the tasselled cord to reply.",
    families: [["haider-sana-01", "Amin family", "Four celebrations, 3 seats"], ["haider-sana-04", "Mir family", "Five celebrations, 4 seats"]] },
  { slug: "saad-mahira", name: "Saad & Mahira", img: "/sites/saad-mahira/room.webp",
    line: "Radio Pakistan. Guests turn the dial of an old valve radio, each celebration is a programme on a cassette, and they go on air to send their dedication.",
    families: [["saad-mahira-01", "Amin family", "Four celebrations, 4 seats"], ["saad-mahira-04", "Mir family", "Four celebrations, 3 seats"]] },
  { slug: "shayan-alizeh", name: "Shayan & Alizeh", img: "/sites/shayan-alizeh/hall-lit.webp",
    line: "Sheesh Mahal. Guests light one candle and a thousand mirrors sparkle, each celebration glints in a mirror panel, and they set their own mirror in the wall to reply.",
    families: [["shayan-alizeh-01", "Amin family", "Four celebrations, 4 seats"], ["shayan-alizeh-04", "Mir family", "Four celebrations, 4 seats"]] },
  { slug: "usman-hira", name: "Usman & Hira", img: "/sites/usman-hira/open.webp",
    line: "Family Album. Guests unlock an old velvet album, turn through the couple's photos, and sign the guestbook with a fountain pen to reply.",
    families: [["usman-hira-01", "Amin family", "Three celebrations, 4 seats"], ["usman-hira-04", "Mir family", "Two celebrations, 3 seats"]] },
  { slug: "daniyal-hania", name: "Daniyal & Hania", img: "/sites/daniyal-hania/ending.webp",
    line: "Night of Lanterns. Guests light a lantern to open it, paper lanterns drift up the night sky, and they light their own lantern to reply.",
    families: [["daniyal-hania-01", "Khan family", "All six nights, 4 seats"], ["daniyal-hania-10", "Javed family", "Four nights, 2 seats"]] },
  { slug: "ali-zahra", name: "Ali & Zahra", img: "/sites/ali-zahra/nikah.webp",
    line: "A royal farmaan. Guests pull the tassel to break the seal, the scroll unrolls as they read, and they press a wax seal to reply.",
    families: [["ali-zahra-01", "Qazi family", "Four gatherings, 4 seats"], ["ali-zahra-06", "Chaudhry family", "Mehndi and Baraat, 2 seats"]] },
  { slug: "rayyan-zara", name: "Rayyan & Zara", img: "/sites/rayyan-zara/door.webp",
    line: "Six gatherings, from Mayon to Walima. Guests knock to open the door, hold to bring the couple together, and scratch to reveal the date.",
    families: [["rayyan-zara-02", "Qazi family", "All six gatherings, 4 seats"], ["rayyan-zara-03", "Siddiqui family", "Four gatherings, 2 seats"]] },
  { slug: "ayla-ahmed", name: "Ayla turns five", kind: "birthday", img: "/sites/ayla-ahmed/castle.webp",
    line: "The Storybook Princess. Guests open a storybook to begin, a pumpkin carriage rolls in as they scroll, and they tap the castle clock to strike midnight and reply.",
    families: [["ayla-ahmed-01", "Khan family", "4 seats"], ["ayla-ahmed-07", "Ali family", "2 seats"]] },
  { slug: "inaya-hassan", name: "Inaya turns six", kind: "birthday", img: "/sites/inaya-hassan/door.webp",
    line: "The Fairy Garden. Guests knock three times on a tiny door, fireflies follow their finger, and a flower blooms to open the reply.",
    families: [["inaya-hassan-01", "Ahmed family", "4 seats"], ["inaya-hassan-07", "Farooq family", "2 seats"]] },
  { slug: "mehreen-malik", name: "Mehreen turns seven", kind: "birthday", img: "/sites/mehreen-malik/shell.webp",
    line: "Mermaid Lagoon. Guests open a seashell, sink from the sunny surface to the reef as they scroll, and send their reply in a bottle.",
    families: [["mehreen-malik-01", "Hussain family", "4 seats"], ["mehreen-malik-07", "Mir family", "2 seats"]] },
  { slug: "areeba-khan", name: "Areeba turns five", kind: "birthday", img: "/sites/areeba-khan/gate.webp",
    line: "Unicorn Cloud Kingdom. Guests open a cloud gate, a unicorn gallops by with a rainbow, they wish on a shooting star, and open a gift to reply.",
    families: [["areeba-khan-01", "Ahmed family", "4 seats"], ["areeba-khan-02", "Khan family", "3 seats"]] },
  { slug: "maira-ahmed", name: "Maira turns six", kind: "birthday", img: "/sites/maira-ahmed/box.webp",
    line: "Little Ballerina Music Box. Guests wind the key to open the music box, the ballerina twirls, and they raise the stage curtain to reply.",
    families: [["maira-ahmed-01", "Ahmed family", "4 seats"], ["maira-ahmed-02", "Khan family", "3 seats"]] },
  { slug: "rayyan-malik", name: "Rayyan turns seven", kind: "birthday", img: "/sites/rayyan-malik/pad.webp",
    line: "Mission to the Stars. A 3-2-1 countdown launches the rocket, planets carry the details, and guests press the big launch button to reply.",
    families: [["rayyan-malik-01", "Ahmed family", "4 seats"], ["rayyan-malik-02", "Khan family", "3 seats"]] },
  { slug: "zayan-hussain", name: "Zayan turns five", kind: "birthday", img: "/sites/zayan-hussain/egg.webp",
    line: "Dino Valley. Guests tap a cracking egg until a baby dinosaur hatches, wake up the volcano, and get a little roar when they reply.",
    families: [["zayan-hussain-01", "Ahmed family", "4 seats"], ["zayan-hussain-02", "Khan family", "3 seats"]] },
  { slug: "inaya-raza", name: "Inaya turns six", kind: "birthday", img: "/sites/inaya-raza/gate.webp",
    line: "Jungle Safari. The safari gate swings open, animals peek out with the details, the binoculars find the age, and a stamped pass opens the reply.",
    families: [["inaya-raza-01", "Ahmed family", "4 seats"], ["inaya-raza-02", "Khan family", "3 seats"]] },
  { slug: "hamza-siddiqui", name: "Hamza turns seven", kind: "birthday", img: "/sites/hamza-siddiqui/rolled.webp",
    line: "Pirate Treasure Island. Guests untie the treasure map, follow the trail as it draws itself, dig at the X, and hoist the flag to reply.",
    families: [["hamza-siddiqui-01", "Ahmed family", "4 seats"], ["hamza-siddiqui-02", "Khan family", "3 seats"]] },
] as { slug: string; name: string; kind?: "birthday"; img: string; line: string; families: string[][] }[];
const COLS: [string, string][] = [["sage", "#71816B"], ["ivory", "#EFE7D6"], ["blush", "#D9A8B4"], ["lilac", "#B9A3CC"], ["plum", "#4A2C55"], ["gold", "#C9A45C"], ["midnight", "#1F2A44"]];

/** Which occasion group, function, style and colour a design belongs to. */
function meta(t: TemplateRow) {
  const o = occasionForTemplate(t);
  const occ: Occ = ["milad", "eid"].includes(o) ? "islamic" : o === "birthday" ? "birthday" : ["baby", "bridal", "aqiqah"].includes(o) ? "baby"
    : o === "anniversary" ? "anniversary" : o === "corporate" ? "corporate" : t.kind === "birthday" ? "birthday" : "wedding";
  const fn = t.occasion || (t.kind === "birthday" ? "Birthday" : t.kind === "event" ? "Celebration" : "Wedding");
  const style = t.category;
  return { occ, fn, style, col: colourOf(t.palette.bg) };
}
function colourOf(hex: string) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const l = (Math.max(r, g, b) + Math.min(r, g, b)) / 510;
  if (l < 0.3) return b > r && b > g ? "midnight" : g >= r ? "sage" : "plum";
  if (r > g + 6 && r > b + 4 && l > .85) return "blush";
  if (b > g && b >= r - 4) return "lilac";
  if (g > r && g > b) return "sage";
  if (r - b > 24 && l < .88) return "gold";
  return "ivory";
}

function Thumb({ t }: { t: TemplateRow }) {
  const d = useMemo(() => demoData(occasionForTemplate(t)), [t]);
  if (t.art) return <img src={`/designs/show/${t.slug}.webp`} alt="" loading="lazy" decoding="async" style={{ background: phShow(t.slug) }} className="w-full h-full object-cover" />;
  return <Scaled height={760}><Invitation mode="cover" template={t} content={d.content} events={d.events} /></Scaled>;
}

export function Catalog({ templates, initialOcc, initialStyle, initialFormat }: { templates: TemplateRow[]; initialOcc?: string; initialStyle?: string; initialFormat?: string }) {
  const router = useRouter();
  const all = useMemo(() => templates.map(t => ({ t, ...meta(t) })), [templates]);
  const styles = useMemo(() => { const c = new Map<string, number>(); all.forEach(a => c.set(a.style, (c.get(a.style) ?? 0) + (a.t.art ? 3 : 1))); return [...c].filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).map(([k]) => k).slice(0, 7); }, [all]);
  const [occ, setOcc] = useState<Occ>((OCC.find(o => o.id === initialOcc)?.id) ?? "all");
  const [fn, setFn] = useState("All");
  const [sty, setSty] = useState<string[]>(initialStyle && styles.includes(initialStyle) ? [initialStyle] : []);
  const [cols, setCols] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [fmt, setFmt] = useState<Tab>((TABS.find(f => f.id === initialFormat)?.id) ?? "animated");
  // Keep the chosen tab and occasion in the address, so the Back button returns to the same place.
  useEffect(() => {
    const u = new URL(window.location.href);
    if (fmt === "animated") u.searchParams.delete("f"); else u.searchParams.set("f", fmt);
    if (occ === "all") u.searchParams.delete("o"); else u.searchParams.set("o", occ);
    if (u.href !== window.location.href) router.replace(u.pathname + u.search + u.hash, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fmt, occ]);
  const site = fmt === "website" || fmt === "sample";
  const [sort, setSort] = useState<"featured" | "az">("featured");
  const [limit, setLimit] = useState(12);
  const [sel, setSel] = useState(all[0]?.t.slug);
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => { try { setFavs(JSON.parse(localStorage.getItem("nr_favs") || "[]")); } catch { /* private mode */ } }, []);
  const toggleFav = (slug: string) => setFavs(f => { const n = f.includes(slug) ? f.filter(x => x !== slug) : [...f, slug]; try { localStorage.setItem("nr_favs", JSON.stringify(n)); } catch { /* ignore */ } return n; });

  const inOcc = all.filter(a => (occ === "all" || a.occ === occ) && a.t.format === fmt);
  const fns = ["All", ...Array.from(new Set(inOcc.map(a => a.fn)))];
  let list = inOcc.filter(a => (fn === "All" || a.fn === fn) && (!sty.length || sty.includes(a.style)) && (!cols.length || cols.includes(a.col))
    && (!q || `${a.t.name} ${a.fn} ${a.style}`.toLowerCase().includes(q.toLowerCase())));
  if (sort === "az") list = [...list].sort((a, b) => a.t.name.localeCompare(b.t.name));
  const filtered = occ !== "all" || fn !== "All" || sty.length > 0 || cols.length > 0 || !!q;
  const reset = () => { setOcc("all"); setFn("All"); setSty([]); setCols([]); setQ(""); setLimit(12); };
  const cur = all.find(a => a.t.slug === sel) ?? list[0] ?? all[0];
  const chip = (on: boolean) => on ? "bg-[#2F3B2C] text-[#F8F5EF] border-[#2F3B2C]" : "border-[#A9B5A2] hover:border-[#2F3B2C]";
  const tog = (arr: string[], v: string, set: (x: string[]) => void) => { set(arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v]); setLimit(12); };

  return (
    <>
      {/* Hero with search and occasion arches */}
      <section className="relative overflow-hidden text-[#F8F5EF]" style={{ background: "linear-gradient(90deg,#34432F,#4E5E4A 55%,#5F6E58)" }}>
        <img src="/home/leaves-dark-left.webp" alt="" aria-hidden className="hidden sm:block pointer-events-none absolute left-0 top-0 w-[420px] h-[300px] object-cover opacity-85 nr-fade-corner-tl" />
        <img src="/home/leaves-dark-right.webp" alt="" aria-hidden className="hidden sm:block pointer-events-none absolute right-0 top-0 w-[420px] h-[300px] object-cover opacity-85 nr-fade-corner-tr" />
        <div className="relative nr-wrap pt-12 pb-24 text-center">
          <p className="text-[13px] text-[#E3E8DD]"><Link href="/" className="hover:underline">Home</Link>  /  Invitations</p>
          <h1 className="nr-serif text-[42px] sm:text-[58px] leading-[1.05] mt-3">Invitation collections</h1>
          <p className="nr-script text-[34px] sm:text-[40px] text-[#F1E2BE] leading-tight">for every rasm and every celebration</p>
          <label className="flex items-center gap-3 max-w-[540px] mx-auto mt-6 mb-9 bg-[#F8F5EF] rounded-full px-5 h-[54px] text-[#2F3B2C]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            <span className="sr-only">Search designs</span>
            <input type="search" value={q} onChange={e => { setQ(e.target.value); setLimit(12); }} placeholder="Search designs, e.g. Lily Arch" className="flex-1 bg-transparent border-0 outline-none text-[16px] h-[50px] placeholder:text-[#6E7A68]" />
          </label>
          <div role="tablist" aria-label="Occasions" className="-mx-6 px-6 overflow-x-auto">
            <div className="grid grid-cols-7 gap-3.5 min-w-[760px]">
              {OCC.filter(o => o.id === "all" || all.some(a => a.occ === o.id)).map(o => (
                <button key={o.id} role="tab" aria-selected={occ === o.id} onClick={() => { setOcc(o.id); setFn("All"); setLimit(12); }} className="group text-[#F8F5EF]">
                  <span className="block h-[128px] rounded-t-[70px] rounded-b-[10px] overflow-hidden p-[3px] transition-colors" style={{ background: occ === o.id ? "linear-gradient(180deg,#F1E2BE,#B8955A)" : "rgba(248,245,239,.25)" }}>
                    <img src={o.img} alt="" className="w-full h-full object-cover object-top rounded-t-[67px] rounded-b-[7px] transition-opacity group-hover:opacity-100" style={{ opacity: occ === o.id ? 1 : .85 }} />
                  </span>
                  <span className={`block mt-2 nr-serif text-[16px] ${occ === o.id ? "font-semibold" : ""}`}>{o.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <svg aria-hidden viewBox="0 0 1440 70" preserveAspectRatio="none" className="absolute left-0 -bottom-px w-full h-[70px]"><path d="M0 45 C240 0 480 80 720 40 C960 0 1200 70 1440 28 L1440 70 L0 70 Z" fill="#F6F2EA" /></svg>
      </section>

      {/* Formats: static, animated, custom website and sample website */}
      <section aria-label="Invitation formats" className="nr-wrap pt-8">
        <div role="tablist" aria-label="Format" className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {TABS.map(f => {
            const n = all.filter(a => a.t.format === f.id).length, on = fmt === f.id;
            const count = f.id === "website" ? "Made to order" : f.id === "sample" ? `${SAMPLES.length} samples` : n ? `${n} design${n === 1 ? "" : "s"}` : "Coming soon";
            return (
              <button key={f.id} role="tab" aria-selected={on} onClick={() => { setFmt(f.id); setLimit(12); }}
                className={`text-left rounded-[14px] sm:rounded-[16px] border px-3.5 py-3 sm:px-5 sm:py-4 transition-colors ${on ? "bg-[#2F3B2C] border-[#2F3B2C] text-[#F8F5EF]" : "bg-[#FBF8F2] border-[#E2D8C2] hover:border-[#4E5E4A]"}`}>
                <span className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-2">
                  <span className="nr-serif text-[19px] sm:text-[21px] leading-tight">{f.label}</span>
                  <span className={`text-[12.5px] sm:text-[13px] whitespace-nowrap ${on ? "text-[#F1E2BE]" : "text-[#9C7B45]"}`}>{count}</span>
                </span>
                <span className={`hidden sm:block text-[13.5px] mt-1 ${on ? "text-[#E3E8DD]" : "text-[#4E5E4A]"}`}>{f.blurb}</span>
              </button>
            );
          })}
        </div>
      </section>

      {site ? <SitePanel tab={fmt} onSample={() => setFmt("sample")} onWebsite={() => setFmt("website")} /> : <>
      {/* Filters */}
      <div className="lg:sticky lg:top-[80px] z-30 bg-[#F6F2EA]/95 backdrop-blur border-b border-[#E2D8C2] mt-4">
        <div className="nr-wrap py-3 flex flex-wrap gap-x-6 gap-y-3 items-center">
          {occ !== "all" && fns.length > 2 && (
            <div role="group" aria-label="Function" className="flex flex-wrap gap-1.5">
              {fns.map(f => <button key={f} aria-pressed={fn === f} onClick={() => { setFn(f); setLimit(12); }} className={`min-h-[40px] px-4 rounded-full border text-[14px] transition-colors ${chip(fn === f)}`}>{f}</button>)}
            </div>
          )}
          <div role="group" aria-label="Style" className="flex flex-wrap gap-1.5">
            {styles.map(s => <button key={s} aria-pressed={sty.includes(s)} onClick={() => tog(sty, s, setSty)} className={`min-h-[40px] px-3.5 rounded-[10px] border text-[13px] transition-colors ${chip(sty.includes(s))}`}>{s}</button>)}
          </div>
          <div role="group" aria-label="Colour" className="flex gap-1.5 items-center">
            {COLS.map(([id, hex]) => (
              <button key={id} aria-label={`${id} colours`} aria-pressed={cols.includes(id)} onClick={() => tog(cols, id, setCols)}
                className="w-9 h-9 sm:w-[30px] sm:h-[30px] rounded-full border-2 border-[#F8F5EF]" style={{ background: hex, boxShadow: cols.includes(id) ? "0 0 0 2px #2F3B2C" : "0 0 0 1px #C9BFA8" }} />
            ))}
          </div>
        </div>
      </div>

      <section className="nr-wrap pt-8 pb-20 flex flex-wrap gap-9 items-start">
        <div className="flex-[1_1_640px] min-w-0">
          <div className="flex flex-wrap gap-3 justify-between items-center mb-5">
            <p className="text-[15px] text-[#3E4D3A]">Showing {Math.min(list.length, limit)} of {list.length} designs
              {filtered && <button onClick={reset} className="ml-2 underline text-[14px]">Clear filters</button>}</p>
            <label className="flex gap-2 items-center text-[14px]">Sort
              <select value={sort} onChange={e => setSort(e.target.value as "featured" | "az")} className="h-10 border border-[#C9BFA8] rounded-[10px] bg-[#FBF8F2] px-2.5 text-[14px]">
                <option value="featured">Featured</option><option value="az">Name A–Z</option>
              </select>
            </label>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fill,minmax(230px,1fr))] gap-x-3 sm:gap-x-5 gap-y-6 sm:gap-y-7">
            {list.slice(0, limit).map(a => {
              const on = cur?.t.slug === a.t.slug, fav = favs.includes(a.t.slug);
              return (
                <article key={a.t.slug} className="relative bg-[#FBF8F2] border-2 rounded-t-[130px] rounded-b-[16px] p-2 pb-4 transition-shadow"
                  style={{ borderColor: on ? "#4E5E4A" : "#E2D8C2", boxShadow: on ? "0 20px 40px rgba(47,59,44,.18)" : "0 14px 30px rgba(47,59,44,.06)" }}>
                  <button onClick={() => setSel(a.t.slug)} aria-pressed={on} aria-label={`Preview ${a.t.name}`} className="nr-zoom block w-full h-[250px] sm:h-[380px] rounded-t-[122px] rounded-b-[10px] overflow-hidden bg-[#E9E2D3]"><Thumb t={a.t} /></button>
                  <button onClick={() => toggleFav(a.t.slug)} aria-pressed={fav} aria-label={`${fav ? "Remove" : "Save"} ${a.t.name} ${fav ? "from" : "to"} favourites`}
                    className="nr-glass-light absolute right-3 top-[200px] sm:right-4 sm:top-[328px] w-11 h-11 rounded-full grid place-items-center text-[#2F3B2C]">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill={fav ? "#2F3B2C" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" /></svg>
                  </button>
                  <div className="px-1.5 pt-3 text-center">
                    <h2 className="nr-serif text-[17px] sm:text-[20px]">{a.t.name}</h2>
                    <p className="mt-0.5 text-[12px] sm:text-[13px] text-[#4E5E4A]">{a.fn} · {FORMATS.find(f => f.id === a.t.format)?.label}<span className="hidden sm:inline"> · {money(a.t.pricePkr, "PKR")}</span></p>
                    <div className="flex flex-col sm:flex-row gap-2 mt-3">
                      <button onClick={() => { if (window.innerWidth < 1024) { router.push(`/designs/${a.t.slug}`); return; } setSel(a.t.slug); }} className="flex-1 min-h-[40px] border border-[#2F3B2C] rounded-[10px] text-[13px] font-semibold">Preview</button>
                      <Link href={a.t.art?.fixed ? "/contact" : `/start/${a.t.slug}`} className="flex-1 min-h-[40px] grid place-items-center bg-[#2F3B2C] text-[#F8F5EF] rounded-[10px] text-[13px] font-semibold">{a.t.art?.fixed ? "Order" : "Try free"}</Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {list.length > limit && <div className="text-center mt-9"><button onClick={() => setLimit(l => l + 12)} className="min-h-[48px] px-8 rounded-full border border-[#2F3B2C] bg-[#FBF8F2] font-semibold">Show more designs</button></div>}
          {list.length === 0 && (!all.some(a => a.t.format === fmt)
            ? <div className="mt-2 rounded-[20px] border border-dashed border-[#C9BFA8] bg-[#FBF8F2] px-6 py-14 text-center">
                <p className="nr-script text-[40px] text-[#9C7B45] leading-none">Coming soon</p>
                <p className="nr-serif text-[24px] mt-2">{TABS.find(f => f.id === fmt)?.label} invitations are being made</p>
                <p className="text-[15px] text-[#4E5E4A] mt-2 max-w-[46ch] mx-auto">New designs will appear here as they are ready. Want one made for your event now?</p>
                <Link href="/contact" className="nr-btn nr-btn-dark mt-5 inline-flex">Request a custom design</Link>
              </div>
            : <p className="mt-8 text-center">No designs match these filters. <button onClick={reset} className="underline">Clear filters</button></p>)}
        </div>

        {cur && list.length > 0 && (
          <aside aria-label="Selected design preview" className="flex-[0_1_380px] w-full lg:sticky lg:top-[150px] relative overflow-hidden rounded-t-[200px] rounded-b-[26px] px-7 pt-14 pb-7 text-center text-[#F8F5EF]" style={{ background: "linear-gradient(180deg,#4E5E4A,#34432F)" }}>
            <img src="/home/leaves-dark-right.webp" alt="" aria-hidden className="absolute right-0 top-0 w-[240px] h-[170px] object-cover opacity-50 nr-fade-corner-tr" />
            <p className="relative text-[11px] tracking-[.24em] font-bold text-[#E8D4A8]">LIVE PREVIEW</p>
            <div className="relative w-[210px] h-[420px] mx-auto mt-4 rounded-[34px] bg-[#11160E] p-[7px] shadow-[0_30px_60px_rgba(0,0,0,.4)]">
              <div className="w-full h-full rounded-[28px] overflow-hidden bg-[#E9E2D3]"><Thumb t={cur.t} /></div>
            </div>
            <h2 className="relative nr-serif text-[30px] leading-[1.1] mt-5">{cur.t.name}</h2>
            <p className="relative mt-1.5 text-[12.5px] tracking-[.14em] text-[#E3E8DD]">{`${cur.fn} · ${cur.style} · ${FORMATS.find(f => f.id === cur.t.format)?.label}`.toUpperCase()}</p>
            <p className="relative mt-2 text-[14.5px] leading-relaxed text-[#E3E8DD]">{cur.t.tagline}</p>
            <p className="relative mt-2.5 nr-serif text-[22px] text-[#F1E2BE]">{money(cur.t.pricePkr, "PKR")}</p>
            <p className="relative mt-2 text-[13px] leading-[1.7] text-[#E3E8DD]">{cur.t.art?.fixed ? "A finished card with music, prepared with your names, date and venue" : "Replies · Countdown · Venue map · English and Urdu · WhatsApp sharing"}</p>
            <Link href={cur.t.art?.fixed ? "/contact" : `/start/${cur.t.slug}`} className="relative block mt-5 bg-[#F1E2BE] text-[#26301F] py-3.5 rounded-[12px] font-bold">{cur.t.art?.fixed ? "Order this design" : "Personalise, try free"}</Link>
            <div className="relative flex gap-2.5 mt-2.5">
              <Link href={`/demo/${cur.t.slug}`} className="flex-1 border border-[rgba(248,245,239,.6)] py-3 rounded-[12px] text-[14px]">Open live demo</Link>
              <Link href={`/designs/${cur.t.slug}`} className="flex-1 border border-[rgba(248,245,239,.6)] py-3 rounded-[12px] text-[14px]">Details</Link>
            </div>
          </aside>
        )}
      </section>
      </>}

      <section className="relative overflow-hidden bg-[#4E5E4A] text-[#F8F5EF]">
        <svg aria-hidden viewBox="0 0 1440 70" preserveAspectRatio="none" className="absolute left-0 -top-px w-full h-[70px]"><path d="M0 0 L1440 0 L1440 30 C1200 70 960 10 720 40 C480 70 240 10 0 40 Z" fill="#F6F2EA" /></svg>
        <img src="/home/leaves-corner.webp" alt="" aria-hidden className="pointer-events-none absolute right-0 bottom-0 w-[260px] h-[220px] object-cover opacity-60 -scale-x-100 nr-fade-corner-bl" />
        <div className="relative mx-auto max-w-[900px] px-6 pt-28 pb-20 text-center">
          <p className="nr-script text-[46px] text-[#F1E2BE] leading-none">Can’t find the one?</p>
          <h2 className="nr-serif text-[36px] sm:text-[44px] mt-2 mb-3.5">We’ll design it around your story</h2>
          <p className="text-[17px] leading-relaxed text-[#E3E8DD] mb-7">Share your colours, motifs and traditions, and we will create an invitation that is only yours.</p>
          <Link href="/contact" className="nr-btn bg-[#F8F5EF] text-[#2F3B2C]">Request a custom design</Link>
        </div>
      </section>
    </>
  );
}

/** The custom website offer, and the sample website slot. */
function SitePanel({ tab, onSample, onWebsite }: { tab: "website" | "sample"; onSample: () => void; onWebsite: () => void }) {
  if (tab === "sample") return (
    <section className="nr-wrap pt-10 pb-20">
      <p className="nr-script text-[42px] text-[#9C7B45] leading-none">Sample websites</p>
      <h2 className="nr-serif text-[32px] sm:text-[42px] leading-[1.1] mt-1">Open one as a guest would</h2>
      <p className="text-[17px] leading-relaxed text-[#3E4D3A] mt-3 max-w-[60ch]">Every family has a private link that greets them by name and shows only their events and seats. All names, families and venues in the samples are fictional.</p>
      {(["wedding", "birthday"] as const).map(k => (
        <div key={k}>
          {k === "birthday" && <>
            <h2 className="nr-serif text-[28px] sm:text-[36px] leading-[1.1] mt-16">Birthday websites</h2>
            <p className="text-[17px] leading-relaxed text-[#3E4D3A] mt-2 max-w-[60ch]">A little website for a child&rsquo;s birthday, with a playful opening and a reply for each invited family.</p>
          </>}
          <div className="grid lg:grid-cols-2 gap-x-10 gap-y-12 mt-10">
          {SAMPLES.filter(x => (x.kind ?? "wedding") === k).map(x => (
          <div key={x.slug} className="grid sm:grid-cols-[200px_1fr] gap-6 items-start">
            <Link href={`/w/${x.slug}`} className="nr-zoom block mx-auto w-full max-w-[240px] overflow-hidden rounded-t-[120px] rounded-b-[16px] border-2 border-[#E2D8C2] shadow-[0_20px_40px_rgba(47,59,44,.14)]">
              <img src={`/sites/thumbs/${x.slug}.webp`} alt={`Opening of the ${x.name} sample ${x.kind ?? "wedding"} website`} loading="lazy" decoding="async" width={480} height={853} className="block w-full aspect-[9/16] object-cover" />
            </Link>
            <div>
              <h3 className="nr-serif text-[28px] leading-tight">{x.name}</h3>
              <p className="text-[15.5px] leading-relaxed text-[#3E4D3A] mt-2">{x.line}</p>
              <Link href={`/w/${x.slug}`} className="nr-btn nr-btn-dark mt-4 inline-flex">Open the sample</Link>
              <p className="text-[14px] font-semibold mt-5">Or open it as an invited family</p>
              <ul className="mt-2 grid gap-2">
                {x.families.map(([slug, fam, what]) => (
                  <li key={slug}><Link href={`/w/${x.slug}/${slug}`} className="block rounded-[12px] border border-[#E2D8C2] bg-[#FBF8F2] px-4 py-2.5 hover:border-[#4E5E4A] transition-colors">
                    <span className="nr-serif text-[18px]">{fam}</span><span className="block text-[13px] text-[#4E5E4A]">{what}</span></Link></li>
                ))}
              </ul>
            </div>
          </div>
          ))}
          </div>
        </div>
      ))}
      <div className="mt-16 rounded-[20px] bg-[#2F3B2C] text-[#F8F5EF] px-6 sm:px-10 py-9">
        <h3 className="nr-serif text-[26px] sm:text-[32px] leading-tight">Any occasion, designed for you</h3>
        <p className="text-[16.5px] leading-relaxed text-[#E3E8DD] mt-3 max-w-[64ch]">These are only samples. We can design a wedding, a birthday, an Aqiqah, a Milad or any celebration as a card or as a full website, built around your own theme, colours and story.</p>
        <Link href="/contact" className="nr-btn nr-btn-gold mt-6 inline-flex">Request a custom design</Link>
      </div>
      <button onClick={onWebsite} className="mt-8 underline text-[15px]">What a website includes</button>
    </section>
  );
  return (
    <section className="nr-wrap pt-10 pb-20">
      <div className="max-w-[760px]">
        <p className="nr-script text-[42px] text-[#9C7B45] leading-none">Beyond a card</p>
        <h2 className="nr-serif text-[34px] sm:text-[44px] leading-[1.1] mt-1">A website for any occasion, made for your family</h2>
        <p className="text-[17px] leading-relaxed text-[#3E4D3A] mt-4">Weddings, birthdays, Aqiqah, Milad, Eid or any other celebration: instead of a single card, your guests get a complete website. Bring us any theme you have in mind and we will design it around your family, your events and your colours, and every guest family gets its own link.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7 mt-10">
        {SITE_FEATURES.map(([h, p]) => (
          <div key={h} className="border-t border-[#D8CDB5] pt-4">
            <h3 className="nr-serif text-[21px]">{h}</h3>
            <p className="text-[15px] leading-relaxed text-[#4E5E4A] mt-1.5">{p}</p>
          </div>
        ))}
      </div>
      <div className="mt-12 rounded-[20px] bg-[#2F3B2C] text-[#F8F5EF] px-6 sm:px-10 py-9">
        <h3 className="nr-serif text-[26px] sm:text-[30px]">How it works</h3>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
          {SITE_STEPS.map((s, n) => (
            <li key={s} className="flex gap-3">
              <span className="nr-serif text-[28px] leading-none text-[#F1E2BE]">{n + 1}</span>
              <span className="text-[15px] leading-relaxed text-[#E3E8DD]">{s}</span>
            </li>
          ))}
        </ol>
        <div className="flex flex-wrap gap-3 mt-8">
          <Link href="/contact" className="nr-btn nr-btn-gold">Request your website</Link>
          <button onClick={onSample} className="nr-btn nr-btn-line">See the sample website</button>
        </div>
      </div>
    </section>
  );
}
