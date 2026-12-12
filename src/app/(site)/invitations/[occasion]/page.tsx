import Link from "next/link";
import { notFound } from "next/navigation";
import { listTemplates } from "@/lib/repo";
import { DesignCard } from "@/components/site/DesignCard";

const OCC: Record<string, { title: string; h1: string; intro: string; cats?: string[]; kind?: string }> = {
  nikah: { title: "Digital Nikkah cards", h1: "Nikkah cards that open on every phone", intro: "Bismillah at the top, an ayah of your choice, and the Nikkah time, venue and directions in one tap. Send it to the whole family on WhatsApp.", cats: ["Islamic", "Classic", "Modern"] },
  mehndi: { title: "Mehndi invitation cards", h1: "Mehndi cards with colour and noise", intro: "Marigold, turmeric and rani pink for the loudest night of the wedding. Add the dholki and mayun too.", cats: ["Mehndi", "Classic"] },
  baraat: { title: "Baraat cards", h1: "Baraat cards worth an entrance", intro: "Velvet, gold and a proper reveal. Guests get the arrival time, the hall and a map pin to the right gate.", cats: ["Luxury", "Islamic", "Film"] },
  walima: { title: "Walima cards", h1: "Walima invitations, elegant and simple", intro: "Send the Walima on its own to colleagues and friends, or as part of the full wedding card.", cats: ["Luxury", "Modern", "Classic"] },
  dholki: { title: "Dholki invitation cards", h1: "Dholki and Mayun invitations", intro: "Bright, playful cards for the evenings before the wedding. Each guest sees only the evenings you invite them to.", cats: ["Mehndi"] },
  birthday: { title: "Birthday invitations", h1: "Birthday invitations that pop open", intro: "A gift box, confetti and a big age number. Replies come straight to your dashboard so you know how much cake to order.", kind: "birthday" },
};

export async function generateMetadata({ params }: { params: Promise<{ occasion: string }> }) {
  const o = OCC[(await params).occasion];
  return o ? { title: o.title, description: o.intro } : {};
}

export default async function Occasion({ params }: { params: Promise<{ occasion: string }> }) {
  const o = OCC[(await params).occasion];
  if (!o) notFound();
  const all = listTemplates({ activeOnly: true });
  const list = o.kind ? all.filter(t => t.kind === o.kind) : all.filter(t => t.kind === "wedding" && (!o.cats || o.cats.includes(t.category)));
  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-24">
      <h1 className="font-display text-[44px] sm:text-[60px] leading-[1.02] max-w-[18ch]">{o.h1}</h1>
      <p className="text-ink-soft text-lg mt-4 max-w-[58ch]">{o.intro}</p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 mt-14">{list.map(t => <DesignCard key={t.id} t={t} />)}</div>
      <div className="mt-16"><Link href="/designs" className="btn btn-ghost">See every design</Link></div>
    </div>
  );
}
