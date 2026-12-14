import { notFound } from "next/navigation";
import Invitation from "@/components/invite/Invitation";
import { getSetting, templateBySlug } from "@/lib/repo";
import { demoData } from "@/lib/demo";
import { isOccasion, occasionForTemplate } from "@/lib/occasions";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = templateBySlug((await params).slug);
  return { title: t ? `${t.name} live demo` : "Demo" };
}

export default async function Demo({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ embed?: string; o?: string }> }) {
  const [{ slug }, { embed, o }] = await Promise.all([params, searchParams]);
  const t = templateBySlug(slug);
  if (!t || !t.active) notFound();
  const demo = demoData(isOccasion(o) ? o : occasionForTemplate(t));
  const events = demo.events;
  const content = { ...demo.content, musicUrl: demo.content.musicUrl || t.music || "" };
  return (
    <Invitation mode="demo" template={t} content={content} events={events}
      notice={embed ? undefined : "Sample invitation. Your own names and dates go here."} brand={getSetting("site_name")} />
  );
}
