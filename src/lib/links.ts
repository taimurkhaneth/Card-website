import "server-only";
import { db, now } from "./db";

/* Named links: noorerasm.com/ali-mahnoor opens a customer's card (kind "card", target = invitation slug)
   or a Dawatnama (kind "site", target = site slug). */

const RESERVED = new Set(["admin", "dashboard", "api", "login", "logout", "signup", "start", "demo", "files", "i", "w", "designs", "invitations", "pricing", "faq", "about", "contact",
  "privacy", "terms", "videos", "live-demo", "blog", "help", "support", "account", "settings", "_next", "brand", "sites", "fonts", "music", "robots.txt", "sitemap.xml", "favicon.ico",
  "noorerasm", "noor-e-rasm", "checkout", "pay", "order", "orders", "new", "www", "mail", "dawatnama", "dawatnamas"]);

export const cleanName = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);

export function checkName(name: string): string | null {
  if (name.length < 3) return "Use at least 3 letters.";
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) return "Use only small letters, numbers and dashes.";
  if (RESERVED.has(name)) return "That name is taken by a page on the site. Try another.";
  return null;
}

export function resolveLink(name: string) {
  return db().prepare("SELECT kind, target FROM links WHERE name = ?").get(name) as { kind: "card" | "site"; target: string } | undefined;
}
export function linkFor(kind: "card" | "site", target: string) {
  return (db().prepare("SELECT name FROM links WHERE kind = ? AND target = ? ORDER BY created_at DESC LIMIT 1").get(kind, target) as { name: string } | undefined)?.name ?? null;
}
export function setLink(kind: "card" | "site", target: string, name: string): string | null {
  const err = checkName(name);
  if (err) return err;
  const taken = resolveLink(name);
  if (taken && !(taken.kind === kind && taken.target === target)) return "Someone already has that link. Try adding a word, like the year.";
  // Older names stay pointing to the same card, so links already sent keep working. The newest name is the main one.
  db().prepare("INSERT OR REPLACE INTO links (name, kind, target, created_at) VALUES (?,?,?,?)").run(name, kind, target, now());
  return null;
}
/** Makes a free link from a title ("Ali & Mahnoor" → ali-mahnoor, then ali-mahnoor-2 …) if the card has none. */
export function ensureLink(kind: "card" | "site", target: string, title: string) {
  const have = linkFor(kind, target);
  if (have) return have;
  const base = cleanName(title) || target;
  for (let i = 1; i < 50; i++) {
    const name = i === 1 ? base : `${base}-${i}`;
    if (!checkName(name) && !resolveLink(name)) { setLink(kind, target, name); return name; }
  }
  return null;
}
export function listLinks() {
  return db().prepare("SELECT * FROM links ORDER BY created_at DESC").all() as { name: string; kind: string; target: string; created_at: string }[];
}
