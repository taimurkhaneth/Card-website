import { notFound } from "next/navigation";
import { preload } from "react-dom";
import Invitation from "@/components/invite/Invitation";
import { getSetting, templateBySlug } from "@/lib/repo";
import { demoData } from "@/lib/demo";
import { isOccasion, occasionForTemplate } from "@/lib/occasions";
import { applyArtSample } from "@/lib/art-sample";
import { PhoneStage } from "@/components/invite/PhoneStage";
import { stageColours } from "@/lib/stage";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = templateBySlug((await params).slug);
  return { title: t ? `${t.name} live demo` : "Demo" };
}

export default async function Demo({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ embed?: string; o?: string; phone?: string }> }) {
  const [{ slug }, { embed, o, phone }] = await Promise.all([params, searchParams]);
  const t = templateBySlug(slug);
  if (!t || !t.active) notFound();
  if (t.art?.image) preload(t.art.image, { as: "image", fetchPriority: "high" });
  const own = occasionForTemplate(t);
  const base = demoData(isOccasion(o) ? o : own);
  const demo = !isOccasion(o) || o === own ? applyArtSample(base.content, base.events, t.art) : base;
  const events = demo.events;
  const content = { ...demo.content, musicUrl: demo.content.musicUrl || t.music || "" };
  const card = (
    <Invitation mode="demo" template={t} content={content} events={events}
      notice={embed ? undefined : t.art?.fixed ? "Sample card. We prepare it with your names and dates." : "Sample invitation. Your own names and dates go here."} brand={getSetting("site_name")} />
  );
  if (embed) return card;
  if (phone) return <>{card}<style>{".inv-notice{top:58px!important}html{scrollbar-width:none}html::-webkit-scrollbar{display:none}"}</style></>;
  const c = stageColours(t);
  return <PhoneStage kind="demo" stage={c.stage} top={c.top} design={{ slug: t.slug, name: t.name, fixed: !!t.art?.fixed }}>{card}</PhoneStage>;
}
