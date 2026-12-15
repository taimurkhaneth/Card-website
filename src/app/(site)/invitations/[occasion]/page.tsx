import Link from "next/link";
import { notFound } from "next/navigation";
import { listTemplates } from "@/lib/repo";
import { ArchCard } from "@/components/site/ArchCard";
import { VideoCard } from "@/components/site/VideoCard";
import { VIDEOS } from "@/lib/videos";
import { PageHero } from "@/components/site/PageHero";
import { occasionForTemplate, OCCASIONS, OCCASION_BY_KEY, isOccasion, type OccasionKey } from "@/lib/occasions";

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
  const vids = VIDEOS.filter(v => v.occasionKeys.includes(k));
  let soon = false;
  if (isOccasion(k)) {
    const o = OCCASION_BY_KEY[k];
    h1 = o.heading; intro = o.intro; occ = o.key;
    const order = o.designs;
    list = all.filter(t => t.art && occasionForTemplate(t) === o.key).sort((a, b) => (order.indexOf(a.slug) + 1 || 99) - (order.indexOf(b.slug) + 1 || 99));
    /* Occasions without designs of their own borrow the closest ones, so no page is ever empty. */
    soon = !list.length && (o.key === "eid" || o.key === "milad");
    if (list.length < 8 && !soon) {
      const near: Partial<Record<OccasionKey, string[]>> = {
        bridal: ["Engagement", "Anniversary", "Wedding"], bachelor: ["Baraat", "Engagement"],
        celebration: ["Birthday", "Anniversary", "Engagement", "Eid"], corporate: ["Anniversary", "Engagement"], milad: ["Islamic", "Eid"],
      };
      const fns = near[o.key] ?? [];
      const own = new Set(list.map(t => t.id));
      list = [...list, ...all.filter(t => t.art && !own.has(t.id) && fns.includes(t.occasion)).sort((a, b) => fns.indexOf(a.occasion) - fns.indexOf(b.occasion))];
      if (!list.length) list = all.filter(t => t.art);
    }
  } else if (WEDDING_PAGES[k]) {
    const w = WEDDING_PAGES[k];
    h1 = w.h1; intro = w.intro; occ = "wedding";
    const fn: Record<string, string[]> = { nikah: ["Nikah"], mehndi: ["Mehndi"], baraat: ["Baraat"], walima: ["Walima"], dholki: ["Mehndi"] };
    list = [...all.filter(t => t.art && fn[k]?.includes(t.occasion)), ...all.filter(t => !t.art && t.kind === "wedding" && w.cats.includes(t.category))];
  } else notFound();

  return (
    <>
    <PageHero crumbs={[["Home", "/"], ["Invitations", "/designs"], [OCCASION_BY_KEY[occ].label]]} title={h1}>
      <p className="text-[17px] text-[#E3E8DD] mt-4 max-w-[60ch] mx-auto leading-relaxed">{intro}</p>
    </PageHero>
    <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-24">
      <div className="flex flex-wrap justify-center gap-2">
        {OCCASIONS.map(o => (
          <Link key={o.key} href={`/invitations/${o.key}`} aria-current={o.key === occ && isOccasion(k) ? "page" : undefined}
            className={`px-3.5 py-1.5 rounded-full text-[14px] ${o.key === occ && isOccasion(k) ? "bg-kohl text-paper" : "bg-[#FBF8F2] ring-1 ring-[#D8CBAE] hover:ring-kohl"}`}>{o.label}</Link>
        ))}
      </div>
      {!soon && <p className="text-[15px] text-ink-soft mt-8 mb-10 text-center">Every design below shows sample wording for this occasion. Open one to try it with your own.</p>}{soon && <div className="mt-8" />}
      {vids.length > 0 && (
        <div className="mb-10 sm:mb-14">
          <div className="flex items-end justify-between gap-3 mb-4">
            <h2 className="nr-serif text-[24px] sm:text-[30px] text-[#2F3B2C]">Video invitations</h2>
            <Link href="/designs?f=video" className="text-[14px] underline shrink-0">All videos</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-6">{vids.map(v => <VideoCard key={v.slug} v={v} compact />)}</div>
          <h2 className="nr-serif text-[24px] sm:text-[30px] text-[#2F3B2C] mt-12 sm:mt-16 mb-4">Card invitations</h2>
        </div>
      )}
      {soon ? (
        <div className="rounded-[20px] border border-dashed border-[#C9BFA8] bg-[#FBF8F2] px-6 py-14 text-center">
          <p className="nr-script text-[40px] text-[#9C7B45] leading-none">Coming soon</p>
          <p className="nr-serif text-[24px] mt-2">New designs for this occasion are being made</p>
          <p className="text-[15px] text-[#4E5E4A] mt-2 max-w-[46ch] mx-auto">They will appear here as soon as they are ready. Need one for your event now? We can design it for you.</p>
          <Link href="/contact" className="nr-btn nr-btn-dark mt-5 inline-flex">Request a custom design</Link>
        </div>
      ) : <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-6 sm:gap-y-10">{list.map(t => <ArchCard key={t.id} t={t} occasion={t.art ? undefined : occ} />)}</div>}
    </div>
    </>
  );
}
