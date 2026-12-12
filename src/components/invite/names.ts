import type { Content } from "@/lib/types";

export function namesOf(c: Content) {
  if (c.kind === "birthday") return { a: c.personName || "Your name", b: "", initials: (c.personName || "Y").slice(0, 1) };
  if (c.kind === "event") return { a: c.eventTitle || "Our celebration", b: "", initials: (c.eventTitle || "C").slice(0, 1) };
  const a = c.groomName || "Groom", b = c.brideName || "Bride";
  return { a, b, initials: `${a.slice(0, 1)}${b.slice(0, 1)}` };
}
