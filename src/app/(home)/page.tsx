import Link from "next/link";
import { listTemplates } from "@/lib/repo";
import type { OccasionKey } from "@/lib/occasions";
import type { TemplateRow } from "@/lib/types";
import { Hero, type StageItem } from "@/components/home/Hero";
import { WeddingAlbum, type Fn } from "@/components/home/WeddingAlbum";
import { Garland, type Hung } from "@/components/home/Garland";
import { Worlds, type World } from "@/components/home/Worlds";
import { InView } from "@/components/home/InView";
import { CornerBouquet, Sprig } from "@/components/home/Botanical";

type Row = [string, string, string, OccasionKey, string];

/* Occasions in the welcome panel: [name, urdu, link, wording, design] */
const PANEL: Row[] = [
  ["Nikkah", "نکاح", "/invitations/nikah", "wedding", "noor-e-mehrab"],
  ["Mehndi", "مہندی", "/invitations/mehndi", "wedding", "genda-raat"],
  ["Baraat and Walima", "بارات", "/invitations/wedding", "wedding", "rasm"],
  ["Bridal shower", "دلہن کی محفل", "/invitations/bridal", "bridal", "gulnar"],
  ["Bachelor night", "دولہے کی رات", "/invitations/bachelor", "bachelor", "dholki-nights"],
  ["Aqiqah", "عقیقہ", "/invitations/aqiqah", "aqiqah", "safed-mehrab"],
  ["Milad", "میلاد", "/invitations/milad", "milad", "haramain"],
  ["Eid Milan", "عید ملن", "/invitations/eid", "eid", "neelam"],
  ["Birthday", "سالگرہ", "/invitations/birthday", "birthday", "confetti-party"],
  ["Baby shower", "گود بھرائی", "/invitations/baby", "baby", "gul-e-lala"],
  ["Anniversary", "شادی کی سالگرہ", "/invitations/anniversary", "anniversary", "sada"],
  ["Company event", "تقریب", "/invitations/corporate", "corporate", "noor"],
];

/* Wedding functions: [name, urdu, line, link, wording, design] */
const WEDDING: [string, string, string, string, OccasionKey, string][] = [
  ["Dholki", "ڈھولکی", "Songs, dhol and the first gathering of the week.", "/invitations/dholki", "wedding", "dholki-nights"],
  ["Mehndi", "مہندی", "Marigolds, colour and the loudest night of the wedding.", "/invitations/mehndi", "wedding", "genda-raat"],
  ["Nikkah", "نکاح", "Calm, sacred and close to family, with a verse of your choice.", "/invitations/nikah", "wedding", "noor-e-mehrab"],
  ["Baraat", "بارات", "Velvet, gold and a royal arrival.", "/invitations/baraat", "wedding", "shahi-darbar"],
  ["Walima", "ولیمہ", "A quieter, elegant evening to close the celebrations.", "/invitations/walima", "wedding", "rasm"],
  ["Bridal shower", "دلہن کی محفل", "An afternoon for the bride and her favourite people.", "/invitations/bridal", "bridal", "gulnar"],
  ["Bachelor night", "دولہے کی رات", "One last loud night for the groom and his friends.", "/invitations/bachelor", "bachelor", "aubergine-darbar"],
];

/* Celebrations on the garland: [name, urdu, line, link, wording, design] */
const CELEBRATIONS: [string, string, string, string, OccasionKey, string][] = [
  ["Birthday", "سالگرہ", "First birthdays to fiftieths", "/invitations/birthday", "birthday", "little-prince"],
  ["Milad", "میلاد", "Mehfil, naat and niaz", "/invitations/milad", "milad", "haramain"],
  ["Aqiqah", "عقیقہ", "Welcoming a new baby", "/invitations/aqiqah", "aqiqah", "safed-mehrab"],
  ["Baby shower", "گود بھرائی", "Soft colours, warm wishes", "/invitations/baby", "baby", "gul-e-lala"],
  ["Eid Milan", "عید ملن", "Dinners, greetings, family", "/invitations/eid", "eid", "neelam"],
  ["Anniversary", "شادی کی سالگرہ", "Silver, gold and every year", "/invitations/anniversary", "anniversary", "sada"],
  ["Company event", "تقریب", "Launches and dinners", "/invitations/corporate", "corporate", "noor"],
];

