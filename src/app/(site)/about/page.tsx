import { PageHero } from "@/components/site/PageHero";
import Link from "next/link";
import { getSetting } from "@/lib/repo";

export const metadata = { title: "About" };

export default function About() {
  const name = getSetting("site_name");
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["About"]]} title="Why we make digital invitations" script="every rasm, beautifully" />
    <div className="mx-auto max-w-[760px] px-5 pt-12 pb-24">
      <div className="mt-8 grid gap-5 text-lg leading-relaxed text-ink-soft">
        <p>Printed cards arrive late, carry the wrong spelling of somebody&rsquo;s name, and cannot be changed once they are out. Half the family lives in another city or another country, and the card reaches them as a blurry photo on WhatsApp anyway.</p>
        <p>{name} makes the card a page instead. It opens on any phone, shows each family only the functions they are invited to, takes them to the venue in one tap, and tells you who is coming. When the Mehndi moves to the next evening, you change it once and everyone sees it.</p>
        <p>Urdu is set properly in Nastaliq, right to left. We still believe a wedding card should feel like a wedding card, so the paper, the gold and the flowers are all there. They just open on a phone now.</p>
      </div>
      <Link href="/designs" className="btn btn-primary mt-10">See the designs</Link>
    </div>
    </>
  );
}
