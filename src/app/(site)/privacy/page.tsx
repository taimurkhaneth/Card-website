import { PageHero } from "@/components/site/PageHero";
import { getSetting } from "@/lib/repo";
export const metadata = { title: "Privacy" };
export default function Privacy() {
  const name = getSetting("site_name");
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Privacy"]]} title="Privacy" />
    <div className="mx-auto max-w-[760px] px-5 pt-12 pb-24">
      <div className="mt-8 grid gap-6 text-ink-soft leading-relaxed">
        <p>{name} stores what you put on your card, your guest list and the replies guests send, so that the card works. We do not sell this information or use it for advertising.</p>
        <p>Cards are not listed in search engines. Anyone with the link can open a card, so share personal guest links only with the guest they are for.</p>
        <p>Payment receipts you upload are seen only by our team to confirm your payment. To delete your account and invitations, message us and we will remove them.</p>
      </div>
    </div>
    </>
  );
}
