import type { ArtSpec, Content } from "./types";

/** Puts a design's own sample wording into new or demo content, so it opens looking like the artwork it came from. */
export function applyArtSample<E extends { venue: string; address: string }>(content: Content, events: E[], art: ArtSpec | null | undefined): { content: Content; events: E[] } {
  const s = art?.sample;
  if (!art?.style || !s) return { content, events };
  const c: Content = { ...content };
  if (s.kicker) c.intro = s.kicker;
  if (s.sub) c.message = s.sub;
  if (s.closing) c.closing = s.closing;
  if (s.urdu) c.urduMessage = s.urdu;
  if (s.title) c.eventTitle = s.title;
  if (s.name) c.personName = s.name;
  if (s.age) c.ageText = s.age;
  if (art.style === "kids" || art.style === "adult") c.kind = "birthday";
  if (art.style === "islamic" || art.style === "aqiqah" || art.style === "gender") { c.kind = "event"; c.showBismillah = art.style === "aqiqah"; }
  const ev = events.length ? [{ ...events[0], ...(s.venue ? { venue: s.venue, address: "" } : {}) }, ...events.slice(1)] : events;
  return { content: c, events: art.style === "wedding" || art.style === "anniv" ? events : ev.slice(0, 1) };
}
