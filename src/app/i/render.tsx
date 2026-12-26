import { can } from "@/lib/roles";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import Invitation from "@/components/invite/Invitation";
import { PhoneStage } from "@/components/invite/PhoneStage";
import { stageColours } from "@/lib/stage";
import { currentUser } from "@/lib/auth";
import { bumpViews, eventsFor, getSetting, guestByToken, invitationBySlug, markGuestOpened, templateById, wishesFor } from "@/lib/repo";
import { namesOf } from "@/components/invite/names";

export async function meta(slug: string) {
  const inv = invitationBySlug(slug);
  if (!inv) return { title: "Invitation" };
  const n = namesOf(inv.content);
  const title = n.b ? `${n.a} & ${n.b}` : n.a;
  return { title: { absolute: `${title}: you are invited` }, description: inv.content.message.slice(0, 160), robots: { index: false } };
}

export async function renderInvite(slug: string, opts: { token?: string; only?: string; phone?: boolean }) {
  const inv = invitationBySlug(slug);
  if (!inv) notFound();
  const t = templateById(inv.templateId);
  if (t?.art?.image) preload(t.art.image, { as: "image", fetchPriority: "high" });
  if (!t) notFound();
  const user = await currentUser();
  const isOwner = !!user && (user.id === inv.userId || can(user.role, "invitations"));
  const brand = getSetting("site_name");

  if (inv.plan === "none" || inv.status === "draft") {
    if (!isOwner) return <Closed brand={brand} text="This invitation is not live yet. Please check back soon." />;
  } else if (inv.status === "paused" && !isOwner) {
    return <Closed brand={brand} text="This invitation has been paused by the family." />;
  }

  let events = eventsFor(inv.id);
  let guest = null;
  if (opts.token && inv.plan === "guests") {
    const g = guestByToken(inv.id, opts.token);
    if (g) { guest = g; if (!isOwner && !opts.phone) markGuestOpened(g.id); }
  }
  if (opts.only) {
    const one = events.filter(e => e.id === opts.only);
    if (one.length) events = one;
  }
  if (!isOwner && !guest && !opts.phone) bumpViews(inv.id);

  const notice = inv.plan === "none" ? "Preview. Only you can see this until the card is activated." : inv.status === "paused" ? "Paused. Guests cannot see this card." : undefined;
  const card = (
    <Invitation mode={inv.plan === "none" ? "demo" : "live"} template={t} content={inv.content} events={events}
      guest={guest} slug={inv.slug} notice={notice} brand={brand}
      wishes={inv.plan === "none" ? undefined : wishesFor(inv.id).map(w => ({ name: w.name, message: w.message }))} />
  );
  if (opts.phone) return <>{card}<style>{".inv-notice{top:58px!important}html{scrollbar-width:none}html::-webkit-scrollbar{display:none}"}</style></>;
  const c = stageColours(t);
  return <PhoneStage kind="guest" stage={c.stage} top={c.top}>{card}</PhoneStage>;
}

function Closed({ text, brand }: { text: string; brand: string }) {
  return (
    <div className="min-h-svh grid place-items-center px-6 text-center">
      <div>
        <p className="font-display text-4xl">{brand}</p>
        <p className="mt-4 text-ink-soft text-lg max-w-sm">{text}</p>
      </div>
    </div>
  );
}
