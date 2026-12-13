import type { Content, EventItem, Kind } from "./types";
import { isOccasion, occasionContent, occasionEvents, occasionForKind, type OccasionKey } from "./occasions";

/** Sample content for previews and demos. Accepts an occasion key, or a design's kind. */
export function demoData(k: OccasionKey | Kind): { content: Content; events: EventItem[] } {
  const key: OccasionKey = isOccasion(k) ? k : occasionForKind(k as Kind);
  return {
    content: occasionContent(key),
    events: occasionEvents(key).map((e, i) => ({ ...e, id: `demo-${i}` })),
  };
}
