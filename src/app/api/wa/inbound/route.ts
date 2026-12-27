import { NextResponse } from "next/server";
import { optOut } from "@/lib/wa";

/** The WhatsApp service tells us when someone replies STOP, so they never get marketing messages again. */
export async function POST(req: Request) {
  if (req.headers.get("x-wa-key") !== (process.env.WA_SECRET || "noorerasm-wa-internal")) return new NextResponse(null, { status: 401 });
  const b = await req.json().catch(() => ({}));
  if (b.from) optOut(String(b.from));
  return NextResponse.json({ ok: true });
}
