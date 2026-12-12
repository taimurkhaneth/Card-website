"use client";
import Invitation from "@/components/invite/Invitation";
import { Scaled } from "@/components/invite/Scaled";
import type { Content, EventItem, TemplateRow } from "@/lib/types";

export function InviteThumb({ t, content, events }: { t: TemplateRow; content: Content; events: EventItem[] }) {
  return (
    <Scaled width={390} height={700}>
      <Invitation mode="cover" template={t} content={content} events={events} />
    </Scaled>
  );
}
