import { listTemplates } from "@/lib/repo";
import { Gallery } from "@/components/site/Gallery";

export const metadata = { title: "Invitation designs" };

export default async function Designs({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const templates = listTemplates({ activeOnly: true });
  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-14 pb-24">
      <h1 className="font-display text-[44px] sm:text-[60px] leading-[1.02]">Choose a design</h1>
      <p className="text-ink-soft text-lg mt-4 max-w-[56ch]">Every design works for Mehndi, Nikkah, Baraat and Walima. Open one to see it move, then try it with your own names for free.</p>
      <div className="mt-12"><Gallery templates={templates} initial={c} /></div>
    </div>
  );
}
