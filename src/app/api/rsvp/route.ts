import { addRsvp, guestByToken, invitationBySlug } from "@/lib/repo";

const hits = new Map<string, { n: number; t: number }>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const h = hits.get(ip);
  const now = Date.now();
  if (h && now - h.t < 60_000 && h.n >= 10) return Response.json({ error: "Too many replies from this device. Try again in a minute." }, { status: 429 });
  hits.set(ip, h && now - h.t < 60_000 ? { n: h.n + 1, t: h.t } : { n: 1, t: now });

  const body = await req.json().catch(() => null);
  if (!body?.slug) return Response.json({ error: "Missing invitation." }, { status: 400 });
  const inv = invitationBySlug(String(body.slug));
  if (!inv || inv.plan === "none" || inv.status !== "live") return Response.json({ error: "This card is not accepting replies." }, { status: 404 });
  const guest = body.token ? guestByToken(inv.id, String(body.token)) : undefined;
  const name = guest?.name || String(body.name || "").trim();
  if (!name) return Response.json({ error: "Please add your name." }, { status: 400 });
  const attending = body.attending === "no" ? "no" : "yes";
  let count = attending === "no" ? 0 : Math.max(1, Number(body.count) || 1);
  if (guest) count = Math.min(count, guest.seats);
  const eventIds = Array.isArray(body.eventIds) ? body.eventIds.map(String).slice(0, 20) : [];
  addRsvp({ invitationId: inv.id, guestId: guest?.id, name, attending, count, eventIds: attending === "no" ? [] : eventIds, message: String(body.message || "") });
  return Response.json({ ok: true });
}
