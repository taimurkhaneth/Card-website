import "server-only";
import { createCipheriv, createDecipheriv, createHmac, randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

/* Personal details (guest names and phones, customer phones, payment details, replies, wishes, WhatsApp messages)
   are stored encrypted with AES-256-GCM. Someone who copies the database file sees only scrambled text.
   The key comes from DATA_KEY in .env (64 hex characters), or else from a key file made on first start.
   Keep a copy of the key somewhere safe: without it, encrypted data cannot be read. */

const PREFIX = "enc:v1:";
let KEY: Buffer | null = null;

function key(): Buffer {
  if (KEY) return KEY;
  const env = process.env.DATA_KEY?.trim();
  if (env && /^[0-9a-f]{64}$/i.test(env)) return (KEY = Buffer.from(env, "hex"));
  const dir = process.env.DATA_DIR || path.join(process.cwd(), "data");
  const file = path.join(dir, ".data-key");
  if (fs.existsSync(file)) return (KEY = Buffer.from(fs.readFileSync(file, "utf8").trim(), "hex"));
  fs.mkdirSync(dir, { recursive: true });
  const k = randomBytes(32);
  fs.writeFileSync(file, k.toString("hex"), { mode: 0o600 });
  return (KEY = k);
}

/** Encrypts a value. Empty values stay empty, so "has a phone?" checks keep working. */
export function enc(v: string | null | undefined): string {
  if (v == null || v === "") return v ?? "";
  if (v.startsWith(PREFIX)) return v;
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", key(), iv);
  const ct = Buffer.concat([c.update(v, "utf8"), c.final()]);
  return PREFIX + Buffer.concat([iv, c.getAuthTag(), ct]).toString("base64");
}
/** Decrypts a value. Plain (older) values come back unchanged. */
export function dec(v: unknown): string {
  if (v == null) return "";
  const s = String(v);
  if (!s.startsWith(PREFIX)) return s;
  try {
    const b = Buffer.from(s.slice(PREFIX.length), "base64");
    const d = createDecipheriv("aes-256-gcm", key(), b.subarray(0, 12));
    d.setAuthTag(b.subarray(12, 28));
    return Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8");
  } catch { return ""; }
}
/** A one-way fingerprint, for looking a value up without storing it (for example the "don't message me" list). */
export function fingerprint(v: string) {
  return createHmac("sha256", key()).update(v).digest("hex").slice(0, 32);
}
