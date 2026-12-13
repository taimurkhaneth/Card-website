import Link from "next/link";
import { notFound } from "next/navigation";
import { listTemplates } from "@/lib/repo";
import { DesignCard } from "@/components/site/DesignCard";
import { OCCASIONS, OCCASION_BY_KEY, isOccasion, type OccasionKey } from "@/lib/occasions";

/* Wedding function pages kept from the first version (their links are already shared). */
const WEDDING_PAGES: Record<string, { title: string; h1: string; intro: string; cats: string[] }> = {
  nikah: { title: "Digital Nikkah invitations", h1: "Nikkah invitations that open on every phone", intro: "Bismillah at the top, a verse of your choice, and the Nikkah time, venue and directions in one tap.", cats: ["Islamic", "Signature", "Classic", "Modern"] },
  mehndi: { title: "Mehndi invitations", h1: "Mehndi invitations with colour and noise", intro: "Marigold, turmeric and rani pink for the loudest night of the wedding. Add the Dholki and Mayun too.", cats: ["Mehndi", "Classic"] },
  baraat: { title: "Baraat invitations", h1: "Baraat invitations worth an entrance", intro: "Velvet, gold and a proper reveal. Guests get the arrival time, the venue and a map pin.", cats: ["Luxury", "Signature", "Islamic", "Film"] },
  walima: { title: "Walima invitations", h1: "Walima invitations, elegant and simple", intro: "Send the Walima on its own to colleagues and friends, or as part of the full wedding invitation.", cats: ["Luxury", "Signature", "Modern", "Classic"] },
  dholki: { title: "Dholki invitations", h1: "Dholki and Mayun invitations", intro: "Bright, playful invitations for the evenings before the wedding. Each guest sees only the evenings you invite them to.", cats: ["Mehndi"] },
};

export async function generateMetadata({ params }: { params: Promise<{ occasion: string }> }) {
  const k = (await params).occasion;
  if (isOccasion(k)) return { title: `${OCCASION_BY_KEY[k].label} invitations`, description: OCCASION_BY_KEY[k].intro };
  const w = WEDDING_PAGES[k];
  return w ? { title: w.title, description: w.intro } : {};
}

export default async function Occasion({ params }: { params: Promise<{ occasion: string }> }) {
  const k = (await params).occasion;
  const all = listTemplates({ activeOnly: true });
  let h1: string, intro: string, occ: OccasionKey, list = all;
  if (isOccasion(k)) {
    const o = OCCASION_BY_KEY[k];
    h1 = o.heading; intro = o.intro; occ = o.key;
    const order = o.designs;
    list = [...all].sort((a, b) => (order.indexOf(a.slug) + 1 || 99) - (order.indexOf(b.slug) + 1 || 99));
  } else if (WEDDING_PAGES[k]) {
    const w = WEDDING_PAGES[k];
    h1 = w.h1; intro = w.intro; occ = "wedding";
    list = all.filter(t => t.kind === "wedding" && w.cats.includes(t.category));
  } else notFound();

  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-24">
      <nav className="text-sm text-ink-soft mb-6" aria-label="Breadcrumb">
        <Link href="/designs" className="hover:text-kohl">Invitations</Link> <span aria-hidden>/</span> <span>{OCCASION_BY_KEY[occ].label}</span>
      </nav>
      <h1 className="font-display text-[44px] sm:text-[64px] leading-[1] max-w-[18ch]">{h1}</h1>
      <p className="text-ink-soft text-lg mt-5 max-w-[58ch] leading-relaxed">{intro}</p>
      <div className="flex flex-wrap gap-2 mt-8">
        {OCCASIONS.map(o => (
          <Link key={o.key} href={`/invitations/${o.key}`} aria-current={o.key === occ && isOccasion(k) ? "page" : undefined}
            className={`px-3.5 py-1.5 rounded-full text-[14px] ${o.key === occ && isOccasion(k) ? "bg-kohl text-paper" : "bg-white ring-1 ring-[#E6D0C9] hover:ring-kohl"}`}>{o.label}</Link>
        ))}
      </div>
      <p className="text-[15px] text-ink-soft mt-10 mb-8">Every design below shows sample wording for this occasion. Open one to try it with your own.</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">{list.map(t => <DesignCard key={t.id} t={t} occasion={occ} />)}</div>
    </div>
  );
}
