import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { UPLOAD_DIR } from "./db";

const EXT: Record<string, string> = {
  "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/gif": "gif",
  "application/pdf": "pdf", "audio/mpeg": "mp3", "audio/mp3": "mp3", "audio/mp4": "m4a", "audio/x-m4a": "m4a", "audio/aac": "aac", "audio/ogg": "ogg",
};

export async function saveUpload(file: File, allowed: string[], maxMb: number): Promise<{ url: string } | { error: string }> {
  if (!allowed.includes(file.type)) return { error: "That file type is not supported." };
  if (file.size > maxMb * 1024 * 1024) return { error: `Files can be up to ${maxMb} MB.` };
  const name = `${Date.now().toString(36)}-${crypto.randomBytes(6).toString("hex")}.${EXT[file.type] || "bin"}`;
  const sub = new Date().toISOString().slice(0, 7);
  const dir = path.join(UPLOAD_DIR, sub);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return { url: `/files/${sub}/${name}` };
}

export const MIME_BY_EXT: Record<string, string> = Object.fromEntries(Object.entries(EXT).map(([m, e]) => [e, m]));
