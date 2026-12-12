import type { EventItem } from "./types";

export function money(amount: number, currency: "PKR" | "USD" | string) {
  if (currency === "USD") return `$${amount.toLocaleString("en-US")}`;
  return `Rs ${amount.toLocaleString("en-PK")}`;
}

export function parseDate(e: Pick<EventItem, "date" | "startTime">) {
  if (!e.date) return null;
  const [y, m, d] = e.date.split("-").map(Number);
  const [hh, mm] = (e.startTime || "00:00").split(":").map(Number);
  return new Date(y, (m || 1) - 1, d || 1, hh || 0, mm || 0);
}

export function fmtDay(date: string) {
  if (!date) return "";
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { weekday: "long" });
}
export function fmtDate(date: string, style: "long" | "short" = "long") {
  if (!date) return "Date to be announced";
  const [y, m, d] = date.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", style === "long" ? { day: "numeric", month: "long", year: "numeric" } : { day: "numeric", month: "short" });
}
export function fmtTime(t: string) {
  if (!t) return "";
  const [h, m] = t.split(":").map(Number);
  const ampm = h >= 12 ? "pm" : "am";
  const hh = h % 12 || 12;
  return m ? `${hh}:${String(m).padStart(2, "0")} ${ampm}` : `${hh} ${ampm}`;
}
export function dateParts(date: string) {
  if (!date) return { day: "--", month: "", year: "", weekday: "" };
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return {
    day: String(d).padStart(2, "0"),
    month: dt.toLocaleDateString("en-GB", { month: "long" }),
    year: String(y),
    weekday: dt.toLocaleDateString("en-GB", { weekday: "long" }),
  };
}

export function mapLink(e: Pick<EventItem, "mapUrl" | "venue" | "address">) {
  if (e.mapUrl) return e.mapUrl;
  const q = [e.venue, e.address].filter(Boolean).join(", ");
  return q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` : "";
}

function gcalStamp(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}T${p(d.getHours())}${p(d.getMinutes())}00`;
}
export function calendarLink(e: EventItem, title: string) {
  const start = parseDate(e);
  if (!start) return "";
  let end = e.endTime ? parseDate({ date: e.date, startTime: e.endTime }) : null;
  if (!end || end <= start) end = new Date(start.getTime() + 3 * 3600_000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${e.name} · ${title}`,
    dates: `${gcalStamp(start)}/${gcalStamp(end)}`,
    location: [e.venue, e.address].filter(Boolean).join(", "),
    details: e.note || "",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function waLink(phone: string, text?: string) {
  const digits = phone.replace(/[^\d]/g, "").replace(/^0/, "92");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
export function telLink(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);
}
