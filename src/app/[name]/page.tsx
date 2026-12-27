import { notFound } from "next/navigation";
import { resolveLink } from "@/lib/links";
import { meta, renderInvite } from "../i/render";
import SitePage, { generateMetadata as siteMeta } from "../w/[site]/page";

/** noorerasm.com/<name>: a customer's own short link. Shows the card or Dawatnama right here, without a redirect. */
export async function generateMetadata({ params }: { params: Promise<{ name: string }> }) {
  const l = resolveLink((await params).name.toLowerCase());
  if (!l) return {};
  return l.kind === "card" ? meta(l.target) : siteMeta({ params: Promise.resolve({ site: l.target }) });
}

export default async function NamedLink({ params, searchParams }: { params: Promise<{ name: string }>; searchParams: Promise<{ f?: string; phone?: string }> }) {
  const [{ name }, { f, phone }] = await Promise.all([params, searchParams]);
  const l = resolveLink(name.toLowerCase());
  if (!l) notFound();
  if (l.kind === "card") return renderInvite(l.target, { only: f, phone: !!phone });
  return SitePage({ params: Promise.resolve({ site: l.target }) });
}
