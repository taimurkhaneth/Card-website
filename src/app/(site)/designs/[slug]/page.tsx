import Link from "next/link";
import { notFound } from "next/navigation";
import { listTemplates, templateBySlug } from "@/lib/repo";
import { money } from "@/lib/format";
import { DesignPreview } from "@/components/site/DesignPreview";
import { PlanCards } from "@/components/site/PlanCards";
import { ArchCard } from "@/components/site/ArchCard";
import { startWithTemplate } from "@/app/actions/invitations";
import { OCCASIONS, OCCASION_BY_KEY, isOccasion, occasionForTemplate } from "@/lib/occasions";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = templateBySlug((await params).slug);
  return { title: t ? `${t.name} invitation` : "Design", description: t?.description };
}

export default async function DesignPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ o?: string }> }) {
  const [{ slug }, { o }] = await Promise.all([params, searchParams]);
  const t = templateBySlug(slug);
  if (!t || !t.active) notFound();
  const pool = listTemplates({ activeOnly: true }).filter(x => x.id !== t.id);
  const others = [...pool.filter(x => x.art && x.kind === t.kind && x.category === t.category), ...pool.filter(x => x.art && x.kind === t.kind && x.category !== t.category), ...pool.filter(x => x.kind === t.kind && !x.art)].slice(0, 4);
  const occ = isOccasion(o) ? o : occasionForTemplate(t);
  const fn = t.occasion || OCCASION_BY_KEY[occ].label;
  const occLabel = OCCASION_BY_KEY[occ].label;
  const isWedding = occ === "wedding";

  return (
    <>
      <div className="mx-auto max-w-[1200px] px-5 pt-10 pb-24">
        <nav className="text-[13px] text-[#4E5E4A] mb-8" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">Home</Link> <span aria-hidden>/</span> <Link href="/designs" className="hover:underline">Invitations</Link> <span aria-hidden>/</span> <span aria-current="page">{t.name}</span>
        </nav>
        <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
          <div className="lg:sticky lg:top-24">
            <DesignPreview t={t} occasion={occ} primary={t.art?.fixed
              ? <Link href="/contact" className="dp-btn dp-main">Order this card</Link>
              : <form action={startWithTemplate} className="contents"><input type="hidden" name="slug" value={t.slug} /><input type="hidden" name="o" value={occ} /><button className="dp-btn dp-main">Try it free</button></form>} />
            <p className="text-center text-sm text-ink-soft mt-4">This is the real card. Tap it, scroll it, try the RSVP.</p>
          </div>
          <div>
            <p className="text-[12.5px] tracking-[.18em] text-[#4E5E4A]">{`${fn} · ${t.category} · ${t.format}`.toUpperCase()}</p>
            <h1 className="font-display text-[44px] sm:text-[64px] leading-[1.02] mt-2 text-balance">{t.name}</h1>
            <p className="font-script text-[30px] sm:text-[34px] text-[#9C7B45] leading-tight mt-2 text-balance">{t.tagline}</p>
            <p className="text-[18px] mt-4 max-w-[50ch] leading-relaxed text-[#3E4D3A]">{t.description}</p>

            <div className="mt-8">
              <p className="text-[34px] sm:text-[38px] font-semibold leading-none">{money(t.pricePkr, "PKR")}</p>
              <p className="text-ink-soft mt-2 text-[15px]">{money(t.priceUsd, "USD")} from abroad · one payment, no subscription</p>
            </div>

            {!t.art?.fixed && <div className="mt-8">
              <p className="text-[12.5px] tracking-[.18em] font-semibold mb-3">SEE IT FOR YOUR OCCASION</p>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map(x => (
                  <Link key={x.key} href={`/designs/${t.slug}?o=${x.key}`} scroll={false} aria-current={x.key === occ ? "true" : undefined}
                    className={`px-3.5 py-1.5 rounded-full text-[14px] transition ${x.key === occ ? "bg-kohl text-paper" : "bg-[#FBF8F2] ring-1 ring-[#D8CBAE] hover:ring-kohl"}`}>
                    {x.label}
                  </Link>
                ))}
              </div>
            </div>}

            <div className="mt-7 flex flex-wrap gap-3">
              {t.art?.fixed ? (
                <Link href="/contact" className="btn btn-primary text-lg px-7 py-3.5">Order this design</Link>
              ) : (
                <form action={startWithTemplate}>
                  <input type="hidden" name="slug" value={t.slug} />
                  <input type="hidden" name="o" value={occ} />
                  <button className="btn btn-primary text-[16px] min-[360px]:text-lg px-5 min-[360px]:px-7 py-3.5 w-full sm:w-auto whitespace-normal text-center">Try it free with your details</button>
                </form>
              )}
              <Link href={`/demo/${t.slug}?o=${occ}`} target="_blank" className="btn btn-ghost text-lg px-7 py-3.5">Open full screen</Link>
            </div>
            {t.art?.fixed ? <p className="text-sm text-ink-soft mt-3">A finished card with music. Send us your names, date and venue and we prepare it for you.</p> : <p className="text-sm text-ink-soft mt-3">Starts with sample wording for {occLabel.toLowerCase() === "eid and religious" ? "Eid" : occLabel.toLowerCase()}, which you replace. No payment needed to try.</p>}

            <section className="mt-10" aria-labelledby="plans">
              <h2 id="plans" className="font-display text-[26px] sm:text-3xl">Choose how you send it</h2>
              <p className="text-ink-soft mt-1 mb-5 text-[15px]">Any design can go out as a card or as a full Dawatnama.</p>
              <PlanCards current={t.format === "static" ? "still" : "animated"} compact />
            </section>

            <div className="thread my-12" />

            <h2 className="font-display text-3xl">What comes with it</h2>
            <dl className="mt-6 grid sm:grid-cols-2 gap-x-10">
              {(t.art?.fixed ? [
                ["Artwork", "A finished, fully painted card with its wording laid out."],
                ["Your details", "Send us the names, date and venue, and we prepare the card with them."],
                ["Music", "Plays its soundtrack when your guests open it."],
              ] : [
                ["Functions", isWedding ? "Starts with Mehndi, Nikkah and Walima. Add Dholki, Mayun, Qawwali Night or anything else." : "Add as many parts of the day as you like."],
                ["Wording", "Every line is yours to change, in English and Urdu."],
                ["For guests", "Directions, add to calendar, countdown, RSVP and tap-to-call contacts."],
                ["Music", t.music ? "Comes with a soundtrack in the demo. Use it, or upload your own." : "Upload your own track. It plays after the guest opens the card."],
                ["Guest list", "Want a private link for every family? Choose the Dawatnama with guest list, Rs 10,000."],
                ["Changes", "Edit any time. Cards you have already sent update by themselves."],
              ]).map(([k, v]) => (
                <div key={k} className="py-4 border-t border-[#D8CBAE]">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-ink-soft mt-1 leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
      {others.length > 0 && (
        <section className="bg-[#EFE9DC]/60 border-t border-[#E2D8C2]">
          <div className="mx-auto max-w-[1200px] px-5 py-20">
            <p className="font-script text-[40px] text-[#9C7B45] leading-none text-center">You may also love</p>
            <h2 className="font-display text-[34px] mb-10 text-center">More in this style</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 sm:gap-x-6 gap-y-6 sm:gap-y-10">{others.map(o => <ArchCard key={o.id} t={o} />)}</div>
          </div>
        </section>
      )}
    </>
  );
}
