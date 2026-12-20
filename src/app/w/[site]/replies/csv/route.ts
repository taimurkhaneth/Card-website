import { anySite } from "@/lib/sites";
import { hostKey, siteCsv } from "@/lib/sites/report";

export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ site: string }> }) {
  const { site } = await params;
  const s = anySite(site);
  const k = new URL(req.url).searchParams.get("k");
  if (!s || !k || k !== hostKey(s.slug)) return new Response("Not found", { status: 404 });
  return new Response(siteCsv(s), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="${s.slug}-replies.csv"`, "Cache-Control": "no-store" } });
}
