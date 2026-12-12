import type { Content, EventItem, Kind } from "./types";
import { defaultContent, defaultEvents } from "./defaults";

export function demoData(kind: Kind): { content: Content; events: EventItem[] } {
  return {
    content: defaultContent(kind),
    events: defaultEvents(kind).map((e, i) => ({ ...e, id: `demo-${i}` })),
  };
}
