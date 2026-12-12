import { notFound, redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { createInvitation, templateBySlug } from "@/lib/repo";

export default async function Start({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const t = templateBySlug(slug);
  if (!t || !t.active) notFound();
  const u = await currentUser();
  if (!u) redirect(`/signup?next=${encodeURIComponent(`/start/${slug}`)}&design=${encodeURIComponent(t.name)}`);
  const id = createInvitation(u.id, t);
  redirect(`/dashboard/invitations/${id}?welcome=1`);
}
