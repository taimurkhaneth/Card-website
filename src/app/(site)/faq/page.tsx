import { FaqList } from "@/components/site/Faq";
import { getSettings } from "@/lib/repo";
import { waLink } from "@/lib/format";

export const metadata = { title: "Questions" };

export default function FaqPage() {
  const s = getSettings();
  return (
    <div className="mx-auto max-w-[900px] px-5 pt-14 pb-24">
      <h1 className="font-display text-[44px] sm:text-[60px] leading-[1.02] mb-10">Questions</h1>
      <FaqList />
      <p className="mt-10 text-lg">Something else? <a className="text-anaar font-medium hover:underline" href={waLink(s.whatsapp, "Hi, I have a question")} target="_blank" rel="noreferrer">Message us on WhatsApp</a>.</p>
    </div>
  );
}