const STYLES: Record<string, { urdu: string; line: string; o: OccasionKey }> = {
  Signature: { urdu: "رسم", line: "The house style. Pearl, plum and gold, with doors that open on a quiet arch.", o: "wedding" },
  Islamic: { urdu: "محراب", line: "Arches, jaali and calm colour for the Nikkah, Milad and every gathering of prayer.", o: "milad" },
  Luxury: { urdu: "دربار", line: "Velvet curtains part on a royal court. For the grandest night of the wedding.", o: "wedding" },
  Classic: { urdu: "گلزار", line: "Painted roses and an envelope sealed in wax. Soft, romantic, timeless.", o: "bridal" },
  Mehndi: { urdu: "مہندی", line: "Marigold strings, bunting and bright colour for the loudest night of the week.", o: "wedding" },
  Modern: { urdu: "سادہ", line: "Large type and nothing extra, for people who like their invitations clean.", o: "anniversary" },
  Film: { urdu: "فلم", line: "Your own photograph, opened like the first frame of a film.", o: "wedding" },
  Birthday: { urdu: "جشن", line: "Gift boxes that pop open, balloons and confetti, for every age.", o: "birthday" },
};

const STEPS = [
  ["Choose an occasion and a design", "Open any design live and see it with wording for your occasion."],
  ["Personalise it", "Names, functions, venues and timings in English or Urdu, with music and a photo if you like."],
  ["Preview and approve", "See the finished invitation on a phone first, and pay only when you are happy with it."],
  ["Share it with every family", "One link for groups, or a personal link for each guest with their name and their functions."],
];

