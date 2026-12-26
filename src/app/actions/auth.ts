"use server";
import { isStaff } from "@/lib/roles";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { createUser, userByEmail } from "@/lib/repo";
import { endSession, startSession } from "@/lib/auth";

export type AuthState = { error?: string } | undefined;

function safeNext(n: FormDataEntryValue | null) {
  const s = String(n || "");
  return s.startsWith("/") && !s.startsWith("//") ? s : "/dashboard";
}

export async function login(_: AuthState, fd: FormData): Promise<AuthState> {
  const email = String(fd.get("email") || "").trim();
  const password = String(fd.get("password") || "");
  const u = userByEmail(email);
  if (!u || !bcrypt.compareSync(password, u.password_hash)) return { error: "That email and password do not match. Check them and try again." };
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
  if (userByEmail(email)) return { error: "An account with this email already exists. Log in instead." };
  const id = createUser({ name, email, phone, passwordHash: bcrypt.hashSync(password, 10) });
  await startSession(id);
  redirect(safeNext(fd.get("next")));
}

export async function logout() {
  await endSession();
  redirect("/");
}
