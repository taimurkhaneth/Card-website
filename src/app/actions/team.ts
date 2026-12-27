"use server";
import { revalidatePath } from "next/cache";
import { requireAdmin, requireStaff } from "@/lib/auth";
import { isStaff, roleName } from "@/lib/roles";
import { deleteCoupon, logAudit, ownerCount, saveCoupon, setPrice, setPriceByFormat, setRole, userByEmail } from "@/lib/team";
import { userById } from "@/lib/repo";
import { cleanName, setLink } from "@/lib/links";

export type Msg = { ok?: string; error?: string } | undefined;

export async function addTeamMember(_: Msg, fd: FormData): Promise<Msg> {
  const me = await requireAdmin();
  const email = String(fd.get("email") || "").trim().toLowerCase();
  const role = String(fd.get("role") || "");
  if (!isStaff(role)) return { error: "Choose a role." };
  const u = userByEmail(email);
  if (!u) return { error: "No account with that email. Ask them to sign up on the site first, then add them here." };
  setRole(u.id, role);
  logAudit(me, "Team", `${u.email} is now ${roleName(role)}`);
  revalidatePath("/admin/team");
  return { ok: `${u.name} is now ${roleName(role)}.` };
}

export async function changeTeamRole(fd: FormData) {
  const me = await requireAdmin();
  const id = String(fd.get("id")), role = String(fd.get("role"));
  const u = userById(id);
  if (!u || (role !== "customer" && !isStaff(role))) return;
  if (u.role === "admin" && role !== "admin" && ownerCount() <= 1) return; // never remove the last owner
  setRole(id, role);
  logAudit(me, "Team", `${u.email} changed to ${role === "customer" ? "Customer (removed from team)" : roleName(role)}`);
  revalidatePath("/admin/team");
}

export async function savePrices(_: Msg, fd: FormData): Promise<Msg> {
  const me = await requireStaff("pricing");
  let n = 0;
  for (const [k, v] of fd.entries()) {
    const m = /^pkr_(.+)$/.exec(k);
    if (!m) continue;
    const id = m[1], num = (x: FormDataEntryValue | null) => { const s = String(x ?? "").trim(); return s === "" ? null : Math.max(0, Number(s) || 0); };
    const pkr = num(v), usd = num(fd.get(`usd_${id}`));
    if (pkr == null || usd == null) continue;
    setPrice(id, pkr, usd, num(fd.get(`cpkr_${id}`)), num(fd.get(`cusd_${id}`)));
    n++;
  }
  logAudit(me, "Prices", `Saved prices for ${n} designs`);
  revalidatePath("/", "layout");
  return { ok: `Saved ${n} prices.` };
}

export async function bulkPrice(_: Msg, fd: FormData): Promise<Msg> {
  const me = await requireStaff("pricing");
  const format = String(fd.get("format"));
  const pkr = Number(fd.get("pkr")), usd = Number(fd.get("usd"));
  if (!["static", "animated"].includes(format) || !(pkr > 0) || !(usd > 0)) return { error: "Fill in both prices." };
  const n = setPriceByFormat(format, pkr, usd);
  logAudit(me, "Prices", `All ${format} designs set to Rs ${pkr} / $${usd} (${n} designs)`);
  revalidatePath("/", "layout");
  return { ok: `${n} ${format === "static" ? "still" : "animated"} designs now cost Rs ${pkr.toLocaleString()} / $${usd}.` };
}

export async function upsertCoupon(_: Msg, fd: FormData): Promise<Msg> {
  const me = await requireStaff("pricing");
  const code = String(fd.get("code") || "").trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
  const value = Number(fd.get("value"));
  const kind = fd.get("kind") === "amount" ? "amount" : "percent";
  if (code.length < 3) return { error: "Use a code of at least 3 letters or numbers." };
  if (!(value > 0) || (kind === "percent" && value > 90)) return { error: kind === "percent" ? "A percentage between 1 and 90." : "Enter the rupee amount off." };
  const opt = (k: string) => { const v = String(fd.get(k) || "").trim(); return v || null; };
  try {
    saveCoupon({ id: opt("id") ?? undefined, code, label: opt("label"), kind, value, applies: String(fd.get("applies") || "all"),
      starts: opt("starts"), ends: opt("ends"), max_uses: opt("max_uses") ? Number(opt("max_uses")) : null, active: fd.get("active") === "off" ? 0 : 1, auto: fd.get("auto") === "on" ? 1 : 0 });
  } catch { return { error: "That code already exists." }; }
  logAudit(me, "Offers", `${code}: ${kind === "percent" ? `${value}%` : `Rs ${value}`} off ${String(fd.get("applies"))}${fd.get("auto") === "on" ? " (automatic sale)" : ""}`);
  revalidatePath("/", "layout");
  return { ok: `Saved ${code}.` };
}

export async function removeCoupon(fd: FormData) {
  const me = await requireStaff("pricing");
  deleteCoupon(String(fd.get("id")));
  logAudit(me, "Offers", `Deleted code ${String(fd.get("code"))}`);
  revalidatePath("/admin/pricing");
}

export async function saveSiteLink(_: Msg, fd: FormData): Promise<Msg> {
  const me = await requireStaff("sites");
  const site = String(fd.get("site")), name = cleanName(String(fd.get("name") || ""));
  const err = setLink("site", site, name);
  if (err) return { error: err };
  logAudit(me, "Dawatnamas", `${site} short link set to /${name}`);
  revalidatePath(`/admin/sites/${site}`);
  return { ok: `Saved: noorerasm.com/${name}` };
}
