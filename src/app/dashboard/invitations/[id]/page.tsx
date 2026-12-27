import { guestSendStatus } from "@/lib/wa";
import { linkFor } from "@/lib/links";
import { autoSale, discountFor } from "@/lib/team";
import { can } from "@/lib/roles";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { eventsFor, getSettings, guestsFor, invitationById, listTemplates, ordersForInvitation, rsvpsFor, templateById, wishesFor } from "@/lib/repo";
import { Editor } from "@/components/dash/Editor";

export const metadata = { title: "Edit invitation" };

export default async function EditPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ tab?: string; welcome?: string }> }) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const u = await requireUser(`/dashboard/invitations/${id}`);
  const inv = invitationById(id);
  if (!inv || (inv.userId !== u.id && !can(u.role, "invitations"))) notFound();
  const t = templateById(inv.templateId)!;
  const s = getSettings();
  const pay = {
    bank_name: s.bank_name, bank_title: s.bank_title, bank_account: s.bank_account, bank_iban: s.bank_iban,
    jazzcash: s.jazzcash, jazzcash_title: s.jazzcash_title, easypaisa: s.easypaisa, easypaisa_title: s.easypaisa_title,
    intl_instructions: s.intl_instructions, whatsapp: s.whatsapp,
    guest_plan_pkr: +s.guest_plan_pkr, guest_plan_usd: +s.guest_plan_usd, setup_pkr: +s.setup_pkr, setup_usd: +s.setup_usd,
    sale: (() => { const a = autoSale(t, t.pricePkr); if (!a) return null;
      return { code: a.coupon.code, pkr: a.off, usd: a.coupon.kind === "amount" ? Math.round((a.coupon.value / Math.max(1, t.pricePkr)) * t.priceUsd) : discountFor(a.coupon, t.priceUsd) }; })(),
  };
  return (
    <Editor
      inv={{ id: inv.id, slug: inv.slug, link: linkFor("card", inv.slug), waCompany: s.wa_company_for_customers === "on", title: inv.title, plan: inv.plan, status: inv.status, views: inv.views, content: inv.content }}
      template={t}
      templates={listTemplates({ activeOnly: true })}
      events={eventsFor(inv.id)}
      guests={(() => { const gs = guestsFor(inv.id); const st = guestSendStatus(gs.map(g => g.id)); return gs.map(g => ({ ...g, wa: st[g.id] ? { status: st[g.id].status, error: st[g.id].error } : undefined })); })()}
      rsvps={rsvpsFor(inv.id)}
      wishes={wishesFor(inv.id, true)}
      orders={ordersForInvitation(inv.id).map(o => ({ ref: o.ref, status: o.status, amount: o.amount, currency: o.currency, plan: o.plan, setup: !!o.setup, created_at: o.created_at, admin_note: o.admin_note }))}
      pay={pay}
      siteUrl={process.env.SITE_URL || ""}
      brand={s.site_name}
      initialTab={sp.tab}
      welcome={!!sp.welcome}
    />
  );
}
