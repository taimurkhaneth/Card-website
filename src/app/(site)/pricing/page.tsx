import { PageHero } from "@/components/site/PageHero";
import { getSettings, listTemplates } from "@/lib/repo";
import { Pricing } from "@/components/site/Pricing";
import { FaqList, FAQS } from "@/components/site/Faq";

export const metadata = { title: "Pricing" };

export default function PricingPage() {
  const s = getSettings();
  const t = listTemplates({ activeOnly: true });
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Pricing"]]} title="Pricing" script="one clear price, paid once" />
    <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-24">
      <div className="text-center mb-12">
        <p className="text-ink-soft text-lg mt-4 max-w-[52ch] mx-auto">No subscription and no charge per guest. Try any design for free and pay only when you are ready to send it.</p>
      </div>
      <Pricing fromPkr={Math.min(...t.map(x => x.pricePkr))} fromUsd={Math.min(...t.map(x => x.priceUsd))} guestPkr={+s.guest_plan_pkr} guestUsd={+s.guest_plan_usd} setupPkr={+s.setup_pkr} setupUsd={+s.setup_usd} customPkr={+s.custom_from_pkr} customUsd={+s.custom_from_usd} />
      <div className="max-w-[900px] mx-auto mt-24">
        <h2 className="font-display text-4xl mb-8">About paying</h2>
        <FaqList items={FAQS.filter(f => /pay|refund|guest list|online/i.test(f.q))} />
      </div>
    </div>
    </>
  );
}
