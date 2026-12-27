"use server";
import { isStaff } from "@/lib/roles";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createUser, userByEmail } from "@/lib/repo";
import { endSession, startSession } from "@/lib/auth";

export type AuthState = { error?: string } | undefined;

/* Stops password guessing: after 5 wrong tries for an email, or 20 from one connection, wait 15 minutes. */
const tries = new Map<string, { n: number; until: number; first: number }>();
const WINDOW = 15 * 60e3;
function blocked(k: string) { const t = tries.get(k); return !!t && t.until > Date.now(); }
function fail(k: string, limit: number) {
  const t = tries.get(k);
  const n = t && Date.now() - t.first < WINDOW ? t.n + 1 : 1;
  tries.set(k, { n, first: n === 1 ? Date.now() : t!.first, until: n >= limit ? Date.now() + WINDOW : 0 });
  if (tries.size > 5000) for (const [key, v] of tries) if (Date.now() - v.first > WINDOW && v.until < Date.now()) tries.delete(key);
}
async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for") || "").split(",")[0].trim() || h.get("x-real-ip") || "local";
}

function safeNext(n: FormDataEntryValue | null) {
  const s = String(n || "");
  return s.startsWith("/") && !s.startsWith("//") ? s : "/dashboard";
}

export async function login(_: AuthState, fd: FormData): Promise<AuthState> {
  const email = String(fd.get("email") || "").trim();
  const password = String(fd.get("password") || "");
  const ip = await clientIp(), ek = `e:${email.toLowerCase()}`, ik = `i:${ip}`;
  if (blocked(ek) || blocked(ik)) return { error: "Too many wrong tries. Wait 15 minutes, or reset your password with us on WhatsApp." };
  const u = userByEmail(email);
  if (!u || !bcrypt.compareSync(password, u.password_hash)) { fail(ek, 5); fail(ik, 20); return { error: "That email and password do not match. Check them and try again." }; }
  tries.delete(ek);
  await startSession(u.id);
  const next = safeNext(fd.get("next"));
  redirect(isStaff(u.role) && next === "/dashboard" ? "/admin" : next);
}

export async function signup(_: AuthState, fd: FormData): Promise<AuthState> {
  const name = String(fd.get("name") || "").trim();
  const email = String(fd.get("email") || "").trim();
  const phone = String(fd.get("phone") || "").trim();
  const password = String(fd.get("password") || "");
  if (!name || !/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter your name and a valid email address." };
  if (password.length < 8) return { error: "Use at least 8 characters for your password." };
  const ik = `s:${await clientIp()}`;
  if (blocked(ik)) return { error: "Too many sign-ups from this connection. Try again later." };
  fail(ik, 10);
  if (userByEmail(email)) return { error: "An account with this email already exists. Log in instead." };
  const id = createUser({ name, email, phone, passwordHash: bcrypt.hashSync(password, 10) });
  await startSession(id);
  redirect(safeNext(fd.get("next")));
}

export async function logout() {
  await endSession();
  redirect("/");
}
