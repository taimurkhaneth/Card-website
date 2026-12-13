import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { eventsFor, getSetting, invitationBySlug, templateById } from "./repo";
import { namesOf } from "@/components/invite/names";
import { fmtDate } from "./format";

export const ogSize = { width: 1200, height: 630 };

const font = (f: string) => fs.readFile(path.join(process.cwd(), "public", "fonts", f));

/** Link-preview image for a shared invitation: its colours, names and first date. Never guest details. */
export async function invitationOgImage(slug: string) {
  const [script, display] = await Promise.all([font("great-vibes-latin-400-normal.woff"), font("cormorant-garamond-latin-600-normal.woff")]);
  const fonts = [{ name: "Script", data: script, weight: 400 as const }, { name: "Display", data: display, weight: 600 as const }];
  const inv = invitationBySlug(slug);
  const t = inv ? templateById(inv.templateId) : undefined;
  const brand = getSetting("site_name");
  const live = !!inv && inv.plan !== "none" && inv.status === "live";

  const p = live && t ? t.palette : { bg: "#F7EDE8", ink: "#54263F", muted: "#7D6170", gold: "#C49A62", accent: "#54263F", surface: "#FFFFFF", accent2: "#E8BFC5" };
  const n = live && inv ? namesOf(inv.content) : { a: brand, b: "" };
  const first = live && inv ? eventsFor(inv.id).find(e => e.date) : undefined;
  const lead = live && inv ? (inv.content.intro || "You are invited") : "Digital invitations";

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: p.bg, padding: 28 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: `2px solid ${p.gold}`, position: "relative" }}>
          <div style={{ position: "absolute", top: 10, left: 10, right: 10, bottom: 10, border: `1px solid ${p.gold}`, opacity: 0.5, display: "flex" }} />
          <div style={{ fontFamily: "Display", fontSize: 30, letterSpacing: 4, color: p.muted }}>{lead}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 28, marginTop: 18 }}>
            <span style={{ fontFamily: "Script", fontSize: n.b ? 118 : 128, color: p.ink, lineHeight: 1.1 }}>{n.a}</span>
            {n.b ? <span style={{ fontFamily: "Display", fontSize: 54, color: p.gold }}>&amp;</span> : null}
            {n.b ? <span style={{ fontFamily: "Script", fontSize: 118, color: p.ink, lineHeight: 1.1 }}>{n.b}</span> : null}
          </div>
          {first ? <div style={{ fontFamily: "Display", fontSize: 34, letterSpacing: 3, color: p.gold, marginTop: 18 }}>{fmtDate(first.date)}</div> : null}
          <div style={{ position: "absolute", bottom: 26, fontFamily: "Display", fontSize: 22, color: p.muted, opacity: 0.8 }}>{brand}</div>
        </div>
      </div>
    ),
    { ...ogSize, fonts },
  );
}
