import { notFound } from "next/navigation";
import { resolveLink } from "@/lib/links";
import { meta, renderInvite } from "../../i/render";

/** noorerasm.com/<name>/<guest>: a guest's personal invitation on the short link. */
export async function generateMetadata({ params }: { params: Promise<{ name: string }> }) {
  const l = resolveLink((await params).name.toLowerCase());
  return l?.kind === "card" ? meta(l.target) : {};
}

export default async function GuestOnNamedLink({ params }: { params: Promise<{ name: string; token: string }> }) {
  const { name, token } = await params;
  const l = resolveLink(name.toLowerCase());
  if (!l || l.kind !== "card") notFound();
  return renderInvite(l.target, { token });
}
