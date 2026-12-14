import { listTemplates } from "@/lib/repo";
import { Catalog } from "@/components/site/Catalog";
import { VIDEOS } from "@/lib/videos";

export const metadata = { title: "Invitation designs" };

export default async function Designs({ searchParams }: { searchParams: Promise<{ c?: string; o?: string; f?: string }> }) {
  const { c, o, f } = await searchParams;
  const templates = listTemplates({ activeOnly: true });
  return <Catalog templates={templates} videos={VIDEOS} initialOcc={o} initialStyle={c} initialFormat={f} />;
}
