import { notFound, redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { createInvitation, templateBySlug } from "@/lib/repo";
import { isOccasion } from "@/lib/occasions";

export default async function Start({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ o?: string }> }) {
  const [{ slug }, { o }] = await Promise.all([params, searchParams]);
  const occ = isOccasion(o) ? o : undefined;
  const back = `/start/${slug}${occ ? `?o=${occ}` : ""}`;
  const t = templateBySlug(slug);
  if (!t || !t.active) notFound();
  const u = await currentUser();
  if (!u) redirect(`/signup?next=${encodeURIComponent(back)}&design=${encodeURIComponent(t.name)}`);
  const id = createInvitation(u.id, t, occ);
  redirect(`/dashboard/invitations/${id}?welcome=1`);
}
