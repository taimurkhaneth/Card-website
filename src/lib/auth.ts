import "server-only";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { SignJWT, jwtVerify } from "jose";
import { getSetting, userById } from "./repo";
import { can, isStaff, type Section } from "./roles";

const COOKIE = "dn_session";

function secret() {
  return new TextEncoder().encode(process.env.AUTH_SECRET || getSetting("auth_secret"));
}

export async function startSession(userId: string) {
  const jwt = await new SignJWT({ uid: userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret());
  (await cookies()).set(COOKIE, jwt, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30,
    // Sent only over HTTPS on the live site; plain http is allowed only on the local test machine.
    secure: process.env.COOKIE_SECURE === "true" || ((await headers()).get("x-forwarded-proto") === "https"),
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function currentUser() {
  const c = (await cookies()).get(COOKIE)?.value;
  if (!c) return null;
  try {
    const { payload } = await jwtVerify(c, secret());
    const u = userById(String(payload.uid));
    if (!u) return null;
    return { id: u.id, email: u.email, name: u.name, phone: u.phone, role: u.role };
  } catch {
    return null;
  }
}

export async function requireUser(next = "/dashboard") {
  const u = await currentUser();
  if (!u) redirect(`/login?next=${encodeURIComponent(next)}`);
  return u;
}

/** The owner only (settings, team, passwords). */
export async function requireAdmin() {
  const u = await currentUser();
  if (!u) redirect("/login?next=/admin");
  if (u.role !== "admin") redirect(isStaff(u.role) ? "/admin" : "/dashboard");
  return u;
}

/** Any team member; with a section, only those whose role covers it. */
export async function requireStaff(section?: Section) {
  const u = await currentUser();
  if (!u) redirect("/login?next=/admin");
  if (!isStaff(u.role)) redirect("/dashboard");
  if (section && !can(u.role, section)) redirect("/admin?denied=1");
  return u;
}
