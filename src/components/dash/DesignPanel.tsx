"use client";
import { useState, useTransition } from "react";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import type { Content, EventItem, TemplateRow } from "@/lib/types";
import { changeTemplate } from "@/app/actions/invitations";
import { money } from "@/lib/format";

export function DesignPanel({ invId, current, templates, content, events, paid, onChanged }: {
  invId: string; current: TemplateRow; templates: TemplateRow[]; content: Content; events: EventItem[]; paid: boolean; onChanged: () => void;
}) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState("");
  return (
    <div>
      <p className="text-ink-soft mb-5">Switch designs any time. Your wording, functions and guests stay the same.{paid ? " You can switch to any design of the same price or lower." : ""}</p>
      {msg && <p className="text-anaar mb-4" role="alert">{msg}</p>}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
        {templates.map(t => {
          const active = t.id === current.id;
          const locked = paid && t.pricePkr > current.pricePkr;
          return (
            <button key={t.id} type="button" disabled={pending || active}
              onClick={() => start(async () => { setMsg(""); const r = await changeTemplate(invId, t.id); if (r.ok) onChanged(); else setMsg(r.error || "Could not switch design."); })}
              className={`text-left group ${active ? "" : "hover:-translate-y-0.5"} transition`}>
              <div className={`arch-sm overflow-hidden ring-2 ${active ? "ring-anaar" : "ring-transparent group-hover:ring-[#D5C6CA]"}`}>
                <Scaled height={700}><Invitation mode="cover" template={t} content={content} events={events} /></Scaled>
              </div>
              <p className="mt-2 font-semibold">{t.name}</p>
              <p className="text-sm text-ink-soft">{active ? "Current design" : locked ? `${money(t.pricePkr, "PKR")}, ask us to upgrade` : money(t.pricePkr, "PKR")}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
