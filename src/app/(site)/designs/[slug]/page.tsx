import Link from "next/link";
import { notFound } from "next/navigation";
import { getSettings, listTemplates, templateBySlug } from "@/lib/repo";
import { money } from "@/lib/format";
import { DesignPreview } from "@/components/site/DesignPreview";
import { DesignCard } from "@/components/site/DesignCard";
import { startWithTemplate } from "@/app/actions/invitations";
import { OCCASIONS, OCCASION_BY_KEY, isOccasion, occasionForKind } from "@/lib/occasions";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = templateBySlug((await params).slug);
  return { title: t ? `${t.name} invitation` : "Design", description: t?.description };
}

export default async function DesignPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ o?: string }> }) {
  const [{ slug }, { o }] = await Promise.all([params, searchParams]);
  const t = templateBySlug(slug);
  if (!t || !t.active) notFound();
  const s = getSettings();
  const others = listTemplates({ activeOnly: true }).filter(x => x.id !== t.id && x.kind === t.kind).slice(0, 3);
  const occ = isOccasion(o) ? o : occasionForKind(t.kind);
  const occLabel = OCCASION_BY_KEY[occ].label;
  const isWedding = occ === "wedding";

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-24">
        <nav className="text-sm text-ink-soft mb-8" aria-label="Breadcrumb">
          <Link href="/designs" className="hover:text-anaar">Designs</Link> <span aria-hidden>/</span> <span>{t.category}</span>
        </nav>
        <div className="grid lg:grid-cols-[minmax(0,420px)_1fr] gap-14 items-start">
          <div className="lg:sticky lg:top-24">
            <DesignPreview t={t} occasion={occ} />
            <p className="text-center text-sm text-ink-soft mt-4">This is the real card. Tap it, scroll it, try the RSVP.</p>
          </div>
          <div>
            <p className="text-ink-soft">{t.category}</p>
            <h1 className="font-display text-[48px] sm:text-[64px] leading-[1]">{t.name}</h1>
            <p className="text-xl mt-4 max-w-[46ch] leading-relaxed">{t.description}</p>

            <div className="mt-8 flex items-baseline gap-3">
              <span className="text-3xl font-semibold">{money(t.pricePkr, "PKR")}</span>
              <span className="text-ink-soft">or {money(t.priceUsd, "USD")} from abroad</span>
            </div>

            <div className="mt-8">
              <p className="text-[15px] font-medium mb-3">See it as</p>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map(x => (
                  <Link key={x.key} href={`/designs/${t.slug}?o=${x.key}`} scroll={false} aria-current={x.key === occ ? "true" : undefined}
                    className={`px-3.5 py-1.5 rounded-full text-[14px] transition ${x.key === occ ? "bg-kohl text-paper" : "bg-white ring-1 ring-[#E6D0C9] hover:ring-kohl"}`}>
                    {x.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <form action={startWithTemplate}>
                <input type="hidden" name="slug" value={t.slug} />
                <input type="hidden" name="o" value={occ} />
                <button className="btn btn-primary text-lg px-7 py-3.5">Try it free with your details</button>
              </form>
              <Link href={`/demo/${t.slug}?o=${occ}`} target="_blank" className="btn btn-ghost text-lg px-7 py-3.5">Open full screen</Link>
            </div>
            <p className="text-sm text-ink-soft mt-3">Starts with sample wording for {occLabel.toLowerCase() === "eid and religious" ? "Eid" : occLabel.toLowerCase()}, which you replace. No payment needed to try.</p>

            <div className="thread my-12" />

            <h2 className="font-display text-3xl">What comes with it</h2>
            <dl className="mt-6 grid sm:grid-cols-2 gap-x-10">
              {[
                ["Functions", isWedding ? "Starts with Mehndi, Nikkah and Walima. Add Dholki, Mayun, Qawwali Night or anything else." : "Add as many parts of the day as you like."],
                ["Wording", "Every line is yours to change, in English and Urdu."],
                ["For guests", "Directions, add to calendar, countdown, RSVP and tap-to-call contacts."],
                ["Music", "Upload your own track. It plays after the guest opens the card."],
                ["Guest list", `Add personal guest links for ${money(+s.guest_plan_pkr, "PKR")} more, now or later.`],
                ["Changes", "Edit any time. Cards you have already sent update by themselves."],
              ].map(([k, v]) => (
                <div key={k} className="py-4 border-t border-[#E6D0C9]">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-ink-soft mt-1 leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      {others.length > 0 && (
        <section className="bg-white/60 border-t border-[#ECD9D3]">
          <div className="mx-auto max-w-[1200px] px-5 py-20">
            <h2 className="font-display text-[36px] mb-10">You might also like</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">{others.map(o => <DesignCard key={o.id} t={o} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
