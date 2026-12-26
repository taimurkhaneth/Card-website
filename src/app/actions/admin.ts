"use server";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin, requireStaff } from "@/lib/auth";
import { logAudit } from "@/lib/team";
import {
  deleteTemplate, reviewOrder, saveSettings, saveTemplate, setInvitationPlan, setInvitationStatus, setUserPassword, setUserRole, templateBySlug,
} from "@/lib/repo";
import { DEFAULT_SETTINGS } from "@/lib/settings-defaults";
import { slugify } from "@/lib/format";
import type { Fonts, Format, Kind, Layout, Palette, Plan, TemplateRow } from "@/lib/types";

export async function approveOrder(fd: FormData) {
  const me = await requireStaff("orders");
  logAudit(me, "Payments", `Approved order ${String(fd.get("id"))}`);
  reviewOrder(String(fd.get("id")), "approved", String(fd.get("note") || ""));
  revalidatePath("/admin", "layout");
}
export async function rejectOrder(fd: FormData) {
  const me = await requireStaff("orders");
  logAudit(me, "Payments", `Rejected order ${String(fd.get("id"))}: ${String(fd.get("note") || "")}`);
  reviewOrder(String(fd.get("id")), "rejected", String(fd.get("note") || "We could not find this payment."));
  revalidatePath("/admin", "layout");
}

export type TemplateFormState = { error?: string; ok?: boolean } | undefined;
const LAYOUTS: Layout[] = ["mehrab", "curtain", "floral", "mehndi", "modern", "reel", "party", "art"];

export async function upsertTemplate(_: TemplateFormState, fd: FormData): Promise<TemplateFormState> {
  const me = await requireStaff("designs");
  logAudit(me, "Designs", `Saved design ${String(fd.get("name") || fd.get("slug") || "")}`);
  const id = String(fd.get("id") || "") || undefined;
  const name = String(fd.get("name") || "").trim();
  const slug = slugify(String(fd.get("slug") || "") || name);
  if (!name || !slug) return { error: "Give the design a name." };
  const clash = templateBySlug(slug);
  if (clash && clash.id !== id) return { error: `The address /designs/${slug} is already used by ${clash.name}.` };
  const layout = String(fd.get("layout")) as Layout;
  if (!LAYOUTS.includes(layout)) return { error: "Choose a layout." };
  const hex = (k: string) => { const v = String(fd.get(k) || ""); return /^#[0-9a-fA-F]{6}$/.test(v) ? v : "#000000"; };
  const palette: Palette = { bg: hex("bg"), surface: hex("surface"), ink: hex("ink"), muted: hex("muted"), accent: hex("accent"), accent2: hex("accent2"), gold: hex("gold") };
  const fonts: Fonts = { display: String(fd.get("f_display")), script: String(fd.get("f_script")), body: String(fd.get("f_body")) };
  const num = (k: string) => { const v = String(fd.get(k) || "").trim(); return v === "" ? null : Math.max(0, Math.round(Number(v) || 0)); };
  const t: Omit<TemplateRow, "id" | "art" | "music" | "occasion"> & { id?: string } = {
    id, slug, name,
    tagline: String(fd.get("tagline") || "").trim(), description: String(fd.get("description") || "").trim(),
    category: String(fd.get("category") || "Classic").trim() || "Classic",
    kind: (["wedding", "birthday", "event"].includes(String(fd.get("kind"))) ? String(fd.get("kind")) : "wedding") as Kind,
    layout, palette, fonts,
    pricePkr: num("price_pkr") ?? 0, comparePkr: num("compare_pkr"), priceUsd: num("price_usd") ?? 0, compareUsd: num("compare_usd"),
    featured: fd.get("featured") === "on", active: fd.get("active") === "on", sort: num("sort") ?? 100,
    format: (["static", "animated", "video"].includes(String(fd.get("format"))) ? fd.get("format") : "static") as Format,
  };
  const newId = saveTemplate(t);
  revalidatePath("/", "layout");
  if (!id) redirect(`/admin/templates/${newId}?created=1`);
  return { ok: true };
}

export async function removeTemplate(fd: FormData) {
  const me = await requireStaff("designs");
  logAudit(me, "Designs", `Deleted design ${String(fd.get("id"))}`);
  const ok = deleteTemplate(String(fd.get("id")));
  revalidatePath("/", "layout");
  redirect(ok ? "/admin/templates" : `/admin/templates/${fd.get("id")}?inuse=1`);
}

export async function toggleTemplate(fd: FormData) {
  const me = await requireStaff("designs");
  logAudit(me, "Designs", `Switched design ${String(fd.get("id"))} on/off`);
  const slug = String(fd.get("slug"));
  const t = templateBySlug(slug);
  if (!t) return;
  const field = String(fd.get("field"));
  if (field === "active") t.active = !t.active;
  if (field === "featured") t.featured = !t.featured;
  saveTemplate(t);
  revalidatePath("/", "layout");
}

export async function adminSetPlan(fd: FormData) {
  const me = await requireStaff("invitations");
  logAudit(me, "Cards", `Plan of ${String(fd.get("id"))} set to ${String(fd.get("plan"))}`);
  const plan = String(fd.get("plan")) as Plan;
  if (!["none", "basic", "guests"].includes(plan)) return;
  setInvitationPlan(String(fd.get("id")), plan);
  revalidatePath("/admin/invitations");
}
export async function adminSetStatus(fd: FormData) {
  const me = await requireStaff("invitations");
  logAudit(me, "Cards", `Status of ${String(fd.get("id"))} set to ${String(fd.get("status"))}`);
  const status = String(fd.get("status"));
  if (!["draft", "live", "paused"].includes(status)) return;
  setInvitationStatus(String(fd.get("id")), status as "draft" | "live" | "paused");
  revalidatePath("/admin/invitations");
}

export async function adminSetRole(fd: FormData) {
  const me = await requireAdmin();
  const id = String(fd.get("id"));
  if (id === me.id) return;
  setUserRole(id, String(fd.get("role")) === "admin" ? "admin" : "customer");
  revalidatePath("/admin/users");
}

export type PwState = { msg?: string } | undefined;
export async function adminResetPassword(_: PwState, fd: FormData): Promise<PwState> {
  await requireAdmin();
  const pw = String(fd.get("password") || "");
  if (pw.length < 8) return { msg: "Use at least 8 characters." };
  setUserPassword(String(fd.get("id")), bcrypt.hashSync(pw, 10));
  return { msg: "Password changed. Share it with the customer privately." };
}

export type SettingsState = { ok?: boolean } | undefined;
export async function updateSettings(_: SettingsState, fd: FormData): Promise<SettingsState> {
  const me = await requireAdmin();
  logAudit(me, "Settings", "Changed business settings");
  const values: Record<string, string> = {};
  for (const k of Object.keys(DEFAULT_SETTINGS)) {
    const v = fd.get(k);
    if (v !== null) values[k] = String(v).trim();
  }
  saveSettings(values);
  revalidatePath("/", "layout");
  return { ok: true };
}
