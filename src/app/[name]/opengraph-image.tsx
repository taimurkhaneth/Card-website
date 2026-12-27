import { notFound } from "next/navigation";
import { invitationOgImage, ogSize } from "@/lib/og";
import { resolveLink } from "@/lib/links";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Invitation";

/** The picture WhatsApp shows when a short link is shared. */
export default async function Image({ params }: { params: Promise<{ name: string }> }) {
  const l = resolveLink((await params).name.toLowerCase());
  if (!l || l.kind !== "card") notFound();
  return invitationOgImage(l.target);
}
