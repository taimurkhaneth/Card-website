"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; fbq?: ((...a: unknown[]) => void) & { q?: unknown[]; loaded?: boolean; version?: string; queue?: unknown[]; callMethod?: (...a: unknown[]) => void; push?: unknown }; _fbq?: unknown; nrTrack?: (name: string, label?: string) => void } }

const PRIVATE = /^\/(admin|dashboard|api|login|signup)/;
const send = (body: object, beacon = false) => {
  const data = JSON.stringify(body);
  if (beacon && navigator.sendBeacon) { navigator.sendBeacon("/api/t", new Blob([data], { type: "text/plain" })); return Promise.resolve(null); }
  return fetch("/api/t", { method: "POST", body: data, keepalive: true, headers: { "content-type": "text/plain" } }).then(r => (r.status === 200 ? r.json() : null)).catch(() => null);
};
const sid = () => { try { let s = sessionStorage.getItem("nr_sid"); if (!s) { s = Math.random().toString(36).slice(2, 12); sessionStorage.setItem("nr_sid", s); } return s; } catch { return ""; } };
const isNew = () => { try { if (sessionStorage.getItem("nr_src")) return false; sessionStorage.setItem("nr_src", "1"); return true; } catch { return false; } };

// Our step names, as the Meta Pixel's standard events (so Meta can optimise ads for real buyers)
const PIXEL: Record<string, string> = { view_design: "ViewContent", start_order: "InitiateCheckout", details: "Lead", whatsapp_receipt: "AddPaymentInfo", whatsapp_chat: "Contact", try_free: "StartTrial" };

/** Records page views, buying steps, WhatsApp taps and clicks on public pages; loads Google Analytics and the Meta Pixel when set. */
export function Tracker({ gaId, pixelId }: { gaId?: string; pixelId?: string }) {
  const path = usePathname();
  const view = useRef<{ id?: number; at: number }>({ at: 0 });
  const first = useRef(true);

  useEffect(() => {
    window.nrTrack = (name: string, label?: string) => {
      send({ t: "ev", n: name, p: location.pathname, s: sid(), label }, true);
      window.gtag?.("event", name, { item_label: label });
      if (PIXEL[name]) window.fbq?.("track", PIXEL[name], label ? { content_name: label } : {});
    };
  }, []);

  // Google Analytics and Meta Pixel, only on public pages
  useEffect(() => {
    if (PRIVATE.test(path) || window.self !== window.top) return;
    if (gaId && !window.gtag) {
      const s = document.createElement("script");
      s.async = true;
      s.src = gaId.startsWith("GTM-") ? `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gaId)}` : `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      if (gaId.startsWith("GTM-")) window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      window.gtag = function () { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
      window.gtag("js", new Date());
      if (!gaId.startsWith("GTM-")) window.gtag("config", gaId);
    }
    if (pixelId && !window.fbq) {
      const f = function (...a: unknown[]) { (f as unknown as { callMethod?: (...x: unknown[]) => void; queue: unknown[] }).callMethod ? (f as unknown as { callMethod: (...x: unknown[]) => void }).callMethod(...a) : (f as unknown as { queue: unknown[] }).queue.push(a); } as unknown as NonNullable<Window["fbq"]>;
      Object.assign(f, { queue: [], loaded: true, version: "2.0" }); (f as unknown as { push: unknown }).push = f;
      window.fbq = f; window._fbq = f;
      const s = document.createElement("script"); s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.appendChild(s);
      window.fbq("init", pixelId);
    }
  }, [gaId, pixelId, path]);

  useEffect(() => {
    if (PRIVATE.test(path) || window.self !== window.top) return; // previews shown inside a page aren't visits
    const s = sid();
    const q = new URLSearchParams(location.search);
    const utm = [q.get("utm_source"), q.get("utm_medium"), q.get("utm_campaign")].filter(Boolean).join(" / ");
    const src = isNew() ? { utm_source: q.get("utm_source") || undefined, utm_medium: q.get("utm_medium") || undefined, utm_campaign: q.get("utm_campaign") || undefined, fbclid: q.has("fbclid"), gclid: q.has("gclid"), ref: document.referrer || undefined } : undefined;
    view.current = { at: Date.now() };
    send({ t: "pv", p: path, r: first.current ? document.referrer : "", u: utm, s, src, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, l: navigator.language })
      .then(j => { if (j?.id) view.current.id = j.id; });
    first.current = false;
    window.fbq?.("track", "PageView");
    if (/^\/designs\/[^/]+$/.test(path)) window.fbq?.("track", "ViewContent", { content_name: path.split("/").pop() });
    if (/^\/order\//.test(path)) window.fbq?.("track", "InitiateCheckout", { content_name: path.split("/")[2] });
    let sent = false;
    const leave = () => { if (sent) return; if (view.current.id) { sent = true; send({ t: "leave", p: path, id: view.current.id, ms: Date.now() - view.current.at }, true); } };
    const onHide = () => { if (document.visibilityState === "hidden") leave(); };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", leave);
    return () => { document.removeEventListener("visibilitychange", onHide); window.removeEventListener("pagehide", leave); leave(); };
  }, [path]);

  // Clicks on links and buttons; WhatsApp taps and data-ev buttons count as steps
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (PRIVATE.test(location.pathname)) return;
      const el = (e.target as HTMLElement)?.closest?.("a,button,[data-track],[data-ev]") as HTMLElement | null;
      if (!el) return;
      const label = (el.dataset.track || el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
      const href = el instanceof HTMLAnchorElement ? el.getAttribute("href") || "" : "";
      if (label) send({ t: "click", p: location.pathname, label, href, s: sid() }, true);
      const ev = el.dataset.ev || (/wa\.me|api\.whatsapp|whatsapp:\/\//.test(href) ? "whatsapp_chat" : "");
      if (ev) window.nrTrack?.(ev, el.dataset.evLabel || label);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
