import type { ArtSpec, Content } from "./types";

/** Puts a design's own sample wording into new or demo content, so it opens looking like the artwork it came from. */
export function applyArtSample<E extends { venue: string; address: string }>(content: Content, events: E[], art: ArtSpec | null | undefined): { content: Content; events: E[] } {
  const sc = art?.scene;
  if (sc) {
    const c: Content = { ...content };
    if (sc.child && content.kind === "birthday") { c.personName = sc.child.name; c.ageText = sc.child.age; if (sc.child.intro) c.intro = sc.child.intro; if (sc.child.message) c.message = sc.child.message; c.hashtag = ""; }
    if (sc.title && content.kind === "event") { c.eventTitle = sc.title.title; if (sc.title.intro) c.intro = sc.title.intro; if (sc.title.message) c.message = sc.title.message; if (sc.title.closing) c.closing = sc.title.closing; c.showBismillah = true; }
    if (sc.couple && content.kind === "wedding") { c.groomName = sc.couple.groom; c.brideName = sc.couple.bride; c.groomFamily = sc.couple.groomFamily; c.brideFamily = sc.couple.brideFamily; }
    if (!sc.events?.length || !events.length) return { content: c, events };
    const day = (n: number) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
    const ev = sc.events.map((x, i) => ({ ...events[Math.min(i, events.length - 1)], ...(("id" in events[0]) ? { id: `demo-${i}` } : {}),
      name: x.name, date: day(x.days), startTime: x.time, endTime: "", venue: x.venue, address: x.address, mapUrl: "", dressCode: x.dress ?? "", note: x.note ?? "" })) as unknown as E[];
    return { content: c, events: ev };
  }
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
