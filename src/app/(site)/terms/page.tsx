import { getSetting } from "@/lib/repo";
export const metadata = { title: "Terms and refunds" };
export default function Terms() {
  const name = getSetting("site_name");
  return (
    <div className="mx-auto max-w-[760px] px-5 pt-14 pb-24">
      <h1 className="font-display text-[44px] leading-[1.05]">Terms and refunds</h1>
      <div className="mt-8 grid gap-6 text-ink-soft leading-relaxed">
        <section><h2 className="text-kohl font-semibold text-xl mb-2">What you buy</h2><p>A one-time payment activates one invitation on {name} with the plan you chose. You can edit it as often as you like. There is no subscription.</p></section>
        <section><h2 className="text-kohl font-semibold text-xl mb-2">Your content</h2><p>You are responsible for the names, photos, music and wording you add, and for having the right to use them. We may remove content that is unlawful or abusive.</p></section>
        <section><h2 className="text-kohl font-semibold text-xl mb-2">Refunds</h2><p>We refund you if the card does not work as described and we cannot fix it, or if you were charged twice. We do not refund a change of mind, but you can switch to another design of the same price or lower at no cost.</p></section>
        <section><h2 className="text-kohl font-semibold text-xl mb-2">How long cards stay online</h2><p>Cards stay online for at least twelve months after the last function date.</p></section>
      </div>
    </div>
  );
}
