import { PageHero } from "@/components/site/PageHero";
import { FaqList } from "@/components/site/Faq";
import { getSettings } from "@/lib/repo";
import { waLink } from "@/lib/format";

export const metadata = { title: "Questions" };

export default function FaqPage() {
  const s = getSettings();
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["FAQ"]]} title="Questions, answered" script="everything you need to know" />
    <div className="mx-auto max-w-[900px] px-5 pt-12 pb-24">
      <FaqList />
      <p className="mt-10 text-lg">Something else? {s.whatsapp
        ? <a className="text-anaar font-medium hover:underline" href={waLink(s.whatsapp, "Hi, I have a question")} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
        : <a className="text-anaar font-medium hover:underline" href={`mailto:${s.support_email}`}>Email us</a>}.</p>
    </div>
    </>
  );
}
