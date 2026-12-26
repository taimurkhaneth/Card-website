"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

declare global { interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void } }

const PRIVATE = /^\/(admin|dashboard|api|login|signup)/;
const send = (body: object, beacon = false) => {
  const data = JSON.stringify(body);
  if (beacon && navigator.sendBeacon) { navigator.sendBeacon("/api/t", new Blob([data], { type: "text/plain" })); return Promise.resolve(null); }
  return fetch("/api/t", { method: "POST", body: data, keepalive: true, headers: { "content-type": "text/plain" } }).then(r => (r.status === 200 ? r.json() : null)).catch(() => null);
};

/** Records page views, time on page and clicks on public pages, and loads Google Analytics when an ID is set. */
export function Tracker({ gaId }: { gaId?: string }) {
  const path = usePathname();
  const view = useRef<{ id?: number; at: number }>({ at: 0 });
  const first = useRef(true);

  // Google Analytics, only on public pages
  useEffect(() => {
    if (!gaId || PRIVATE.test(path) || window.gtag) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = gaId.startsWith("GTM-") ? `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gaId)}` : `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    if (gaId.startsWith("GTM-")) window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    window.gtag = function () { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
    window.gtag("js", new Date());
    if (!gaId.startsWith("GTM-")) window.gtag("config", gaId);
  }, [gaId, path]);

  useEffect(() => {
    if (PRIVATE.test(path)) return;
    let sid = "";
    try { sid = sessionStorage.getItem("nr_sid") || Math.random().toString(36).slice(2, 12); sessionStorage.setItem("nr_sid", sid); } catch {}
    const q = new URLSearchParams(location.search);
    const utm = [q.get("utm_source"), q.get("utm_medium"), q.get("utm_campaign")].filter(Boolean).join(" / ");
    view.current = { at: Date.now() };
    send({ t: "pv", p: path, r: first.current ? document.referrer : "", u: utm, s: sid, tz: Intl.DateTimeFormat().resolvedOptions().timeZone, l: navigator.language })
      .then(j => { if (j?.id) view.current.id = j.id; });
    first.current = false;
    let sent = false;
    const leave = () => { if (sent) return; if (view.current.id) { sent = true; send({ t: "leave", p: path, id: view.current.id, ms: Date.now() - view.current.at }, true); } };
    const onHide = () => { if (document.visibilityState === "hidden") leave(); };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", leave);
    return () => { document.removeEventListener("visibilitychange", onHide); window.removeEventListener("pagehide", leave); leave(); };
  }, [path]);

  // Clicks on links and buttons
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (PRIVATE.test(location.pathname)) return;
      const el = (e.target as HTMLElement)?.closest?.("a,button,[data-track]") as HTMLElement | null;
      if (!el) return;
      const label = (el.dataset.track || el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
      if (!label) return;
      const href = el instanceof HTMLAnchorElement ? el.getAttribute("href") || "" : "";
      send({ t: "click", p: location.pathname, label, href }, true);
      window.gtag?.("event", "click_item", { item_label: label, link_url: href });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
