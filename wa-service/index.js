// Noor-e-Rasm WhatsApp service.
// Keeps WhatsApp Web sessions (the company number, and each customer who connects their own number)
// and sends messages for the main app. Only reachable inside the private Docker network, with a shared key.
import http from "node:http";
import fs from "node:fs";
import QRCode from "qrcode";
import pkg from "whatsapp-web.js";
const { Client, LocalAuth } = pkg;

const PORT = Number(process.env.PORT || 3200);
const KEY = process.env.WA_SECRET || "";
const APP = process.env.APP_URL || "http://web:3000";           // where incoming "STOP" replies are reported
const DIR = process.env.WA_DATA || "/wa-data";
const IDLE_MIN = Number(process.env.WA_IDLE_MINUTES || 30);       // customer sessions sleep after this long unused
const MAX = Number(process.env.WA_MAX_SESSIONS || 6);            // memory guard: at most this many browsers at once
fs.mkdirSync(DIR, { recursive: true });

/** id -> { client, state, qr, me, used, error } */
const S = new Map();
const log = (...a) => console.log(new Date().toISOString(), ...a);
const safeId = id => /^[a-zA-Z0-9_-]{1,64}$/.test(id);

function start(id) {
  let s = S.get(id);
  if (s && s.state !== "failed" && s.state !== "off") { s.used = Date.now(); return s; }
  if ([...S.values()].filter(x => x.client).length >= MAX) {
    // free the least recently used customer session
    const idle = [...S.entries()].filter(([k, v]) => k !== "company" && v.client).sort((a, b) => a[1].used - b[1].used)[0];
    if (idle) stop(idle[0], false);
  }
  const client = new Client({
    authStrategy: new LocalAuth({ clientId: id, dataPath: DIR }),
    puppeteer: {
      executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage", "--disable-gpu", "--no-first-run", "--no-zygote", "--single-process"],
    },
  });
  s = { client, state: "starting", qr: null, me: null, used: Date.now(), error: null };
  S.set(id, s);
  client.on("qr", async q => { s.state = "qr"; s.qr = await QRCode.toDataURL(q, { margin: 1, width: 320 }); log(id, "qr ready"); });
  client.on("authenticated", () => { s.state = "starting"; s.qr = null; });
  client.on("ready", () => { s.state = "ready"; s.qr = null; s.me = { number: client.info?.wid?.user, name: client.info?.pushname }; log(id, "ready", s.me?.number); });
  client.on("auth_failure", m => { s.state = "failed"; s.error = String(m); log(id, "auth failure", m); });
  client.on("disconnected", r => { s.state = "off"; s.client = null; s.me = null; log(id, "disconnected", r); });
  client.on("message", async m => {
    // Someone replied STOP: tell the app so they never get marketing again.
    if (/^\s*(stop|unsubscribe|band karo|بند)\s*$/i.test(m.body || "")) {
      try { await fetch(`${APP}/api/wa/inbound`, { method: "POST", headers: { "content-type": "application/json", "x-wa-key": KEY }, body: JSON.stringify({ session: id, from: m.from.replace(/@.*/, ""), body: m.body }) }); } catch {}
    }
  });
  client.initialize().catch(e => { s.state = "failed"; s.error = String(e?.message || e); log(id, "init failed", s.error); });
  return s;
}

async function stop(id, logout) {
  const s = S.get(id);
  if (!s?.client) { S.delete(id); return; }
  try { logout ? await s.client.logout() : await s.client.destroy(); } catch {}
  if (logout) fs.rmSync(`${DIR}/session-${id}`, { recursive: true, force: true });
  S.delete(id);
}

const view = (id) => {
  const s = S.get(id);
  const saved = fs.existsSync(`${DIR}/session-${id}`);
  if (!s) return { state: saved ? "sleeping" : "off" };
  return { state: s.state, qr: s.qr, me: s.me, error: s.error };
};

async function send(id, to, text) {
  let s = S.get(id);
  if (!s || s.state !== "ready") {
    if (!s && fs.existsSync(`${DIR}/session-${id}`)) start(id); // wake a saved session
    return { wait: true, error: "WhatsApp isn't connected right now." };
  }
  s.used = Date.now();
  const digits = String(to).replace(/\D/g, "");
  const wid = await s.client.getNumberId(digits).catch(() => null);
  if (!wid) return { error: "This number isn't on WhatsApp." };
  const chat = await s.client.getChatById(wid._serialized).catch(() => null);
  if (chat) { await chat.sendStateTyping().catch(() => {}); await new Promise(r => setTimeout(r, 1500 + Math.random() * 2500)); }
  const msg = await s.client.sendMessage(wid._serialized, text);
  return { ok: true, id: msg?.id?._serialized };
}

// Customer sessions go to sleep when unused; their login stays saved and wakes on the next send.
setInterval(() => {
  for (const [id, s] of S) if (id !== "company" && s.client && Date.now() - s.used > IDLE_MIN * 60e3) { log(id, "sleeping"); stop(id, false); }
}, 60e3);
// The company number reconnects by itself after a restart.
if (fs.existsSync(`${DIR}/session-company`)) start("company");

const body = req => new Promise(r => { let d = ""; req.on("data", c => (d += c)); req.on("end", () => { try { r(JSON.parse(d || "{}")); } catch { r({}); } }); });
const out = (res, code, obj) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(obj)); };

http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    if (url.pathname === "/health") return out(res, 200, { ok: true, sessions: S.size });
    if (!KEY || req.headers["x-wa-key"] !== KEY) return out(res, 401, { error: "unauthorised" });
    const m = /^\/s\/([^/]+)(?:\/(start|logout|send|stop))?$/.exec(url.pathname);
    if (!m || !safeId(m[1])) return out(res, 404, { error: "not found" });
    const [, id, act] = m;
    if (!act && req.method === "GET") { const s = S.get(id); if (s) s.used = Date.now(); return out(res, 200, view(id)); }
    if (act === "start" && req.method === "POST") { start(id); return out(res, 200, view(id)); }
    if (act === "stop" && req.method === "POST") { await stop(id, false); return out(res, 200, view(id)); }
    if (act === "logout" && req.method === "POST") { await stop(id, true); return out(res, 200, { state: "off" }); }
    if (act === "send" && req.method === "POST") { const b = await body(req); if (!b.to || !b.text) return out(res, 400, { error: "to and text needed" }); return out(res, 200, await send(id, b.to, String(b.text).slice(0, 4000))); }
    out(res, 405, { error: "method" });
  } catch (e) { log("error", e); out(res, 500, { error: String(e?.message || e) }); }
}).listen(PORT, () => log("WhatsApp service on", PORT));
