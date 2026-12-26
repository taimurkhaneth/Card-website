import { listTemplates } from "@/lib/repo";
import { Catalog } from "@/components/site/Catalog";

export const metadata = { title: "Invitation designs" };

export default async function Designs({ searchParams }: { searchParams: Promise<{ c?: string; o?: string; f?: string; s?: string; fn?: string; col?: string; q?: string; n?: string }> }) {
  const { c, o, f, s, fn, col, q, n } = await searchParams;
  const templates = listTemplates({ activeOnly: true });
  return <Catalog templates={templates} initialOcc={o} initialStyle={c} initialFormat={f} initial={{ s, fn, col, q, n }} />;
}
