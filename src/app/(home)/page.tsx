import Link from "next/link";
import { listTemplates } from "@/lib/repo";
import type { OccasionKey } from "@/lib/occasions";
import type { TemplateRow } from "@/lib/types";
import { Stage, type StageItem } from "@/components/home/Stage";
import { Worlds, type World } from "@/components/home/Worlds";
import { InView } from "@/components/home/InView";

/* Occasions shown in the opening index: [name, urdu, link, occasion wording, design] */
const INDEX: [string, string, string, OccasionKey, string][] = [
  ["Nikkah", "نکاح", "/invitations/nikah", "wedding", "noor-e-mehrab"],
  ["Mehndi", "مہندی", "/invitations/mehndi", "wedding", "genda-raat"],
  ["Baraat and Walima", "بارات", "/invitations/wedding", "wedding", "shahi-darbar"],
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

/* Art styles: category -> how we describe it */
const STYLES: Record<string, { urdu: string; line: string; o: OccasionKey }> = {
  Signature: { urdu: "رسم", line: "The house style. Pearl, plum and gold, with doors that open on a quiet arch.", o: "wedding" },
  Islamic: { urdu: "محراب", line: "Arches, jaali and calm colour, for the Nikkah, Milad and every gathering of prayer.", o: "milad" },
  Luxury: { urdu: "دربار", line: "Velvet curtains part on a royal court. For the grandest night of the wedding.", o: "wedding" },
  Classic: { urdu: "گلزار", line: "Painted roses and an envelope sealed in wax. Soft, romantic, timeless.", o: "bridal" },
  Mehndi: { urdu: "مہندی", line: "Marigold strings, bunting and bright colour for the loudest night of the week.", o: "wedding" },
  Modern: { urdu: "سادہ", line: "Large type and nothing extra. For people who like their invitations clean.", o: "anniversary" },
  Film: { urdu: "فلم", line: "Your own photograph, opened like the first frame of a film.", o: "wedding" },
  Birthday: { urdu: "جشن", line: "Gift boxes that pop open, balloons and confetti, for every age.", o: "birthday" },
};

const STEPS = [
  ["Choose an occasion and a design", "Open any design live and see it with wording for your occasion."],
  ["Add your details", "Names, functions, venues and timings, in English or Urdu, with music and a photo if you like."],
  ["Preview, then activate", "See the finished invitation on a phone first. Pay once when you are happy with it."],
  ["Send it to every family", "One link for groups, or a personal link for each guest with their name and their functions."],
];

const GIFTS = [
  ["Replies, counted per function", "Guests say who is coming, so the caterer gets one number for the Mehndi and another for the Walima."],
  ["A personal link for every family", "Their name on the invitation, only their functions, and the seats you have kept for them."],
  ["Directions and a calendar", "One tap to the venue on Google Maps, one tap to save the date on their phone."],
  ["A wall of wishes and duas", "Family leave messages on the invitation, and you choose which ones show."],
  ["Changes reach everyone", "Fix a time or a spelling once. Every link already sent shows the update."],
  ["Urdu, written properly", "Real Nastaliq, right to left, next to English."],
];

export default function Home() {
  const templates = listTemplates({ activeOnly: true });
  const find = (slug: string) => templates.find(t => t.slug === slug);

  const index: StageItem[] = INDEX.map(([name, urdu, href, o, slug]) => ({ name, urdu, href, o, t: find(slug)! })).filter(x => x.t);

  const byCat = templates.reduce<Record<string, TemplateRow[]>>((a, t) => { (a[t.category] ||= []).push(t); return a; }, {});
  const worlds: World[] = Object.entries(byCat).map(([name, list]) => {
    const s = STYLES[name] ?? { urdu: "", line: `${list.length} designs`, o: "wedding" as OccasionKey };
    return { name, urdu: s.urdu, line: s.line, o: s.o, count: list.length, t: list.find(x => x.featured) ?? list[0], href: `/designs?c=${encodeURIComponent(name)}` };
  });

  return (
    <>
      <Stage items={index} />

      {/* Art styles */}
      <section id="occasions" className="scroll-mt-20 border-t border-[#CFCBC0]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 py-24 lg:py-32">
          <InView className="grid lg:grid-cols-[1fr_1fr] gap-8 items-end mb-14">
            <h2 className="nr-serif text-[44px] sm:text-[60px] leading-[1] max-w-[12ch]">{["One way", "Two ways", "Three ways", "Four ways", "Five ways", "Six ways", "Seven ways", "Eight ways", "Nine ways", "Ten ways"][worlds.length - 1] ?? "Many ways"} to say <em>you are invited</em></h2>
            <p className="text-[17px] text-[#575E7E] max-w-[46ch] lg:justify-self-end">Royal courts, painted florals, sacred arches, quiet modern type and party colour. Each style has its own opening, its own ornament and its own music. Every one works for every occasion.</p>
          </InView>
          <InView delay={100}><Worlds worlds={worlds} /></InView>
          <p className="mt-8 text-[15.5px]"><Link href="/designs" className="nr-link">Browse all {templates.length} designs</Link></p>
        </div>
      </section>

      {/* What the invitation carries */}
      <section className="bg-[#E9E7E0]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 py-24 lg:py-32 grid lg:grid-cols-[.9fr_1.1fr] gap-14 lg:gap-24">
          <InView>
            <p className="nr-urdu text-[#B8893A] text-[24px] leading-[2]" lang="ur" dir="rtl" style={{ textAlign: "left" }}>صرف کارڈ نہیں</p>
            <h2 className="nr-serif text-[44px] sm:text-[60px] leading-[1] mt-2 max-w-[11ch]">More than a card on a phone</h2>
            <p className="mt-6 text-[17px] text-[#575E7E] max-w-[40ch]">A paper card is finished the moment it is printed. This one keeps working until the last guest has gone home.</p>
          </InView>
          <dl className="grid sm:grid-cols-2 gap-x-12">
            {GIFTS.map(([h, d], n) => (
              <InView key={h} delay={(n % 2) * 80} className="py-6 border-t border-[#CFCBC0]">
                <dt className="nr-serif text-[26px] leading-tight">{h}</dt>
                <dd className="mt-2 text-[#575E7E] leading-relaxed">{d}</dd>
              </InView>
            ))}
          </dl>
        </div>
      </section>

      {/* How it works, beside the live invitation */}
      <section id="how" className="scroll-mt-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 py-24 lg:py-32 grid lg:grid-cols-[1.1fr_.9fr] gap-16 lg:gap-24 items-center">
          <div>
            <InView>
              <h2 className="nr-serif text-[44px] sm:text-[60px] leading-[1] max-w-[13ch]">From a name to every phone in the family</h2>
            </InView>
            <ol className="mt-14 relative border-l border-[#CFCBC0] ml-3">
              {STEPS.map(([h, d], n) => (
                <InView key={h} delay={n * 90} className="relative pl-10 pb-10 last:pb-0">
                  <span className="absolute -left-[15px] top-0 w-[30px] h-[30px] rounded-full bg-[#F3F2EE] border border-[#1F2B5C] grid place-items-center nr-serif text-[16px] text-[#1F2B5C]">{n + 1}</span>
                  <p className="nr-serif text-[28px] leading-tight">{h}</p>
                  <p className="mt-2 text-[#575E7E] max-w-[48ch] leading-relaxed">{d}</p>
                </InView>
              ))}
            </ol>
          </div>
          <InView delay={120} id="live-demo" className="scroll-mt-24">
            <div className="nr-girih rounded-[2px] px-6 sm:px-12 py-12 flex flex-col items-center">
              <div className="w-full max-w-[320px] nr-phone">
                <div className="nr-screen h-[min(620px,74vh)]">
                  <iframe src="/demo/rasm?embed=1" title="A live invitation you can open and scroll" className="w-full h-full border-0" loading="lazy" />
                </div>
              </div>
              <p className="mt-6 text-center text-[#F3F2EE]/75 text-[15px] max-w-[30ch]">This one is live. Tap to open it, then scroll through it the way a guest would.</p>
            </div>
          </InView>
        </div>
      </section>

      {/* Closing with the seal */}
      <section className="border-t border-[#CFCBC0]">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 py-24 lg:py-28 grid md:grid-cols-[1fr_auto] gap-12 items-center">
          <InView>
            <p className="nr-urdu text-[#B8893A] text-[26px] leading-[2]" lang="ur" dir="rtl" style={{ textAlign: "left" }}>آپ کی خوشی، ہر گھر تک</p>
            <h2 className="nr-serif text-[48px] sm:text-[72px] leading-[.98] mt-2 max-w-[14ch]">Your celebration, at every door</h2>
            <p className="mt-6 text-[#575E7E] text-[17px] max-w-[44ch]">Try any design with your own names, free. You only pay when you are ready to send it.</p>
            <div className="mt-8 flex flex-wrap gap-6 items-center text-[15.5px]">
              <Link href="/pricing" className="nr-link">See pricing</Link>
              <Link href="/contact" className="nr-link">Ask about a custom design</Link>
            </div>
          </InView>
          <InView delay={150} className="justify-self-start md:justify-self-end">
            <Link href="/designs" className="nr-seal" aria-label="Begin an invitation">
              <span className="text-center leading-tight">
                <span className="nr-urdu block text-[30px] leading-[1.6]" lang="ur">آغاز</span>
                <span className="block text-[13px] tracking-[.06em] mt-1">Begin an invitation</span>
              </span>
            </Link>
          </InView>
        </div>
      </section>
    </>
  );
}
