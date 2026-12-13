import { invitationOgImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Invitation";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return invitationOgImage((await params).slug);
}
