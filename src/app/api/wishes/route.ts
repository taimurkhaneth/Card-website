import { addWish, guestByToken, invitationBySlug } from "@/lib/repo";

const hits = new Map<string, { n: number; t: number }>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const h = hits.get(ip), now = Date.now();
  if (h && now - h.t < 60_000 && h.n >= 5) return Response.json({ error: "Please wait a minute before sending another wish." }, { status: 429 });
  hits.set(ip, h && now - h.t < 60_000 ? { n: h.n + 1, t: h.t } : { n: 1, t: now });

  const body = await req.json().catch(() => null);
  const inv = body?.slug ? invitationBySlug(String(body.slug)) : undefined;
  if (!inv || inv.plan === "none" || inv.status !== "live" || inv.content.showWishes === false) {
    return Response.json({ error: "This invitation is not accepting wishes." }, { status: 404 });
  }
  const guest = body.token ? guestByToken(inv.id, String(body.token)) : undefined;
  const name = (guest?.name || String(body.name || "")).trim();
  const message = String(body.message || "").trim();
  if (!name || message.length < 2) return Response.json({ error: "Add your name and a few words." }, { status: 400 });
  addWish({ invitationId: inv.id, guestId: guest?.id, name, message });
  return Response.json({ ok: true });
}
