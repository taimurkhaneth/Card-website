/** Runs once when the server starts: the WhatsApp sender checks the queue every few seconds. */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.NEXT_PHASE === "phase-production-build") return;
  const { tick } = await import("./lib/wa");
  const { db } = await import("./lib/db");
  try { db().prepare("UPDATE wa_messages SET status = 'queued' WHERE status = 'sending'").run(); } catch {}
  setInterval(() => { tick().catch(() => {}); }, 4000);
}
