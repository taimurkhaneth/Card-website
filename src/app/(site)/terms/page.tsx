import { PageHero } from "@/components/site/PageHero";
import { getSetting } from "@/lib/repo";
export const metadata = { title: "Terms and refunds" };
export default function Terms() {
  const name = getSetting("site_name");
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Terms and refunds"]]} title="Terms and refunds" />
    <div className="mx-auto max-w-[760px] px-5 pt-12 pb-24">
      <div className="mt-8 grid gap-6 text-ink-soft leading-relaxed">
        <section><h2 className="text-kohl font-semibold text-xl mb-2">What you buy</h2><p>A one-time payment activates one invitation on {name} with the plan you chose. You can edit it as often as you like. There is no subscription.</p></section>
        <section><h2 className="text-kohl font-semibold text-xl mb-2">Your content</h2><p>You are responsible for the names, photos, music and wording you add, and for having the right to use them. We may remove content that is unlawful or abusive.</p></section>
        <section><h2 className="text-kohl font-semibold text-xl mb-2">Refunds</h2><p>If something is wrong with your invitation or your payment, message us and we will sort it out with you. Full refund terms will be published here.</p></section>
        <section><h2 className="text-kohl font-semibold text-xl mb-2">How long invitations stay online</h2><p>Invitations have no expiry date today. Message us to take yours down or keep it for a specific time.</p></section>
      </div>
    </div>
    </>
  );
}