export default function Home() {
  const templates = listTemplates({ activeOnly: true });
  const find = (slug: string) => templates.find(t => t.slug === slug);

  const panel: StageItem[] = PANEL.map(([name, urdu, href, o, slug]) => ({ name, urdu, href, o, t: find(slug)! })).filter(x => x.t);
  const fns: Fn[] = WEDDING.map(([name, urdu, line, href, o, slug]) => ({ name, urdu, line, href, o, t: find(slug)! })).filter(x => x.t);
  const hung: Hung[] = CELEBRATIONS.map(([name, urdu, line, href, o, slug]) => ({ name, urdu, line, href, o, t: find(slug)! })).filter(x => x.t);

  const byCat = templates.reduce<Record<string, TemplateRow[]>>((a, t) => { (a[t.category] ||= []).push(t); return a; }, {});
  const worlds: World[] = Object.entries(byCat).map(([name, list]) => {
    const s = STYLES[name] ?? { urdu: "", line: `${list.length} designs`, o: "wedding" as OccasionKey };
    return { name, urdu: s.urdu, line: s.line, o: s.o, count: list.length, t: list.find(x => x.featured) ?? list[0], href: `/designs?c=${encodeURIComponent(name)}` };
  });

  return (
    <>
      <Hero items={panel} />

      {/* Weddings */}
      <section id="weddings" className="scroll-mt-20 overflow-x-clip">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-28 lg:pt-36 pb-24 lg:pb-32">
          <InView className="mb-14 lg:mb-20">
            <Sprig className="w-[150px]" />
            <p className="nr-script text-[#80658C] text-[40px] leading-none mt-5">The wedding collection</p>
            <h2 className="nr-serif text-[42px] sm:text-[58px] leading-[1.02] mt-3 max-w-[15ch]">Every function, its own invitation</h2>
            <p className="mt-5 text-[17px] text-[#6C5876] max-w-[50ch]">From the first dholki to the walima, each function can have its own design, its own link and its own guest list, all in one place.</p>
          </InView>
          <WeddingAlbum fns={fns} />
        </div>
      </section>

      {/* Celebrations */}
      <section id="celebrations" className="scroll-mt-20 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #F8F5EF 0%, #EFE8F1 14%, #EFE8F1 86%, #F8F5EF 100%)" }}>
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 lg:py-32">
          <InView className="grid lg:grid-cols-2 gap-6 items-end mb-12">
            <div>
              <p className="nr-script text-[#80658C] text-[40px] leading-none">Beyond the wedding</p>
              <h2 className="nr-serif text-[42px] sm:text-[58px] leading-[1.02] mt-3 max-w-[13ch]">Every reason to gather</h2>
            </div>
            <p className="text-[17px] text-[#6C5876] max-w-[44ch] lg:justify-self-end">A first birthday, a Mehfil-e-Milad, a new baby, twenty-five years together. Each occasion has its own look and its own words.</p>
          </InView>
          <Garland items={hung} />
        </div>
      </section>

      {/* Signature designs */}
      <section className="scroll-mt-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-24 lg:py-32">
          <InView className="text-center mb-14">
            <Sprig className="w-[150px] mx-auto" />
            <p className="nr-script text-[#80658C] text-[40px] leading-none mt-5">Signature designs</p>
            <h2 className="nr-serif text-[42px] sm:text-[58px] leading-[1.02] mt-3">Many art styles, one studio</h2>
            <p className="mt-5 text-[17px] text-[#6C5876] max-w-[52ch] mx-auto">Royal courts, painted florals, sacred arches, quiet modern type and party colour. Each has its own opening, ornament and music.</p>
          </InView>
          <InView delay={100}><Worlds worlds={worlds} /></InView>
          <p className="mt-8 text-center text-[15.5px]"><Link href="/designs" className="nr-link">Browse all {templates.length} designs</Link></p>
        </div>
      </section>

      {/* Live invitation and how it works */}
      <section id="how" className="scroll-mt-20 bg-[#F1EBE2]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-24 lg:py-32 grid lg:grid-cols-[1.05fr_.95fr] gap-16 lg:gap-24 items-center">
          <div>
            <InView>
              <p className="nr-script text-[#80658C] text-[40px] leading-none">How it works</p>
              <h2 className="nr-serif text-[42px] sm:text-[56px] leading-[1.02] mt-3 max-w-[14ch]">From your names to every phone in the family</h2>
            </InView>
            <ol className="mt-12 relative border-l border-[#E8D4A8] ml-4">
              {STEPS.map(([h, d], n) => (
                <InView key={h} delay={n * 90} className="relative pl-10 pb-10 last:pb-0">
                  <span className="absolute -left-[16px] top-0 w-8 h-8 rounded-full bg-[#F8F5EF] ring-1 ring-[#E8D4A8] grid place-items-center nr-serif text-[17px] text-[#80658C]">{n + 1}</span>
                  <p className="nr-serif text-[28px] leading-tight">{h}</p>
                  <p className="mt-2 text-[#6C5876] max-w-[46ch] leading-relaxed">{d}</p>
                </InView>
              ))}
            </ol>
          </div>
          <InView delay={120} id="live" className="scroll-mt-24 relative">
            <div className="nr-hero relative overflow-hidden rounded-[28px] px-6 sm:px-12 py-12 flex flex-col items-center">
              <CornerBouquet className="pointer-events-none absolute -left-8 -top-6 w-[200px] opacity-90" />
              <CornerBouquet className="pointer-events-none absolute -right-8 -bottom-6 w-[180px] opacity-80 rotate-180" />
              <div className="relative w-full max-w-[310px] nr-phone">
                <div className="nr-screen h-[min(600px,72vh)]">
                  <iframe src="/demo/rasm?embed=1" title="A live invitation you can open and scroll" className="w-full h-full border-0" loading="lazy" />
                </div>
              </div>
              <p className="relative mt-6 text-center text-[#F8F5EF]/85 text-[15px] max-w-[30ch]">This one is live. Tap to open it, then scroll through it the way a guest would.</p>
            </div>
          </InView>
        </div>
      </section>

      {/* Closing */}
      <section className="relative overflow-hidden">
        <CornerBouquet className="pointer-events-none absolute -left-10 -top-6 w-[260px] opacity-80 hidden md:block" />
        <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8 py-24 lg:py-32 grid md:grid-cols-[1fr_auto] gap-12 items-center">
          <InView className="md:pl-24">
            <p className="nr-urdu text-[#A88A52] text-[26px] leading-[2]" lang="ur" dir="rtl" style={{ textAlign: "left" }}>آپ کی خوشی، ہر گھر تک</p>
            <h2 className="nr-serif text-[46px] sm:text-[68px] leading-[1] mt-1 max-w-[13ch]">Your celebration, at every door</h2>
            <p className="mt-6 text-[#6C5876] text-[17px] max-w-[44ch]">Try any design with your own names, free. You only pay when you are ready to send it.</p>
            <div className="mt-8 flex flex-wrap gap-6 items-center text-[15.5px]">
              <Link href="/pricing" className="nr-link">See pricing</Link>
              <Link href="/contact" className="nr-link">Ask about a custom design</Link>
            </div>
          </InView>
          <InView delay={150} className="justify-self-start md:justify-self-end">
            <Link href="/designs" className="nr-seal" aria-label="Begin an invitation">
              <span className="text-center leading-tight">
                <span className="nr-script block text-[40px] leading-[1]">Begin</span>
                <span className="nr-urdu block text-[18px] leading-[2] mt-1" lang="ur">آغاز</span>
              </span>
            </Link>
          </InView>
        </div>
      </section>
    </>
  );
}
