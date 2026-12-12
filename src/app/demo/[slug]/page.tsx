import { notFound } from "next/navigation";
import Invitation from "@/components/invite/Invitation";
import { getSetting, templateBySlug } from "@/lib/repo";
import { demoData } from "@/lib/demo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const t = templateBySlug((await params).slug);
  return { title: t ? `${t.name} live demo` : "Demo" };
}

export default async function Demo({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ embed?: string }> }) {
  const [{ slug }, { embed }] = await Promise.all([params, searchParams]);
  const t = templateBySlug(slug);
  if (!t) notFound();
  const { content, events } = demoData(t.kind);
  return (
    <Invitation mode="demo" template={t} content={content} events={events}
      notice={embed ? undefined : "Sample card. Your own names and dates go here."} brand={getSetting("site_name")} />
  );
}
