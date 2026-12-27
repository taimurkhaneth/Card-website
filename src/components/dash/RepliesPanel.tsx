"use client";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import type { EventItem } from "@/lib/types";
import type { EditorGuest, EditorRsvp, EditorWish } from "./types";
import { setWishVisibility } from "@/app/actions/invitations";

/** The latest reply per guest wins; replies from the open link are counted as they come. */
export function latestReplies(rsvps: EditorRsvp[]) {
  const byGuest = new Map<string, EditorRsvp>();
  const open: EditorRsvp[] = [];
  for (const r of [...rsvps].sort((a, b) => a.createdAt.localeCompare(b.createdAt))) {
    if (r.guestId) byGuest.set(r.guestId, r); else open.push(r);
  }
  return [...byGuest.values(), ...open];
}

export function RepliesPanel({ invId, events, rsvps, guests, wishes }: { invId: string; events: EventItem[]; rsvps: EditorRsvp[]; guests: EditorGuest[]; wishes: EditorWish[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const latest = latestReplies(rsvps);
  const yes = latest.filter(r => r.attending === "yes");
  const perEvent = events.filter(e => !e.id.startsWith("new-")).map(e => ({
    e,
    people: yes.filter(r => r.eventIds.length === 0 || r.eventIds.includes(e.id)).reduce((a, r) => a + r.count, 0),
    invited: guests.filter(g => g.eventIds.length === 0 || g.eventIds.includes(e.id)).reduce((a, g) => a + g.seats, 0),
  }));
  const guestName = (id: string | null) => guests.find(g => g.id === id)?.name;

  function exportCsv() {
    const rows = [["Name", "Attending", "Guests", "Functions", "Message", "Replied at"],
      ...latest.map(r => [r.name, r.attending, String(r.count), r.eventIds.map(id => events.find(e => e.id === id)?.name || "").join(" / ") || "All", r.message, r.createdAt])];
    const csv = rows.map(r => r.map(c => `"${String(c).replaceAll('"', '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "replies.csv"; a.click();
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      <div className="grid sm:grid-cols-3 gap-3">
        {perEvent.map(({ e, people, invited }) => (
          <div key={e.id} className="panel p-5">
            <p className="text-sm text-ink-soft">{e.name}</p>
            <p className="font-display text-[40px] leading-none mt-2">{people}</p>
            <p className="text-sm text-ink-soft mt-1">{invited ? `coming, of ${invited} seats invited` : "coming"}</p>
            {invited > 0 && <div className="h-1.5 rounded-full bg-[#EFE9DC] mt-3 overflow-hidden"><div className="h-full bg-anaar" style={{ width: `${Math.min(100, (people / invited) * 100)}%` }} /></div>}
          </div>
        ))}
      </div>
      <section className="panel p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-lg">All replies <span className="text-ink-soft font-normal">({latest.length})</span></h2>
          {latest.length > 0 && <button type="button" className="btn btn-ghost btn-sm" onClick={exportCsv}>Download as spreadsheet</button>}
        </div>
        {latest.length === 0 ? <p className="text-ink-soft">No replies yet. They appear here as soon as guests answer on the card.</p> : (
          <ul className="divide-y divide-[#F3E6E0]">
            {[...latest].reverse().map(r => (
              <li key={r.id} className="py-3 flex flex-wrap justify-between gap-3">
                <div>
                  <p className="font-medium">{r.name}{guestName(r.guestId) && guestName(r.guestId) !== r.name ? ` (${guestName(r.guestId)})` : ""}</p>
                  {r.message && <p className="text-ink-soft text-[15px] mt-0.5">&ldquo;{r.message}&rdquo;</p>}
                  <p className="text-xs text-ink-soft mt-1">{new Date(r.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</p>
                </div>
                <div className="text-right text-[15px]">
                  {r.attending === "yes" ? <p className="text-mehndi font-semibold">Coming, {r.count}</p> : <p className="text-anaar font-semibold">Not coming</p>}
                  {r.attending === "yes" && <p className="text-sm text-ink-soft">{r.eventIds.length ? r.eventIds.map(id => events.find(e => e.id === id)?.name).filter(Boolean).join(", ") : "All functions"}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
      <section className="panel p-5 sm:p-6">
        <h2 className="font-semibold text-lg mb-1">Wishes wall <span className="text-ink-soft font-normal">({wishes.length})</span></h2>
        <p className="text-sm text-ink-soft mb-4">Messages guests leave on your invitation. Hide any you do not want shown; hidden wishes stay here for you.</p>
        {wishes.length === 0 ? <p className="text-ink-soft">No wishes yet.</p> : (
          <ul className="divide-y divide-[#F3E6E0]">
            {wishes.map(w => (
              <li key={w.id} className={`py-3 flex justify-between gap-4 ${w.hidden ? "opacity-55" : ""}`}>
                <div>
                  <p className="text-[15px]">{w.message}</p>
                  <p className="text-sm text-ink-soft mt-1">{w.name}, {new Date(w.createdAt).toLocaleDateString("en-GB", { dateStyle: "medium" })}{w.hidden ? ". Hidden" : ""}</p>
                </div>
                <button type="button" disabled={pending} className="btn btn-ghost btn-sm shrink-0"
                  onClick={() => start(async () => { await setWishVisibility(invId, w.id, !w.hidden); router.refresh(); })}>{w.hidden ? "Show" : "Hide"}</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
